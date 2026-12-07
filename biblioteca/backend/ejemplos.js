// Materiales de EJEMPLO para que la base no empiece vacía (los mismos de la demostración).
// Se insertan una sola vez, cuando la tabla de materiales está vacía y SEMBRAR_EJEMPLOS no es "no".
const PDF = 'data:application/pdf;base64,JVBERi0xLjEKMSAwIG9iajw8L1R5cGUvQ2F0YWxvZy9QYWdlcyAyIDAgUj4+ZW5kb2JqCjIgMCBvYmo8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PmVuZG9iagozIDAgb2JqPDwvVHlwZS9QYWdlL1BhcmVudCAyIDAgUi9NZWRpYUJveFswIDAgMzAwIDEyMF0vQ29udGVudHMgNCAwIFIvUmVzb3VyY2VzPDwvRm9udDw8L0YxIDUgMCBSPj4+Pj4+ZW5kb2JqCjQgMCBvYmo8PC9MZW5ndGggNjM+PnN0cmVhbQpCVCAvRjEgMTQgVGYgMjAgNjAgVGQgKEFyY2hpdm8gZGUgZWplbXBsbyAtIEJpYmxpb3RlY2EpIFRqIEVUCmVuZHN0cmVhbQplbmRvYmoKNSAwIG9iajw8L1R5cGUvRm9udC9TdWJ0eXBlL1R5cGUxL0Jhc2VGb250L0hlbHZldGljYT4+ZW5kb2JqCnRyYWlsZXI8PC9Sb290IDEgMCBSPj4KJSVFT0YK'

// [carrera, semestre, materia, docente, título, tipo, descripción]
const EJEMPLOS = [
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Resumen de límites y derivadas', 'Resumen', 'Fórmulas de derivación con un problema resuelto por cada regla.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Examen primer parcial (con solución)', 'Examen', 'Examen de la gestión anterior con la solución paso a paso.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Práctica de límites laterales', 'Práctica', 'Ejercicios de límites laterales y continuidad, ordenados por dificultad.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Tabla de derivadas', 'Resumen', 'Hoja de una página con todas las derivadas básicas y la regla de la cadena.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Examen segundo parcial', 'Examen', 'Examen de aplicaciones de la derivada: máximos, mínimos y razones de cambio.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Diapositivas: regla de L\'Hôpital', 'Presentación', 'Presentación de clase con ejemplos de indeterminaciones.'],
  ['software', 1, 'Cálculo I', 'Carlos Mendoza', 'Práctica de optimización', 'Práctica', 'Problemas de optimización con su planteamiento y respuesta.'],
  ['software', 1, 'Cálculo I', 'Ana Gutiérrez', 'Resumen de integrales indefinidas', 'Resumen', 'Métodos de integración por sustitución y por partes.'],
  ['software', 1, 'Cálculo I', 'Miguel Torrez', 'Examen final de la gestión pasada', 'Examen', 'Examen final con los temas de todo el semestre.'],
  ['software', 1, 'Cálculo I', 'Sofía Paredes', 'Práctica de continuidad', 'Práctica', 'Ejercicios de continuidad y teorema del valor intermedio.'],
  ['software', 1, 'Álgebra Lineal', 'Patricia Vargas', 'Resumen de matrices y determinantes', 'Resumen', 'Operaciones con matrices, propiedades del determinante y la regla de Cramer.'],
  ['software', 1, 'Álgebra Lineal', 'Patricia Vargas', 'Práctica de sistemas de ecuaciones', 'Práctica', 'Sistemas resueltos con Gauss y Gauss-Jordan.'],
  ['software', 1, 'Introducción a la Programación', 'Luis Quiroga', 'Guía de Python para principiantes', 'Libro', 'Variables, condicionales, ciclos y funciones con ejemplos cortos.'],
  ['software', 1, 'Introducción a la Programación', 'Luis Quiroga', 'Examen de ciclos y funciones', 'Examen', 'Examen práctico con ejercicios de ciclos for y while.'],
  ['software', 1, 'Física I y Laboratorio', 'Roberto Saavedra', 'Informe de laboratorio: caída libre', 'Práctica', 'Informe modelo con tabla de datos, gráfica y cálculo de errores.'],
  ['software', 2, 'Bases de Datos I', 'Mariela Rojas', 'Resumen de normalización', 'Resumen', 'Primera, segunda y tercera forma normal con un ejemplo completo.'],
  ['software', 2, 'Programación I', 'Luis Quiroga', 'Práctica de arreglos', 'Práctica', 'Ejercicios de recorrido, búsqueda y ordenamiento de arreglos.'],
  ['mecatronica', 2, 'Cálculo I', 'Ana Rojas', 'Guía de práctica de integrales', 'Práctica', 'Ejercicios de integrales ordenados por dificultad.'],
  ['ia', 1, 'Pensamiento Crítico', 'Jorge Ibáñez', 'Resumen de falacias', 'Resumen', 'Las falacias más comunes con un ejemplo de cada una.'],
]

module.exports = { PDF, EJEMPLOS }
