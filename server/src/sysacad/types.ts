/*

Esta parte implementa los types de los datos que se reciben deL SySacad
Es una forma provisional porque el contrato real de SySACAD todavía no está diseñado
es lo único que el modelo de datos actual conoce; cuando SySACAD defina
códigos de materia propios, este archivo y el sysacadClient.ts son los
únicos lugares que deberían cambiar.


*/

//Union type de estado de materia
export type SysacadEstadoMateria = "cursada" | "aprobada";


//interfaz que representa el estado de una materia según lo que devuelve SySACAD
export interface SysacadMateriaEstado {
  materia: string;
  estado: SysacadEstadoMateria;
  fecha: string;
}

//interfaz que representa el estado académico de un alumno
export interface SysacadEstadoAcademico {
  legajo: string;
  materias: SysacadMateriaEstado[];
}

//Union type de año
export type SysacadAnio = 1 | 2 | 3 | 4 | 5;

//interfaz que representa el plan de estudios de la carrera de un alumno, según lo que
//devolvería SySACAD para su legajo (resuelve legajo -> carrera -> plan internamente)
export interface SysacadPlanEstudios {
  materias: Record<SysacadAnio, string[]>;
  correlativas: Record<string, [string[], string[]]>;
}
