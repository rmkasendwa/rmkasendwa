export default {
  metaTitle: 'Notas de Ingeniería',
  metaDescription:
    'Perspectivas prácticas sobre ingeniería de productos, pagos y procesamiento asíncrono.',
  jobsIntro:
    'En Sonavra, subir audio y procesarlo son operaciones separadas. Una solicitud no debe tener que permanecer abierta mientras se ejecuta el reconocimiento de voz. El estado de trabajo persistente hace visible el progreso y el fracaso independientemente de la solicitud original.',
  jobsBody:
    'Las preguntas de diseño son prácticas: ¿cómo se recupera un trabajador después de un reinicio, qué sucede cuando se vuelve a juzgar un trabajo y cómo puede un usuario distinguir el trabajo pendiente de una operación fallida? Estas preguntas pertenecen a la arquitectura inicial, no sólo en las revisiones de incidentes de producción.',
  checkoutIntro:
    'Una experiencia unificada de pago reúne planes, detalles de facturación, promociones, métodos de pago y estado de pago. La interfaz necesita hacer comprensibles estos estados relacionados sin ocultar la complejidad de las integraciones subyacentes.',
  checkoutBody:
    'Los componentes reutilizables son valiosos cuando conservan responsabilidades claras. La selección del método de pago, la validación y la retroalimentación del estado deben tener límites explícitos para que los cambios en una parte de la compra no afecten innecesariamente a las otras.',
  workflowIntro:
    'La automatización configurable es útil cuando los equipos tienen procesos recurrentes que varían en sus detalles. El desafío es representar esas diferencias sin crear una abstracción que sea más difícil de mantener que el flujo de trabajo original.',
  workflowBody:
    'Configuración clara, ejecución fácil y estados de falla comprensibles son objetivos de diseño útiles. Comience con el proceso operativo real y deje que las necesidades repetidas justifiquen flexibilidad adicional.',
  intro: 'Perspectivas prácticas extraídas de los productos y sistemas en los que trabajo.',
} satisfies typeof import('../en/articles').default;
