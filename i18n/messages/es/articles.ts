export default {
  metaTitle: 'Notas de ingeniería',
  metaDescription:
    'Experiencias prácticas sobre desarrollo de productos, pagos y procesamiento asíncrono.',
  jobsIntro:
    'En Sonavra, subir el audio y procesarlo son operaciones independientes. La solicitud puede terminar mientras el reconocimiento de voz sigue en curso. Al guardar el estado de cada tarea, se puede consultar su progreso y saber si falló o terminó, aunque se interrumpa el proceso que la ejecuta.',
  jobsBody:
    '¿Cómo se recupera un proceso tras un reinicio? ¿Qué ocurre al reintentar una tarea? ¿Cómo distingue el usuario una tarea pendiente de una fallida? Conviene responder a estas preguntas durante el diseño, antes de que surjan incidentes en producción.',
  checkoutIntro:
    'Un mismo proceso de pago reúne planes, datos de facturación, métodos de pago nuevos y guardados, validaciones y mensajes de estado. El reto es ofrecer una experiencia coherente pese a la complejidad de las integraciones.',
  checkoutBody:
    'Los componentes reutilizables funcionan mejor cuando cada uno tiene una responsabilidad clara. La selección del método de pago, la validación de datos y los mensajes de estado deberían poder evolucionar por separado.',
  workflowIntro:
    'Cuando un equipo repite un proceso con pequeñas variaciones, resulta útil configurar su automatización. El reto es representar esas diferencias sin crear una abstracción más difícil de gestionar que el proceso original.',
  workflowBody:
    'Parto del trabajo real del equipo. La configuración debe ser clara, la ejecución fácil de seguir y los fallos comprensibles. Solo generalizo una solución cuando se repite la necesidad.',
  intro: 'Lecciones que extraigo de los productos y sistemas en los que trabajo.',
} satisfies typeof import('../en/articles').default;
