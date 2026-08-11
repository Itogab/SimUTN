/*
Planes de estudio que en la realidad viviría SySACAD (una carrera puede tener su propio plan
de materias y correlativas). Por ahora solo está cargada Ingeniería en Sistemas de Información
(código "ISI"), pero el mapa está pensado para sumar otras carreras a futuro sin tocar la forma
del dato.
*/

//Union type de año
export type Anio = 1 | 2 | 3 | 4 | 5;

//Record es un tipo de objeto que tiene como claves los años y como valores un array de strings (materias)
export type Materias = Record<Anio, string[]>;

// Aca record toma como claves los nombres de las materias y como valores el array de correlativas aprobadas y cursadas
// que a su vez, son arrays de strings de los nombres de las materias
export type Correlativas = Record<string, [string[], string[]]>;

export interface PlanEstudios {
  materias: Materias;
  correlativas: Correlativas;
}

//Codigos de carrera que conoce el mock, hoy por hoy solo tenemos sistemas, pero se podría
//ampliar a más carreras
export type CarreraCodigo = "ISI";


//Aca estamos simulando la BD de planes de estudio que en la realidad viviría en la BD del SySACAD,
//No conocemos como guarda la BD del SySACAD los planes de estudio, pero para el simulador alcanza con que tengamos un mapa de carrera -> plan de estudios.

/*
Si se quiere hacer bien, esta parte en realidad tendría que tener su conexión a la BD de SySACAD
*/

const MATERIAS_ISI: Materias = {
  1: [
    "Análisis Matemático 1",
    "Álgebra y Geometría Analítica",
    "Física 1",
    "Inglés 1",
    "Lógica y Estructuras Discretas",
    "Algoritmos y Estructuras de Datos",
    "Arquitectura de Computadoras",
    "Sistemas y Procesos de Negocio",
  ],
  2: [
    "Análisis Matemático 2",
    "Física 2",
    "Ingeniería y Sociedad",
    "Inglés 2",
    "Sintaxis y Semántica de los Lenguajes",
    "Paradigmas de Programación",
    "Sistemas Operativos",
    "Análisis de Sistemas de Información [integradora]",
  ],
  3: [
    "Probabilidades y Estadísticas",
    "Economía",
    "Bases de Datos",
    "Desarrollo de Software",
    "Comunicación de Datos",
    "Análisis Numérico",
    "Diseño de Sistemas de Información [integradora]",
    "Seguridad Informatica (E)",
    "Sistemas de Gestion Integral (E)",
  ],
  4: [
    "Legislación",
    "Ingeniería y Calidad de Software",
    "Redes de Datos",
    "Investigación Operativa",
    "Simulación",
    "Tecnologías para la Automatización",
    "Administración de Sistemas de Información [integradora]",
    "Pensamiento Computacional y Programacion (E)",
    "Administracion de Bases de Datos (E)",
    "Acustica Fisica (E)",
    "Lenguajes, Computabilidad y Aplicaciones (E)",
  ],
  5: [
    "Inteligencia Artificial",
    "Ciencia de Datos",
    "Sistemas de Gestión",
    "Gestión Gerencial",
    "Seguridad en los Sistemas de Información",
    "Proyecto Final [integradora]",
  ],
};

const CORRELATIVAS_ISI: Correlativas = {
  "Análisis Matemático 1": [[], []],
  "Álgebra y Geometría Analítica": [[], []],
  "Física 1": [[], []],
  "Inglés 1": [[], []],
  "Lógica y Estructuras Discretas": [[], []],
  "Algoritmos y Estructuras de Datos": [[], []],
  "Arquitectura de Computadoras": [[], []],
  "Sistemas y Procesos de Negocio": [[], []],

  "Análisis Matemático 2": [["Análisis Matemático 1", "Álgebra y Geometría Analítica"], []],
  "Física 2": [["Análisis Matemático 1", "Física 1"], []],
  "Ingeniería y Sociedad": [[], []],
  "Inglés 2": [["Inglés 1"], []],
  "Sintaxis y Semántica de los Lenguajes": [
    ["Lógica y Estructuras Discretas", "Algoritmos y Estructuras de Datos"],
    [],
  ],
  "Paradigmas de Programación": [
    ["Lógica y Estructuras Discretas", "Algoritmos y Estructuras de Datos"],
    [],
  ],
  "Sistemas Operativos": [["Arquitectura de Computadoras"], []],
  "Análisis de Sistemas de Información [integradora]": [
    ["Algoritmos y Estructuras de Datos", "Sistemas y Procesos de Negocio"],
    [],
  ],

  "Probabilidades y Estadísticas": [
    ["Análisis Matemático 1", "Álgebra y Geometría Analítica"],
    [],
  ],
  Economía: [[], ["Análisis Matemático 1", "Álgebra y Geometría Analítica"]],
  "Bases de Datos": [
    ["Sintaxis y Semántica de los Lenguajes", "Análisis de Sistemas de Información [integradora]"],
    ["Lógica y Estructuras Discretas", "Algoritmos y Estructuras de Datos"],
  ],
  "Desarrollo de Software": [
    ["Paradigmas de Programación", "Análisis de Sistemas de Información [integradora]"],
    ["Lógica y Estructuras Discretas", "Algoritmos y Estructuras de Datos"],
  ],
  "Comunicación de Datos": [[], ["Física 1", "Arquitectura de Computadoras"]],
  "Análisis Numérico": [
    ["Análisis Matemático 2"],
    ["Análisis Matemático 1", "Álgebra y Geometría Analítica"],
  ],
  "Diseño de Sistemas de Información [integradora]": [
    ["Paradigmas de Programación", "Análisis de Sistemas de Información [integradora]"],
    ["Inglés 1", "Algoritmos y Estructuras de Datos", "Sistemas y Procesos de Negocio"],
  ],

  // Electivas
  "Seguridad Informatica (E)": [[], []],
  "Sistemas de Gestion Integral (E)": [[], []],
  "Pensamiento Computacional y Programacion (E)": [
    ["Diseño de Sistemas de Información [integradora]"],
    [],
  ],
  "Administracion de Bases de Datos (E)": [[], []],
  "Acustica Fisica (E)": [[], ["Física 1", "Análisis Numérico"]],
  "Lenguajes, Computabilidad y Aplicaciones (E)": [[], []],

  Legislación: [["Ingeniería y Sociedad"], []],
  "Ingeniería y Calidad de Software": [
    ["Bases de Datos", "Desarrollo de Software", "Diseño de Sistemas de Información [integradora]"],
    ["Sintaxis y Semántica de los Lenguajes", "Paradigmas de Programación"],
  ],
  "Redes de Datos": [["Sistemas Operativos", "Comunicación de Datos"], []],
  "Investigación Operativa": [["Probabilidades y Estadísticas", "Análisis Numérico"], []],
  Simulación: [["Probabilidades y Estadísticas"], ["Análisis Matemático 2"]],
  "Tecnologías para la Automatización": [
    ["Física 2", "Análisis Numérico"],
    ["Análisis Matemático 2"],
  ],
  "Administración de Sistemas de Información [integradora]": [
    ["Economía", "Diseño de Sistemas de Información [integradora]"],
    ["Análisis de Sistemas de Información [integradora]"],
  ],

  "Inteligencia Artificial": [
    ["Simulación"],
    ["Probabilidades y Estadísticas", "Análisis Numérico"],
  ],
  "Ciencia de Datos": [["Simulación"], ["Probabilidades y Estadísticas", "Bases de Datos"]],
  "Sistemas de Gestión": [
    ["Economía", "Investigación Operativa"],
    ["Diseño de Sistemas de Información [integradora]"],
  ],
  "Gestión Gerencial": [
    ["Legislación", "Administración de Sistemas de Información [integradora]"],
    ["Economía"],
  ],
  "Seguridad en los Sistemas de Información": [
    ["Redes de Datos", "Administración de Sistemas de Información [integradora]"],
    ["Desarrollo de Software", "Comunicación de Datos"],
  ],

  "Proyecto Final [integradora]": [
    [
      "Legislación",
      "Ingeniería y Calidad de Software",
      "Redes de Datos",
      "Investigación Operativa",
      "Simulación",
      "Tecnologías para la Automatización",
      "Administración de Sistemas de Información [integradora]",
      "Diseño de Sistemas de Información [integradora]",
      "Inteligencia Artificial",
      "Ciencia de Datos",
      "Sistemas de Gestión",
      "Gestión Gerencial",
      "Seguridad en los Sistemas de Información",
    ],
    [],
  ],
};

//Esto es SUPER SUPER SUPER escalable, si se quiere agregar una nueva carrera, simplemente
// es una cuesiton de agregar una nueva entrada aca:
export const PLANES_POR_CARRERA: Record<CarreraCodigo, PlanEstudios> = {
  ISI: {
    materias: MATERIAS_ISI,
    correlativas: CORRELATIVAS_ISI,
  },
};
