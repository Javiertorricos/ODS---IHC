import type { Pantalla, Usuario } from '../data/tipos'

type Seccion = 'explorar' | 'buscar' | 'mios'

interface HeaderProps {
  usuario?: Usuario
  pantalla: Pantalla
  onInicio: () => void
  onExplorar: () => void
  onBuscar: () => void
  onMisMateriales: () => void
  onSubir?: () => void // si no se pasa, el boton no se muestra
  onIngresar: () => void
  onSalir: () => void
}

// En que seccion de la navegacion esta cada pantalla (para marcarla como actual)
function seccionDe(pantalla: Pantalla): Seccion | undefined {
  if (pantalla === 'buscar') return 'buscar'
  if (pantalla === 'mios') return 'mios'
  if (['carreras', 'semestres', 'materias', 'docentes', 'material'].includes(pantalla)) return 'explorar'
  return undefined
}

function Header({ usuario, pantalla, onInicio, onExplorar, onBuscar, onMisMateriales, onSubir, onIngresar, onSalir }: HeaderProps) {
  const actual = seccionDe(pantalla)
  // Barra inferior del teléfono: Explorar, Buscar, Subir y Mis materiales (o Ingresar), con icono y texto corto
  const movil: { id: string; texto: string; icono: string; onClick: () => void; activo: boolean }[] = [
    { id: 'explorar', texto: 'Explorar', icono: 'M4 5h5v14H4zM10 5h4v14h-4zM15 6l4 1-3 12-4-1z', onClick: onExplorar, activo: actual === 'explorar' },
    { id: 'buscar', texto: 'Buscar', icono: 'M11 5a6 6 0 1 1 0 12a6 6 0 0 1 0-12zM20 20l-4.5-4.5', onClick: onBuscar, activo: actual === 'buscar' },
    ...(onSubir ? [{ id: 'subir', texto: 'Subir', icono: 'M12 19V6M6 11l6-6 6 6', onClick: onSubir, activo: false }] : []),
    usuario
      ? { id: 'mios', texto: 'Mis materiales', icono: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', onClick: onMisMateriales, activo: actual === 'mios' }
      : { id: 'ingresar', texto: 'Ingresar', icono: 'M10 8l4 4-4 4M14 12H4M15 4h4v16h-4', onClick: onIngresar, activo: false },
  ]
  const enlaces: { id: Seccion; texto: string; onClick: () => void }[] = [
    { id: 'explorar', texto: 'Explorar', onClick: onExplorar },
    { id: 'buscar', texto: 'Buscar', onClick: onBuscar },
    ...(usuario ? [{ id: 'mios' as const, texto: 'Mis materiales', onClick: onMisMateriales }] : []),
  ]

  return (
    <header className="border-b border-line bg-white px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 py-2.5 sm:pb-0 sm:pt-3">
        <button type="button" onClick={onInicio} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left" title="Ir al inicio">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink font-display text-lg font-extrabold text-white" aria-hidden="true">
            B
          </span>
          <span className="sr-only min-w-0 truncate font-display text-lg font-bold tracking-tight text-ink min-[480px]:not-sr-only">
            Biblioteca para Estudiantes
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {usuario ? (
            <>
              <span className="hidden max-w-48 truncate text-sm text-muted md:inline" title={usuario.correo}>{usuario.nombre}</span>
              <button type="button" onClick={onSalir} className="rounded-xl px-3 py-2 text-sm font-semibold text-muted transition hover:bg-slate-100 hover:text-ink">Salir</button>
            </>
          ) : (
            <button type="button" onClick={onIngresar} className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-brand transition hover:bg-brand/10 sm:inline-block">Ingresar</button>
          )}
          {onSubir && (
            <button
              type="button"
              onClick={onSubir}
              className="hidden items-center gap-2 rounded-xl sm:inline-flex bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M10 4v12M4 10h12" />
              </svg>
              <span>Subir material</span>
            </button>
          )}
        </div>
      </div>

      <nav aria-label="Secciones" className="mx-auto mt-2 hidden w-full max-w-6xl sm:block">
        <ul className="-mx-3 -mb-px flex gap-1 overflow-x-auto">
          {enlaces.map((e) => {
            const activo = actual === e.id
            return (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={e.onClick}
                  aria-current={activo ? 'page' : undefined}
                  className={`whitespace-nowrap border-b-[3px] px-3 py-2.5 text-sm font-semibold transition ${activo ? 'border-brand text-ink' : 'border-transparent text-muted hover:text-ink'}`}
                >
                  {e.texto}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Teléfono: menú en una barra inferior delgada para no ocupar la parte de arriba de la pantalla */}
      <nav aria-label="Secciones" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white px-2 pb-[env(safe-area-inset-bottom)] sm:hidden">
        <ul className="flex justify-around">
          {movil.map((m) => (
            <li key={m.id} className="min-w-0 flex-1">
              <button
                type="button"
                onClick={m.onClick}
                aria-current={m.activo ? 'page' : undefined}
                className={`flex min-h-14 w-full flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-semibold ${m.activo ? 'text-brand' : 'text-muted'} ${m.id === 'subir' ? 'text-brand' : ''}`}
              >
                <svg viewBox="0 0 24 24" className={`size-6 ${m.id === 'subir' ? 'rounded-full bg-brand p-1 text-white' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={m.icono} />
                </svg>
                <span className="max-w-full truncate">{m.texto}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
