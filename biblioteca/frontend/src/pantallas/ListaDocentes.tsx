import { useState } from 'react'
import type { Carrera } from '../data/carreras'
import { estiloCampo } from '../components/campos'
import type { Material } from '../data/tipos'
import EstadoVacio from '../components/EstadoVacio'
import TarjetaOpcion from '../components/TarjetaOpcion'
import Titulo from '../components/Titulo'
import { docentesDeMateria } from '../utils/consultas'
import { normalizar, plural } from '../utils/texto'

interface Props {
  carrera: Carrera
  semestre: number
  materia: string
  materiales: Material[]
  onElegir: (docente: string) => void
  onSubir: () => void
}

function ListaDocentes({ carrera, semestre, materia, materiales, onElegir, onSubir }: Props) {
  const docentes = docentesDeMateria(materiales, carrera.id, semestre, materia)
  const [texto, setTexto] = useState('')
  const visibles = docentes.filter((d) => normalizar(d.nombre).includes(normalizar(texto)))

  return (
    <>
      <Titulo titulo={materia} texto="Elige el docente para ver el material que subieron los estudiantes." />
      {docentes.length === 0 ? (
        <EstadoVacio
          titulo="Todavía no hay material en esta materia"
          texto="Aún no se registró ningún docente. Sube el primer archivo y el docente aparecerá aquí."
          accion={{ texto: 'Subir material', onClick: onSubir }}
        />
      ) : (
        <>
        {docentes.length > 3 && (
          <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-6 max-w-md">
            <label className="block" htmlFor="buscar-docente">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Buscar docente por nombre</span>
              <input id="buscar-docente" name="texto" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ej. Mendoza" autoComplete="off" className={estiloCampo} />
            </label>
          </form>
        )}
        {visibles.length === 0 ? (
          <EstadoVacio titulo="Ningún docente coincide" texto={`No hay docentes con "${texto.trim()}" en esta materia.`} accion={{ texto: 'Limpiar búsqueda', onClick: () => setTexto('') }} />
        ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((d) => (
            <TarjetaOpcion
              key={d.nombre}
              titulo={d.nombre}
              etiqueta={plural(d.cantidad, 'material', 'materiales')}
              franja={carrera.fondo}
              onClick={() => onElegir(d.nombre)}
            />
          ))}
        </div>
        )}
        </>
      )}
    </>
  )
}

export default ListaDocentes
