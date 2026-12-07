# Backend — API de la Biblioteca

La API funciona con dos bases de datos, según dónde se ejecute:

| Dónde | Base de datos | Cómo se elige |
|---|---|---|
| Render (publicada) | **PostgreSQL** (`postgres.js`, tablas en `basedatos.sql`) | Existe la variable `DATABASE_URL` |
| Tu computadora | JSON Server 0.17 sobre `db.json` | No existe `DATABASE_URL` |

Las rutas y las reglas son las mismas en los dos casos (archivos grandes, solo el autor edita o elimina, correos únicos), así que el frontend no cambia.

**PostgreSQL:** tablas `usuarios`, `archivos` y `materiales`. `materiales.id` referencia a `archivos.id` (al borrar el archivo se borra el material en cascada) y `materiales.autor_correo` referencia a `usuarios.correo`. Al arrancar con la base vacía se cargan los 19 materiales de ejemplo (`ejemplos.js`; se desactiva con `SEMBRAR_EJEMPLOS=no`).

Probar PostgreSQL en local: `DATABASE_URL=postgresql://usuario:clave@localhost:5432/biblioteca npm start`

```bash
npm install
npm start          # http://localhost:3001
```

Variables: `PORT` (3001), `MAX_MB` (50), `DB_PATH` (`./db.json`). Comprobación: `GET /salud`.

| Verbo | Ruta | Acción |
|---|---|---|
| GET | `/materiales` | Listar |
| POST | `/materiales` | Crear |
| PUT | `/materiales/:id` | Actualizar (solo autor, cabecera `x-usuario`) |
| DELETE | `/materiales/:id` | Eliminar (solo autor) |
| GET / POST / PUT / DELETE | `/archivos/:id` · `/archivos` (POST) | Archivo en base64 |
| GET / POST | `/usuarios` | Buscar (`?correo=`) / registrar |
