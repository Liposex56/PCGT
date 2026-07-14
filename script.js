(() => {
  "use strict";

  const STORAGE_KEY = "unidad2LearningState";
  const TOPIC_IDS = [
    "introduccion",
    "fundamentacion",
    "tipos",
    "comparacion",
    "herramientas",
    "inteligencia",
    "estrategias"
  ];
  const ACTIVITY_IDS = ["diagnostico", "clasificacion", "relacionar", "equipo", "caso"];
  const TOTAL_EVIDENCES = TOPIC_IDS.length + ACTIVITY_IDS.length + 1;

  const STAGES = [
    {
      id: "introduccion",
      title: "Introducción",
      description: "Propósito, competencias, producto final y sentido de la colaboración digital.",
      duration: "12 minutos",
      topics: ["Propósito de la unidad", "Competencias", "Producto integrador"],
      type: "topic"
    },
    {
      id: "fundamentacion",
      title: "Fundamentación teórica",
      description: "Interdependencia, responsabilidad, interacción y mediación docente.",
      duration: "18 minutos",
      topics: ["Interdependencia positiva", "Responsabilidad individual", "Mediación docente"],
      type: "topic"
    },
    {
      id: "tipos",
      title: "Tipos de aprendizaje",
      description: "Colaboración formal, informal y grupos base en situaciones educativas.",
      duration: "15 minutos",
      topics: ["Grupos formales", "Grupos informales", "Grupos base"],
      type: "topic"
    },
    {
      id: "comparacion",
      title: "Cooperativo vs. colaborativo",
      description: "Roles, autonomía, responsabilidades y formas de construir el producto.",
      duration: "16 minutos",
      topics: ["Distribución de roles", "Autonomía del equipo", "Construcción conjunta"],
      type: "topic"
    },
    {
      id: "herramientas",
      title: "Herramientas digitales",
      description: "Selección de recursos según necesidad, accesibilidad y evidencia.",
      duration: "20 minutos",
      topics: ["Comunicación", "Coedición", "Organización y evidencias"],
      type: "topic"
    },
    {
      id: "inteligencia",
      title: "Inteligencia colectiva",
      description: "Diversidad de aportes, memoria compartida, retroalimentación y decisión.",
      duration: "15 minutos",
      topics: ["Diversidad de aportes", "Memoria compartida", "Decisiones colectivas"],
      type: "topic"
    },
    {
      id: "estrategias",
      title: "Estrategias TIC",
      description: "Proyectos, problemas, aula invertida, foros, portafolios y comunidades.",
      duration: "20 minutos",
      topics: ["Aprendizaje por proyectos", "Foros y aula invertida", "Portafolios digitales"],
      type: "topic"
    },
    {
      id: "actividades",
      title: "Actividades prácticas",
      description: "Cinco retos para diagnosticar, clasificar, relacionar, planear y aplicar.",
      duration: "45 minutos",
      topics: ["Diagnóstico", "Clasificación y asociación", "Planeación de un caso"],
      type: "activities"
    },
    {
      id: "evaluacion",
      title: "Evaluación final",
      description: "Diez preguntas integradoras, puntaje, retroalimentación y temas de repaso.",
      duration: "25 minutos",
      topics: ["Comprensión conceptual", "Relación de conceptos", "Aplicación integral"],
      type: "evaluation"
    },
    {
      id: "anexo",
      title: "Anexo y recursos",
      description: "Planeación grupal, guía didáctica, bibliografía y recursos de consulta.",
      duration: "Consulta libre",
      topics: ["Planeación grupal", "Lista de verificación", "Guía y bibliografía"],
      type: "resource"
    }
  ];

  const VISUAL_DATA = {
    "digital-learning": {
      title: "Aprendizaje colaborativo digital",
      kind: "mind-map",
      center: "Aprendizaje colaborativo digital",
      items: [
        { key: "participants", label: "Participantes", icon: "people", summary: "Aportan experiencias, preguntas y capacidades diferentes.", example: "Un equipo combina perspectivas de educación, comunicación y diseño." },
        { key: "communication", label: "Comunicación", icon: "chat", summary: "Hace visibles las ideas, dudas, argumentos y acuerdos.", example: "Una reunión breve decide y un foro conserva las razones." },
        { key: "tools", label: "Herramientas", icon: "tool", summary: "Conectan acciones y conservan evidencias del proceso.", example: "Documento compartido, tablero de tareas y carpeta de versiones." },
        { key: "roles", label: "Roles", icon: "role", summary: "Distribuyen responsabilidades sin fragmentar el producto.", example: "Coordinación, curaduría de fuentes, relatoría y revisión." },
        { key: "evidence", label: "Evidencias", icon: "document", summary: "Permiten observar aportes, decisiones y mejoras.", example: "Comentarios, historial, actas, borradores y rúbrica aplicada." },
        { key: "assessment", label: "Evaluación", icon: "check", summary: "Valora el aprendizaje individual, el proceso y el producto.", example: "Autoevaluación, coevaluación y valoración docente." },
        { key: "benefits", label: "Beneficios", icon: "spark", summary: "Amplía perspectivas y fortalece comunicación y pensamiento crítico.", example: "La solución integra conocimientos que una persona no reunía sola." },
        { key: "challenges", label: "Retos", icon: "alert", summary: "Exige equidad, coordinación, acceso y resolución de conflictos.", example: "El equipo acuerda turnos y alternativas para baja conectividad." }
      ]
    },
    anatomy: {
      title: "Anatomía del aprendizaje colaborativo",
      kind: "radial",
      center: "Construcción compartida del conocimiento",
      items: [
        { key: "goal", label: "Meta común", icon: "target", summary: "Orienta las decisiones hacia un resultado comprendido por todos.", example: "Diseñar una propuesta viable para mejorar la participación virtual." },
        { key: "interdependence", label: "Interdependencia positiva", icon: "link", summary: "Cada aporte resulta necesario para alcanzar la meta.", example: "La propuesta necesita datos, análisis pedagógico y comunicación visual." },
        { key: "accountability", label: "Responsabilidad individual", icon: "person", summary: "Cada integrante cumple y puede explicar su contribución.", example: "El curador registra las fuentes que verificó y por qué las eligió." },
        { key: "communication", label: "Comunicación", icon: "chat", summary: "Permite escuchar, argumentar, coordinar y resolver desacuerdos.", example: "El equipo combina reunión, comentarios y acta de decisiones." },
        { key: "feedback", label: "Retroalimentación", icon: "feedback", summary: "Transforma un borrador mediante criterios y revisión entre pares.", example: "Cada integrante comenta una fortaleza y una mejora verificable." },
        { key: "product", label: "Producto colectivo", icon: "document", summary: "Integra los aportes en una sola producción coherente.", example: "La versión final mantiene una voz común y evidencia revisiones." }
      ]
    },
    "teacher-mediation": {
      title: "Mediación docente",
      kind: "mind-map",
      center: "Mediación docente",
      items: [
        { key: "guide", label: "Orientar", icon: "compass", summary: "Aclara propósito, criterios y límites de la actividad.", example: "Presenta una pregunta guía y una rúbrica comprensible." },
        { key: "design", label: "Diseñar", icon: "tool", summary: "Crea una tarea que realmente necesite colaboración.", example: "Distribuye información complementaria entre integrantes." },
        { key: "support", label: "Acompañar", icon: "people", summary: "Observa el avance sin sustituir las decisiones del equipo.", example: "Realiza una revisión breve en cada hito del proyecto." },
        { key: "ask", label: "Preguntar", icon: "help", summary: "Promueve explicación, contraste y pensamiento crítico.", example: "¿Qué evidencia respalda esa decisión?" },
        { key: "feedback", label: "Retroalimentar", icon: "feedback", summary: "Ofrece información concreta para mejorar el proceso.", example: "Señala dónde falta integración entre dos aportes." },
        { key: "evaluate", label: "Evaluar", icon: "check", summary: "Valora responsabilidad individual y resultado colectivo.", example: "Combina producto, evidencias, autoevaluación y coevaluación." },
        { key: "autonomy", label: "Promover autonomía", icon: "spark", summary: "Transfiere gradualmente decisiones y autorregulación.", example: "El grupo negocia roles y justifica la herramienta elegida." }
      ]
    },
    "communication-modes": {
      title: "Comunicación sincrónica y asincrónica",
      kind: "dual-comparison",
      center: "Un equipo sólido combina ambas",
      items: [
        { key: "sync", label: "Sincrónica", icon: "clock", summary: "Coincidencia temporal para dialogar y decidir de inmediato.", fields: [["Usos", "Reuniones, tutorías, lluvia de ideas y resolución de conflictos"], ["Evidencia", "Acta, grabación autorizada o lista de acuerdos"], ["Precaución", "Necesita agenda, turnos y alternativa de acceso"]], example: "Una videollamada de quince minutos define responsabilidades." },
        { key: "async", label: "Asincrónica", icon: "document", summary: "Participación en distintos momentos con registro persistente.", fields: [["Usos", "Foros, comentarios, documentos, tableros y correos"], ["Evidencia", "Versiones, respuestas, comentarios y fechas"], ["Precaución", "Requiere plazos y criterios de respuesta"]], example: "Cada integrante comenta el borrador antes del viernes." }
      ]
    },
    "collaboration-types": {
      title: "Tipos de aprendizaje colaborativo",
      kind: "types",
      center: "Intención, duración y estabilidad",
      items: [
        { key: "formal", label: "Formal", icon: "calendar", summary: "Actividad planificada para alcanzar un objetivo común.", fields: [["Duración", "Una o varias sesiones"], ["Organización", "Secuencia, roles, hitos y criterios definidos"], ["Participación docente", "Diseña, acompaña y evalúa"], ["Evidencia", "Proyecto, debate, informe o propuesta"]], example: "Investigar una problemática y presentar una solución argumentada." },
        { key: "informal", label: "Informal", icon: "flash", summary: "Interacción breve para activar, aclarar o contrastar.", fields: [["Duración", "Minutos o una sesión"], ["Organización", "Consigna corta y respuesta inmediata"], ["Participación docente", "Formula la pregunta y recoge hallazgos"], ["Evidencia", "Idea, respuesta, nota o conclusión breve"]], example: "Comparar interpretaciones en parejas durante cinco minutos." },
        { key: "base", label: "Grupo base", icon: "people", summary: "Equipo estable que acompaña el progreso durante un periodo prolongado.", fields: [["Duración", "Varias semanas o un curso"], ["Organización", "Encuentros periódicos y seguimiento"], ["Participación docente", "Observa continuidad y ofrece apoyo"], ["Evidencia", "Portafolio, bitácora o registro de avances"]], example: "El mismo equipo revisa semanalmente metas y dificultades." }
      ]
    },
    "cooperative-collaborative": {
      title: "Cooperativo vs. colaborativo",
      kind: "split-comparison",
      center: "Ambos promueven el aprendizaje con otras personas",
      leftLabel: "Cooperativo",
      rightLabel: "Colaborativo",
      items: [
        { key: "direction", label: "Dirección del trabajo", left: "El docente estructura la tarea y orienta con detalle.", right: "El grupo decide más sobre cómo desarrollar el proceso." },
        { key: "teacher", label: "Papel del docente", left: "Guía, supervisa y define pasos.", right: "Media, pregunta y ofrece criterios." },
        { key: "student", label: "Papel del estudiante", left: "Cumple una responsabilidad asignada y apoya al equipo.", right: "Propone, negocia, argumenta, revisa y decide." },
        { key: "autonomy", label: "Autonomía", left: "Media, apoyada en una estructura previa.", right: "Alta, basada en acuerdos y autorregulación." },
        { key: "responsibility", label: "Responsabilidades", left: "Distribuidas por partes claramente definidas.", right: "Individuales y compartidas sobre el conjunto." },
        { key: "decisions", label: "Toma de decisiones", left: "Predomina la estructura propuesta por el docente.", right: "Las decisiones se negocian dentro del equipo." },
        { key: "product", label: "Producto final", left: "Resultado grupal organizado por componentes.", right: "Producto integrado, revisado y enriquecido por todos." }
      ]
    },
    "quality-work": {
      title: "Trabajo colaborativo de calidad",
      kind: "mind-map",
      center: "Trabajo colaborativo de calidad",
      items: [
        { key: "trust", label: "Confianza", icon: "link", summary: "Permite reconocer capacidades y pedir ayuda sin temor.", example: "El equipo comunica a tiempo una dificultad." },
        { key: "respect", label: "Respeto", icon: "people", summary: "Protege la dignidad y la diversidad de perspectivas.", example: "Se cuestionan ideas sin atacar a la persona." },
        { key: "participation", label: "Participación", icon: "chat", summary: "Distribuye oportunidades reales de intervenir.", example: "Se usan turnos y aportes asincrónicos." },
        { key: "responsibility", label: "Responsabilidad", icon: "check", summary: "Convierte acuerdos en compromisos observables.", example: "Cada tarea tiene responsable, fecha y evidencia." },
        { key: "listening", label: "Escucha", icon: "feedback", summary: "Ayuda a comprender antes de responder o decidir.", example: "Una persona reformula la idea de otra antes de debatirla." },
        { key: "argument", label: "Argumentación", icon: "document", summary: "Relaciona afirmaciones con razones y fuentes.", example: "El equipo compara dos soluciones con criterios." },
        { key: "agreements", label: "Acuerdos", icon: "target", summary: "Convierten el diálogo en decisiones compartidas.", example: "Se registra qué se hará, quién y cuándo." }
      ]
    },
    "tool-ecosystem": {
      title: "Ecosistema de herramientas digitales",
      kind: "network",
      center: "Necesidad pedagógica",
      items: [
        { key: "communicate", label: "Comunicar", icon: "chat", summary: "Dialogar, decidir y acompañar en tiempo real.", fields: [["Herramientas", "Teams, Meet y Zoom"], ["Uso pedagógico", "Reuniones, tutorías y socialización"], ["Evidencia", "Acta o lista de acuerdos"], ["Precaución", "Planificar agenda, turnos y alternativa asincrónica"]], example: "Una reunión breve cierra los acuerdos del proyecto." },
        { key: "create", label: "Crear", icon: "document", summary: "Redactar, comentar y producir contenidos de manera conjunta.", fields: [["Herramientas", "Google Docs, Word Online, Canva y Genially"], ["Uso pedagógico", "Coautoría y revisión entre pares"], ["Evidencia", "Historial, comentarios y producto"], ["Precaución", "Revisar permisos y mantener una versión oficial"]], example: "El equipo escribe y revisa una propuesta en un documento compartido." },
        { key: "organize", label: "Organizar", icon: "calendar", summary: "Asignar responsables, fechas, hitos y prioridades.", fields: [["Herramientas", "Trello, Notion y Planner"], ["Uso pedagógico", "Seguimiento de tareas y roles"], ["Evidencia", "Tablero actualizado"], ["Precaución", "La información pierde valor si no se actualiza"]], example: "Cada tarjeta indica responsable, fecha y evidencia esperada." },
        { key: "debate", label: "Debatir", icon: "chat", summary: "Construir argumentos y responder en distintos momentos.", fields: [["Herramientas", "Moodle, Classroom y Teams"], ["Uso pedagógico", "Foros y discusión basada en evidencias"], ["Evidencia", "Publicaciones y respuestas"], ["Precaución", "Necesita pregunta orientadora y moderación"]], example: "Cada estudiante responde a una postura con una fuente." },
        { key: "share", label: "Compartir", icon: "folder", summary: "Organizar archivos, permisos y versiones del equipo.", fields: [["Herramientas", "Drive y OneDrive"], ["Uso pedagógico", "Repositorio y entrega de evidencias"], ["Evidencia", "Carpeta estructurada"], ["Precaución", "Evitar enlaces públicos innecesarios"]], example: "El equipo separa fuentes, borradores y versión final." },
        { key: "present", label: "Presentar", icon: "screen", summary: "Comunicar hallazgos mediante una narrativa visual.", fields: [["Herramientas", "Canva, Genially y PowerPoint"], ["Uso pedagógico", "Socialización y síntesis"], ["Evidencia", "Presentación o recurso interactivo"], ["Precaución", "El diseño no reemplaza el rigor del contenido"]], example: "La presentación explica problema, evidencia y propuesta." },
        { key: "assess", label: "Evaluar", icon: "check", summary: "Recoger respuestas, aplicar criterios y ofrecer retroalimentación.", fields: [["Herramientas", "Moodle, Classroom y formularios institucionales"], ["Uso pedagógico", "Autoevaluación, coevaluación y seguimiento"], ["Evidencia", "Rúbrica, respuestas y comentarios"], ["Precaución", "Proteger datos y explicar los criterios"]], example: "Cada integrante aplica una rúbrica al producto del equipo." }
      ]
    },
    "collective-cycle": {
      title: "Inteligencia colectiva",
      kind: "cycle",
      center: "El conocimiento vuelve a circular",
      items: [
        { key: "inputs", label: "Aportes individuales", icon: "person", summary: "Cada persona comparte ideas, fuentes, preguntas o experiencias.", example: "Cada integrante registra una posible causa del problema." },
        { key: "exchange", label: "Intercambio de ideas", icon: "chat", summary: "Los aportes se explican y se ponen en relación.", example: "El equipo agrupa ideas semejantes y pregunta por diferencias." },
        { key: "contrast", label: "Contraste de información", icon: "search", summary: "Se verifican fuentes, razones y alternativas.", example: "Dos datos contradictorios se comparan con la fuente original." },
        { key: "decisions", label: "Toma de decisiones", icon: "target", summary: "El grupo elige con criterios previamente acordados.", example: "Se prioriza una solución por impacto y viabilidad." },
        { key: "production", label: "Producción compartida", icon: "document", summary: "Las decisiones se convierten en una evidencia integrada.", example: "El documento adopta una estructura y una voz comunes." },
        { key: "feedback", label: "Retroalimentación", icon: "feedback", summary: "El producto se revisa, cuestiona y mejora.", example: "Otro equipo aplica criterios y propone ajustes." },
        { key: "knowledge", label: "Nuevo conocimiento", icon: "spark", summary: "La síntesis obtenida alimenta nuevas preguntas y aprendizajes.", example: "La solución final revela una relación que nadie había identificado solo." }
      ]
    },
    "tic-strategies": {
      title: "Estrategias TIC",
      kind: "network",
      center: "Intención didáctica",
      items: [
        { key: "project", label: "Aprendizaje basado en proyectos", icon: "target", summary: "Investigar un reto auténtico y producir un resultado visible.", fields: [["Objetivo", "Integrar conocimientos en una producción situada"], ["Papel del estudiante", "Planifica, investiga, crea y revisa"], ["Herramienta posible", "Documento, tablero y presentación"], ["Producto", "Campaña, informe, prototipo o intervención"]], example: "Diseñar una campaña digital para mejorar la convivencia universitaria." },
        { key: "problem", label: "Aprendizaje basado en problemas", icon: "help", summary: "Comprender un problema abierto y justificar una solución.", fields: [["Objetivo", "Desarrollar investigación y razonamiento"], ["Papel del estudiante", "Formula hipótesis, busca y decide"], ["Herramienta posible", "Foro, documento y mapa visual"], ["Producto", "Solución argumentada"]], example: "Proponer cómo mejorar la baja participación en un curso virtual." },
        { key: "flipped", label: "Aula invertida", icon: "flip", summary: "Revisar contenidos antes y usar el encuentro para aplicar.", fields: [["Objetivo", "Liberar tiempo para aprendizaje activo"], ["Papel del estudiante", "Se prepara, pregunta y aplica"], ["Herramienta posible", "Video, lectura, cuestionario y documento"], ["Producto", "Análisis, ejercicio o solución grupal"]], example: "Ver un recurso antes de construir una comparación en equipo." },
        { key: "forum", label: "Foro argumentativo", icon: "chat", summary: "Publicar posturas, responder con evidencia y construir conclusiones.", fields: [["Objetivo", "Fortalecer argumentación y escucha"], ["Papel del estudiante", "Afirma, sustenta, responde y sintetiza"], ["Herramienta posible", "Moodle, Classroom o Teams"], ["Producto", "Hilo argumentado y conclusión"]], example: "Debatir criterios éticos para usar inteligencia artificial." },
        { key: "portfolio", label: "Portafolio digital", icon: "folder", summary: "Conservar avances, versiones, comentarios y reflexión.", fields: [["Objetivo", "Hacer visible el proceso de aprendizaje"], ["Papel del estudiante", "Selecciona, documenta y reflexiona"], ["Herramienta posible", "Carpeta, sitio o plataforma institucional"], ["Producto", "Colección comentada de evidencias"]], example: "Documentar semanalmente un proyecto de intervención." },
        { key: "community", label: "Comunidad de aprendizaje", icon: "people", summary: "Sostener intercambio, apoyo y producción de conocimiento en el tiempo.", fields: [["Objetivo", "Aprender mediante práctica y diálogo continuos"], ["Papel del estudiante", "Comparte, pregunta, prueba y mejora"], ["Herramienta posible", "Foro, comunidad o repositorio"], ["Producto", "Banco de experiencias y soluciones"]], example: "Una red docente prueba y analiza estrategias de evaluación." }
      ]
    },
    "activity-route": {
      title: "Ruta para crear una actividad colaborativa",
      kind: "process",
      center: "Del propósito a la evaluación",
      items: [
        { key: "objective", label: "Definir el objetivo", icon: "target", summary: "Precisar qué aprenderá o demostrará el estudiante.", example: "Analizar un problema educativo y formular una solución viable." },
        { key: "shared-goal", label: "Plantear una meta común", icon: "link", summary: "Crear un resultado que necesite aportes conectados.", example: "Producir una propuesta única respaldada por todo el equipo." },
        { key: "teams", label: "Organizar equipos", icon: "people", summary: "Definir tamaño, diversidad, duración y forma de acompañamiento.", example: "Equipos de cuatro con experiencias complementarias." },
        { key: "roles", label: "Asignar o negociar roles", icon: "role", summary: "Distribuir funciones y mantener responsabilidad compartida.", example: "Coordinación, fuentes, relatoría y revisión rotativas." },
        { key: "tools", label: "Escoger herramientas", icon: "tool", summary: "Elegir el mínimo conjunto que responda a las necesidades.", example: "Documento compartido, tablero y canal de acuerdos." },
        { key: "evidence", label: "Producir evidencias", icon: "document", summary: "Registrar tanto el avance como el resultado.", example: "Borradores, comentarios, actas, tablero y versión final." },
        { key: "assessment", label: "Evaluar proceso y resultado", icon: "check", summary: "Aplicar criterios a la contribución y al producto.", example: "Rúbrica, autoevaluación, coevaluación y retroalimentación docente." }
      ]
    }
  };

  const RESOURCE_LIBRARY = [
    { type: "infografias", typeLabel: "Infografía", topic: "Fundamentación", title: "Anatomía del aprendizaje colaborativo", description: "Recurso interactivo original con seis componentes y ejemplos educativos.", source: "Recurso interno", time: "5 min", route: "fundamentacion" },
    { type: "infografias", typeLabel: "Infografía", topic: "Herramientas", title: "Ecosistema de herramientas digitales", description: "Mapa por necesidades pedagógicas, evidencias y precauciones.", source: "Recurso interno", time: "7 min", route: "herramientas" },
    { type: "videos", typeLabel: "Video", topic: "Tecnología educativa", title: "Tecnología en la educación", description: "Síntesis audiovisual del Informe GEM sobre tecnología y aprendizaje.", source: "GEM Report UNESCO", time: "2:11", url: "https://www.youtube.com/watch?v=LPnOR9Uhjdw" },
    { type: "videos", typeLabel: "Video", topic: "Inteligencia colectiva", title: "Collective Learning", description: "Introducción al potencial de la colaboración en línea.", source: "CIFICE", time: "2:49", url: "https://www.youtube.com/watch?v=s5a9WFTJQhQ" },
    { type: "lecturas", typeLabel: "Lectura", topic: "Educación digital", title: "Aprendizaje digital y transformación", description: "Enfoque humanista de UNESCO sobre inclusión, calidad y tecnología.", source: "UNESCO", time: "8 min", url: "https://www.unesco.org/es/digital-education/need-know" },
    { type: "lecturas", typeLabel: "Lectura", topic: "Resolución colaborativa", title: "PISA 2015 Collaborative Problem Solving", description: "Marco institucional sobre conocimiento, esfuerzo y solución compartidos.", source: "OECD", time: "10 min", url: "https://www.oecd.org/en/topics/sub-issues/student-problem-solving-skills/pisa-2015-collaborative-problem-solving.html" },
    { type: "herramientas", typeLabel: "Herramienta", topic: "Coedición", title: "Google for Education", description: "Documentación oficial sobre colaboración, archivos y comunicación.", source: "Google", time: "Consulta", url: "https://edu.google.com/intl/es-419_ALL/" },
    { type: "herramientas", typeLabel: "Herramienta", topic: "Aula digital", title: "Microsoft Educación", description: "Guías oficiales para comunicar, compartir, asignar y retroalimentar.", source: "Microsoft", time: "Consulta", url: "https://support.microsoft.com/es-es/education/get-started" },
    { type: "casos", typeLabel: "Caso educativo", topic: "Educación superior", title: "Community-Based Learning in Higher Education", description: "Informe con casos de tecnologías digitales en aprendizaje basado en comunidad.", source: "UNESCO IITE", time: "15 min", url: "https://iite.unesco.org/publications/analytical-report-community-based-learning-in-higher-education/" },
    { type: "casos", typeLabel: "Caso educativo", topic: "Problemas abiertos", title: "Problem Based Learning", description: "Orientaciones universitarias para guiar investigación y solución colaborativa.", source: "University of Connecticut", time: "9 min", url: "https://cetl.uconn.edu/resources/design-your-course/teaching-and-learning-techniques/problem-based-learning/" }
  ];

  const TOPIC_CHECKS = {
    introduccion: {
      correct: "b",
      success: "Correcto. Colaborar implica acordar, aportar, revisar e integrar un producto común.",
      error: "Revisa la idea central: compartir una aplicación o dividir partes no garantiza colaboración."
    },
    fundamentacion: {
      correct: "b",
      success: "Correcto. La meta común depende de aportes necesarios y conectados entre sí.",
      error: "La interdependencia positiva vincula el logro individual con el logro del equipo."
    },
    tipos: {
      correct: "a",
      success: "Correcto. El grupo base permanece y construye apoyo y confianza durante un periodo prolongado.",
      error: "Distingue duración y continuidad: un grupo base no es una interacción breve."
    },
    comparacion: {
      correct: "b",
      success: "Correcto. La negociación, la autorregulación y la revisión integrada son rasgos colaborativos.",
      error: "La asignación detallada de pasos y fragmentos corresponde más al enfoque cooperativo."
    },
    herramientas: {
      correct: "b",
      success: "Correcto. La pertinencia pedagógica, la accesibilidad y la evidencia orientan la selección.",
      error: "La popularidad o la cantidad de funciones no garantizan una decisión pedagógica adecuada."
    },
    inteligencia: {
      correct: "a",
      success: "Correcto. La diversidad y la memoria compartida permiten construir decisiones más sólidas.",
      error: "La inteligencia colectiva necesita integrar perspectivas y documentar cómo se decide."
    },
    estrategias: {
      correct: "b",
      success: "Correcto. El problema abierto impulsa investigación, diálogo y justificación de soluciones.",
      error: "El aprendizaje basado en problemas no se limita a repetir procedimientos ni a consumir recursos."
    }
  };

  const TOOL_DATA = {
    redactar: {
      title: "Google Docs o Word Online",
      detail: "Permiten coautoría, comentarios, historial de versiones y una evidencia clara de participación."
    },
    almacenar: {
      title: "Google Drive o OneDrive",
      detail: "Centralizan carpetas, permisos, archivos y versiones. Conviene definir una estructura común."
    },
    comunicar: {
      title: "Teams, Meet o Zoom",
      detail: "Facilitan reuniones y acuerdos. El equipo debe acompañarlas con agenda y acta breve."
    },
    organizar: {
      title: "Trello, Notion o Planner",
      detail: "Hacen visibles responsables, fechas, estados y bloqueos; requieren actualización frecuente."
    },
    debatir: {
      title: "Foros de Moodle, Classroom o Teams",
      detail: "Conservan argumentos, respuestas y conclusiones; funcionan mejor con criterios de participación."
    },
    visualizar: {
      title: "Padlet o Miro",
      detail: "Organizan ideas, mapas y aportes visuales. Usa categorías para evitar la saturación."
    },
    presentar: {
      title: "Canva, PowerPoint o Genially",
      detail: "Ayudan a sintetizar y comunicar resultados; la claridad del contenido debe orientar el diseño."
    }
  };

  const DIAGNOSTIC_QUESTIONS = [
    {
      id: "d1",
      question: "¿Qué condición diferencia una experiencia colaborativa de una simple división de tareas?",
      options: [
        ["a", "Cada persona entrega su parte sin revisar las demás."],
        ["b", "El equipo dialoga, integra aportes y responde por el producto común."],
        ["c", "Todos se conectan a la misma hora." ]
      ],
      correct: "b",
      explanation: "La colaboración se reconoce por la construcción e integración conjunta, no solo por compartir tiempo o espacio."
    },
    {
      id: "d2",
      question: "¿Cuál es un ejemplo de comunicación asincrónica?",
      options: [
        ["a", "Una videollamada en tiempo real."],
        ["b", "Una exposición presencial."],
        ["c", "Comentarios en un documento compartido que se responden en distintos momentos."]
      ],
      correct: "c",
      explanation: "La comunicación asincrónica no exige coincidencia temporal y conserva el intercambio para revisión posterior."
    },
    {
      id: "d3",
      question: "En un aprendizaje colaborativo, ¿qué papel cumple principalmente el docente?",
      options: [
        ["a", "Realiza el producto cuando el equipo se retrasa."],
        ["b", "Media, orienta preguntas, ofrece criterios y retroalimenta."],
        ["c", "Se retira por completo para garantizar autonomía."]
      ],
      correct: "b",
      explanation: "La autonomía no elimina la mediación: el docente diseña condiciones, acompaña y ayuda a revisar el proceso."
    },
    {
      id: "d4",
      question: "¿Qué evidencia permite observar mejor el proceso colaborativo?",
      options: [
        ["a", "Solo el archivo final."],
        ["b", "La lista de nombres del equipo."],
        ["c", "Historial de versiones, comentarios, actas y tablero de tareas."]
      ],
      correct: "c",
      explanation: "Las evidencias de proceso muestran aportes, decisiones, revisiones y cumplimiento de responsabilidades."
    },
    {
      id: "d5",
      question: "¿Cómo se elige una herramienta digital de manera pedagógica?",
      options: [
        ["a", "A partir del objetivo, la accesibilidad y la evidencia que debe producir."],
        ["b", "Por la cantidad de efectos visuales."],
        ["c", "Por ser la aplicación más nueva."]
      ],
      correct: "a",
      explanation: "La necesidad educativa precede a la herramienta; también importan acceso, privacidad y seguimiento."
    }
  ];

  const CLASSIFICATION_ITEMS = [
    {
      id: "c1",
      text: "Una estudiante analiza una lectura y entrega una reflexión personal.",
      correct: "individual",
      explanation: "No existe una meta ni un producto compartido."
    },
    {
      id: "c2",
      text: "El docente asigna una sección del informe a cada integrante y entrega una plantilla con pasos definidos.",
      correct: "cooperativo",
      explanation: "La tarea está estructurada y las responsabilidades se distribuyen por partes."
    },
    {
      id: "c3",
      text: "El equipo decide las preguntas, contrasta fuentes y revisa todas las secciones hasta construir una sola postura.",
      correct: "colaborativo",
      explanation: "El grupo negocia, integra y revisa un producto común."
    },
    {
      id: "c4",
      text: "Cada estudiante resuelve el mismo cuestionario sin comunicarse con otros.",
      correct: "individual",
      explanation: "Compartir una consigna no convierte la actividad en trabajo grupal."
    },
    {
      id: "c5",
      text: "La docente define roles y tiempos; al final, el grupo reúne las partes en una presentación.",
      correct: "cooperativo",
      explanation: "Predomina la estructura docente y la distribución previa de responsabilidades."
    },
    {
      id: "c6",
      text: "Los integrantes acuerdan roles flexibles, comentan los aportes y deciden juntos qué versión publicar.",
      correct: "colaborativo",
      explanation: "Hay autorregulación, revisión entre pares y decisión conjunta."
    }
  ];

  const MATCHING_ITEMS = [
    { id: "m1", need: "Redacción conjunta", correct: "Google Docs", explanation: "La coautoría y el historial permiten escribir y revisar en un mismo archivo." },
    { id: "m2", need: "Organización de tareas", correct: "Trello", explanation: "Un tablero hace visibles responsables, fechas y estados." },
    { id: "m3", need: "Debate argumentado", correct: "Foro", explanation: "El foro conserva posturas, réplicas y conclusiones asincrónicas." },
    { id: "m4", need: "Videoconferencia", correct: "Google Meet", explanation: "Permite interacción sincrónica para explicar y tomar acuerdos." },
    { id: "m5", need: "Lluvia de ideas visual", correct: "Padlet", explanation: "El mural organiza aportes breves, recursos y categorías visuales." },
    { id: "m6", need: "Presentación de resultados", correct: "PowerPoint", explanation: "Permite estructurar y socializar hallazgos de forma visual." }
  ];

  const MATCHING_OPTIONS = ["Google Docs", "Trello", "Foro", "Google Meet", "Padlet", "PowerPoint"];

  const TEAM_CORRECT = {
    objective: "Construir una propuesta integrada con evidencia de cada aporte",
    roles: "Coordinador, relator, curador de fuentes y revisor",
    tool: "Documento compartido con historial de versiones",
    channel: "Canal único y reunión breve con acta",
    evidence: "Comentarios, versiones y tablero de tareas",
    rule: "Revisar aportes, registrar acuerdos y avisar bloqueos"
  };

  const FINAL_QUESTIONS = [
    {
      id: "q1",
      type: "choice",
      module: "Fundamentación",
      prompt: "¿Qué expresa mejor la interdependencia positiva?",
      options: [
        ["a", "Todos reciben la misma calificación sin importar sus aportes."],
        ["b", "Cada aporte es necesario y el logro depende del compromiso individual y grupal."],
        ["c", "Una persona coordina y las demás observan."]
      ],
      correct: "b",
      explanation: "La interdependencia conecta responsabilidades personales con una meta que solo se alcanza en conjunto."
    },
    {
      id: "q2",
      type: "boolean",
      module: "Tipos de aprendizaje",
      prompt: "Un grupo base se mantiene durante un periodo prolongado para acompañar el progreso de sus integrantes.",
      options: [["v", "Verdadero"], ["f", "Falso"]],
      correct: "v",
      explanation: "Los grupos base son estables y construyen apoyo y confianza académica a lo largo del curso."
    },
    {
      id: "q3",
      type: "choice",
      module: "Cooperativo vs. colaborativo",
      prompt: "¿Cuál situación representa mejor un enfoque colaborativo?",
      options: [
        ["a", "El docente asigna cada fragmento y prohíbe modificar el trabajo de otros."],
        ["b", "El grupo decide criterios, integra fuentes y revisa la versión final entre todos."],
        ["c", "Cada estudiante entrega un archivo independiente."]
      ],
      correct: "b",
      explanation: "La negociación, la integración y la revisión compartida evidencian autonomía colaborativa."
    },
    {
      id: "q4",
      type: "association",
      module: "Herramientas digitales",
      prompt: "Relaciona la necesidad con la herramienta más adecuada: organizar responsables, fechas y estados.",
      options: ["Selecciona", "Trello", "Google Meet", "PowerPoint"],
      correct: "Trello",
      explanation: "Los tableros de gestión permiten asignar responsables y hacer seguimiento del flujo de trabajo."
    },
    {
      id: "q5",
      type: "boolean",
      module: "Herramientas digitales",
      prompt: "La herramienta más popular es siempre la opción pedagógica más adecuada.",
      options: [["v", "Verdadero"], ["f", "Falso"]],
      correct: "f",
      explanation: "La selección debe responder al objetivo, la accesibilidad, la privacidad y la evidencia requerida."
    },
    {
      id: "q6",
      type: "choice",
      module: "Inteligencia colectiva",
      prompt: "¿Qué condición convierte la diversidad de aportes en inteligencia colectiva?",
      options: [
        ["a", "Evitar toda diferencia de opinión."],
        ["b", "Integrar perspectivas, documentar decisiones y retroalimentar con criterios."],
        ["c", "Elegir siempre la primera idea publicada."]
      ],
      correct: "b",
      explanation: "La diversidad aporta valor cuando se dialoga, se conserva memoria y se decide con criterios compartidos."
    },
    {
      id: "q7",
      type: "choice",
      module: "Estrategias TIC",
      prompt: "¿Qué secuencia corresponde al aprendizaje basado en problemas?",
      options: [
        ["a", "Recibir una respuesta, memorizarla y repetirla."],
        ["b", "Analizar un problema abierto, formular hipótesis, investigar y justificar una solución."],
        ["c", "Diseñar diapositivas antes de definir el problema."]
      ],
      correct: "b",
      explanation: "El problema auténtico impulsa la investigación, la colaboración y la argumentación de una solución."
    },
    {
      id: "q8",
      type: "choice",
      module: "Análisis de caso",
      prompt: "Un equipo duplica tareas y no puede demostrar sus aportes. ¿Cuál es la mejor primera intervención?",
      options: [
        ["a", "Agregar otra aplicación de mensajería."],
        ["b", "Definir objetivo, roles, canal único, tablero y evidencia de versiones."],
        ["c", "Pedir a la persona más rápida que termine todo."]
      ],
      correct: "b",
      explanation: "La solución debe ordenar meta, responsabilidades, comunicación y evidencia antes de ampliar herramientas."
    },
    {
      id: "q9",
      type: "application",
      module: "Aplicación integral",
      prompt: "Propón una acción para mejorar un equipo con baja participación. Incluye al menos tres de estos elementos: acuerdos, roles, herramienta digital, evidencia o retroalimentación.",
      explanation: "Una propuesta aplicable articula decisiones de organización, tecnología, seguimiento y mejora entre pares."
    },
    {
      id: "q10",
      type: "association",
      module: "Comunicación digital",
      prompt: "Relaciona el intercambio con su modalidad: comentarios en un documento respondidos en diferentes momentos.",
      options: ["Selecciona", "Sincrónica", "Asincrónica", "Individual"],
      correct: "Asincrónica",
      explanation: "Los comentarios no exigen coincidencia temporal y permanecen disponibles para revisión."
    }
  ];

  const elements = {
    welcomeScreen: document.querySelector("#welcomeScreen"),
    welcomeForm: document.querySelector("#welcomeForm"),
    studentName: document.querySelector("#studentName"),
    welcomeError: document.querySelector("#welcomeError"),
    learningApp: document.querySelector("#learningApp"),
    sidebar: document.querySelector("#sidebar"),
    stageNav: document.querySelector("#stageNav"),
    learningMap: document.querySelector("#learningMap"),
    routeDetailColumn: document.querySelector("#routeDetailColumn"),
    stageDetail: document.querySelector("#stageDetail"),
    mainContent: document.querySelector("#mainContent"),
    menuToggle: document.querySelector("#menuToggle"),
    drawerBackdrop: document.querySelector("#drawerBackdrop"),
    sidebarCollapse: document.querySelector("#sidebarCollapse"),
    messageDialog: document.querySelector("#messageDialog"),
    dialogTitle: document.querySelector("#dialogTitle"),
    dialogMessage: document.querySelector("#dialogMessage"),
    dialogPrimary: document.querySelector("#dialogPrimary"),
    dialogClose: document.querySelector("#dialogClose"),
    visualDialog: document.querySelector("#visualDialog"),
    visualDialogTitle: document.querySelector("#visualDialogTitle"),
    visualDialogBody: document.querySelector("#visualDialogBody"),
    visualDialogClose: document.querySelector("#visualDialogClose"),
    toast: document.querySelector("#toast")
  };

  let state = loadState();
  let selectedMapStageId = STAGES.some((stage) => stage.id === state.ui.mapSelection)
    ? state.ui.mapSelection
    : getNextRequiredRoute() === "mapa"
      ? "evaluacion"
      : getNextRequiredRoute();
  let pendingDialogRoute = "mapa";
  let toastTimer = null;
  let resourceFilter = "todos";
  let lastVisualTrigger = null;
  const mapMobileViewport = window.matchMedia("(max-width: 768px)");

  function initialActivityData() {
    return {
      diagnostico: {
        attempts: 0,
        current: 0,
        queue: DIAGNOSTIC_QUESTIONS.map((question) => question.id),
        answers: {},
        checked: false,
        runStarted: false,
        completed: false,
        score: 0
      },
      clasificacion: { attempts: 0, selections: {}, results: {}, completed: false, score: 0 },
      relacionar: { attempts: 0, selections: {}, results: {}, completed: false, score: 0 },
      equipo: { attempts: 0, selections: {}, completed: false },
      caso: { attempts: 0, response: "", criteria: {}, completed: false }
    };
  }

  function createInitialState(studentName = "") {
    return {
      version: 2,
      studentName,
      completedTopics: [],
      completedActivities: [],
      activityData: initialActivityData(),
      evaluation: {
        unlocked: false,
        attempts: 0,
        bestScore: 0,
        passed: false,
        lastSubmission: null
      },
      checklist: {},
      planner: {},
      lastView: "mapa",
      ui: {
        sidebarCollapsed: false,
        activityTab: "diagnostico",
        evaluationTab: "prueba",
        mapSelection: "introduccion"
      }
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return normalizeState(saved);
    } catch (error) {
      return createInitialState();
    }
  }

  function normalizeState(saved) {
    const fresh = createInitialState(typeof saved?.studentName === "string" ? saved.studentName : "");
    if (!saved || typeof saved !== "object") return fresh;

    fresh.completedTopics = Array.isArray(saved.completedTopics)
      ? saved.completedTopics.filter((id) => TOPIC_IDS.includes(id))
      : [];
    fresh.completedActivities = Array.isArray(saved.completedActivities)
      ? saved.completedActivities.filter((id) => ACTIVITY_IDS.includes(id))
      : [];

    ACTIVITY_IDS.forEach((id) => {
      if (saved.activityData?.[id] && typeof saved.activityData[id] === "object") {
        fresh.activityData[id] = { ...fresh.activityData[id], ...saved.activityData[id] };
      }
    });

    if (saved.evaluation && typeof saved.evaluation === "object") {
      fresh.evaluation = { ...fresh.evaluation, ...saved.evaluation };
    }
    fresh.evaluation.unlocked = ACTIVITY_IDS.every((id) => fresh.completedActivities.includes(id));
    fresh.checklist = saved.checklist && typeof saved.checklist === "object" ? saved.checklist : {};
    fresh.planner = saved.planner && typeof saved.planner === "object" ? saved.planner : {};
    fresh.lastView = validRoute(saved.lastView) ? saved.lastView : "mapa";
    fresh.ui = { ...fresh.ui, ...(saved.ui && typeof saved.ui === "object" ? saved.ui : {}) };
    return fresh;
  }

  function saveState() {
    state.evaluation.unlocked = ACTIVITY_IDS.every((id) => state.completedActivities.includes(id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function validRoute(route) {
    return route === "mapa" || STAGES.some((stage) => stage.id === route);
  }

  function getStage(id) {
    return STAGES.find((stage) => stage.id === id);
  }

  function isRouteUnlocked(route) {
    if (route === "mapa" || route === "anexo") return true;
    if (TOPIC_IDS.includes(route)) {
      const index = TOPIC_IDS.indexOf(route);
      return index === 0 || state.completedTopics.includes(TOPIC_IDS[index - 1]);
    }
    if (route === "actividades") return TOPIC_IDS.every((id) => state.completedTopics.includes(id));
    if (route === "evaluacion") return ACTIVITY_IDS.every((id) => state.completedActivities.includes(id));
    return false;
  }

  function isStageCompleted(stage) {
    if (stage.type === "topic") return state.completedTopics.includes(stage.id);
    if (stage.type === "activities") return ACTIVITY_IDS.every((id) => state.completedActivities.includes(id));
    if (stage.type === "evaluation") return state.evaluation.passed;
    return false;
  }

  function getStageStatus(stage) {
    if (stage.type === "resource") return { className: "resource", label: "Recurso disponible" };
    if (isStageCompleted(stage)) return { className: "completed", label: "Completada" };
    if (!isRouteUnlocked(stage.id)) return { className: "locked", label: "Bloqueada" };
    if (getNextRequiredRoute() === stage.id) return { className: "current", label: "Etapa actual" };
    return { className: "available", label: "Disponible" };
  }

  function getNextRequiredRoute() {
    const topic = TOPIC_IDS.find((id) => !state.completedTopics.includes(id));
    if (topic) return topic;
    if (!ACTIVITY_IDS.every((id) => state.completedActivities.includes(id))) return "actividades";
    if (!state.evaluation.passed) return "evaluacion";
    return "mapa";
  }

  function getLockedMessage(route) {
    if (TOPIC_IDS.includes(route)) {
      const index = TOPIC_IDS.indexOf(route);
      const previous = getStage(TOPIC_IDS[index - 1]);
      return `Completa la comprobación de “${previous.title}” para desbloquear esta etapa.`;
    }
    if (route === "actividades") {
      const remaining = TOPIC_IDS.filter((id) => !state.completedTopics.includes(id)).length;
      return `Completa ${remaining} tema${remaining === 1 ? "" : "s"} teórico${remaining === 1 ? "" : "s"} antes de entrar a las actividades.`;
    }
    if (route === "evaluacion") {
      const remaining = ACTIVITY_IDS.filter((id) => !state.completedActivities.includes(id)).length;
      return `Completa ${remaining} actividad${remaining === 1 ? "" : "es"} antes de presentar la evaluación final.`;
    }
    return "Completa la etapa anterior para continuar.";
  }

  function showLockedDialog(route) {
    pendingDialogRoute = getNextRequiredRoute();
    elements.dialogTitle.textContent = "Etapa bloqueada";
    elements.dialogMessage.textContent = getLockedMessage(route);
    elements.dialogPrimary.textContent = "Ir a lo pendiente";
    if (typeof elements.messageDialog.showModal === "function") {
      elements.messageDialog.showModal();
    } else {
      window.alert(getLockedMessage(route));
    }
  }

  function closeDialog() {
    if (elements.messageDialog.open) elements.messageDialog.close();
  }

  function setMobileMenu(open) {
    elements.sidebar.classList.toggle("mobile-open", open);
    elements.menuToggle.setAttribute("aria-expanded", String(open));
    elements.menuToggle.setAttribute("aria-label", open ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    elements.drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  function navigate(route, options = {}) {
    const safeRoute = validRoute(route) ? route : "mapa";
    if (!isRouteUnlocked(safeRoute)) {
      showLockedDialog(safeRoute);
      return false;
    }

    document.querySelectorAll("[data-view]").forEach((view) => {
      view.hidden = view.dataset.view !== safeRoute;
    });

    state.lastView = safeRoute;
    saveState();
    updateChrome();
    setMobileMenu(false);

    if (!options.fromHash && location.hash !== `#${safeRoute}`) {
      history.pushState(null, "", `#${safeRoute}`);
    }

    const stage = getStage(safeRoute);
    document.title = stage
      ? `${stage.title} | Unidad 2`
      : "Mapa de aprendizaje | Unidad 2";

    window.scrollTo({ top: 0, behavior: options.instant ? "auto" : "smooth" });
    requestAnimationFrame(() => elements.mainContent.focus({ preventScroll: true }));
    return true;
  }

  function showApp(route = "mapa") {
    elements.welcomeScreen.hidden = true;
    elements.learningApp.hidden = false;
    elements.learningApp.classList.toggle("sidebar-collapsed", Boolean(state.ui.sidebarCollapsed));
    renderAll();
    const preferred = validRoute(route) && isRouteUnlocked(route) ? route : "mapa";
    navigate(preferred, { instant: true });
  }

  function renderAll() {
    renderNavigation();
    renderMap();
    renderInteractiveVisuals();
    renderResourceGallery(resourceFilter);
    updateChrome();
    updateTopicChecks();
    renderDiagnostic();
    renderClassification();
    renderMatching();
    restoreTeamBuilder();
    restoreCaseActivity();
    restoreChecklist();
    restorePlanner();
    renderEvaluation();
    activateActivityTab(state.ui.activityTab || "diagnostico");
    activateEvaluationTab(state.ui.evaluationTab || "prueba");
    updateToolRecommendation();
  }

  function updateChrome() {
    renderNavigation();
    renderMap();
    updateProgress();
    updateTopicStatuses();
    updateActivityStatuses();

    const stage = getStage(state.lastView);
    document.querySelector("#headerContext").textContent = stage ? stage.title : "Mapa de aprendizaje";
    document.querySelector("#studentGreeting").textContent = `Hola, ${state.studentName}. Continúa tu recorrido`;
    document.querySelector(".map-button").hidden = state.lastView === "mapa";
    const mapGreeting = document.querySelector("#mapGreeting");
    if (mapGreeting) mapGreeting.textContent = `Hola, ${state.studentName}. Este es tu recorrido.`;
  }

  function renderNavigation() {
    elements.stageNav.replaceChildren();
    STAGES.forEach((stage, index) => {
      const status = getStageStatus(stage);
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.route = stage.id;
      button.className = `${status.className}${state.lastView === stage.id ? " active" : ""}`;
      button.setAttribute("aria-label", `${index + 1}. ${stage.title}. ${status.label}`);
      if (status.className === "current") button.setAttribute("aria-current", "step");

      const number = document.createElement("span");
      number.className = "nav-number";
      number.setAttribute("aria-hidden", "true");
      number.textContent = status.className === "completed" ? "✓" : String(index + 1).padStart(2, "0");

      const label = document.createElement("span");
      label.className = "nav-label";
      label.textContent = stage.title;

      const dot = document.createElement("span");
      dot.className = "nav-state-dot";
      dot.setAttribute("aria-hidden", "true");

      button.append(number, label, dot);
      elements.stageNav.append(button);
    });
  }

  function renderMap() {
    if (!elements.learningMap || !elements.stageDetail) return;
    elements.learningMap.replaceChildren();

    if (!getStage(selectedMapStageId)) {
      selectedMapStageId = getNextRequiredRoute() === "mapa" ? "evaluacion" : getNextRequiredRoute();
    }

    STAGES.forEach((stage, index) => {
      const status = getStageStatus(stage);
      const item = document.createElement("li");
      item.className = `route-step ${status.className}${selectedMapStageId === stage.id ? " selected" : ""}`;
      item.dataset.routeStep = stage.id;

      if (index > 0 && isStageCompleted(STAGES[index - 1])) {
        item.classList.add("connector-completed");
      }
      if (stage.type === "resource") item.classList.add("resource-step");

      const selector = document.createElement("button");
      selector.type = "button";
      selector.className = "route-node-button";
      selector.dataset.mapStage = stage.id;
      selector.setAttribute("aria-label", `Etapa ${index + 1}: ${stage.title}. ${status.label}`);
      selector.setAttribute("aria-pressed", String(selectedMapStageId === stage.id));
      if (status.className === "current") selector.setAttribute("aria-current", "step");

      const number = document.createElement("span");
      number.className = "route-node";
      number.setAttribute("aria-hidden", "true");
      number.textContent = status.className === "completed" ? "✓" : String(index + 1);

      if (status.className === "locked") {
        const lock = document.createElement("span");
        lock.className = "node-lock";
        number.append(lock);
      }

      const copy = document.createElement("span");
      copy.className = "route-node-copy";
      const name = document.createElement("strong");
      name.textContent = stage.title;
      const stateLabel = document.createElement("span");
      stateLabel.className = "route-node-state";
      stateLabel.textContent = status.label;
      if (status.className === "locked") stateLabel.setAttribute("aria-disabled", "true");
      copy.append(name, stateLabel);

      selector.append(number, copy);
      item.append(selector);
      elements.learningMap.append(item);
    });

    const selectedStage = getStage(selectedMapStageId) || STAGES[0];
    renderStageDetail(selectedStage);
    placeStageDetail();
    document.querySelector("#routeGuidance").textContent = getGuideMessage(getCompletedEvidenceCount());
  }

  function renderStageDetail(stage) {
    const index = STAGES.findIndex((item) => item.id === stage.id);
    const status = getStageStatus(stage);
    const detail = elements.stageDetail;
    detail.className = `stage-detail ${status.className}`;
    detail.replaceChildren();

    const header = document.createElement("div");
    header.className = "stage-detail-header";
    const eyebrow = document.createElement("span");
    eyebrow.className = "stage-detail-number";
    eyebrow.textContent = stage.type === "resource" ? "Recurso complementario" : `Etapa ${index + 1}`;
    const badge = document.createElement("span");
    badge.className = "stage-detail-status";
    badge.textContent = status.label;
    header.append(eyebrow, badge);

    const title = document.createElement("h2");
    title.textContent = stage.title;
    const description = document.createElement("p");
    description.className = "stage-detail-description";
    description.textContent = stage.description;

    const meta = document.createElement("dl");
    meta.className = "stage-detail-meta";
    const durationTerm = document.createElement("dt");
    durationTerm.textContent = "Duración estimada";
    const durationValue = document.createElement("dd");
    durationValue.textContent = stage.duration;
    const stateTerm = document.createElement("dt");
    stateTerm.textContent = "Estado";
    const stateValue = document.createElement("dd");
    stateValue.textContent = status.label;
    meta.append(durationTerm, durationValue, stateTerm, stateValue);

    const topicsTitle = document.createElement("h3");
    topicsTitle.textContent = "Temas de esta etapa";
    const topics = document.createElement("ul");
    topics.className = "stage-detail-topics";
    stage.topics.forEach((topic) => {
      const item = document.createElement("li");
      item.textContent = topic;
      topics.append(item);
    });

    detail.append(header, title, description, meta, topicsTitle, topics);

    if (status.className === "locked") {
      const requirement = document.createElement("p");
      requirement.className = "stage-requirement";
      requirement.textContent = getLockedMessage(stage.id);
      detail.append(requirement);
    } else if (stage.type === "resource") {
      const resourceNote = document.createElement("p");
      resourceNote.className = "resource-note";
      resourceNote.textContent = "Puedes consultarlo en cualquier momento. No es obligatorio para completar la unidad.";
      detail.append(resourceNote);
    }

    const actions = document.createElement("div");
    actions.className = "stage-detail-actions";
    const action = document.createElement("button");
    action.type = "button";
    action.className = `button ${status.className === "completed" || status.className === "locked" ? "button-secondary" : "button-primary"}`;

    if (status.className === "locked") {
      const pendingRoute = getNextRequiredRoute();
      const pendingStage = getStage(pendingRoute);
      action.dataset.route = pendingRoute;
      action.textContent = pendingStage ? `Continuar con ${pendingStage.title}` : "Volver al recorrido";
    } else {
      action.dataset.route = stage.id;
      action.textContent = status.className === "completed"
        ? "Repasar"
        : status.className === "current"
          ? "Continuar"
          : stage.type === "resource"
            ? "Abrir recurso"
            : "Comenzar";
    }

    actions.append(action);
    detail.append(actions);
    detail.classList.add("is-changing");
  }

  function placeStageDetail() {
    const selectedItem = elements.learningMap.querySelector(`[data-route-step="${selectedMapStageId}"]`);
    if (mapMobileViewport.matches && selectedItem) {
      selectedItem.append(elements.stageDetail);
    } else {
      elements.routeDetailColumn.append(elements.stageDetail);
    }
  }

  function selectMapStage(stageId, focusSelected = false) {
    if (!getStage(stageId)) return;
    selectedMapStageId = stageId;
    state.ui.mapSelection = stageId;
    saveState();
    renderMap();
    updateProgress();
    if (focusSelected) {
      requestAnimationFrame(() => elements.learningMap.querySelector(`[data-map-stage="${stageId}"]`)?.focus());
    }
  }

  function renderInteractiveVisuals() {
    document.querySelectorAll("[data-visual]").forEach((container) => {
      renderVisualInstance(container, container.dataset.visual);
    });
  }

  function renderVisualInstance(container, visualId) {
    const data = VISUAL_DATA[visualId];
    if (!data) return;
    container.replaceChildren();

    const instance = document.createElement("div");
    instance.className = `visual-instance ${data.kind}`;
    instance.dataset.visualInstance = visualId;

    if (["mind-map", "radial", "network"].includes(data.kind)) {
      instance.append(createNetworkDiagram(data));
    } else if (data.kind === "split-comparison") {
      instance.append(createSplitComparison(data));
    } else if (data.kind === "dual-comparison") {
      instance.append(createDualComparison(data));
    } else if (data.kind === "types") {
      instance.append(createTypesDiagram(data));
    } else if (["cycle", "process"].includes(data.kind)) {
      instance.append(createSequenceDiagram(data));
    }

    const detail = document.createElement("section");
    detail.className = "visual-detail";
    detail.setAttribute("aria-live", "polite");
    instance.append(detail);
    container.append(instance);
    selectVisualItem(instance, data.items[0].key);
  }

  function createNetworkDiagram(data) {
    const diagram = document.createElement("div");
    diagram.className = `network-diagram ${data.kind}-diagram`;

    const svg = createSvg("network-lines", "0 0 100 100");
    const center = document.createElement("div");
    center.className = "visual-center";
    center.textContent = data.center;
    diagram.append(svg, center);

    data.items.forEach((item, index) => {
      const angle = -90 + (360 / data.items.length) * index;
      const radians = (angle * Math.PI) / 180;
      const x = 50 + Math.cos(radians) * 36;
      const y = 50 + Math.sin(radians) * 38;
      const line = createSvgNode("line", { x1: 50, y1: 50, x2: x, y2: y });
      svg.append(line);

      const button = createVisualItemButton(item, index);
      button.style.left = `${x}%`;
      button.style.top = `${y}%`;
      diagram.append(button);
    });
    return diagram;
  }

  function createSplitComparison(data) {
    const diagram = document.createElement("div");
    diagram.className = "split-comparison-diagram";

    const shared = document.createElement("div");
    shared.className = "comparison-shared";
    shared.textContent = data.center;

    const headings = document.createElement("div");
    headings.className = "comparison-headings";
    const left = document.createElement("strong");
    left.textContent = data.leftLabel;
    const center = document.createElement("span");
    center.textContent = "Criterio";
    const right = document.createElement("strong");
    right.textContent = data.rightLabel;
    headings.append(left, center, right);

    const criteria = document.createElement("div");
    criteria.className = "comparison-criteria";
    data.items.forEach((item, index) => criteria.append(createVisualItemButton(item, index, "criterion-button", false)));
    diagram.append(shared, headings, criteria);
    return diagram;
  }

  function createDualComparison(data) {
    const diagram = document.createElement("div");
    diagram.className = "dual-comparison-diagram";
    const center = document.createElement("div");
    center.className = "dual-common";
    center.textContent = data.center;

    const first = createVisualItemButton(data.items[0], 0, "dual-option");
    const second = createVisualItemButton(data.items[1], 1, "dual-option");
    diagram.append(first, center, second);
    return diagram;
  }

  function createTypesDiagram(data) {
    const diagram = document.createElement("div");
    diagram.className = "types-diagram";
    data.items.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "type-node";
      const order = document.createElement("span");
      order.className = "type-node-order";
      order.textContent = String(index + 1).padStart(2, "0");
      wrapper.append(order, createVisualItemButton(item, index, "type-option"));
      diagram.append(wrapper);
    });
    return diagram;
  }

  function createSequenceDiagram(data) {
    const diagram = document.createElement("ol");
    diagram.className = `sequence-diagram ${data.kind}-diagram`;
    data.items.forEach((item, index) => {
      const listItem = document.createElement("li");
      const order = document.createElement("span");
      order.className = "sequence-order";
      order.textContent = String(index + 1);
      const button = createVisualItemButton(item, index, "sequence-option");
      listItem.append(order, button);
      diagram.append(listItem);
    });
    if (data.kind === "cycle") {
      const returnItem = document.createElement("li");
      returnItem.className = "cycle-return";
      returnItem.textContent = "El nuevo conocimiento inicia otro ciclo";
      diagram.append(returnItem);
    }
    return diagram;
  }

  function createVisualItemButton(item, index, className = "visual-item-button", showIcon = true) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `${className} branch-${(index % 4) + 1}`;
    button.dataset.visualItem = item.key;
    button.setAttribute("aria-pressed", "false");
    if (showIcon) button.append(createVisualIcon(item.icon || "nodes"));
    const label = document.createElement("span");
    label.textContent = item.label;
    button.append(label);
    return button;
  }

  function selectVisualItem(instance, key) {
    const data = VISUAL_DATA[instance.dataset.visualInstance];
    const item = data?.items.find((entry) => entry.key === key);
    if (!data || !item) return;
    instance.querySelectorAll("[data-visual-item]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.visualItem === key));
    });

    const detail = instance.querySelector(".visual-detail");
    detail.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = item.label;

    if (data.kind === "split-comparison") {
      const comparison = document.createElement("div");
      comparison.className = "selected-comparison";
      const left = document.createElement("section");
      const leftLabel = document.createElement("span");
      leftLabel.textContent = data.leftLabel;
      const leftText = document.createElement("p");
      leftText.textContent = item.left;
      left.append(leftLabel, leftText);
      const right = document.createElement("section");
      const rightLabel = document.createElement("span");
      rightLabel.textContent = data.rightLabel;
      const rightText = document.createElement("p");
      rightText.textContent = item.right;
      right.append(rightLabel, rightText);
      comparison.append(left, right);
      detail.append(heading, comparison);
      return;
    }

    const summary = document.createElement("p");
    summary.className = "visual-detail-summary";
    summary.textContent = item.summary;
    detail.append(heading, summary);

    if (Array.isArray(item.fields) && item.fields.length) {
      const fields = document.createElement("dl");
      fields.className = "visual-detail-fields";
      item.fields.forEach(([term, value]) => {
        const dt = document.createElement("dt");
        dt.textContent = term;
        const dd = document.createElement("dd");
        dd.textContent = value;
        fields.append(dt, dd);
      });
      detail.append(fields);
    }

    if (item.example) {
      const example = document.createElement("p");
      example.className = "visual-example";
      const label = document.createElement("strong");
      label.textContent = "Ejemplo: ";
      example.append(label, document.createTextNode(item.example));
      detail.append(example);
    }
  }

  function createSvg(className, viewBox) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    return svg;
  }

  function createSvgNode(tagName, attributes) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tagName);
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, String(value)));
    return node;
  }

  function createVisualIcon(type) {
    const svg = createSvg("visual-icon", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    const add = (tag, attrs) => svg.append(createSvgNode(tag, attrs));
    if (["people", "role"].includes(type)) {
      add("circle", { cx: 9, cy: 8, r: 3 });
      add("path", { d: "M3.5 19c.8-4 2.7-6 5.5-6s4.7 2 5.5 6" });
      add("path", { d: "M16 7.5a2.5 2.5 0 0 1 0 5M17 14c2 .8 3 2.4 3.5 5" });
    } else if (["chat", "feedback", "help"].includes(type)) {
      add("path", { d: "M4 5h16v11H9l-5 4V5Z" });
      add("path", { d: type === "help" ? "M10 9a2.2 2.2 0 1 1 3.2 2c-1.2.6-1.2 1.3-1.2 2" : "M8 9h8M8 12h6" });
      if (type === "help") add("circle", { cx: 12, cy: 16, r: ".5" });
    } else if (["document", "folder", "screen"].includes(type)) {
      if (type === "folder") {
        add("path", { d: "M3 6h7l2 2h9v11H3V6Z" });
      } else if (type === "screen") {
        add("rect", { x: 3, y: 4, width: 18, height: 13, rx: 1 });
        add("path", { d: "M8 21h8M12 17v4" });
      } else {
        add("path", { d: "M6 3h8l4 4v14H6V3Z" });
        add("path", { d: "M14 3v5h4M9 12h6M9 16h6" });
      }
    } else if (["target", "compass", "search"].includes(type)) {
      if (type === "search") {
        add("circle", { cx: 10, cy: 10, r: 6 });
        add("path", { d: "m15 15 5 5" });
      } else {
        add("circle", { cx: 12, cy: 12, r: 9 });
        add("circle", { cx: 12, cy: 12, r: 4 });
        add("path", { d: "m12 12 6-6" });
      }
    } else if (["calendar", "clock"].includes(type)) {
      if (type === "clock") {
        add("circle", { cx: 12, cy: 12, r: 9 });
        add("path", { d: "M12 7v6l4 2" });
      } else {
        add("rect", { x: 3, y: 5, width: 18, height: 16, rx: 2 });
        add("path", { d: "M7 3v4M17 3v4M3 10h18" });
      }
    } else if (["check", "alert"].includes(type)) {
      add("circle", { cx: 12, cy: 12, r: 9 });
      add("path", { d: type === "check" ? "m8 12 3 3 5-6" : "M12 7v6M12 17h.01" });
    } else if (["link", "tool", "flip", "flash"].includes(type)) {
      if (type === "link") {
        add("path", { d: "M9 15 7 17a3 3 0 0 1-4-4l3-3a3 3 0 0 1 4 0M15 9l2-2a3 3 0 0 1 4 4l-3 3a3 3 0 0 1-4 0M8 16l8-8" });
      } else if (type === "flash") {
        add("path", { d: "M13 2 5 14h7l-1 8 8-12h-7l1-8Z" });
      } else if (type === "flip") {
        add("path", { d: "M4 7h11l-3-3M20 17H9l3 3" });
      } else {
        add("path", { d: "M14 6a4 4 0 0 0-5 5L3 17l4 4 6-6a4 4 0 0 0 5-5l-4 2-2-2 2-4Z" });
      }
    } else {
      add("circle", { cx: 12, cy: 12, r: 3 });
      add("path", { d: "M12 3v4M12 17v4M3 12h4M17 12h4" });
    }
    return svg;
  }

  function openVisualDialog(visualId, trigger) {
    const data = VISUAL_DATA[visualId];
    if (!data || !elements.visualDialog) return;
    lastVisualTrigger = trigger;
    elements.visualDialogTitle.textContent = data.title;
    elements.visualDialogBody.replaceChildren();
    const stage = document.createElement("div");
    stage.className = "visual-stage dialog-visual-stage";
    renderVisualInstance(stage, visualId);
    elements.visualDialogBody.append(stage);
    if (typeof elements.visualDialog.showModal === "function") elements.visualDialog.showModal();
  }

  function closeVisualDialog() {
    if (elements.visualDialog?.open) elements.visualDialog.close();
    lastVisualTrigger?.focus();
    lastVisualTrigger = null;
  }

  function loadVideo(button) {
    const slot = button.closest("[data-video-slot]");
    if (!slot) return;
    const videoId = button.dataset.loadVideo;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
    iframe.title = button.dataset.videoTitle || "Video educativo";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    slot.replaceChildren(iframe);
  }

  function handleTypeScenario(answer) {
    const feedback = document.querySelector("#typeScenarioFeedback");
    document.querySelectorAll("[data-type-scenario]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.typeScenario === answer));
    });
    if (answer === "base") {
      feedback.className = "feedback good";
      feedback.textContent = "Correcto. La continuidad del mismo equipo durante el semestre corresponde a un grupo base.";
    } else {
      feedback.className = "feedback bad";
      feedback.textContent = "Revisa la duración y la estabilidad: el equipo permanece durante todo el semestre.";
    }
  }

  function renderResourceGallery(filter = "todos") {
    const gallery = document.querySelector("#resourceGallery");
    if (!gallery) return;
    resourceFilter = filter;
    gallery.replaceChildren();
    const resources = filter === "todos" ? RESOURCE_LIBRARY : RESOURCE_LIBRARY.filter((item) => item.type === filter);

    resources.forEach((resource) => {
      const article = document.createElement("article");
      article.className = "resource-card";
      const meta = document.createElement("div");
      meta.className = "resource-card-meta";
      const type = document.createElement("span");
      type.textContent = resource.typeLabel;
      const topic = document.createElement("span");
      topic.textContent = resource.topic;
      meta.append(type, topic);
      const title = document.createElement("h3");
      title.textContent = resource.title;
      const description = document.createElement("p");
      description.textContent = resource.description;
      const source = document.createElement("p");
      source.className = "resource-card-source";
      source.textContent = `${resource.source} · ${resource.time}`;

      let action;
      if (resource.route) {
        action = document.createElement("button");
        action.type = "button";
        action.dataset.route = resource.route;
      } else {
        action = document.createElement("a");
        action.href = resource.url;
        action.target = "_blank";
        action.rel = "noopener noreferrer";
      }
      action.className = "button button-secondary";
      action.textContent = "Abrir recurso";
      article.append(meta, title, description, source, action);
      gallery.append(article);
    });

    document.querySelectorAll("[data-resource-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.resourceFilter === filter));
    });
  }

  function getCompletedEvidenceCount() {
    return state.completedTopics.length + state.completedActivities.length + (state.evaluation.passed ? 1 : 0);
  }

  function getProgressPercent() {
    return Math.round((getCompletedEvidenceCount() / TOTAL_EVIDENCES) * 100);
  }

  function getCompletedStageCount() {
    return STAGES.filter((stage) => stage.type !== "resource" && isStageCompleted(stage)).length;
  }

  function updateProgress() {
    const completed = getCompletedEvidenceCount();
    const percent = getProgressPercent();
    const sidebarText = document.querySelector("#sidebarProgressText");
    const sidebarBar = document.querySelector("#sidebarProgressBar");
    const headerText = document.querySelector("#headerProgressText");
    const headerBar = document.querySelector("#headerProgressBar");
    const progressTrack = sidebarBar.closest("[role='progressbar']");

    sidebarText.textContent = `${percent}%`;
    sidebarBar.style.width = `${percent}%`;
    headerText.textContent = `${percent}%`;
    headerBar.style.width = `${percent}%`;
    progressTrack.setAttribute("aria-valuenow", String(percent));
    document.querySelector("#progressDetail").textContent = `${completed} de ${TOTAL_EVIDENCES} evidencias completadas`;

    const mapPercent = document.querySelector("#mapProgressPercent");
    const mapBar = document.querySelector("#mapProgressBar");
    const mapTrack = document.querySelector("#mapProgressTrack");
    const mapStageProgress = document.querySelector("#mapStageProgress");
    if (mapPercent && mapBar && mapTrack && mapStageProgress) {
      const completedStages = getCompletedStageCount();
      const mandatoryStages = STAGES.filter((stage) => stage.type !== "resource").length;
      mapPercent.textContent = `${percent}%`;
      mapBar.style.width = `${percent}%`;
      mapTrack.setAttribute("aria-valuenow", String(percent));
      mapStageProgress.textContent = `${completedStages} de ${mandatoryStages} etapas formativas completadas`;
    }
  }

  function getGuideMessage(completed) {
    if (completed === 0) return "Comienza por la introducción para conocer el propósito de la unidad.";
    if (state.completedTopics.length < TOPIC_IDS.length) {
      const next = getStage(getNextRequiredRoute());
      return `Buen avance. Tu siguiente paso es “${next.title}”.`;
    }
    if (state.completedActivities.length < ACTIVITY_IDS.length) {
      return `La teoría está completa. Te faltan ${ACTIVITY_IDS.length - state.completedActivities.length} actividades prácticas.`;
    }
    if (!state.evaluation.passed) return "Ya desbloqueaste la evaluación final. Integra lo aprendido y busca superar el 70%.";
    return `Recorrido completado. Tu mejor evaluación es ${state.evaluation.bestScore}%. Puedes revisar el anexo y descargar la guía.`;
  }

  function updateTopicStatuses() {
    TOPIC_IDS.forEach((id) => {
      document.querySelectorAll(`[data-topic-status="${id}"]`).forEach((badge) => {
        const completed = state.completedTopics.includes(id);
        const unlocked = isRouteUnlocked(id);
        badge.className = "topic-status";
        if (completed) {
          badge.classList.add("completed");
          badge.textContent = "Completada";
        } else if (unlocked) {
          badge.classList.add("in-progress");
          badge.textContent = "Disponible";
        } else {
          badge.textContent = "Bloqueada";
        }
      });
    });
  }

  function updateActivityStatuses() {
    const activitiesUnlocked = isRouteUnlocked("actividades");
    const allActivitiesDone = ACTIVITY_IDS.every((id) => state.completedActivities.includes(id));
    const activityBadge = document.querySelector("#activitiesStatus");
    activityBadge.className = "topic-status";
    if (allActivitiesDone) {
      activityBadge.classList.add("completed");
      activityBadge.textContent = "Completada";
    } else if (activitiesUnlocked) {
      activityBadge.classList.add("in-progress");
      activityBadge.textContent = `${state.completedActivities.length} de ${ACTIVITY_IDS.length} completadas`;
    } else {
      activityBadge.textContent = "Bloqueada";
    }

    const evaluationBadge = document.querySelector("#evaluationStatus");
    evaluationBadge.className = "topic-status";
    if (state.evaluation.passed) {
      evaluationBadge.classList.add("completed");
      evaluationBadge.textContent = `Aprobada · ${state.evaluation.bestScore}%`;
    } else if (isRouteUnlocked("evaluacion")) {
      evaluationBadge.classList.add("in-progress");
      evaluationBadge.textContent = "Disponible";
    } else {
      evaluationBadge.textContent = "Bloqueada";
    }

    document.querySelectorAll("[data-activity-tab]").forEach((button) => {
      const id = button.dataset.activityTab;
      const base = button.textContent.replace(/^✓\s*/, "");
      button.textContent = state.completedActivities.includes(id) ? `✓ ${base}` : base;
    });
  }

  function updateTopicChecks() {
    TOPIC_IDS.forEach((id) => {
      const button = document.querySelector(`[data-check-topic="${id}"]`);
      const feedback = document.querySelector(`[data-topic-feedback="${id}"]`);
      if (!button || !feedback) return;
      if (state.completedTopics.includes(id)) {
        button.textContent = id === "estrategias" ? "Ir a las actividades" : "Continuar al siguiente tema";
        button.dataset.readyNext = "true";
        feedback.textContent = "Tema completado. Puedes repasarlo cuando lo necesites.";
        feedback.className = "feedback good";
      }
    });
  }

  function handleTopicCheck(topicId) {
    const button = document.querySelector(`[data-check-topic="${topicId}"]`);
    const feedback = document.querySelector(`[data-topic-feedback="${topicId}"]`);
    const topicIndex = TOPIC_IDS.indexOf(topicId);
    const nextRoute = topicIndex === TOPIC_IDS.length - 1 ? "actividades" : TOPIC_IDS[topicIndex + 1];

    if (button.dataset.readyNext === "true") {
      navigate(nextRoute);
      return;
    }

    const selected = document.querySelector(`input[name="check-${topicId}"]:checked`);
    if (!selected) {
      feedback.textContent = "Selecciona una respuesta antes de comprobar.";
      feedback.className = "feedback bad";
      return;
    }

    const config = TOPIC_CHECKS[topicId];
    if (selected.value !== config.correct) {
      feedback.textContent = config.error;
      feedback.className = "feedback bad";
      return;
    }

    if (!state.completedTopics.includes(topicId)) state.completedTopics.push(topicId);
    saveState();
    feedback.textContent = config.success;
    feedback.className = "feedback good";
    button.dataset.readyNext = "true";
    button.textContent = topicId === "estrategias" ? "Ir a las actividades" : "Continuar al siguiente tema";
    updateChrome();
    showToast("Tema completado. Se desbloqueó la siguiente etapa.");
  }

  function updateToolRecommendation() {
    const select = document.querySelector("#toolNeed");
    const result = document.querySelector("#toolRecommendation");
    if (!select || !result) return;
    const recommendation = TOOL_DATA[select.value] || TOOL_DATA.redactar;
    result.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = recommendation.title;
    const detail = document.createElement("span");
    detail.textContent = recommendation.detail;
    result.append(title, detail);
  }

  function activateActivityTab(id) {
    const safeId = ACTIVITY_IDS.includes(id) ? id : "diagnostico";
    state.ui.activityTab = safeId;
    saveState();
    document.querySelectorAll("[data-activity-tab]").forEach((button) => {
      button.setAttribute("aria-selected", String(button.dataset.activityTab === safeId));
    });
    document.querySelectorAll("[data-activity-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.activityPanel !== safeId;
    });
  }

  function activateEvaluationTab(id) {
    const valid = ["prueba", "rubrica", "lista"].includes(id) ? id : "prueba";
    state.ui.evaluationTab = valid;
    saveState();
    document.querySelectorAll("[data-evaluation-tab]").forEach((button) => {
      button.setAttribute("aria-selected", String(button.dataset.evaluationTab === valid));
    });
    document.querySelectorAll("[data-evaluation-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.evaluationPanel !== valid;
    });
  }

  function completeActivity(id) {
    if (!state.completedActivities.includes(id)) state.completedActivities.push(id);
    state.activityData[id].completed = true;
    state.evaluation.unlocked = ACTIVITY_IDS.every((activityId) => state.completedActivities.includes(activityId));
    saveState();
    updateChrome();
    showToast(state.evaluation.unlocked ? "Actividad completada. La evaluación final quedó desbloqueada." : "Actividad completada y progreso guardado.");
  }

  function renderDiagnostic() {
    const container = document.querySelector("#diagnosticQuiz");
    const data = state.activityData.diagnostico;
    const feedback = document.querySelector("#diagnosticFeedback");
    const checkButton = document.querySelector("#diagnosticCheck");
    const nextButton = document.querySelector("#diagnosticNext");
    const retryButton = document.querySelector("#diagnosticRetry");
    document.querySelector("#diagnosticAttempts").textContent = `Intentos: ${data.attempts}`;

    if (data.completed) {
      container.replaceChildren();
      const summary = document.createElement("div");
      summary.className = "generated-plan-content";
      const title = document.createElement("h3");
      title.textContent = "Diagnóstico completado";
      const text = document.createElement("p");
      text.textContent = `Respondiste correctamente las ${DIAGNOSTIC_QUESTIONS.length} preguntas. Puedes reiniciar la actividad para practicar de nuevo.`;
      summary.append(title, text);
      container.append(summary);
      checkButton.hidden = true;
      nextButton.hidden = true;
      retryButton.hidden = true;
      feedback.textContent = "Resultado guardado.";
      feedback.className = "feedback feedback-block good";
      return;
    }

    if (!Array.isArray(data.queue) || data.queue.length === 0) {
      data.queue = DIAGNOSTIC_QUESTIONS.map((question) => question.id);
      data.current = 0;
    }
    const questionId = data.queue[Math.min(data.current, data.queue.length - 1)];
    const question = DIAGNOSTIC_QUESTIONS.find((item) => item.id === questionId) || DIAGNOSTIC_QUESTIONS[0];
    const savedAnswer = data.answers[question.id];

    container.replaceChildren();
    const progress = document.createElement("div");
    progress.className = "question-progress";
    const progressText = document.createElement("span");
    progressText.textContent = `Pregunta ${data.current + 1} de ${data.queue.length}`;
    const track = document.createElement("span");
    track.className = "question-progress-track";
    const fill = document.createElement("span");
    fill.style.width = `${((data.current + 1) / data.queue.length) * 100}%`;
    track.append(fill);
    progress.append(progressText, track);

    const questionBlock = document.createElement("div");
    questionBlock.className = "diagnostic-question";
    const heading = document.createElement("h3");
    heading.textContent = question.question;
    const options = document.createElement("div");
    options.className = "diagnostic-options";

    question.options.forEach(([value, labelText]) => {
      const label = document.createElement("label");
      if (data.checked && value === question.correct) label.classList.add("correct");
      if (data.checked && savedAnswer?.selected === value && value !== question.correct) label.classList.add("incorrect");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `diagnostic-${question.id}`;
      radio.value = value;
      radio.checked = savedAnswer?.selected === value;
      radio.disabled = Boolean(data.checked);
      const text = document.createElement("span");
      text.textContent = labelText;
      label.append(radio, text);
      options.append(label);
    });

    questionBlock.append(heading, options);
    container.append(progress, questionBlock);
    checkButton.hidden = Boolean(data.checked);
    nextButton.hidden = !data.checked;
    retryButton.hidden = true;

    if (data.checked && savedAnswer) {
      feedback.textContent = `${savedAnswer.correct ? "Correcto. " : "Respuesta incorrecta. "}${question.explanation}`;
      feedback.className = `feedback feedback-block ${savedAnswer.correct ? "good" : "bad"}`;
      nextButton.textContent = data.current === data.queue.length - 1 ? "Ver resultado" : "Siguiente";
    } else {
      feedback.textContent = "";
      feedback.className = "feedback feedback-block";
    }
  }

  function checkDiagnosticAnswer() {
    const data = state.activityData.diagnostico;
    const questionId = data.queue[data.current];
    const question = DIAGNOSTIC_QUESTIONS.find((item) => item.id === questionId);
    const selected = document.querySelector(`input[name="diagnostic-${questionId}"]:checked`);
    const feedback = document.querySelector("#diagnosticFeedback");
    if (!selected) {
      feedback.textContent = "Selecciona una respuesta para continuar.";
      feedback.className = "feedback feedback-block bad";
      return;
    }

    if (!data.runStarted) {
      data.attempts += 1;
      data.runStarted = true;
    }
    data.answers[questionId] = { selected: selected.value, correct: selected.value === question.correct };
    data.checked = true;
    saveState();
    renderDiagnostic();
  }

  function advanceDiagnostic() {
    const data = state.activityData.diagnostico;
    if (data.current < data.queue.length - 1) {
      data.current += 1;
      data.checked = Boolean(data.answers[data.queue[data.current]]);
      saveState();
      renderDiagnostic();
      return;
    }

    const incorrect = DIAGNOSTIC_QUESTIONS.filter((question) => !data.answers[question.id]?.correct).map((question) => question.id);
    data.score = DIAGNOSTIC_QUESTIONS.length - incorrect.length;
    data.runStarted = false;
    const feedback = document.querySelector("#diagnosticFeedback");
    const nextButton = document.querySelector("#diagnosticNext");
    const retryButton = document.querySelector("#diagnosticRetry");
    nextButton.hidden = true;

    if (incorrect.length === 0) {
      completeActivity("diagnostico");
      renderDiagnostic();
      return;
    }

    feedback.textContent = `Tienes ${data.score} de ${DIAGNOSTIC_QUESTIONS.length}. Reintenta únicamente las ${incorrect.length} preguntas incorrectas.`;
    feedback.className = "feedback feedback-block bad";
    retryButton.hidden = false;
    retryButton.dataset.incorrect = incorrect.join(",");
    saveState();
  }

  function retryDiagnosticIncorrect() {
    const data = state.activityData.diagnostico;
    const incorrect = DIAGNOSTIC_QUESTIONS.filter((question) => !data.answers[question.id]?.correct).map((question) => question.id);
    incorrect.forEach((id) => delete data.answers[id]);
    data.queue = incorrect;
    data.current = 0;
    data.checked = false;
    data.runStarted = false;
    saveState();
    renderDiagnostic();
  }

  function renderClassification(showResults = false) {
    const container = document.querySelector("#classificationItems");
    const data = state.activityData.clasificacion;
    document.querySelector("#classificationAttempts").textContent = `Intentos: ${data.attempts}`;
    container.replaceChildren();

    CLASSIFICATION_ITEMS.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "classification-row";
      if (showResults || data.completed) {
        row.classList.add(data.results[item.id] ? "correct" : "incorrect");
      }
      const text = document.createElement("p");
      text.textContent = `${index + 1}. ${item.text}`;
      const select = document.createElement("select");
      select.dataset.classificationId = item.id;
      select.setAttribute("aria-label", `Clasificación para la situación ${index + 1}`);
      [
        ["", "Selecciona una categoría"],
        ["individual", "Trabajo individual"],
        ["cooperativo", "Trabajo cooperativo"],
        ["colaborativo", "Trabajo colaborativo"]
      ].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      });
      select.value = data.selections[item.id] || "";
      row.append(text, select);
      if (showResults || data.completed) {
        const explanation = document.createElement("p");
        explanation.className = "row-explanation";
        explanation.textContent = `${data.results[item.id] ? "Correcto." : `Respuesta esperada: ${categoryLabel(item.correct)}.`} ${item.explanation}`;
        row.append(explanation);
      }
      container.append(row);
    });

    const feedback = document.querySelector("#classificationFeedback");
    if (data.completed) {
      feedback.textContent = `Actividad completada: ${CLASSIFICATION_ITEMS.length} de ${CLASSIFICATION_ITEMS.length} situaciones correctas.`;
      feedback.className = "feedback feedback-block good";
    }
  }

  function categoryLabel(value) {
    return {
      individual: "trabajo individual",
      cooperativo: "trabajo cooperativo",
      colaborativo: "trabajo colaborativo"
    }[value];
  }

  function checkClassification() {
    const data = state.activityData.clasificacion;
    const selections = [...document.querySelectorAll("[data-classification-id]")];
    const feedback = document.querySelector("#classificationFeedback");
    if (selections.some((select) => !select.value)) {
      feedback.textContent = "Clasifica todas las situaciones antes de comprobar.";
      feedback.className = "feedback feedback-block bad";
      return;
    }

    data.attempts += 1;
    data.results = {};
    CLASSIFICATION_ITEMS.forEach((item) => {
      data.results[item.id] = data.selections[item.id] === item.correct;
    });
    data.score = Object.values(data.results).filter(Boolean).length;
    saveState();
    renderClassification(true);
    if (data.score === CLASSIFICATION_ITEMS.length) {
      completeActivity("clasificacion");
      renderClassification(true);
    } else {
      feedback.textContent = `Tienes ${data.score} de ${CLASSIFICATION_ITEMS.length}. Revisa las explicaciones y ajusta las clasificaciones.`;
      feedback.className = "feedback feedback-block bad";
    }
  }

  function renderMatching(showResults = false) {
    const container = document.querySelector("#matchingItems");
    const data = state.activityData.relacionar;
    document.querySelector("#matchingAttempts").textContent = `Intentos: ${data.attempts}`;
    container.replaceChildren();

    MATCHING_ITEMS.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "matching-row";
      if (showResults || data.completed) row.classList.add(data.results[item.id] ? "correct" : "incorrect");
      const text = document.createElement("p");
      text.textContent = `${index + 1}. ${item.need}`;
      const select = document.createElement("select");
      select.dataset.matchingId = item.id;
      select.setAttribute("aria-label", `Herramienta para ${item.need}`);
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "Selecciona una herramienta";
      select.append(empty);
      MATCHING_OPTIONS.forEach((tool) => {
        const option = document.createElement("option");
        option.value = tool;
        option.textContent = tool;
        select.append(option);
      });
      select.value = data.selections[item.id] || "";
      row.append(text, select);
      if (showResults || data.completed) {
        const explanation = document.createElement("p");
        explanation.className = "row-explanation";
        explanation.textContent = `${data.results[item.id] ? "Correcto." : `Respuesta esperada: ${item.correct}.`} ${item.explanation}`;
        row.append(explanation);
      }
      container.append(row);
    });

    const feedback = document.querySelector("#matchingFeedback");
    if (data.completed) {
      feedback.textContent = "Actividad completada. Relacionaste correctamente las seis necesidades.";
      feedback.className = "feedback feedback-block good";
    }
  }

  function checkMatching() {
    const data = state.activityData.relacionar;
    const selects = [...document.querySelectorAll("[data-matching-id]")];
    const feedback = document.querySelector("#matchingFeedback");
    if (selects.some((select) => !select.value)) {
      feedback.textContent = "Relaciona todas las necesidades antes de comprobar.";
      feedback.className = "feedback feedback-block bad";
      return;
    }

    data.attempts += 1;
    data.results = {};
    MATCHING_ITEMS.forEach((item) => {
      data.results[item.id] = data.selections[item.id] === item.correct;
    });
    data.score = Object.values(data.results).filter(Boolean).length;
    saveState();
    renderMatching(true);
    if (data.score === MATCHING_ITEMS.length) {
      completeActivity("relacionar");
      renderMatching(true);
    } else {
      feedback.textContent = `Tienes ${data.score} de ${MATCHING_ITEMS.length}. Revisa la función pedagógica de cada recurso.`;
      feedback.className = "feedback feedback-block bad";
    }
  }

  function restoreTeamBuilder() {
    const form = document.querySelector("#teamBuilderForm");
    const data = state.activityData.equipo;
    document.querySelector("#teamAttempts").textContent = `Intentos: ${data.attempts}`;
    Object.entries(data.selections || {}).forEach(([name, value]) => {
      if (form.elements[name]) form.elements[name].value = value;
    });
    if (data.completed) {
      renderTeamPlan(data.selections);
      const feedback = document.querySelector("#teamFeedback");
      feedback.textContent = "Actividad completada. El plan responde a los problemas del equipo.";
      feedback.className = "feedback feedback-block good";
    }
  }

  function checkTeamBuilder() {
    const form = document.querySelector("#teamBuilderForm");
    const data = state.activityData.equipo;
    const feedback = document.querySelector("#teamFeedback");
    const selections = Object.fromEntries(new FormData(form).entries());
    data.selections = selections;

    if (Object.keys(TEAM_CORRECT).some((key) => !selections[key])) {
      feedback.textContent = "Selecciona las seis decisiones antes de generar el plan.";
      feedback.className = "feedback feedback-block bad";
      saveState();
      return;
    }

    data.attempts += 1;
    const correctKeys = Object.keys(TEAM_CORRECT).filter((key) => selections[key] === TEAM_CORRECT[key]);
    saveState();
    document.querySelector("#teamAttempts").textContent = `Intentos: ${data.attempts}`;
    if (correctKeys.length !== Object.keys(TEAM_CORRECT).length) {
      document.querySelector("#generatedTeamPlan").replaceChildren();
      feedback.textContent = `Tienes ${correctKeys.length} de 6 decisiones pertinentes. Prioriza integración, responsabilidades, canal único y evidencia.`;
      feedback.className = "feedback feedback-block bad";
      return;
    }

    renderTeamPlan(selections);
    feedback.textContent = "Plan coherente: organiza el objetivo, los roles, la comunicación y la evidencia.";
    feedback.className = "feedback feedback-block good";
    completeActivity("equipo");
  }

  function renderTeamPlan(selections) {
    const container = document.querySelector("#generatedTeamPlan");
    container.replaceChildren();
    const panel = document.createElement("div");
    panel.className = "generated-plan-content";
    const title = document.createElement("h3");
    title.textContent = "Plan grupal generado";
    const list = document.createElement("dl");
    [
      ["Objetivo", selections.objective],
      ["Roles", selections.roles],
      ["Herramienta", selections.tool],
      ["Comunicación", selections.channel],
      ["Evidencia", selections.evidence],
      ["Norma", selections.rule]
    ].forEach(([label, value]) => {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value || "Pendiente";
      list.append(term, description);
    });
    panel.append(title, list);
    container.append(panel);
  }

  function normalizeText(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function analyzeCaseResponse(response) {
    const text = normalizeText(response);
    return {
      acuerdos: /acuerdo|norma|horario|canal|compromiso/.test(text),
      roles: /\brol|roles|coordinador|relator|revisor|responsable|curador/.test(text),
      herramienta: /google docs|documento compartido|trello|padlet|teams|meet|foro|moodle|miro|planner|notion/.test(text),
      evidencia: /evidencia|historial|version|comentario|acta|tablero|captura|registro/.test(text),
      retroalimentacion: /retroaliment|revision entre pares|revisar|comentarios|sugerencias|coevalu/.test(text)
    };
  }

  function restoreCaseActivity() {
    const data = state.activityData.caso;
    document.querySelector("#caseAttempts").textContent = `Intentos: ${data.attempts}`;
    document.querySelector("#caseResponse").value = data.response || "";
    if (Object.keys(data.criteria || {}).length) renderCaseCriteria(data.criteria);
    if (data.completed) {
      const feedback = document.querySelector("#caseFeedback");
      feedback.textContent = "Actividad completada. La propuesta integra los cinco criterios pedagógicos.";
      feedback.className = "feedback feedback-block good";
    }
  }

  function checkCaseActivity() {
    const data = state.activityData.caso;
    const response = document.querySelector("#caseResponse").value.trim();
    const feedback = document.querySelector("#caseFeedback");
    if (!response) {
      feedback.textContent = "Escribe una propuesta antes de comprobar.";
      feedback.className = "feedback feedback-block bad";
      return;
    }

    data.attempts += 1;
    data.response = response;
    data.criteria = analyzeCaseResponse(response);
    saveState();
    document.querySelector("#caseAttempts").textContent = `Intentos: ${data.attempts}`;
    renderCaseCriteria(data.criteria);
    const passed = Object.values(data.criteria).filter(Boolean).length;
    if (passed === 5) {
      feedback.textContent = "Propuesta completa: articula organización, tecnología, evidencia y mejora entre pares.";
      feedback.className = "feedback feedback-block good";
      completeActivity("caso");
    } else {
      feedback.textContent = `Cumpliste ${passed} de 5 criterios. Agrega los elementos marcados como pendientes y vuelve a comprobar.`;
      feedback.className = "feedback feedback-block bad";
    }
  }

  function renderCaseCriteria(criteria) {
    const labels = {
      acuerdos: "Acuerdos de trabajo",
      roles: "Roles o responsabilidades",
      herramienta: "Herramienta digital",
      evidencia: "Evidencia del proceso",
      retroalimentacion: "Retroalimentación"
    };
    const container = document.querySelector("#caseCriteriaResult");
    container.replaceChildren();
    const list = document.createElement("ul");
    Object.entries(labels).forEach(([key, label]) => {
      const item = document.createElement("li");
      item.className = criteria[key] ? "criterion-pass" : "criterion-miss";
      item.textContent = `${criteria[key] ? "Cumplido" : "Pendiente"}: ${label}`;
      list.append(item);
    });
    container.append(list);
  }

  function resetActivity(id) {
    const labels = {
      diagnostico: "diagnóstico conceptual",
      clasificacion: "clasificación",
      relacionar: "relación de herramientas",
      equipo: "construcción de equipo",
      caso: "caso aplicado"
    };
    if (!window.confirm(`¿Deseas reiniciar la actividad de ${labels[id]}? Se borrarán sus respuestas e intentos.`)) return;
    const fresh = initialActivityData();
    state.activityData[id] = fresh[id];
    state.completedActivities = state.completedActivities.filter((activityId) => activityId !== id);
    state.evaluation.unlocked = false;
    state.evaluation.passed = false;
    state.evaluation.lastSubmission = null;
    saveState();
    if (id === "diagnostico") renderDiagnostic();
    if (id === "clasificacion") renderClassification();
    if (id === "relacionar") renderMatching();
    if (id === "equipo") resetTeamBuilderForm();
    if (id === "caso") resetCaseForm();
    renderEvaluation();
    updateChrome();
    showToast("Actividad reiniciada.");
  }

  function resetTeamBuilderForm() {
    document.querySelector("#teamBuilderForm").reset();
    document.querySelector("#generatedTeamPlan").replaceChildren();
    document.querySelector("#teamFeedback").textContent = "";
    document.querySelector("#teamAttempts").textContent = `Intentos: ${state.activityData.equipo.attempts}`;
  }

  function resetCaseForm() {
    document.querySelector("#caseResponse").value = "";
    document.querySelector("#caseCriteriaResult").replaceChildren();
    document.querySelector("#caseFeedback").textContent = "";
    document.querySelector("#caseAttempts").textContent = `Intentos: ${state.activityData.caso.attempts}`;
  }

  function renderEvaluation() {
    const form = document.querySelector("#finalEvaluationForm");
    const result = document.querySelector("#evaluationResult");
    const submitButton = document.querySelector("#submitEvaluation");
    const retryButton = document.querySelector("#retryEvaluation");
    form.replaceChildren();
    result.replaceChildren();
    document.querySelector("#evaluationAttempts").textContent = String(state.evaluation.attempts);
    document.querySelector("#evaluationBest").textContent = `${state.evaluation.bestScore}%`;

    const submission = state.evaluation.lastSubmission;
    FINAL_QUESTIONS.forEach((question, index) => {
      form.append(createEvaluationQuestion(question, index, submission));
    });

    if (submission) {
      submitButton.hidden = true;
      retryButton.hidden = false;
      renderEvaluationResult(submission);
    } else {
      submitButton.hidden = false;
      retryButton.hidden = true;
    }
  }

  function createEvaluationQuestion(question, index, submission) {
    const section = document.createElement("section");
    section.className = "evaluation-question";
    section.dataset.questionId = question.id;
    if (submission) section.classList.add(submission.results[question.id] ? "correct" : "incorrect");

    const number = document.createElement("span");
    number.textContent = `Pregunta ${index + 1} · ${question.module}`;
    const heading = document.createElement("h3");
    heading.id = `${question.id}-title`;
    heading.textContent = question.prompt;
    section.append(number, heading);

    const savedAnswer = submission?.answers?.[question.id];
    if (question.type === "choice" || question.type === "boolean") {
      const fieldset = document.createElement("fieldset");
      fieldset.setAttribute("aria-labelledby", heading.id);
      question.options.forEach(([value, labelText]) => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = question.id;
        input.value = value;
        input.checked = savedAnswer === value;
        input.disabled = Boolean(submission);
        const text = document.createElement("span");
        text.textContent = labelText;
        label.append(input, text);
        fieldset.append(label);
      });
      section.append(fieldset);
    } else if (question.type === "association") {
      const label = document.createElement("label");
      const labelText = document.createElement("span");
      labelText.textContent = "Selecciona la relación";
      const select = document.createElement("select");
      select.name = question.id;
      question.options.forEach((optionText, optionIndex) => {
        const option = document.createElement("option");
        option.value = optionIndex === 0 ? "" : optionText;
        option.textContent = optionText;
        select.append(option);
      });
      select.value = savedAnswer || "";
      select.disabled = Boolean(submission);
      label.append(labelText, select);
      section.append(label);
    } else {
      const label = document.createElement("label");
      const labelText = document.createElement("span");
      labelText.textContent = "Respuesta de aplicación";
      const textarea = document.createElement("textarea");
      textarea.name = question.id;
      textarea.rows = 6;
      textarea.value = savedAnswer || "";
      textarea.disabled = Boolean(submission);
      label.append(labelText, textarea);
      section.append(label);
    }

    if (submission) {
      const explanation = document.createElement("p");
      explanation.className = "question-explanation";
      explanation.textContent = `${submission.results[question.id] ? "Respuesta lograda." : "Respuesta por revisar."} ${question.explanation}`;
      section.append(explanation);
    }
    return section;
  }

  function evaluateApplicationAnswer(answer) {
    const criteria = analyzeCaseResponse(answer);
    return Object.values(criteria).filter(Boolean).length >= 3;
  }

  function submitEvaluation() {
    const form = document.querySelector("#finalEvaluationForm");
    const answers = {};
    const missing = [];

    FINAL_QUESTIONS.forEach((question) => {
      let value = "";
      if (question.type === "choice" || question.type === "boolean") {
        value = form.querySelector(`input[name="${question.id}"]:checked`)?.value || "";
      } else {
        value = form.elements[question.id]?.value.trim() || "";
      }
      answers[question.id] = value;
      if (!value) missing.push(question.id);
    });

    if (missing.length) {
      const result = document.querySelector("#evaluationResult");
      result.replaceChildren();
      const message = document.createElement("p");
      message.className = "feedback feedback-block bad";
      message.textContent = `Responde las ${missing.length} pregunta${missing.length === 1 ? "" : "s"} pendiente${missing.length === 1 ? "" : "s"} antes de entregar.`;
      result.append(message);
      document.querySelector(`[data-question-id="${missing[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const results = {};
    FINAL_QUESTIONS.forEach((question) => {
      results[question.id] = question.type === "application"
        ? evaluateApplicationAnswer(answers[question.id])
        : answers[question.id] === question.correct;
    });
    const correct = Object.values(results).filter(Boolean).length;
    const score = Math.round((correct / FINAL_QUESTIONS.length) * 100);
    const passed = score >= 70;

    state.evaluation.attempts += 1;
    state.evaluation.bestScore = Math.max(state.evaluation.bestScore, score);
    state.evaluation.passed = state.evaluation.passed || passed;
    state.evaluation.lastSubmission = {
      answers,
      results,
      score,
      passed,
      submittedAt: new Date().toISOString()
    };
    saveState();
    renderEvaluation();
    updateChrome();
    document.querySelector("#evaluationResult").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(passed ? "Evaluación aprobada y progreso actualizado." : "Evaluación guardada. Revisa la retroalimentación antes de reintentar.");
  }

  function renderEvaluationResult(submission) {
    const container = document.querySelector("#evaluationResult");
    container.replaceChildren();
    const wrapper = document.createElement("div");
    wrapper.className = "result-summary";
    const scoreBox = document.createElement("div");
    scoreBox.className = "result-score";
    const score = document.createElement("strong");
    score.textContent = `${submission.score}%`;
    const status = document.createElement("span");
    status.textContent = submission.passed ? "Aprobada" : "Por mejorar";
    scoreBox.append(score, status);

    const details = document.createElement("div");
    details.className = "result-details";
    const heading = document.createElement("h3");
    heading.textContent = submission.passed ? "Lograste el resultado esperado" : "Aún puedes fortalecer el resultado";
    const intro = document.createElement("p");
    intro.textContent = `Obtuviste ${Object.values(submission.results).filter(Boolean).length} de ${FINAL_QUESTIONS.length} respuestas logradas. Tu mejor resultado registrado es ${state.evaluation.bestScore}%.`;

    const strengths = uniqueModules(submission.results, true);
    const reviews = uniqueModules(submission.results, false);
    const strengthsTitle = document.createElement("strong");
    strengthsTitle.textContent = "Fortalezas";
    const strengthsList = document.createElement("ul");
    (strengths.length ? strengths : ["Aplicación general de los contenidos"]).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      strengthsList.append(li);
    });
    const reviewTitle = document.createElement("strong");
    reviewTitle.textContent = "Temas para repasar";
    const reviewList = document.createElement("ul");
    (reviews.length ? reviews : ["No hay temas pendientes en este intento"]).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      reviewList.append(li);
    });
    details.append(heading, intro, strengthsTitle, strengthsList, reviewTitle, reviewList);
    wrapper.append(scoreBox, details);
    container.append(wrapper);
  }

  function uniqueModules(results, expectedValue) {
    return [...new Set(
      FINAL_QUESTIONS
        .filter((question) => Boolean(results[question.id]) === expectedValue)
        .map((question) => question.module)
    )];
  }

  function retryEvaluation() {
    state.evaluation.lastSubmission = null;
    saveState();
    renderEvaluation();
    document.querySelector("#finalTestTitle").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function restoreChecklist() {
    const form = document.querySelector("#deliveryChecklist");
    [...form.elements].forEach((checkbox) => {
      checkbox.checked = Boolean(state.checklist[checkbox.name]);
    });
    updateChecklistStatus();
  }

  function updateChecklistStatus() {
    const form = document.querySelector("#deliveryChecklist");
    const checked = [...form.elements].filter((checkbox) => checkbox.checked).length;
    document.querySelector("#checklistStatus").textContent = `${checked} de ${form.elements.length} criterios marcados. Registro guardado.`;
  }

  function restorePlanner() {
    const form = document.querySelector("#plannerForm");
    Object.entries(state.planner || {}).forEach(([name, value]) => {
      if (form.elements[name]) form.elements[name].value = value;
    });
  }

  function getPlannerData() {
    return Object.fromEntries(new FormData(document.querySelector("#plannerForm")).entries());
  }

  function savePlanner() {
    state.planner = getPlannerData();
    saveState();
    setPlannerStatus("Borrador guardado en este dispositivo.");
  }

  function clearPlanner() {
    if (!window.confirm("¿Deseas limpiar todos los campos de la planeación grupal?")) return;
    document.querySelector("#plannerForm").reset();
    state.planner = {};
    saveState();
    setPlannerStatus("Formulario limpiado.");
  }

  function buildPlannerSummary(data) {
    const labels = {
      teamName: "Nombre del equipo",
      objective: "Objetivo",
      members: "Integrantes",
      roles: "Roles",
      tools: "Herramientas",
      tasks: "Tareas",
      dates: "Fechas",
      evidence: "Evidencias",
      agreements: "Acuerdos",
      feedbackStrategy: "Estrategia de retroalimentación"
    };
    return [
      "PLANEACIÓN GRUPAL - UNIDAD 2",
      "",
      ...Object.entries(labels).map(([key, label]) => `${label}: ${data[key]?.trim() || "Pendiente"}`)
    ].join("\n");
  }

  async function copyPlannerSummary() {
    const data = getPlannerData();
    state.planner = data;
    saveState();
    const summary = buildPlannerSummary(data);
    try {
      await navigator.clipboard.writeText(summary);
      setPlannerStatus("Resumen copiado al portapapeles.");
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = summary;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.append(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
      setPlannerStatus("Resumen copiado al portapapeles.");
    }
  }

  function setPlannerStatus(message) {
    document.querySelector("#plannerStatus").textContent = message;
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      elements.toast.hidden = true;
    }, 3200);
  }

  function resetLearningProgress() {
    const confirmed = window.confirm(
      "¿Deseas reiniciar temas, actividades y evaluación? Tu nombre y el borrador de planeación se conservarán."
    );
    if (!confirmed) return;
    const planner = { ...state.planner };
    const name = state.studentName;
    state = createInitialState(name);
    state.planner = planner;
    selectedMapStageId = "introduccion";
    state.ui.mapSelection = selectedMapStageId;
    saveState();
    renderAll();
    navigate("mapa", { instant: true });
    showToast("Progreso reiniciado. Tu planeación se conservó.");
  }

  function handleWelcomeSubmit(event) {
    event.preventDefault();
    const name = elements.studentName.value.trim().replace(/\s+/g, " ");
    if (!name) {
      elements.welcomeError.textContent = "Escribe tu nombre para comenzar el recorrido.";
      elements.studentName.focus();
      return;
    }
    if (name.length < 2) {
      elements.welcomeError.textContent = "Escribe un nombre de al menos dos caracteres.";
      elements.studentName.focus();
      return;
    }

    elements.welcomeError.textContent = "";
    state.studentName = name;
    state.lastView = "mapa";
    saveState();
    elements.welcomeScreen.classList.add("is-leaving");
    window.setTimeout(() => {
      elements.welcomeScreen.classList.remove("is-leaving");
      showApp("mapa");
    }, 220);
  }

  function initializeEvents() {
    elements.welcomeForm.addEventListener("submit", handleWelcomeSubmit);

    document.addEventListener("keydown", (event) => {
      const mapStageButton = event.target.closest?.("[data-map-stage]");
      if (!mapStageButton || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      selectMapStage(mapStageButton.dataset.mapStage, true);
    });

    document.addEventListener("click", (event) => {
      const visualItem = event.target.closest("[data-visual-item]");
      if (visualItem) {
        selectVisualItem(visualItem.closest("[data-visual-instance]"), visualItem.dataset.visualItem);
        return;
      }

      const visualExpand = event.target.closest("[data-expand-visual]");
      if (visualExpand) {
        openVisualDialog(visualExpand.dataset.expandVisual, visualExpand);
        return;
      }

      const videoButton = event.target.closest("[data-load-video]");
      if (videoButton) {
        loadVideo(videoButton);
        return;
      }

      const scenarioButton = event.target.closest("[data-type-scenario]");
      if (scenarioButton) {
        handleTypeScenario(scenarioButton.dataset.typeScenario);
        return;
      }

      const resourceFilterButton = event.target.closest("[data-resource-filter]");
      if (resourceFilterButton) {
        renderResourceGallery(resourceFilterButton.dataset.resourceFilter);
        return;
      }

      const mapStageButton = event.target.closest("[data-map-stage]");
      if (mapStageButton) {
        event.preventDefault();
        selectMapStage(mapStageButton.dataset.mapStage, true);
        return;
      }

      const routeButton = event.target.closest("[data-route]");
      if (routeButton) {
        event.preventDefault();
        navigate(routeButton.dataset.route);
        return;
      }

      const topicButton = event.target.closest("[data-check-topic]");
      if (topicButton) {
        handleTopicCheck(topicButton.dataset.checkTopic);
        return;
      }

      const activityTab = event.target.closest("[data-activity-tab]");
      if (activityTab) {
        activateActivityTab(activityTab.dataset.activityTab);
        return;
      }

      const evaluationTab = event.target.closest("[data-evaluation-tab]");
      if (evaluationTab) {
        activateEvaluationTab(evaluationTab.dataset.evaluationTab);
        return;
      }

      const resetButton = event.target.closest("[data-reset-activity]");
      if (resetButton) resetActivity(resetButton.dataset.resetActivity);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const keyboardControl = event.target.closest("[data-visual-item], [data-type-scenario]");
      if (!keyboardControl) return;
      event.preventDefault();
      keyboardControl.click();
    });

    elements.menuToggle.addEventListener("click", () => {
      setMobileMenu(!elements.sidebar.classList.contains("mobile-open"));
    });
    elements.drawerBackdrop.addEventListener("click", () => setMobileMenu(false));
    elements.sidebarCollapse.addEventListener("click", () => {
      state.ui.sidebarCollapsed = !state.ui.sidebarCollapsed;
      elements.learningApp.classList.toggle("sidebar-collapsed", state.ui.sidebarCollapsed);
      elements.sidebarCollapse.querySelector("span").textContent = state.ui.sidebarCollapsed ? "»" : "«";
      elements.sidebarCollapse.setAttribute("aria-label", state.ui.sidebarCollapsed ? "Expandir barra lateral" : "Contraer barra lateral");
      elements.sidebarCollapse.title = state.ui.sidebarCollapsed ? "Expandir barra lateral" : "Contraer barra lateral";
      saveState();
    });

    elements.dialogClose.addEventListener("click", closeDialog);
    elements.dialogPrimary.addEventListener("click", () => {
      closeDialog();
      navigate(pendingDialogRoute);
    });
    elements.messageDialog.addEventListener("click", (event) => {
      if (event.target === elements.messageDialog) closeDialog();
    });

    elements.visualDialogClose.addEventListener("click", closeVisualDialog);
    elements.visualDialog.addEventListener("click", (event) => {
      if (event.target === elements.visualDialog) closeVisualDialog();
    });
    elements.visualDialog.addEventListener("close", () => {
      if (lastVisualTrigger) {
        lastVisualTrigger.focus();
        lastVisualTrigger = null;
      }
    });

    document.querySelector("#resetProgressMap").addEventListener("click", () => {
      document.querySelector("#resetProgressMap").closest("details")?.removeAttribute("open");
      resetLearningProgress();
    });
    mapMobileViewport.addEventListener("change", placeStageDetail);
    document.querySelector("#toolNeed").addEventListener("change", updateToolRecommendation);

    document.querySelector("#diagnosticCheck").addEventListener("click", checkDiagnosticAnswer);
    document.querySelector("#diagnosticNext").addEventListener("click", advanceDiagnostic);
    document.querySelector("#diagnosticRetry").addEventListener("click", retryDiagnosticIncorrect);

    document.querySelector("#classificationItems").addEventListener("change", (event) => {
      const select = event.target.closest("[data-classification-id]");
      if (!select) return;
      state.activityData.clasificacion.selections[select.dataset.classificationId] = select.value;
      saveState();
    });
    document.querySelector("#classificationCheck").addEventListener("click", checkClassification);

    document.querySelector("#matchingItems").addEventListener("change", (event) => {
      const select = event.target.closest("[data-matching-id]");
      if (!select) return;
      state.activityData.relacionar.selections[select.dataset.matchingId] = select.value;
      saveState();
    });
    document.querySelector("#matchingCheck").addEventListener("click", checkMatching);

    document.querySelector("#teamBuilderForm").addEventListener("change", () => {
      state.activityData.equipo.selections = Object.fromEntries(new FormData(document.querySelector("#teamBuilderForm")).entries());
      saveState();
    });
    document.querySelector("#teamBuildCheck").addEventListener("click", checkTeamBuilder);
    document.querySelector("#caseResponse").addEventListener("input", (event) => {
      state.activityData.caso.response = event.target.value;
      saveState();
    });
    document.querySelector("#caseCheck").addEventListener("click", checkCaseActivity);

    document.querySelector("#submitEvaluation").addEventListener("click", submitEvaluation);
    document.querySelector("#retryEvaluation").addEventListener("click", retryEvaluation);

    document.querySelectorAll("[data-rubric-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const level = button.dataset.rubricFilter;
        document.querySelectorAll("[data-rubric-filter]").forEach((item) => item.classList.toggle("active", item === button));
        const table = document.querySelector(".rubric-table");
        table.className = "responsive-table rubric-table";
        if (level !== "all") table.classList.add("filtering", `filter-${level}`);
      });
    });

    document.querySelector("#deliveryChecklist").addEventListener("change", (event) => {
      const checkbox = event.target.closest("input[type='checkbox']");
      if (!checkbox) return;
      state.checklist[checkbox.name] = checkbox.checked;
      saveState();
      updateChecklistStatus();
    });

    document.querySelector("#savePlanner").addEventListener("click", savePlanner);
    document.querySelector("#clearPlanner").addEventListener("click", clearPlanner);
    document.querySelector("#copyPlanner").addEventListener("click", copyPlannerSummary);
    document.querySelector("#printPlanner").addEventListener("click", () => {
      state.planner = getPlannerData();
      saveState();
      window.print();
    });

    window.addEventListener("hashchange", () => {
      if (!state.studentName || elements.learningApp.hidden) return;
      navigate(location.hash.slice(1), { fromHash: true });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) setMobileMenu(false);
    });
  }

  function initialize() {
    initializeEvents();
    if (state.studentName) {
      const hashRoute = location.hash.slice(1);
      const preferredRoute = validRoute(hashRoute) ? hashRoute : state.lastView;
      showApp(preferredRoute);
    } else {
      elements.welcomeScreen.hidden = false;
      elements.learningApp.hidden = true;
      elements.studentName.focus({ preventScroll: true });
    }
  }

  initialize();
})();
