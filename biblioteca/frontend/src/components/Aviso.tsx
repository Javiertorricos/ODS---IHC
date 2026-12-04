interface Props {
  mensaje: string | null
  accion?: { texto: string; onClick: () => void } // por ejemplo "Deshacer" después de eliminar
  duracion?: number // ms hasta que desaparece (se muestra con una barra de tiempo)
  onCerrar: () => void
}

// Mensaje de éxito ("Material subido", "Cambios guardados"...). La región role="status" existe siempre
// para que los lectores de pantalla anuncien el texto cuando aparece.
function Aviso({ mensaje, accion, duracion = 5000, onCerrar }: Props) {
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      {mensaje && (
        <div key={mensaje} className="pointer-events-auto relative flex max-w-md min-w-0 items-center gap-3 overflow-hidden rounded-2xl bg-ink py-2.5 pl-4 pr-2 text-sm font-medium text-white shadow-lg">
          <span className="aviso-tiempo absolute inset-x-0 bottom-0 h-1 origin-left bg-teal-300/70" style={{ animationDuration: `${duracion}ms` }} aria-hidden="true" />
          <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-teal-300" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" />
          </svg>
          <span className="min-w-0">{mensaje}</span>
          {accion && (
            <button type="button" onClick={accion.onClick} className="shrink-0 rounded-lg bg-white/15 px-3 py-1.5 font-semibold text-teal-200 hover:bg-white/25">
              {accion.texto}
            </button>
          )}
          <button type="button" onClick={onCerrar} className="shrink-0 rounded-lg px-2.5 py-1 text-white/80 hover:bg-white/10 hover:text-white" aria-label="Cerrar aviso">
            ✕
          </button>
        </div>
      )}
    </div>
  )
}

export default Aviso
