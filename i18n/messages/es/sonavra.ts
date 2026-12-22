export default {
  metaTitle: 'Sonavra — Transcripción autoalojada',
  metaDescription:
    'Cómo diseñé Sonavra, un entorno de transcripción de audio autoalojado con almacenamiento privado y tareas en segundo plano que se pueden reanudar.',
  pipelineTitle: 'Controlar el proceso de transcripción',
  pipelineCopy:
    'El reconocimiento de voz funciona sin depender de una API de transcripción externa. Quien aloja el sistema controla cómo se procesan los datos y cómo se despliega la aplicación.',
  durableTitle: 'Reanudar las tareas interrumpidas',
  durableCopy:
    'La carga del audio y su transcripción son operaciones independientes. Desde el principio, la arquitectura permite guardar el estado de las tareas, reintentar las que fallan y reanudar el trabajo tras un reinicio.',
  privateTitle: 'Proteger los archivos',
  privateCopy:
    'El audio se guarda en un almacén de objetos privado compatible con S3. Las URL prefirmadas para la carga y el acceso controlado para la descarga evitan que los archivos grandes pasen por el servidor de la aplicación.',
  hostingTitle: 'Facilitar el autoalojamiento',
  hostingCopy:
    'El entorno de desarrollo local y los contenedores forman parte del producto. El objetivo es que sea fácil reproducir y operar todo el sistema.',
  category: 'Proyecto independiente · Código abierto',
  lead: 'Un entorno de transcripción que puedes alojar en tu propia infraestructura para proteger los datos, recuperarte de interrupciones y controlar el proceso.',
  roleLabel: 'Función',
  role: 'Desarrollo de producto · Arquitectura · Implementación',
  stackLabel: 'Tecnologías',
  statusLabel: 'Estado',
  status: 'En desarrollo',
  challenge: 'El reto',
  challengeTitle: 'Transcribir audio sin perder el control del proceso.',
  problem:
    'Subir audio es la parte fácil. Un sistema fiable debe gestionar tareas largas y fallos, almacenar los archivos de forma privada, distinguir a los hablantes y poder mantenerse en infraestructura propia.',
  decisions: 'Decisiones técnicas',
  decisionsTitle: 'Diseñar pensando en los casos difíciles.',
  outcome: 'Qué demuestra el proyecto',
  outcomeTitle: 'Pensar en el producto desde la interfaz hasta la infraestructura.',
  summary:
    'Sonavra combina experiencia de usuario, diseño de API, modelado de datos, procesamiento asíncrono, almacenamiento de objetos, herramientas locales y despliegue. Es un proyecto en evolución. Aún no se pueden sacar conclusiones sobre su adopción comercial ni su uso a gran escala.',
} satisfies typeof import('../en/sonavra').default;
