import { useState } from 'react'
import type { Carrera } from '../data/carreras'
import { materiasDe } from '../data/pensum'
import type { Material } from '../data/tipos'
import { estiloCampo } from '../components/campos'
import EstadoVacio from '../components/EstadoVacio'
import ListaResultados from '../components/ListaResultados'
import Titulo from '../components/Titulo'
import TarjetaOpcion from '../components/TarjetaOpcion'
import { buscarMateriales, FILTROS_VACIOS, materialDeMateria } from '../utils/consultas'
import { normalizar, plural } from '../utils/texto'

interface Props {
  carrera: Carrera
  semestre: number
  materiales: Material[]
  correoUsuario?: string
  ocupado: boolean
  onElegir: (materia: string) => void
  onEditar: (material: Material) => void
  onEliminar: (material: Material) => Promise<void>
}

// Materias de un semestre con su propio buscador: filtra las materias por nombre y,
// además, muestra el material de ESE semestre que coincide (título, descripción, docente...)
function ListaMaterias({ carrera, semestre, materiales, correoUsuario, ocupado, onElegir, onEditar, onEliminar }: Props) {
  const [texto, setTexto] = useState('')
  const buscando = texto.trim() !== ''

  const todas = materiasDe(carrera.id, semestre)
  const palabras = normalizar(texto).split(/\s+/).filter(Boolean)
  const materias = buscando ? todas.filter((m) => palabras.every((p) => normalizar(m).includes(p))) : todas

  const delSemestre = materiales.filter((m) => m.carreraId === carrera.id && m.semestre === semestre)
  const encontrados = buscando ? buscarMateriales(delSemestre, { ...FILTROS_VACIOS, texto }) : []

  return (
    <>
      <Titulo titulo={`Materias del semestre ${semestre}`} texto="Elige una materia para ver sus docentes, o busca dentro de este semestre." />

      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-6 max-w-xl">
        <label className="block" htmlFor="buscar-semestre">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Buscar en el semestre {semestre}</span>
          <div className="flex gap-2">
            <input
              id="buscar-semestre"
              name="texto"
              type="search"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Materia, tema o docente"
              autoComplete="off"
              className={estiloCampo}
            />
            {buscando && (
              <button type="button" onClick={() => setTexto('')} className="shrink-0 rounded-xl px-3 text-sm font-semibold text-brand hover:bg-brand/10">
                Limpiar
              </button>
            )}
          </div>
        </label>
      </form>

      {buscando && (
        <h2 className="mb-3 font-display text-lg font-bold text-ink" aria-live="polite">
          {plural(materias.length, 'materia', 'materias')}
        </h2>
      )}
      {materias.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {materias.map((materia) => (
            <TarjetaOpcion
              key={materia}
              titulo={materia}
              etiqueta={plural(materialDeMateria(materiales, carrera.id, semestre, materia).length, 'material', 'materiales')}
              franja={carrera.fondo}
              onClick={() => onElegir(materia)}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">Ninguna materia de este semestre se llama así.</p>
      )}

      {buscando && (
        <section className="mt-10" aria-label="Material encontrado en el semestre">
          <h2 className="mb-3 font-display text-lg font-bold text-ink">
            {plural(encontrados.length, 'material encontrado', 'materiales encontrados')} en el semestre {semestre}
          </h2>
          {encontrados.length > 0 ? (
            <ListaResultados key={texto} materiales={encontrados} correoUsuario={correoUsuario} ocupado={ocupado} mostrarUbicacion onEditar={onEditar} onEliminar={onEliminar} />
          ) : (
            <EstadoVacio
              titulo="No se encontró material"
              texto={`Nada del semestre ${semestre} coincide con "${texto.trim()}". Prueba con otra palabra.`}
              accion={{ texto: 'Limpiar búsqueda', onClick: () => setTexto('') }}
            />
          )}
        </section>
      )}
    </>
  )
}

export default ListaMaterias
