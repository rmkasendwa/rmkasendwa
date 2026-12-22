export default {
  metaTitle: 'Engineering Notes',
  metaDescription:
    'Practical perspectives on product engineering, payments and asynchronous processing.',
  jobsIntro:
    'In Sonavra, uploading audio and processing it are separate operations. The upload request can finish while speech recognition is still running. Saving job state lets people check progress and see whether a job failed or finished, even if the worker stops.',
  jobsBody:
    'The design questions are practical: how does a worker recover after a restart, what happens when a job is retried, and how can a user distinguish pending work from a failed operation? These questions belong in the initial architecture, not only in production incident reviews.',
  checkoutIntro:
    'A unified payment experience brings together plans, billing details, promotions, payment methods and payment status. The interface needs to make these related states understandable without hiding the complexity of the underlying integrations.',
  checkoutBody:
    'Reusable components are valuable when they preserve clear responsibilities. Payment method selection, validation and status feedback should have explicit boundaries so that changes to one part of the checkout do not unnecessarily affect the others.',
  workflowIntro:
    'Configurable automation is useful when teams have recurring processes that vary in their details. The challenge is to represent those differences without creating an abstraction that is harder to maintain than the original workflow.',
  workflowBody:
    'Clear configuration, observable execution and understandable failure states are useful design goals. Start with the real operational process and let repeated needs justify additional flexibility.',
  intro: 'Practical perspectives drawn from the products and systems I work on.',
};
