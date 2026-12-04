// Servidor SIMULADO que corre dentro del navegador. Responde las mismas rutas que la API real
// (JSON Server) para mostrar la aplicación completa donde no hay backend (Netlify, artifact).
// Se activa compilando con VITE_API_URL=simulada. Los datos se guardan en el localStorage del navegador.
import type { Material, Usuario } from '../data/tipos'

type Metodo = 'GET' | 'POST' | 'PUT' | 'DELETE'
type Archivo = { id: string; nombre: string; datos: string }
type Base = { usuarios: Usuario[]; materiales: Material[]; archivos: Archivo[] }

const CLAVE = 'biblioteca-demo-v2'
const PDF = 'data:application/pdf;base64,JVBERi0xLjEKMSAwIG9iajw8L1R5cGUvQ2F0YWxvZy9QYWdlcyAyIDAgUj4+ZW5kb2JqCjIgMCBvYmo8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PmVuZG9iagozIDAgb2JqPDwvVHlwZS9QYWdlL1BhcmVudCAyIDAgUi9NZWRpYUJveFswIDAgMzAwIDEyMF0vQ29udGVudHMgNCAwIFIvUmVzb3VyY2VzPDwvRm9udDw8L0YxIDUgMCBSPj4+Pj4+ZW5kb2JqCjQgMCBvYmo8PC9MZW5ndGggNjM+PnN0cmVhbQpCVCAvRjEgMTQgVGYgMjAgNjAgVGQgKEFyY2hpdm8gZGUgZWplbXBsbyAtIEJpYmxpb3RlY2EpIFRqIEVUCmVuZHN0cmVhbQplbmRvYmoKNSAwIG9iajw8L1R5cGUvRm9udC9TdWJ0eXBlL1R5cGUxL0Jhc2VGb250L0hlbHZldGljYT4+ZW5kb2JqCnRyYWlsZXI8PC9Sb290IDEgMCBSPj4KJSVFT0YK'

// Materiales de EJEMPLO (de un usuario ficticio) para que la demostración no empiece vacía
const EJEMPLOS: [Material['carreraId'], number, string, string, string, Material['tipo'], string][] = [
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Resumen de límites y derivadas', 'Resumen', 'Fórmulas de derivación con un problema resuelto por cada regla.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Examen primer parcial (con solución)', 'Examen', 'Examen de la gestión anterior con la solución paso a paso.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Práctica de límites laterales', 'Práctica', 'Ejercicios de límites laterales y continuidad, ordenados por dificultad.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Tabla de derivadas', 'Resumen', 'Hoja de una página con todas las derivadas básicas y la regla de la cadena.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Examen segundo parcial', 'Examen', 'Examen de aplicaciones de la derivada: máximos, mínimos y razones de cambio.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Diapositivas: regla de L\'Hôpital', 'Presentación', 'Presentación de clase con ejemplos de indeterminaciones.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Práctica de optimización', 'Práctica', 'Problemas de optimización con su planteamiento y respuesta.'],
  ['software', 1, 'Cálculo I', 'Ana Gutiérrez', 'Resumen de integrales indefinidas', 'Resumen', 'Métodos de integración por sustitución y por partes.'],
  ['software', 1, 'Cálculo I', 'Miguel Torrez', 'Examen final de la gestión pasada', 'Examen', 'Examen final con los temas de todo el semestre.'],
  ['software', 1, 'Cálculo I', 'Sofía Paredes', 'Práctica de continuidad', 'Práctica', 'Ejercicios de continuidad y teorema del valor intermedio.'],
  ['software', 1, 'Álgebra Lineal', 'Patricia Vargas', 'Resumen de matrices y determinantes', 'Resumen', 'Operaciones con matrices, propiedades del determinante y la regla de Cramer.'],
  ['software', 1, 'Álgebra Lineal', 'Patricia Vargas', 'Práctica de sistemas de ecuaciones', 'Práctica', 'Sistemas resueltos con Gauss y Gauss-Jordan.'],
  ['software', 1, 'Introducción a la Programación', 'Luis Quiroga', 'Guía de Python para principiantes', 'Libro', 'Variables, condicionales, ciclos y funciones con ejemplos cortos.'],
  ['software', 1, 'Introducción a la Programación', 'Luis Quiroga', 'Examen de ciclos y funciones', 'Examen', 'Examen práctico con ejercicios de ciclos for y while.'],
  ['software', 1, 'Física I y Laboratorio', 'Roberto Saavedra', 'Informe de laboratorio: caída libre', 'Práctica', 'Informe modelo con tabla de datos, gráfica y cálculo de errores.'],
  ['software', 2, 'Bases de Datos I', 'Mariela Rojas', 'Resumen de normalización', 'Resumen', 'Primera, segunda y tercera forma normal con un ejemplo completo.'],
  ['software', 2, 'Programación I', 'Luis Quiroga', 'Práctica de arreglos', 'Práctica', 'Ejercicios de recorrido, búsqueda y ordenamiento de arreglos.'],
  ['mecatronica', 2, 'Cálculo I', 'Ana Rojas', 'Guía de práctica de integrales', 'Práctica', 'Ejercicios de integrales ordenados por dificultad.'],
  ['ia', 1, 'Pensamiento Crítico', 'Jorge Ibáñez', 'Resumen de falacias', 'Resumen', 'Las falacias más comunes con un ejemplo de cada una.'],
]

function inicial(): Base {
  const materiales: Material[] = EJEMPLOS.map(([carreraId, semestre, materia, docente, titulo, tipo, descripcion], i) => ({
    id: `ej-${i + 1}`, carreraId, semestre, materia, docente, titulo, tipo, descripcion: `Ejemplo: ${descripcion}`,
    archivoNombre: 'ejemplo.pdf', archivoTamano: atob(PDF.split(',')[1]).length, archivoExt: 'pdf',
    fecha: new Date(Date.now() - (i + 1) * 86400000).toISOString(),
    autorNombre: 'Estudiante de ejemplo', autorCorreo: 'ejemplo@ucb.edu.bo',
  }))
  return {
    usuarios: [{ id: 1, nombre: 'Estudiante de ejemplo', correo: 'ejemplo@ucb.edu.bo', fecha: new Date().toISOString() }],
    materiales,
    archivos: materiales.map((m) => ({ id: m.id, nombre: m.archivoNombre, datos: PDF })),
  }
}

let base: Base | null = null

function cargar(): Base {
  if (base) return base
  try {
    const guardado = window.localStorage.getItem(CLAVE)
    if (guardado) { base = JSON.parse(guardado) as Base; return base }
  } catch { /* sin almacenamiento: queda en memoria */ }
  base = inicial()
  // Si había datos de la versión anterior de la demostración, se conservan (usuarios y su material)
  try {
    const viejo = window.localStorage.getItem('biblioteca-demo-v1')
    if (viejo) {
      const v = JSON.parse(viejo) as Base
      const propios = v.materiales.filter((m) => m.autorCorreo !== 'ejemplo@ucb.edu.bo')
      const ids = new Set(propios.map((m) => m.id))
      base.materiales.push(...propios)
      base.archivos.push(...v.archivos.filter((a) => ids.has(a.id)))
      for (const u of v.usuarios) if (!base.usuarios.some((x) => x.correo === u.correo)) base.usuarios.push({ ...u, id: base.usuarios.length + 1 })
      guardar()
    }
  } catch { /* datos viejos ilegibles: se ignoran */ }
  return base
}

function guardar() {
  try { window.localStorage.setItem(CLAVE, JSON.stringify(base)) } catch { /* sin espacio: queda en memoria */ }
}

export class ErrorSimulado extends Error {
  estado: number
  constructor(mensaje: string, estado: number) { super(mensaje); this.estado = estado }
}

function comprobarAutor(id: string, usuario: string | undefined) {
  const material = cargar().materiales.find((m) => m.id === id)
  if (material?.autorCorreo && material.autorCorreo !== (usuario ?? '').toLowerCase()) {
    throw new ErrorSimulado('Solo quien subió el material puede modificarlo.', 403)
  }
  return material
}

export async function simular(ruta: string, metodo: Metodo, cuerpo: unknown, usuario?: string): Promise<unknown> {
  await new Promise((r) => setTimeout(r, 250)) // simula el tiempo de red para ver "Cargando..." y "Guardando..."
  const db = cargar()
  const url = new URL(ruta, 'http://simulada')
  const [, recurso, id] = url.pathname.split('/')

  if (recurso === 'materiales') {
    if (metodo === 'GET') return [...db.materiales].sort((a, b) => b.fecha.localeCompare(a.fecha))
    if (metodo === 'POST') { db.materiales.push(cuerpo as Material); guardar(); return cuerpo }
    if (!comprobarAutor(id, usuario)) throw new ErrorSimulado('El material no existe.', 404)
    if (metodo === 'PUT') { db.materiales = db.materiales.map((m) => (m.id === id ? (cuerpo as Material) : m)); guardar(); return cuerpo }
    if (metodo === 'DELETE') {
      db.materiales = db.materiales.filter((m) => m.id !== id)
      db.archivos = db.archivos.filter((a) => a.id !== id); guardar(); return {}
    }
  }

  if (recurso === 'archivos') {
    if (metodo === 'POST') { db.archivos.push(cuerpo as Archivo); guardar(); return cuerpo }
    if (metodo === 'GET') {
      const a = db.archivos.find((x) => x.id === id)
      if (!a) throw new ErrorSimulado('No se encontró el archivo.', 404)
      return a
    }
    comprobarAutor(id, usuario)
    if (metodo === 'PUT') { db.archivos = db.archivos.map((a) => (a.id === id ? (cuerpo as Archivo) : a)); guardar(); return cuerpo }
    if (metodo === 'DELETE') { db.archivos = db.archivos.filter((a) => a.id !== id); guardar(); return {} }
  }

  if (recurso === 'usuarios') {
    if (metodo === 'GET') {
      const correo = url.searchParams.get('correo')
      return correo ? db.usuarios.filter((u) => u.correo === correo) : db.usuarios
    }
    if (metodo === 'POST') {
      const nuevo = cuerpo as Usuario
      const correo = nuevo.correo.toLowerCase()
      if (db.usuarios.some((u) => u.correo === correo)) throw new ErrorSimulado('Este correo ya está registrado.', 409)
      const creado = { ...nuevo, correo, id: db.usuarios.length + 1 }
      db.usuarios.push(creado); guardar(); return creado
    }
  }
  throw new ErrorSimulado('Ruta no encontrada.', 404)
}
