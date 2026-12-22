export const idiomas = ["es", "en"] as const;
export type Idioma = (typeof idiomas)[number];

// Rutas traducidas: la misma clave lleva a la página equivalente en cada idioma.
const RUTAS = {
  inicio: { es: "/", en: "/en/" },
  proyectos: { es: "/proyectos/", en: "/en/projects/" },
  cv: { es: "/cv/", en: "/en/cv/" },
  contacto: { es: "/contacto/", en: "/en/contact/" },
} as const;
export type ClaveRuta = keyof typeof RUTAS;

export function ruta(idioma: Idioma, clave: ClaveRuta, slug?: string): string {
  const base = RUTAS[clave][idioma];
  return slug ? `${base}${slug}/` : base;
}

export const sitio = {
  nombre: "Vicente Priego Avilés",
  github: "https://github.com/vicente-priego-aviles",
  javacadabra: { es: "https://java-cadabra.github.io/", en: "https://java-cadabra.github.io/en/" },
  correo: "vicente.priego.aviles@gmail.com",
  // Hueco preparado: se muestra solo cuando tenga valor.
  linkedin: null as string | null,
};

export const textos = {
  es: {
    titular: "Analista programador y arquitecto de software · Java, Spring Boot, Camunda 8, Vaadin",
    descripcion:
      "Web personal de Vicente Priego Avilés: analista programador y arquitecto de software en Madrid. Java, Spring Boot, Camunda 8 y Vaadin.",
    saltar: "Saltar al contenido",
    nav: { inicio: "Inicio", proyectos: "Proyectos", cv: "CV", contacto: "Contacto" },
    otroIdioma: "English",
    otroIdiomaAria: "Read this page in English",
    tema: "Cambiar entre tema claro y oscuro",
    hola: "Hola, soy Vicente",
    retrato: "Retrato ilustrado de Vicente",
    ventana: "Ventana de editor con Vicente.java: Vicente Priego, analista programador y arquitecto, con Java desde 2001. Spring Boot, Camunda 8 y Vaadin.",
    presentacion: [
      "Soy analista programador y arquitecto de software en Mercedes-Benz, en Madrid. Programo en Java desde 2001 y me dedico a ello profesionalmente desde 2015: microservicios con Spring Boot, DDD y arquitectura hexagonal.",
      "Me interesan especialmente la orquestación de procesos con Camunda 8 y BPMN, las aplicaciones con Vaadin y el desarrollo asistido por IA. Lo que voy aprendiendo lo cuento en JavaCadabra.",
    ],
    destacados: "Proyectos destacados",
    todos: "Ver todos los proyectos",
    areas: {
      ia: "IA y desarrollo asistido",
      camunda: "Camunda 8 y BPMN",
      spring: "Spring Boot y Vaadin",
      divulgacion: "Cursos y blog",
      personal: "Personal",
    },
    proyectosDescripcion:
      "Proyectos de Vicente Priego Avilés: microservicios con Spring Boot, procesos con Camunda 8 y BPMN, Vaadin y herramientas para agentes de IA.",
    anterior: "Anterior",
    siguiente: "Siguiente",
    otrosProyectos: "Otros proyectos",
    compartirFicha: "de Vicente Priego Avilés",
    proyectosTitulo: "Proyectos",
    proyectosIntro:
      "Proyectos propios en GitHub, agrupados por tema. Cada ficha resume qué es, con qué está hecho y dónde verlo.",
    verRepo: "Código en GitHub",
    volver: "Volver a proyectos",
    javacadabra: {
      lema: "Un poco de magia para Java, sin trucos.",
      texto: "Cursos prácticos, artículos y herramientas abiertas para desarrollar en Java.",
      enlace: "Ir a JavaCadabra",
      secciones: [
        { icono: "cursos", titulo: "Cursos", texto: "Java, JUnit, Lombok, ArchUnit, LikeC4, Git y BPMN, entre otros.", href: "https://java-cadabra.github.io/cursos/" },
        { icono: "blog", titulo: "Blog", texto: "Artículos sobre arquitectura, Java y sus herramientas.", href: "https://java-cadabra.github.io/blog/" },
        { icono: "palmera", titulo: "Agent Paradise", texto: "Skills para agentes de IA, medidas con evaluaciones a ciegas.", href: "https://github.com/agent-paradise" },
      ],
    },
    cvTitulo: "Currículum",
    cvDescargar: "Descargar en PDF",
    cvMarcas: "Los logotipos son marcas de sus respectivas empresas y solo identifican dónde he trabajado.",
    contactoDescripcion: "Cómo contactar con Vicente Priego Avilés, analista programador y arquitecto de software en Madrid: correo, GitHub y JavaCadabra.",
    contactoTitulo: "Contacto",
    contactoIntro: "Escríbeme si quieres hablar de Java, de Camunda 8 o de alguno de mis proyectos, en español o en inglés.",
    contactoIssues: "¿Has encontrado un error en un proyecto? Mejor abre una issue en mi repositorio: así lo ve todo el mundo.",
    contactoCopiar: "Copiar correo",
    contactoCopiado: "Copiado",
    contactoNoCopiado: "No se ha podido copiar",
    compartir: "Vicente Priego Avilés, analista programador y arquitecto de software, junto a una ventana de editor con Vicente.java",
    pie: {
      licencia: "Código bajo licencia MIT; textos y CV, todos los derechos reservados.",
      tipografias: "Tipografías",
      y: "y",
      diagramas: "Diagramas con",
    },
    noEncontrada: "Página no encontrada",
    noEncontradaTexto: "Esta página no existe o ha cambiado de sitio.",
  },
  en: {
    titular: "Software developer & architect · Java, Spring Boot, Camunda 8, Vaadin",
    descripcion:
      "Personal website of Vicente Priego Avilés: software developer and architect in Madrid. Java, Spring Boot, Camunda 8 and Vaadin.",
    saltar: "Skip to content",
    nav: { inicio: "Home", proyectos: "Projects", cv: "CV", contacto: "Contact" },
    otroIdioma: "Español",
    otroIdiomaAria: "Leer esta página en español",
    tema: "Switch between light and dark theme",
    hola: "Hi, I'm Vicente",
    retrato: "Illustrated portrait of Vicente",
    ventana: "Editor window with Vicente.java: Vicente Priego, software developer and architect, using Java since 2001. Spring Boot, Camunda 8 and Vaadin.",
    presentacion: [
      "I'm a software developer and architect at Mercedes-Benz, in Madrid. I've been coding in Java since 2001, and professionally since 2015: microservices with Spring Boot, DDD and hexagonal architecture.",
      "I'm especially into process orchestration with Camunda 8 and BPMN, Vaadin applications and AI-assisted development. I write about what I learn on JavaCadabra (in Spanish).",
    ],
    destacados: "Featured projects",
    todos: "See all projects",
    areas: {
      ia: "AI and assisted development",
      camunda: "Camunda 8 and BPMN",
      spring: "Spring Boot and Vaadin",
      divulgacion: "Courses and blog",
      personal: "Personal",
    },
    proyectosDescripcion:
      "Projects by Vicente Priego Avilés: Spring Boot microservices, Camunda 8 and BPMN processes, Vaadin, and tools for AI agents.",
    anterior: "Previous",
    siguiente: "Next",
    otrosProyectos: "Other projects",
    compartirFicha: "by Vicente Priego Avilés",
    proyectosTitulo: "Projects",
    proyectosIntro:
      "My own projects on GitHub, grouped by topic. Each page sums up what it is, what it's built with and where to see it.",
    verRepo: "Code on GitHub",
    volver: "Back to projects",
    javacadabra: {
      lema: "A bit of magic for Java, with no tricks.",
      texto: "Hands-on courses, articles and open tools for Java developers.",
      enlace: "Go to JavaCadabra",
      secciones: [
        { icono: "cursos", titulo: "Courses (in Spanish)", texto: "Java, JUnit, Lombok, ArchUnit, LikeC4, Git and BPMN, among others.", href: "https://java-cadabra.github.io/cursos/" },
        { icono: "blog", titulo: "Blog (in Spanish)", texto: "Articles about architecture, Java and the tools around it.", href: "https://java-cadabra.github.io/blog/" },
        { icono: "palmera", titulo: "Agent Paradise", texto: "Skills for AI coding agents, measured with blind evals.", href: "https://github.com/agent-paradise" },
      ],
    },
    cvTitulo: "Résumé",
    cvDescargar: "Download as PDF",
    cvMarcas: "Logos are trademarks of their respective companies and only identify where I have worked.",
    contactoDescripcion: "How to contact Vicente Priego Avilés, software developer and architect in Madrid: email, GitHub and JavaCadabra.",
    contactoTitulo: "Contact",
    contactoIntro: "Write to me if you want to talk about Java, Camunda 8 or any of my projects, in Spanish or English.",
    contactoIssues: "Found a bug in a project? Please open an issue in my repository, so everyone can see it.",
    contactoCopiar: "Copy email",
    contactoCopiado: "Copied",
    contactoNoCopiado: "Could not copy",
    compartir: "Vicente Priego Avilés, software developer and architect, next to an editor window with Vicente.java",
    pie: {
      licencia: "Code under the MIT licence; texts and CV, all rights reserved.",
      tipografias: "Typefaces",
      y: "and",
      diagramas: "Diagrams use",
    },
    noEncontrada: "Page not found",
    noEncontradaTexto: "This page doesn't exist or has moved.",
  },
} as const;
