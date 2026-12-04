interface Props {
  texto: string // a dónde se vuelve, por ejemplo "Semestre 1"
  onClick: () => void
}

// Botón "Volver" para el teléfono: las migas de pan son largas y pequeñas en pantallas angostas,
// así que aquí se ofrece un botón grande que regresa al paso anterior. En computadora no se muestra.
function BotonVolver({ texto, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-4 inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border border-slate-300 bg-white py-2 pl-3 pr-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand hover:text-brand sm:hidden"
    >
      <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12.5 4.5L7 10l5.5 5.5" />
      </svg>
      <span className="truncate">Volver a {texto}</span>
    </button>
  )
}

export default BotonVolver
