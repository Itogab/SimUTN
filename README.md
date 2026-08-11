# SimUTN — Organizador de materias UTN FRD (fork: plan de estudios vía SySACAD)

Este es un fork de SimUTN para prototipar un cambio puntual: el plan de estudios (materias y
correlativas) deja de ser un dato estático de SimUTN y pasa a resolverse a través del mock de
SySACAD, por legajo — igual que el estado académico. Como SySACAD conoce varias carreras, no solo
Sistemas, el plan que corresponde a un legajo depende de la carrera de ese alumno.

Simulador de correlativas para Ingeniería en Sistemas de Información (UTN FRD): un alumno visualiza
qué materias tiene aprobadas, cuáles puede cursar, y planifica el resto de la carrera.

El objetivo a mediano plazo es que este simulador consuma el estado académico real del alumno desde
**SySACAD** (el sistema de gestión de alumnos de la UTN FRD) vía una API de solo lectura. Esa API
todavía no existe — la está diseñando el equipo de SySACAD — así que este repo la mockea mientras
tanto (ver `server/src/mock-sysacad/`).

## Estructura

- **`client/`** — frontend (Vite + TypeScript, sin framework). El tablero de materias, el modelo
  `Materia`/`Alumno`, y el formulario para cargar el estado académico de un alumno por legajo.
- **`server/`** — backend (Express + TypeScript). Expone la API propia de SimUTN (`/api/*`) y, por
  ahora, un mock de SySACAD (`/mock-sysacad/*`) que esa API consulta.

## Correr en desarrollo

Se corren como dos proyectos npm independientes, cada uno en su terminal:

```
cd server && npm install && npm run dev   # http://localhost:3001
cd client && npm install && npm run dev   # http://localhost:5173 (proxea /api al server)
```

Abrí `http://localhost:5173`. No hay tablero por defecto — hay que cargar un legajo primero. Podés
probar con los legajos de prueba `00000` (sin materias), `20213045` (a mitad de carrera) o
`20180012` (a falta de la materia final); los tres pertenecen a la carrera `ISI`.

## Cómo se alimenta el simulador

1. Al cargar un legajo, el cliente pide en paralelo `GET /api/alumnos/:legajo/plan-estudios`
   (materias + correlativas de la carrera de ese alumno) y `GET
   /api/alumnos/:legajo/estado-academico`.
2. Esos endpoints del server llaman a `server/src/sysacad/sysacadClient.ts`, que hoy apunta al mock
   montado en `/mock-sysacad` (mismo proceso, pero por HTTP real — no una llamada en memoria). El
   mock resuelve legajo → carrera → plan (`server/src/mock-sysacad/planes.ts`,
   `PLANES_POR_CARRERA`); por ahora solo está cargada la carrera `ISI` (Ingeniería en Sistemas).
3. Cuando SySACAD publique su API real: cambiar `SYSACAD_BASE_URL` en `server/.env` (ver
   `server/.env.example`) y ajustar el parseo en `sysacadClient.ts` / el reshape en
   `server/src/api/alumnosRouter.ts` si la forma de los datos difiere. El resto del server y todo
   el cliente no deberían necesitar cambios.

