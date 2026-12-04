# 7. Correcciones generales de la ingeniera (04/12/2026)

La ingeniera envió observaciones de los cuatro proyectos de la clase como **correcciones generales**. Se revisó cada una contra la Biblioteca.

| Observación (proyecto donde salió) | Estado en la Biblioteca | Dónde |
|---|---|---|
| Botones para retroceder (Biblioteca) | ✅ Botón "Volver a…" en el teléfono + migas de pan + botón atrás del navegador | `BotonVolver.tsx`, `Breadcrumb.tsx`, `App.tsx` |
| Paginación (Biblioteca) | ✅ 9 por página en computadora, 5 en el teléfono | `Paginacion.tsx`, `usePaginacion.ts` |
| Búsqueda por nombre (Biblioteca) | ✅ Buscar general, buscador por semestre y buscador de docentes por nombre | `Buscar.tsx`, `ListaMaterias.tsx`, `ListaDocentes.tsx` |
| Desbordamiento de componentes (Biblioteca) | ✅ Corregido el inicio en celulares; probado a 320, 360 y 412 px sin desborde | `Lobby.tsx`, `index.css` |
| Botón para volver arriba (Biblioteca, Kilo Cero) | ✅ Botón flotante "Ir arriba" | `BotonArriba.tsx` |
| Borrado de datos (Biblioteca) | ✅ Confirmación + **Deshacer** durante 10 s; los datos de la versión anterior se conservan | `useMateriales.ts`, `materialService.ts`, `apiSimulada.ts` |
| Administrador en web (EcoReport) | ➖ No aplica: cada material lo administra su autor (editar y eliminar), y la API lo controla | `backend/server.js` |
| Demasiados logos (EcoReport) | ✅ Un solo logo ("B") en la cabecera | `Header.tsx` |
| Jerarquía de textos (EcoReport) | ✅ Un `h1` por pantalla (`Titulo`), `h2` en tarjetas, tamaños fijos | `Titulo.tsx`, `MaterialCard.tsx` |
| Coherencia en los estilos (EcoReport) | ✅ Paleta única en `index.css`, mismos botones, tarjetas y campos | `index.css`, `campos.ts` |
| Redirigir al salir de la sesión (EcoReport) | ✅ Al salir siempre vuelve a Explorar con el aviso "Cerraste sesión" | `App.tsx` (`cerrarSesion`) |
| Coherencia entre iconos (EcoReport) | ✅ Un solo estilo de icono (trazo de 2 px) para descargar, editar, eliminar y el menú | `MaterialCard.tsx`, `Header.tsx` |
| Feedback al realizar operaciones (EcoReport) | ✅ Cargando, guardando, avisos de éxito, errores con Reintentar | `Aviso.tsx`, `MensajeError.tsx` |
| Buscadores (Kilo Cero, Priorizador) | ✅ Ver "Búsqueda por nombre" | — |
| Filtros en la lista (Kilo Cero) | ✅ Carrera, tipo de material y orden | `Buscar.tsx`, `FiltroTipos.tsx` |
| Botones más pequeños / solo iconos (Kilo Cero, Priorizador) | ✅ En el teléfono los botones de las tarjetas son solo iconos (con nombre para lectores de pantalla); en computadora, icono + texto | `MaterialCard.tsx` |
| Botones del listado propio (Kilo Cero) | ✅ "Mis materiales" usa las mismas tarjetas compactas | `MisMateriales.tsx` |
| Menú en el teléfono que no ocupe espacio (Priorizador) | ✅ El menú pasa a una barra inferior delgada (Explorar, Buscar, Subir, Mis materiales); arriba solo queda el logo | `Header.tsx` |
| Mensajes que desaparecen solos (Priorizador) | ✅ Avisos de 5 s (10 s con Deshacer) con barra de tiempo; se pueden cerrar antes. Los errores de formulario se quedan hasta corregirlos | `Aviso.tsx` |
