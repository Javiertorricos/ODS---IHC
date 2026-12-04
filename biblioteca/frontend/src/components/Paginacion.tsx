interface Props {
  pagina: number
  totalPaginas: number
  desde: number
  hasta: number
  total: number
  onCambiar: (pagina: number) => void
}

// Números de página a mostrar: siempre la primera y la última, y las vecinas de la actual
function numeros(pagina: number, total: number): (number | '…')[] {
  const lista: (number | '…')[] = []
  for (let n = 1; n <= total; n++) {
    if (n === 1 || n === total || Math.abs(n - pagina) <= 1) lista.push(n)
    else if (lista[lista.length - 1] !== '…') lista.push('…')
  }
  return lista
}

// Paginación: en computadora muestra los números; en el teléfono, "Página X de Y" con flechas grandes
function Paginacion({ pagina, totalPaginas, desde, hasta, total, onCambiar }: Props) {
  if (totalPaginas <= 1) return null
  const flecha = 'inline-flex min-h-11 items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-300 disabled:hover:text-slate-700'

  return (
    <nav aria-label="Paginación" className="mt-6 grid gap-3">
      <p className="text-center text-sm text-muted md:text-left" aria-live="polite">
        Mostrando {desde}–{hasta} de {total}
      </p>
      <div className="flex items-center justify-between gap-2 md:justify-start">
        <button type="button" className={flecha} onClick={() => onCambiar(pagina - 1)} disabled={pagina === 1} aria-label="Página anterior">
          <span aria-hidden="true">‹</span> <span className="hidden min-[360px]:inline">Anterior</span>
        </button>

        <span className="text-sm font-semibold text-ink md:hidden">Página {pagina} de {totalPaginas}</span>

        <ul className="hidden items-center gap-1 md:flex">
          {numeros(pagina, totalPaginas).map((n, i) =>
            n === '…' ? (
              <li key={`e${i}`} className="px-1 text-muted" aria-hidden="true">…</li>
            ) : (
              <li key={n}>
                <button
                  type="button"
                  onClick={() => onCambiar(n)}
                  aria-current={n === pagina ? 'page' : undefined}
                  aria-label={`Página ${n}`}
                  className={`min-h-11 min-w-11 rounded-xl text-sm font-semibold transition ${n === pagina ? 'bg-brand text-white' : 'text-slate-700 hover:bg-slate-200'}`}
                >
                  {n}
                </button>
              </li>
            ),
          )}
        </ul>

        <button type="button" className={flecha} onClick={() => onCambiar(pagina + 1)} disabled={pagina === totalPaginas} aria-label="Página siguiente">
          <span className="hidden min-[360px]:inline">Siguiente</span> <span aria-hidden="true">›</span>
        </button>
      </div>
    </nav>
  )
}

export default Paginacion
