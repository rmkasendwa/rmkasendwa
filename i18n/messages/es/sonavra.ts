export default {
  metaTitle: 'Sonavra — Transcripción autoalojada',
  metaDescription:
    'Un caso de estudio de ingeniería de Sonavra, un espacio de trabajo auto-anfitrión de transcripción de audio con trabajos de fondo duraderos y almacenamiento privado.',
  pipelineTitle: 'Propio del conducto de transcripción',
  pipelineCopy:
    'El producto está diseñado para ejecutar el reconocimiento del habla sin depender de una tercera parte de la transcripción API. Esto da a los operadores más control sobre la manipulación y el despliegue de datos.',
  durableTitle: 'Tratar el procesamiento como trabajo duradero',
  durableCopy:
    'Las cargas y la transcripción son operaciones separadas. Los estados de trabajo persistentes, el comportamiento reintentado y la recuperación de reinicio son centrales para la arquitectura en lugar de un pensamiento posterior.',
  privateTitle: 'Mantener archivos privados',
  privateCopy:
    'El audio pertenece al almacenamiento privado de objetos S3-compatible. Los flujos de carga y recuperación controlados preseleccionados mantienen archivos grandes fuera del manejo ordinario de solicitudes de aplicaciones.',
  hostingTitle: 'Hacer práctico el auto-acogida',
  hostingCopy:
    'El desarrollo local y el embalaje de los envases forman parte del producto. El objetivo es hacer que la pila completa de repro860 y sencillo de operar.',
  category: 'Producto independiente · Código abierto',
  lead: 'Un espacio de trabajo de transcripción auto-anfitrión diseñado en torno a la privacidad, el procesamiento resistente y el control sobre la infraestructura.',
  roleLabel: 'Función',
  role: 'Ingeniería de productos · Arquitectura · Implementación',
  stackLabel: 'Stack',
  statusLabel: 'Situación',
  status: 'Desarrollo activo',
  challenge: 'El desafío',
  challengeTitle:
    'La transcripción no debe requerir el control de la entrega del flujo de trabajo.',
  problem:
    'Cargar audio es la parte fácil. Un producto de transcripción confiable debe manejar el procesamiento de larga duración, fallas, almacenamiento privado, salida de altavoz-consciente, y la realidad operativa de ejecutar todo en su propia infraestructura.',
  decisions: 'Decisiones de ingeniería',
  decisionsTitle: 'Diseñado para las partes difíciles.',
  outcome: 'Lo que esto demuestra',
  outcomeTitle: 'Pensamiento de producto, de interfaz a infraestructura.',
  summary:
    'Sonavra reúne experiencia de usuario, diseño de API, modelado de datos, procesamiento asíncrono, almacenamiento de objetos, herramientas locales e implementación. Se trata de un proyecto de ingeniería en evolución, no de una reclamación de escala de producción o de adopción comercial.',
} satisfies typeof import('../en/sonavra').default;
