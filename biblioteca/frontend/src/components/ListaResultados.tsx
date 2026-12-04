import { useRef } from 'react'
import type { Material } from '../data/tipos'
import { usePaginacion } from '../hooks/usePaginacion'
import MaterialCard from './MaterialCard'
import Paginacion from './Paginacion'

interface Props {
  materiales: Material[]
  correoUsuario?: string
  ocupado: boolean
  mostrarUbicacion?: boolean
  onEditar: (material: Material) => void
  onEliminar: (material: Material) => Promise<void>
}

// Cuadrícula de MaterialCard con paginación: la usan la lista del docente, la búsqueda,
// el buscador del semestre y "Mis materiales"
function ListaResultados({ materiales, correoUsuario, ocupado, mostrarUbicacion = false, onEditar, onEliminar }: Props) {
  const { visibles, pagina, totalPaginas, desde, hasta, irA } = usePaginacion(materiales)
  const inicio = useRef<HTMLDivElement>(null)

  // Al cambiar de página se vuelve al inicio de la lista (importante en el teléfono)
  function cambiarPagina(n: number) {
    irA(n)
    const arriba = inicio.current?.getBoundingClientRect().top ?? 0
    if (arriba < 0) inicio.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <div ref={inicio} className="scroll-mt-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibles.map((m) => (
          <MaterialCard
            key={m.id}
            material={m}
            esAutor={Boolean(correoUsuario) && m.autorCorreo === correoUsuario}
            ocupado={ocupado}
            mostrarUbicacion={mostrarUbicacion}
            onEditar={onEditar}
            onEliminar={onEliminar}
          />
        ))}
      </div>
      <Paginacion pagina={pagina} totalPaginas={totalPaginas} desde={desde} hasta={hasta} total={materiales.length} onCambiar={cambiarPagina} />
    </div>
  )
}

export default ListaResultados
