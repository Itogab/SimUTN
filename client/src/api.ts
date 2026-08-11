export interface PlanResponse {
  //materias nos da las materias por año
  materias: Record<number, string[]>;
  //correlativas nos da las correlativas por materia
  correlativas: Record<string, [string[], string[]]>;
}

// El plan de estudios depende de la carrera del alumno, que el server resuelve a partir
// del legajo (vía SySACAD). null significa "legajo no encontrado" (404), no un error de red.
export async function fetchPlanEstudios(legajo: string): Promise<PlanResponse | null>
{
  const res = await fetch(`/api/alumnos/${encodeURIComponent(legajo)}/plan-estudios`);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`No se pudo obtener el plan de estudios (${res.status})`);
  }
  return res.json();
}

export interface EstadoAcademicoResponse 
{
  legajo: string;
  materiasCursadas: string[];
  materiasAprobadas: string[];
}

// null significa "legajo no encontrado" (404), no un error de red
export async function fetchEstadoAcademico(legajo: string): Promise<EstadoAcademicoResponse | null> 
{
  const res = await fetch(`/api/alumnos/${encodeURIComponent(legajo)}/estado-academico`);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`No se pudo consultar SySACAD (${res.status})`);
  }
  return res.json();
}
