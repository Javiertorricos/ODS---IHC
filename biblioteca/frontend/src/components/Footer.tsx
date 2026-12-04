import { MODO_SIMULADO } from '../services/api'

function Footer() {
  return (
    <footer className="border-t border-line bg-white px-4 pb-24 pt-5 text-center text-sm text-muted sm:pb-5">
      <p>© 2026 Biblioteca para Estudiantes · Proyecto IHC</p>
      {MODO_SIMULADO && (
        <p className="mx-auto mt-1 max-w-2xl text-xs">
          Demostración: la API es simulada y los datos se guardan solo en este navegador. Los materiales de ejemplo son de otro usuario; sube uno propio para probar Editar y Eliminar.
        </p>
      )}
    </footer>
  )
}

export default Footer
