import { useEffect, useState } from 'react'

// Mensaje de carga. Si tarda, explica por qué: la API gratuita de Render se apaga sin uso
// y tarda hasta un minuto en volver a encenderse.
export default function Cargando({ texto }: { texto: string }) {
  const [lento, setLento] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLento(true), 4000)
    return () => clearTimeout(t)
  }, [])
  return (
    <div role="status" className="text-muted">
      <p>{texto}</p>
      {lento && <p className="mt-2 text-sm">El servidor se está encendiendo. La primera carga puede tardar hasta un minuto.</p>}
    </div>
  )
}
