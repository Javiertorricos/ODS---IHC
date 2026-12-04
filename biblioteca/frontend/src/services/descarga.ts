import type { Material } from '../data/tipos'
import { obtenerArchivo } from './materialService'

type Descargas = { save: (p: { filename: string; data: Blob }) => Promise<unknown> }
type Visor = { use?: (nombre: string) => Promise<Descargas | null> }

export async function descargarMaterial(material: Material): Promise<void> {
  const blob = await obtenerArchivo(material.id)

  // Dentro del visor de artifacts de Claude los enlaces de descarga no funcionan: se usa su capacidad "downloads"
  const visor = (window as unknown as { claude?: Visor }).claude
  const descargas = visor?.use ? await visor.use('downloads') : null
  if (descargas) {
    try {
      await descargas.save({ filename: material.archivoNombre, data: blob })
    } catch (e) {
      const codigo = (e as { code?: string }).code
      if (codigo === 'declined') return
      if (codigo === 'rejected_extension') throw new Error('Este formato no se puede descargar en la demostración. Los PDF sí.', { cause: e })
      throw new Error('No se pudo descargar el archivo.', { cause: e })
    }
    return
  }

  // En el navegador normal (local o Netlify): enlace de descarga
  const url = URL.createObjectURL(blob)
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = material.archivoNombre
  document.body.appendChild(enlace)
  enlace.click()
  enlace.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
