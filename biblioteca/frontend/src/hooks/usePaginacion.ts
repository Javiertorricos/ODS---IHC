import { useEffect, useState } from 'react'

// Cuántos elementos por página según el ancho: menos en el teléfono para no hacer scroll infinito
const CONSULTA_ESCRITORIO = '(min-width: 768px)'
const POR_PAGINA_ESCRITORIO = 9 // 3 filas de 3 columnas
const POR_PAGINA_TELEFONO = 5

function esEscritorio() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(CONSULTA_ESCRITORIO).matches
}

export function usePorPagina() {
  const [escritorio, setEscritorio] = useState(esEscritorio)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia(CONSULTA_ESCRITORIO)
    const cambiar = () => setEscritorio(mq.matches)
    mq.addEventListener('change', cambiar)
    return () => mq.removeEventListener('change', cambiar)
  }, [])
  return escritorio ? POR_PAGINA_ESCRITORIO : POR_PAGINA_TELEFONO
}

// Divide una lista en páginas. Si la lista se achica (por ejemplo al eliminar), la página se ajusta sola.
export function usePaginacion<T>(elementos: T[]) {
  const porPagina = usePorPagina()
  const [pagina, setPagina] = useState(1)
  const totalPaginas = Math.max(1, Math.ceil(elementos.length / porPagina))
  const actual = Math.min(pagina, totalPaginas)
  const inicio = (actual - 1) * porPagina
  return {
    pagina: actual,
    totalPaginas,
    porPagina,
    desde: elementos.length === 0 ? 0 : inicio + 1,
    hasta: Math.min(inicio + porPagina, elementos.length),
    visibles: elementos.slice(inicio, inicio + porPagina),
    irA: (n: number) => setPagina(Math.max(1, Math.min(n, totalPaginas))),
  }
}
