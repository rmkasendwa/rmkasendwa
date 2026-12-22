export default {
  metaTitle: 'Sonavra — Self-hosted transcription',
  metaDescription:
    'An engineering case study of Sonavra, a self-hosted audio transcription workspace with durable background jobs and private storage.',
  pipelineTitle: 'Own the transcription pipeline',
  pipelineCopy:
    'The product is designed to run speech recognition without depending on a third-party transcription API. That gives operators more control over data handling and deployment.',
  durableTitle: 'Resume interrupted jobs',
  durableCopy:
    'Uploads and transcription are separate operations. Persisted job states, retry behavior, and restart recovery are central to the architecture rather than an afterthought.',
  privateTitle: 'Keep files private',
  privateCopy:
    'Audio belongs in private S3-compatible object storage. Presigned upload and controlled retrieval flows keep large files out of ordinary application request handling.',
  hostingTitle: 'Make self-hosting practical',
  hostingCopy:
    'Local development and container packaging are part of the product. The goal is to make the full stack reproducible and straightforward to operate.',
  category: 'Independent product · Open source',
  lead: 'A self-hosted transcription workspace designed around privacy, resilient processing, and control over the infrastructure.',
  roleLabel: 'Role',
  role: 'Product engineering · Architecture · Implementation',
  stackLabel: 'Stack',
  statusLabel: 'Status',
  status: 'Active development',
  challenge: 'The challenge',
  challengeTitle: 'Keeping control of the transcription process',
  problem:
    'Uploading audio is the easy part. A dependable transcription product must handle long-running processing, failures, private storage, speaker-aware output, and the operational reality of running everything on your own infrastructure.',
  decisions: 'Engineering decisions',
  decisionsTitle: 'Designing for failure and recovery',
  outcome: 'What this demonstrates',
  outcomeTitle: 'Product thinking, from interface to infrastructure.',
  summary:
    'Sonavra combines user experience design, APIs, data modeling, asynchronous processing, object storage, local tooling and deployment. The project is still evolving. Its commercial adoption and performance at scale remain unproven.',
};
