/**
 * projects-data.js
 * Datos técnicos de experiencia y proyectos alineados 100% con el CV
 * de Jesús Francisco Gutiérrez Villa.
 */

const PROJECTS_DATA = [
  {
    id: "mach-contadores",
    title: "MACH Contadores",
    categoryLabel: "Experiencia • Proyecto Privado",
    badgeType: "production",
    tagline:
      "Proyecto privado para un despacho contable: herramientas de contabilidad.",
    image: "images/mach-contadores.png",
    liveUrl: null,
    statusBadge: "2024 – 2025",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Expedientes",
        desc: "Gestión centralizada de expedientes y datos de contribuyentes.",
      },
      {
        label: "Facturación",
        desc: "Módulo de cédulas de facturación y seguimiento administrativo.",
      },
      {
        label: "Auditoría",
        desc: "Bitácora de auditoría para registro de movimientos del despacho.",
      },
      {
        label: "Base de Datos",
        desc: "Persistencia relacional en MySQL conectada a backend en PHP.",
      },
    ],
    challenge:
      "El despacho necesitaba centralizar expedientes, facturación y seguimiento de movimientos en un sistema web interno.",
    solution:
      "Desarrollo de herramientas de contabilidad en PHP, MySQL, JavaScript, HTML y CSS con gestión de expedientes, cédulas de facturación y bitácora de auditoría.",
    technicalFeatures: [
      "Gestión de expedientes de contribuyentes en base de datos relacional MySQL.",
      "Módulo para manejo y consulta de cédulas de facturación.",
      "Bitácora de auditoría de movimientos del sistema.",
      "Interfaz web construida con JavaScript, HTML y CSS.",
    ],
    evaluatorNotes:
      "Proyecto privado (2024 – 2025) con herramientas de contabilidad a la medida para un despacho contable.",
  },
  {
    id: "enfocakids",
    title: "EnfocaKids",
    categoryLabel: "Experiencia • Proyecto Propio",
    badgeType: "production",
    tagline:
      "Plataforma web de actividades cognitivas para niñas y niños.",
    image: "images/enfocakids.png",
    liveUrl: "https://enfocakids.com",
    statusBadge: "2024 – 2026",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Proyecto Propio",
        desc: "Plataforma web diseñada para actividades cognitivas dirigidas a niñas y niños.",
      },
      {
        label: "Validación Escolar",
        desc: "Actualmente en validaciones y pruebas del sistema trabajando con una escuela.",
      },
      {
        label: "Interacción Web",
        desc: "Actividades interactivas ejecutadas directamente en navegador.",
      },
      {
        label: "Seguimiento",
        desc: "Registro y almacenamiento de resultados en MySQL mediante PHP.",
      },
    ],
    challenge:
      "Contar con una plataforma web accesible que permita realizar actividades cognitivas infantiles y validar su funcionamiento en un entorno escolar real.",
    solution:
      "Desarrollo propio de enfocakids.com con PHP, MySQL, JavaScript, HTML y CSS, actualmente en etapa de validaciones y pruebas junto con una escuela.",
    technicalFeatures: [
      "Plataforma activa publicada en enfocakids.com.",
      "Actividades cognitivas interactivas en JavaScript, HTML y CSS.",
      "Backend en PHP y almacenamiento de datos en MySQL.",
      "Proceso continuo de validaciones y pruebas del sistema con una escuela.",
    ],
    evaluatorNotes:
      "Proyecto propio (2024 – 2026) actualmente en validaciones y pruebas del sistema con una escuela.",
  },
  {
    id: "ciie-servicio-social",
    title: "Centro de Incubación e Innovación Empresarial (CIIE)",
    categoryLabel: "Experiencia • Servicio Social",
    badgeType: "data",
    tagline:
      "Página oficial del CIIE del TecNM Campus Apatzingán: convocatoria, formatos y registro digital.",
    image: "images/ciie.png",
    liveUrl: null,
    statusBadge: "En curso",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Portal Oficial",
        desc: "Sitio web institucional para el CIIE del TecNM Campus Apatzingán.",
      },
      {
        label: "Convocatoria",
        desc: "Publicación clara de la convocatoria vigente y proceso de incubación.",
      },
      {
        label: "Formatos",
        desc: "Acceso directo a los formatos oficiales del centro de incubación.",
      },
      {
        label: "Registro Digital",
        desc: "Flujo web con PHP y MySQL para el registro digital de proyectos.",
      },
    ],
    challenge:
      "Centralizar en un portal oficial la convocatoria, los formatos y el registro digital del Centro de Incubación e Innovación Empresarial.",
    solution:
      "Desarrollo de la página oficial del CIIE del TecNM Campus Apatzingán en PHP, MySQL, JavaScript, HTML y CSS con consulta de convocatoria, formatos y registro digital.",
    technicalFeatures: [
      "Sección informativa de identidad institucional y convocatoria vigente.",
      "Repositorio de formatos y documentación oficial del proceso.",
      "Sistema de registro digital respaldado en PHP y MySQL.",
      "Maquetación responsiva en HTML, CSS y JavaScript.",
    ],
    evaluatorNotes:
      "Servicio social en curso desarrollando el portal oficial del CIIE del TecNM Campus Apatzingán.",
  },
  {
    id: "studia",
    title: "StudIA",
    categoryLabel: "Proyecto Técnico",
    badgeType: "ai",
    tagline:
      "Plataforma de apoyo académico para repasar materias y dar seguimiento al estudio.",
    image: "images/studia.png",
    liveUrl: "https://lemonchiffon-leopard-884511.hostingersite.com",
    statusBadge: "Demo en vivo",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Repaso de Materias",
        desc: "Espacio enfocado en repasar contenidos y reforzar temas académicos.",
      },
      {
        label: "Seguimiento",
        desc: "Registro del avance y sesiones de estudio por materia.",
      },
      {
        label: "Persistencia",
        desc: "Almacenamiento de materias y progreso en MySQL con backend PHP.",
      },
      {
        label: "Demo Pública",
        desc: "Accesible directamente en línea desde el navegador.",
      },
    ],
    challenge:
      "Organizar materias y mantener constancia al repasar temas académicos desde un solo lugar.",
    solution:
      "Plataforma web de apoyo académico desarrollada con PHP, MySQL, JavaScript, HTML y CSS para repasar materias y dar seguimiento al estudio.",
    technicalFeatures: [
      "Organización de materias y sesiones de repaso.",
      "Seguimiento del avance de estudio persistido en MySQL.",
      "Backend estructurado en PHP e interfaz en JavaScript, HTML y CSS.",
    ],
    evaluatorNotes:
      "Plataforma web de apoyo académico con demo disponible en línea.",
  },
  {
    id: "organizador-personal",
    title: "Organizador Personal",
    categoryLabel: "Proyecto Técnico",
    badgeType: "tool",
    tagline:
      "App de productividad para organizar tareas y rutina diaria, con temporizador Pomodoro.",
    image: "images/planificador.png",
    liveUrl: "https://teal-butterfly-279512.hostingersite.com",
    statusBadge: "Demo en vivo",
    tags: ["JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Tareas Diarias",
        desc: "Organización simple de pendientes y prioridades del día.",
      },
      {
        label: "Rutina Diaria",
        desc: "Seguimiento de actividades y hábitos cotidianos.",
      },
      {
        label: "Temporizador Pomodoro",
        desc: "Control integrado de bloques de enfoque y descansos.",
      },
      {
        label: "Interfaz Web",
        desc: "Experiencia ágil en navegador hecha con JavaScript, HTML y CSS.",
      },
    ],
    challenge:
      "Mantener juntas las tareas diarias, la rutina y los tiempos de enfoque sin depender de herramientas complejas.",
    solution:
      "Aplicación web de productividad hecha con JavaScript, HTML y CSS para gestionar tareas, rutina diaria y sesiones con temporizador Pomodoro.",
    technicalFeatures: [
      "Gestión dinámica de tareas y rutina diaria en JavaScript.",
      "Temporizador Pomodoro integrado en la misma vista.",
      "Diseño responsivo en HTML y CSS.",
    ],
    evaluatorNotes:
      "App web de productividad personal con demo pública disponible.",
  },
  {
    id: "chromind",
    title: "Chromind",
    categoryLabel: "Proyecto Técnico",
    badgeType: "data",
    tagline:
      "App de dibujo digital que analiza el lienzo: colores y distribución de los trazos.",
    image: "images/chromind.png",
    liveUrl: "https://jesusvilladev.github.io/Chromind.github.io/",
    statusBadge: "Demo en vivo",
    tags: ["JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Dibujo Digital",
        desc: "Lienzo interactivo en el navegador para dibujar libremente.",
      },
      {
        label: "Análisis de Colores",
        desc: "Lectura de los colores utilizados sobre el lienzo.",
      },
      {
        label: "Distribución de Trazos",
        desc: "Evaluación de cómo se reparten los trazos en el área de dibujo.",
      },
      {
        label: "Web Directa",
        desc: "Ejecución directa en navegador con JavaScript, HTML y CSS.",
      },
    ],
    challenge:
      "Combinar un espacio de dibujo digital en navegador con métricas claras sobre el uso del color y la distribución espacial.",
    solution:
      "Aplicación web en JavaScript, HTML y CSS que permite dibujar y analiza automáticamente los colores y la distribución de los trazos en el lienzo.",
    technicalFeatures: [
      "Lienzo interactivo para dibujo digital en tiempo real.",
      "Análisis de colores presentes en el dibujo.",
      "Cálculo de distribución de trazos sobre el área del lienzo.",
    ],
    evaluatorNotes:
      "App interactiva de dibujo digital y análisis visual con demo en GitHub Pages.",
  },
  {
    id: "protolab",
    title: "ProtoLab",
    categoryLabel: "Proyecto Técnico",
    badgeType: "data",
    tagline:
      "Laboratorio web de circuitos electrónicos: diseña, guarda y comparte circuitos, con programación de microcontrolador.",
    image: "images/protolab.png",
    liveUrl: null,
    statusBadge: "Laboratorio Web",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    highlights: [
      {
        label: "Diseño de Circuitos",
        desc: "Entorno web para armar y probar circuitos electrónicos en protoboard.",
      },
      {
        label: "Guardar y Compartir",
        desc: "Persistencia de circuitos por usuario y enlaces para compartir prácticas.",
      },
      {
        label: "Microcontrolador",
        desc: "Módulo integrado para programación de microcontrolador en el laboratorio.",
      },
      {
        label: "Arquitectura Web",
        desc: "Backend en PHP con MySQL e interfaz interactiva en JavaScript, HTML y CSS.",
      },
    ],
    challenge:
      "Practicar el armado de circuitos electrónicos y la programación de microcontroladores en un entorno web antes del montaje físico.",
    solution:
      "Laboratorio web construido con PHP, MySQL, JavaScript, HTML y CSS para diseñar, guardar y compartir circuitos junto con programación de microcontrolador.",
    technicalFeatures: [
      "Editor de circuitos electrónicos directamente en el navegador.",
      "Cuentas de usuario con guardado, listado y compartición de circuitos en MySQL.",
      "Módulo de programación de microcontrolador integrado.",
      "Interfaz interactiva desarrollada con JavaScript, HTML y CSS.",
    ],
    evaluatorNotes:
      "Laboratorio web para diseñar, guardar y compartir circuitos electrónicos con programación de microcontrolador.",
  },
  {
    id: "git-tracker",
    title: "Git Tracker",
    categoryLabel: "Proyecto Técnico",
    badgeType: "tool",
    tagline:
      "Visualizador local de repositorios Git que dibuja el grafo de ramas y commits en tiempo real.",
    image: "images/git-tracker.png",
    liveUrl: null,
    statusBadge: "Herramienta Local",
    tags: ["JavaScript", "PHP", "Git", "HTML", "CSS"],
    highlights: [
      {
        label: "Grafo en Tiempo Real",
        desc: "Dibuja el grafo de ramas y commits de repositorios locales al instante.",
      },
      {
        label: "Lectura de Git",
        desc: "Consulta directa del historial y referencias de Git mediante PHP.",
      },
      {
        label: "Navegación Visual",
        desc: "Lienzo interactivo en JavaScript para recorrer bifurcaciones y fusiones.",
      },
      {
        label: "Uso Local",
        desc: "Pensado para trabajar con varios repositorios locales desde el navegador.",
      },
    ],
    challenge:
      "Seguir visualmente el historial de ramas, bifurcaciones y commits de proyectos locales sin depender únicamente de la terminal.",
    solution:
      "Herramienta local en PHP, Git, JavaScript, HTML y CSS que lee el repositorio y dibuja el grafo de ramas y commits en tiempo real.",
    technicalFeatures: [
      "Lectura local del historial de commits y ramas de Git desde PHP.",
      "Renderizado visual del grafo en tiempo real con JavaScript.",
      "Interfaz ligera en HTML y CSS para explorar repositorios locales.",
    ],
    evaluatorNotes:
      "Visualizador local de repositorios Git que dibuja ramas y commits en tiempo real.",
  },
];

// Certificaciones & Formación (exactamente las 5 del CV)
const CREDENTIALS_DATA = [
  {
    title: "Desarrollo con IA: de 0 a Producción",
    issuer: "BIG school",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
  },
  {
    title: "Control de Versiones con Git",
    issuer: "IBM SkillsBuild",
  },
  {
    title: "Desarrollo de Sitios para la Web",
    issuer: "IBM SkillsBuild",
  },
  {
    title: "Fundamentos de Machine Learning",
    issuer: "Wizeline / Google Day",
  },
];
