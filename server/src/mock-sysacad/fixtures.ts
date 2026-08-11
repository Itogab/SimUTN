//fixture.ts hace de mock de la API de SySACAD, para poder desarrollar sin depender de la API real
import { PLANES_POR_CARRERA, type CarreraCodigo, type PlanEstudios } from "./planes.js";
import type { SysacadEstadoAcademico, SysacadMateriaEstado } from "../sysacad/types.js";

//Interfaz que representa un alumno de prueba
interface FixtureAlumno
{
  legajo: string;
  nombre: string;
  carrera: CarreraCodigo;
  aprobadas: string[];
  cursadas: string[];
}

/*
 Valida que un alumno de prueba sea alcanzable respetando correlativas
 (evita que una fixture quede en un estado imposible por error manual).
*/

//construirEstado toma un FixtureAlumno y devuelve un SysacadEstadoAcademico,
// validando que las materias cursadas/aprobadas respeten las correlativas del plan de su carrera
function construirEstado({ legajo, carrera, aprobadas, cursadas }: FixtureAlumno): SysacadEstadoAcademico
{
  const plan = PLANES_POR_CARRERA[carrera];
  const todasLasMaterias = new Set(Object.values(plan.materias).flat());

  const aprobadasSet = new Set<string>(aprobadas);
  const cursadasOAprobadas = new Set<string>([...cursadas, ...aprobadas]);

  for (const materia of [...aprobadas, ...cursadas]) {
    if (!todasLasMaterias.has(materia)) {
      throw new Error(`Fixture ${legajo}: "${materia}" no es una materia del plan de ${carrera}`);
    }
    const [paraCursar, paraAprobar] = plan.correlativas[materia];
    const faltaCursar = paraCursar.filter((m) => !cursadasOAprobadas.has(m));
    const faltaAprobar = paraAprobar.filter((m) => !aprobadasSet.has(m));
    if (faltaCursar.length > 0 || faltaAprobar.length > 0) {
      throw new Error(
        `Fixture ${legajo}: "${materia}" no cumple correlativas (faltan cursar: ${faltaCursar.join(", ") || "-"}; faltan aprobar: ${faltaAprobar.join(", ") || "-"})`,
      );
    }
  }

  const materias: SysacadMateriaEstado[] = [
    ...aprobadas.map((materia): SysacadMateriaEstado => ({ materia, estado: "aprobada", fecha: "2024-07-15" })),
    ...cursadas.map((materia): SysacadMateriaEstado => ({ materia, estado: "cursada", fecha: "2025-11-20" })),
  ];

  return { legajo, materias };
}

const PLAN_ISI = PLANES_POR_CARRERA.ISI;
const ANIO_1 = PLAN_ISI.materias[1];
const ANIO_2 = PLAN_ISI.materias[2];

//Fixtures de alumnos de prueba
const FIXTURES: FixtureAlumno[] = [
  {
    legajo: "00000",
    nombre: "Alumno Cero",
    carrera: "ISI",
    aprobadas: [],
    cursadas: [],
  },
  {
    legajo: "20213045",
    nombre: "Alumno Promedio",
    carrera: "ISI",
    aprobadas: [...ANIO_1, ...ANIO_2],
    cursadas: ["Probabilidades y Estadísticas", "Bases de Datos", "Comunicación de Datos"],
  },
  {
    legajo: "20180012",
    nombre: "Alumno Avanzado",
    carrera: "ISI",
    aprobadas: Object.values(PLAN_ISI.materias)
      .flat()
      .filter((materia) => materia !== "Proyecto Final [integradora]"),
    cursadas: [],
  },
];

//Devuelve un array de objetos alumnos, con legajo, nombre y carrera, basandose en el fixture de prueba
//En la implementación de la api real, esto tendría que devolver un array de objetos alumnos basandose en la base de datos real
export const ALUMNOS_MOCK = FIXTURES.map(({ legajo, nombre, carrera }) => ({ legajo, nombre, carrera }));

//Devuelve un objeto que mapea legajos a estados academicos, construido a partir de los fixtures
//De esa manera, un legajo tiene asignado un estado academico particular
export const ESTADOS_ACADEMICOS_MOCK: Record<string, SysacadEstadoAcademico> = Object.fromEntries(
  FIXTURES.map((fixture) => [fixture.legajo, construirEstado(fixture)]),
);

//Resuelve legajo -> carrera del alumno -> plan de estudios de esa carrera.
//Esto es lo que en la API real haría SySACAD: dado un legajo, sabe a qué carrera pertenece
//y devuelve el plan correspondiente (no necesariamente el mismo para todos los alumnos).
export function obtenerPlanPorLegajo(legajo: string): PlanEstudios | undefined
{
  const fixture = FIXTURES.find((f) => f.legajo === legajo);
  return fixture ? PLANES_POR_CARRERA[fixture.carrera] : undefined;
}
