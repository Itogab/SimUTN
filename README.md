# SimUTN — Organizador de materias UTN FRD 
Simulador Académico para Ingeniería en Sistemas de Información (UTN FRD): un alumno visualiza
qué materias tiene aprobadas, cuáles puede cursar, y planifica el resto de la carrera.

El objetivo a mediano plazo es que este simulador consuma el estado académico real del alumno desde
**SySACAD** (el sistema de gestión de alumnos de la UTN FRD) vía una API de solo lectura. Como aun esa API esta en proceso de desarrollo, esta aplicación simplemente la mockea (ver `server/src/mock-sysacad/`).

## Estructura

- **`client/`** frontend (Vite + TypeScript, vanilla). El tablero de materias, el modelo
  `Materia`/`Alumno`, y el formulario para cargar el estado académico de un alumno por legajo.
- **`server/`** backend (Express + TypeScript). Expone la API propia de SimUTN (`/api/*`) y, por
  ahora, un mock de SySACAD (`/mock-sysacad/*`) que esa API consulta.

## Cómo correr la App

Se corren como dos proyectos npm independientes, cada uno en su terminal:

```
cd server && npm install && npm run dev   # http://localhost:3001
cd client && npm install && npm run dev   # http://localhost:5173 (proxea /api al server)
```

Abrí `http://localhost:5173`. No hay tablero por defecto, hay que cargar un legajo primero. Podés
probar con los legajos de prueba `00000` (sin materias), `20213045` (a mitad de carrera) o
`20180012` (a falta de la materia final); los tres pertenecen a la carrera `ISI`.

## Cómo se alimenta el simulador

1. Al cargar un legajo, el cliente pide en paralelo `GET /api/alumnos/:legajo/plan-estudios`
   (materias + correlativas de la carrera de ese alumno) y `GET
   /api/alumnos/:legajo/estado-academico`.
2. Esos endpoints del server llaman a `server/src/sysacad/sysacadClient.ts`, que hoy apunta al mock
   montado en `/mock-sysacad`. El
   mock resuelve legajo -> carrera -> plan (`server/src/mock-sysacad/planes.ts`,
   `PLANES_POR_CARRERA`). Por ahora solo está cargada la carrera `ISI` (Ingeniería en Sistemas).
3. Cuando SySACAD publique su API real, se tendrá que cambiar `SYSACAD_BASE_URL` en `server/.env` (ver
   `server/.env.example`) y ajustar el parseo en `sysacadClient.ts` y
   `server/src/api/alumnosRouter.ts` si la forma de los datos es distinta, o adaptar. El resto no debería precisar cambios

