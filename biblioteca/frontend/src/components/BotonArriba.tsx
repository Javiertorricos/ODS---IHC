import { useEffect, useState } from 'react'

// Botón flotante "Ir arriba": aparece cuando la página ya bajó bastante (útil en el teléfono, donde las listas son largas)
function BotonArriba() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const revisar = () => setVisible(window.scrollY > 500)
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    return () => window.removeEventListener('scroll', revisar)
  }, [])

  function subir() {
    const suave = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' })
    document.querySelector<HTMLElement>('#contenido h1')?.focus({ preventScroll: true })
  }

  if (!visible) return null
  return (
    <button
      type="button"
      onClick={subir}
      aria-label="Ir arriba"
      title="Ir arriba"
      className="fixed z-20 flex size-12 items-center justify-center rounded-full bg-ink text-white shadow-lg transition hover:bg-brand right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]"
    >
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" />
      </svg>
    </button>
  )
}

export default BotonArriba
