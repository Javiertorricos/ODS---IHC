// API de la Biblioteca sobre PostgreSQL (se usa cuando existe la variable DATABASE_URL, por ejemplo en Render).
// Responde exactamente las mismas rutas que JSON Server, así el frontend no cambia:
//   /materiales  /archivos/:id  /usuarios  /salud
// y mantiene las mismas reglas: solo el autor edita o elimina, correos únicos, archivos de a uno.
const fs = require('fs')
const path = require('path')
const express = require('express')
const { Pool } = require('pg')
const { PDF, EJEMPLOS } = require('./ejemplos')

const MAX_MB = Number(process.env.MAX_MB) || 50

// ---------- conexión ----------
const url = process.env.DATABASE_URL
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url) || url.startsWith('postgresql:///')
const pool = new Pool({
  connectionString: url,
  // Render exige SSL para conexiones externas; la conexión interna y la local no lo necesitan
  ssl: local || process.env.PGSSL === 'no' ? false : { rejectUnauthorized: false },
  max: 5,
})

// ---------- conversión fila <-> objeto del frontend ----------
const aMaterial = (f) => ({
  id: f.id, carreraId: f.carrera_id, semestre: f.semestre, materia: f.materia, docente: f.docente,
  titulo: f.titulo, tipo: f.tipo, descripcion: f.descripcion,
  archivoNombre: f.archivo_nombre, archivoTamano: Number(f.archivo_tamano), archivoExt: f.archivo_ext,
  fecha: new Date(f.fecha).toISOString(),
  ...(f.autor_nombre ? { autorNombre: f.autor_nombre } : {}),
  ...(f.autor_correo ? { autorCorreo: f.autor_correo } : {}),
})
const aUsuario = (f) => ({ id: f.id, nombre: f.nombre, correo: f.correo, fecha: new Date(f.fecha).toISOString() })

const COLUMNAS = 'carrera_id, semestre, materia, docente, titulo, tipo, descripcion, archivo_nombre, archivo_tamano, archivo_ext, fecha, autor_nombre, autor_correo'
const valores = (m) => [m.carreraId, m.semestre, m.materia, m.docente, m.titulo, m.tipo, m.descripcion,
  m.archivoNombre, m.archivoTamano, m.archivoExt, m.fecha, m.autorNombre ?? null, m.autorCorreo ? String(m.autorCorreo).toLowerCase() : null]

function faltaDato(m) {
  const requeridos = ['id', 'carreraId', 'semestre', 'materia', 'docente', 'titulo', 'tipo', 'descripcion', 'archivoNombre', 'archivoTamano', 'archivoExt', 'fecha']
  return requeridos.find((k) => m?.[k] === undefined || m?.[k] === null || m?.[k] === '')
}

// ---------- preparación de la base ----------
async function prepararBase() {
  await pool.query(fs.readFileSync(path.join(__dirname, 'basedatos.sql'), 'utf8'))
  const { rows } = await pool.query('SELECT count(*)::int AS n FROM materiales')
  if (rows[0].n > 0 || process.env.SEMBRAR_EJEMPLOS === 'no') return
  const cliente = await pool.connect()
  try {
    await cliente.query('BEGIN')
    await cliente.query(`INSERT INTO usuarios (nombre, correo) VALUES ('Estudiante de ejemplo', 'ejemplo@ucb.edu.bo') ON CONFLICT (correo) DO NOTHING`)
    const tamano = Buffer.from(PDF.split(',')[1], 'base64').length
    for (const [i, [carreraId, semestre, materia, docente, titulo, tipo, descripcion]] of EJEMPLOS.entries()) {
      const id = `ej-${i + 1}`
      const fecha = new Date(Date.now() - (i + 1) * 86400000).toISOString()
      await cliente.query('INSERT INTO archivos (id, nombre, datos) VALUES ($1, $2, $3)', [id, 'ejemplo.pdf', PDF])
      await cliente.query(`INSERT INTO materiales (id, ${COLUMNAS}) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [id, ...valores({ carreraId, semestre, materia, docente, titulo, tipo, descripcion: `Ejemplo: ${descripcion}`,
          archivoNombre: 'ejemplo.pdf', archivoTamano: tamano, archivoExt: 'pdf', fecha,
          autorNombre: 'Estudiante de ejemplo', autorCorreo: 'ejemplo@ucb.edu.bo' })])
    }
    await cliente.query('COMMIT')
    console.log(`Base vacía: se agregaron ${EJEMPLOS.length} materiales de ejemplo`)
  } catch (e) {
    await cliente.query('ROLLBACK'); throw e
  } finally {
    cliente.release()
  }
}

// ---------- reglas ----------
const quien = (req) => String(req.get('x-usuario') ?? '').toLowerCase()

// Devuelve el material o responde 404/403 (solo su autor puede modificarlo)
async function comprobarAutor(req, res, { exigirMaterial }) {
  const { rows } = await pool.query('SELECT * FROM materiales WHERE id = $1', [req.params.id])
  const material = rows[0]
  if (!material) {
    if (exigirMaterial) res.status(404).json({ mensaje: 'El material no existe.' })
    return { seguir: !exigirMaterial, material: null }
  }
  if (material.autor_correo && material.autor_correo !== quien(req)) {
    res.status(403).json({ mensaje: 'Solo quien subió el material puede modificarlo.' })
    return { seguir: false, material }
  }
  return { seguir: true, material }
}

// Envuelve las rutas async para que un error llegue al manejador de errores
const ruta = (fn) => (req, res, siguiente) => fn(req, res, siguiente).catch(siguiente)

// ---------- servidor ----------
function crearServidor() {
  const app = express()

  // CORS: el frontend está en otro dominio (Netlify)
  app.use((req, res, siguiente) => {
    res.set('Access-Control-Allow-Origin', '*')
    res.set('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
    res.set('Access-Control-Allow-Headers', 'Content-Type, x-usuario')
    if (req.method === 'OPTIONS') return res.sendStatus(204)
    siguiente()
  })
  // Un archivo en base64 pesa ~4/3 de su tamaño real: se deja margen
  app.use(express.json({ limit: `${Math.ceil(MAX_MB * 1.5)}mb` }))

  app.get('/', (_req, res) => res.json({ api: 'Biblioteca para Estudiantes', base: 'PostgreSQL', rutas: ['/materiales', '/archivos/:id', '/usuarios?correo=', '/salud'] }))
  app.get('/salud', ruta(async (_req, res) => { await pool.query('SELECT 1'); res.json({ ok: true, base: 'postgresql' }) }))

  // ----- materiales -----
  app.get('/materiales', ruta(async (req, res) => {
    const orden = req.query._sort === 'titulo' ? 'titulo' : 'fecha'
    const sentido = req.query._order === 'asc' ? 'ASC' : 'DESC'
    const { rows } = await pool.query(`SELECT * FROM materiales ORDER BY ${orden} ${sentido}`)
    res.json(rows.map(aMaterial))
  }))

  app.get('/materiales/:id', ruta(async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM materiales WHERE id = $1', [req.params.id])
    if (!rows[0]) return res.status(404).json({ mensaje: 'El material no existe.' })
    res.json(aMaterial(rows[0]))
  }))

  app.post('/materiales', ruta(async (req, res) => {
    const m = req.body
    const falta = faltaDato(m)
    if (falta) return res.status(400).json({ mensaje: `Falta el dato "${falta}".` })
    const { rows } = await pool.query(
      `INSERT INTO materiales (id, ${COLUMNAS}) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [m.id, ...valores(m)])
    res.status(201).json(aMaterial(rows[0]))
  }))

  app.put('/materiales/:id', ruta(async (req, res) => {
    const { seguir } = await comprobarAutor(req, res, { exigirMaterial: true })
    if (!seguir) return
    const m = { ...req.body, id: req.params.id }
    const falta = faltaDato(m)
    if (falta) return res.status(400).json({ mensaje: `Falta el dato "${falta}".` })
    const asignaciones = COLUMNAS.split(', ').map((c, i) => `${c} = $${i + 2}`).join(', ')
    const { rows } = await pool.query(`UPDATE materiales SET ${asignaciones} WHERE id = $1 RETURNING *`, [m.id, ...valores(m)])
    res.json(aMaterial(rows[0]))
  }))

  app.delete('/materiales/:id', ruta(async (req, res) => {
    const { seguir } = await comprobarAutor(req, res, { exigirMaterial: true })
    if (!seguir) return
    // Al borrar el archivo, la base borra el material en cascada (ON DELETE CASCADE)
    await pool.query('DELETE FROM archivos WHERE id = $1', [req.params.id])
    res.json({})
  }))

  // ----- archivos -----
  app.get('/archivos', (_req, res) => res.status(403).json({ mensaje: 'Pide un archivo por su id: /archivos/:id' }))

  app.get('/archivos/:id', ruta(async (req, res) => {
    const { rows } = await pool.query('SELECT id, nombre, datos FROM archivos WHERE id = $1', [req.params.id])
    if (!rows[0]) return res.status(404).json({ mensaje: 'El archivo no existe.' })
    res.json(rows[0])
  }))

  app.post('/archivos', ruta(async (req, res) => {
    const { id, nombre, datos } = req.body ?? {}
    if (!id || !nombre || !datos) return res.status(400).json({ mensaje: 'Faltan datos del archivo.' })
    const { rows } = await pool.query('INSERT INTO archivos (id, nombre, datos) VALUES ($1, $2, $3) RETURNING id, nombre', [id, nombre, datos])
    res.status(201).json(rows[0])
  }))

  app.put('/archivos/:id', ruta(async (req, res) => {
    const { seguir } = await comprobarAutor(req, res, { exigirMaterial: false })
    if (!seguir) return
    const { nombre, datos } = req.body ?? {}
    if (!nombre || !datos) return res.status(400).json({ mensaje: 'Faltan datos del archivo.' })
    const { rows } = await pool.query(
      `INSERT INTO archivos (id, nombre, datos) VALUES ($1, $2, $3)
       ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, datos = EXCLUDED.datos RETURNING id, nombre`,
      [req.params.id, nombre, datos])
    res.json(rows[0])
  }))

  // Se usa para deshacer una subida a medias (archivo guardado pero material no)
  app.delete('/archivos/:id', ruta(async (req, res) => {
    const { seguir } = await comprobarAutor(req, res, { exigirMaterial: false })
    if (!seguir) return
    await pool.query('DELETE FROM archivos WHERE id = $1', [req.params.id])
    res.json({})
  }))

  // ----- usuarios -----
  app.get('/usuarios', ruta(async (req, res) => {
    if (!req.query.correo) return res.status(400).json({ mensaje: 'Indica el correo: /usuarios?correo=' })
    const { rows } = await pool.query('SELECT * FROM usuarios WHERE correo = $1', [String(req.query.correo).toLowerCase()])
    res.json(rows.map(aUsuario))
  }))

  app.post('/usuarios', ruta(async (req, res) => {
    const nombre = String(req.body?.nombre ?? '').trim()
    const correo = String(req.body?.correo ?? '').trim().toLowerCase()
    if (!nombre || !correo.endsWith('@ucb.edu.bo')) return res.status(400).json({ mensaje: 'Nombre y correo @ucb.edu.bo son obligatorios.' })
    const { rows } = await pool.query(
      'INSERT INTO usuarios (nombre, correo, fecha) VALUES ($1, $2, COALESCE($3::timestamptz, now())) RETURNING *',
      [nombre, correo, req.body?.fecha ?? null])
    res.status(201).json(aUsuario(rows[0]))
  }))

  // ----- errores -----
  app.use((error, _req, res, _siguiente) => {
    if (error.type === 'entity.too.large') return res.status(413).json({ mensaje: `El archivo supera el máximo de ${MAX_MB} MB.` })
    if (error.code === '23505') {
      const mensaje = error.constraint === 'usuarios_correo_key' ? 'Este correo ya está registrado.' : 'Ya existe un registro con ese id.'
      return res.status(409).json({ mensaje })
    }
    if (error.code === '23503') return res.status(400).json({ mensaje: 'El autor no está registrado o el archivo no existe.' })
    if (error.code === '23514' || error.code === '22P02') return res.status(400).json({ mensaje: 'Algún dato no tiene un valor válido.' })
    console.error(error)
    res.status(500).json({ mensaje: 'Error del servidor.' })
  })

  return app
}

async function iniciar(puerto) {
  await prepararBase()
  crearServidor().listen(puerto, '0.0.0.0', () => {
    console.log(`API de la biblioteca en el puerto ${puerto} (base de datos: PostgreSQL)`)
  })
}

module.exports = { iniciar, crearServidor, pool }
