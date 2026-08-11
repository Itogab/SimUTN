import { Router } from "express";
import { fetchEstadoAcademico, fetchPlanEstudios } from "../sysacad/sysacadClient.js";

export const alumnosRouter = Router();

// Frontera de reshape: acá es donde absorberíamos cualquier diferencia entre
// la forma cruda de SySACAD y lo que el simulador espera, sin tocar el cliente.
alumnosRouter.get("/alumnos/:legajo/estado-academico", async (req, res) => {
  const estado = await fetchEstadoAcademico(req.params.legajo);
  if (!estado) {
    res.status(404).json({ error: "alumno no encontrado" });
    return;
  }

  const materiasCursadas = estado.materias
    .filter((m) => m.estado === "cursada")
    .map((m) => m.materia);
  const materiasAprobadas = estado.materias
    .filter((m) => m.estado === "aprobada")
    .map((m) => m.materia);

  res.json({ legajo: estado.legajo, materiasCursadas, materiasAprobadas });
});

// Plan de estudios de la carrera del alumno, resuelto por SySACAD a partir de su legajo
alumnosRouter.get("/alumnos/:legajo/plan-estudios", async (req, res) => {
  const plan = await fetchPlanEstudios(req.params.legajo);
  if (!plan) {
    res.status(404).json({ error: "alumno no encontrado" });
    return;
  }

  res.json(plan);
});
