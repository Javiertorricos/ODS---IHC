-- Esquema de la base de datos PostgreSQL de la Biblioteca para Estudiantes.
-- La API (postgres.js) lo ejecuta sola al arrancar; no hace falta correrlo a mano.

-- Estudiantes registrados con su correo institucional
CREATE TABLE IF NOT EXISTS usuarios (
  id      SERIAL PRIMARY KEY,
  nombre  TEXT NOT NULL,
  correo  TEXT NOT NULL UNIQUE,              -- siempre en minúsculas, termina en @ucb.edu.bo
  fecha   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Contenido de cada archivo subido (data URL en base64).
-- Se guarda aparte para que la lista de materiales cargue rápido.
CREATE TABLE IF NOT EXISTS archivos (
  id      TEXT PRIMARY KEY,                  -- el mismo id que su material
  nombre  TEXT NOT NULL,
  datos   TEXT NOT NULL
);

-- Material de estudio: dónde va (carrera, semestre, materia, docente), qué es y quién lo subió
CREATE TABLE IF NOT EXISTS materiales (
  id              TEXT PRIMARY KEY REFERENCES archivos(id) ON DELETE CASCADE,
  carrera_id      TEXT NOT NULL CHECK (carrera_id IN ('mecatronica', 'software', 'ia')),
  semestre        INTEGER NOT NULL CHECK (semestre BETWEEN 1 AND 10),
  materia         TEXT NOT NULL,
  docente         TEXT NOT NULL,
  titulo          TEXT NOT NULL,
  tipo            TEXT NOT NULL CHECK (tipo IN ('Resumen', 'Examen', 'Práctica', 'Libro', 'Presentación', 'Otro')),
  descripcion     TEXT NOT NULL,
  archivo_nombre  TEXT NOT NULL,
  archivo_tamano  BIGINT NOT NULL,
  archivo_ext     TEXT NOT NULL,
  fecha           TIMESTAMPTZ NOT NULL,
  autor_nombre    TEXT,
  autor_correo    TEXT REFERENCES usuarios(correo) ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS materiales_fecha_idx ON materiales (fecha DESC);
CREATE INDEX IF NOT EXISTS materiales_ubicacion_idx ON materiales (carrera_id, semestre, materia, docente);
