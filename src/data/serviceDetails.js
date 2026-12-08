// Long-form service copy. Every statement describes approach and deliverables that
// are verifiable from the portfolio; no client names, metrics, or dates are invented.

export const serviceDetails = {
  'full-stack-apps': [
    'A full stack build starts with the data model. I map entities, relationships, and the roles allowed to read or change each record before writing screens. That schema then drives the API contract and the frontend views, so the interface, permissions, and database do not drift apart as the project grows.',
    'Implementation moves in small, reviewable increments: migrations first, then authenticated endpoints, then the React or Blade screens that consume them. Every increment is exercised with real requests, including invalid input and permission failures, because those are the paths that break quietly in production.',
    'Frontend and backend stay in separate repositories when the project benefits from independent deployment, and in one Laravel codebase when a compact server-rendered portal is the better fit. The decision is made from the workflow and the team that will maintain it, not from a default preference.',
    'Handover includes a runnable repository, an environment template, schema notes, and a walkthrough of how the system is deployed and extended. This service fits teams replacing spreadsheets or disconnected tools with one operational platform, and founders who need a working first version rather than a static prototype.',
    'A written decision log records why schema and permission choices were made, so a future change can be traced back to the workflow it was designed for instead of guessing at intent.',
  ],
  'custom-websites': [
    'Custom websites are written by hand in HTML, CSS, and JavaScript or React rather than assembled from a page builder. That keeps the markup semantic, the stylesheet lean, and the page weight low. Content hierarchy is decided before visual styling so the most important message survives on a small screen.',
    'Every build includes responsive checks from 360px upward, keyboard navigation, visible focus states, descriptive alt text, and a metadata layer that gives each page a unique title, description, and social preview. Contact paths are tested end to end, including the fallback when a form service is unavailable.',
    'Performance is treated as part of the design: fonts are self-hosted, images are sized before they load, and scripts that are not needed on first paint are deferred. Animation is limited to transform and opacity so the page stays smooth on mid-range phones instead of only on a developer laptop.',
    'Deployment is configured for a static host or Vercel with clean URLs, security headers, and caching. The handover explains how to edit copy, replace images, and redeploy without touching component code. Clinics, service businesses, and independent professionals use this when they need a credible, fast site that is easy to maintain.',
  ],
  'laravel-php': [
    'Laravel work follows the framework conventions instead of fighting them: resource controllers, FormRequest validation, Eloquent relationships, Blade components, migrations, and middleware guards. Following the standard structure means another Laravel developer can open the repository and understand where behavior lives.',
    'Administrative areas are protected by session authentication and authorization policies, and database changes are captured as repeatable migrations rather than manual edits. Where the project also exposes JSON endpoints, responses and validation errors stay consistent so a separate frontend can handle them predictably.',
    'Queries are kept readable with Eloquent relationships and scoped query builders, and controllers stay thin by moving repeated logic into services or model scopes. Validation rules live in dedicated request classes so both HTML forms and API calls receive the same protection.',
    'The deliverable includes a clean Artisan project, migration history, an environment template, and verified superadmin and user routes. This service fits content-managed portals, inquiry systems, and internal tools where server-rendered pages and a MySQL data layer are the right fit for the team operating them.',
    "Blade templates stay focused on presentation, with repeated layout pieces moved into components so pages do not accumulate copy-pasted markup. Scheduled work runs through Laravel's scheduler with logging, rather than through hidden manual jobs that nobody can audit later.",
  ],
  'react-frontend': [
    'React interfaces are built from small components with clear responsibilities. Shared primitives handle spacing, typography, and interactive states so screens look consistent without one-off CSS. State is placed deliberately: local for UI, query caches for server data, and a shared store only when distant components genuinely need it.',
    'Loading, empty, and error states are designed alongside the success state, because operational dashboards spend real time in all three. Forms validate on the client for feedback and on the server for trust. Accessibility is reviewed with keyboard navigation, focus order, labels, and reduced-motion behavior.',
    'Data fetching is centralized through RTK Query, TanStack Query, or a small Axios layer depending on the project, so components do not each invent their own request logic. Lists that can grow use explicit pagination or filtering rather than rendering an unbounded table.',
    'Code splitting keeps the initial bundle small, and production builds are checked for unused dependencies and layout shift. The result is a frontend a team can extend without breaking the design language, whether it is an internal console, a customer storefront, or a data-heavy dashboard.',
    'Component boundaries are documented in the repository structure, so a new developer can find where a screen, its data hook, and its shared primitives live without reading the whole codebase.',
  ],
  'nodejs-backend': [
    'Node.js services are structured around explicit layers: routes define the contract, controllers handle request flow, validation rejects malformed input, and data access is isolated behind Prisma or another ORM. That separation makes endpoints easier to test, document, and change.',
    'Authentication uses signed tokens or sessions depending on the client, and authorization is checked on the server for every protected action. Real-time features use Socket.IO only where live updates add value, with clear event names and reconnect behavior. File uploads follow a controlled path such as Cloudinary rather than being written blindly to disk.',
    'Database access is written as reusable queries rather than duplicated route logic, and transactions are used where several records must change together. Errors return consistent JSON shapes so the frontend can show a useful message instead of a generic failure screen.',
    'Documentation covers environment variables, available endpoints, and example requests so the backend can serve more than one client. Logs and error responses are shaped to help diagnose failures without leaking internal details, and the deployment notes describe how to run the service outside a local machine.',
    'Rate limits, payload size limits, and CORS origins are configured explicitly rather than left at framework defaults, because those defaults are rarely correct for a public API.',
  ],
  'rest-apis': [
    'API design starts with resources and their relationships, then defines consistent routes, status codes, and error shapes. Pagination, filtering, and sorting are decided up front so list endpoints do not become ad hoc as the product grows.',
    'Each endpoint is exercised with Postman or Thunder Client, including authentication failures, validation errors, and missing records. Where clients depend on the API, the collection or Swagger description is delivered with the handover so integration does not rest on guesswork.',
    'Authentication and authorization are treated as part of the contract, not an afterthought. Tokens are verified before protected data is read, role checks happen on the server, and responses avoid exposing fields the caller is not allowed to see.',
    'The contract is written for the people who will consume it: a separate React app, a mobile client, or another team service. This service fits projects adding a new client to an existing system and teams that need a documented contract before interface work begins.',
    'Versioning is handled with a clear path prefix or additive fields when a breaking change is unavoidable, so existing clients are not silently broken by an update. Clients are told which fields are stable and which may evolve.',
  ],
  'admin-cms': [
    'Admin systems are shaped by the people who use them daily. Navigation is grouped by task, tables expose the columns that support decisions, and destructive actions require confirmation. Filters and search are built into list views rather than bolted on later.',
    'Role-based access is enforced on the server, and the interface reflects those permissions without pretending that hidden buttons are security. Forms validate input, preserve user entries on failure, and show readable errors. Records keep timestamps and clear status transitions so activity can be audited.',
    'Dense screens are tested at laptop and tablet widths, with tables that scroll or collapse deliberately instead of overflowing. Empty states explain what to do next, and success actions give visible confirmation so administrators are not left guessing.',
    'Whether the dashboard runs on Laravel Blade or React, the goal is the same: reduce training time and make routine operations predictable. A short usage walkthrough accompanies the build so administrators can find the workflows they need on day one.',
    'Table views support the reports managers ask for: date ranges, status filters, and exports that match the columns on screen rather than a separate stale spreadsheet. Exports respect the same permission checks as the screen they came from.',
  ],
  'database-design': [
    'Database design begins with entities, relationships, and the questions the application must answer. Normalization removes duplicated facts, foreign keys protect relationships, and indexes are chosen for the queries the product actually runs rather than added everywhere.',
    'Schema changes are delivered as migrations so local, staging, and production databases stay aligned. Sensitive fields are handled deliberately, and destructive changes are planned with backups and a rollback path. For reporting-heavy systems, views or summary tables keep expensive queries away from transactional paths.',
    'Naming stays consistent across tables and columns, and status fields use a small documented set of values instead of free text. That makes reporting and permission rules easier to reason about as the application adds modules.',
    'The output includes a schema diagram or written model, migration files, and notes on indexing and access. This service is useful before a build starts, when correcting an existing schema, or when slow queries and inconsistent data begin to affect operations.',
    'Constraint names and status values are documented so application code and database checks agree. When an existing schema is involved, the review starts by tracing real queries and identifying where duplication or missing indexes cause the most pain. Each recommendation names the query it improves, so changes can be justified.',
  ],
  'ai-integration': [
    'AI features are integrated as services behind your application, not as a replacement for its logic. Prompts are defined and versioned, inputs are validated, and responses are treated as untrusted data that must be parsed and checked before they reach users or the database.',
    'For retrieval-augmented generation, documents are chunked, embedded, and retrieved through a defined pipeline, with source references returned alongside answers so users can verify them. Failure modes such as timeouts, rate limits, and unhelpful output are handled explicitly instead of being hidden.',
    'Privacy matters when prompts contain business data. Only the fields needed for the task are sent, secrets stay in environment variables, and the interface tells users when a response is generated rather than retrieved from a record.',
    'Cost and latency are part of the design: requests are scoped, results are cached where appropriate, and the interface makes waiting states clear. The aim is a feature that behaves predictably in production and can be evaluated, not a demo that only works on a prepared example.',
    'Evaluation is kept lightweight but real: a small set of representative prompts is rerun after changes so regressions are noticed before users see them.',
  ],
  'maintenance-perf': [
    'Performance work starts with measurement: build size, network requests, render-blocking resources, image weight, and Core Web Vitals in the field. Changes are prioritized by impact rather than by whatever is easiest to tweak.',
    'Typical fixes include splitting routes, removing unused dependencies, self-hosting fonts, compressing and sizing images, and deferring non-critical scripts. On the backend, slow queries, missing indexes, and repeated work in request handlers are addressed with evidence from logs and timings.',
    'Regressions are guarded by repeating the same measurements after each change, on a throttled connection and a slower CPU rather than only on a fast local machine. Visual checks confirm that the faster version still looks and behaves correctly.',
    'Maintenance covers dependency updates, bug fixes, and small feature work with the same repository and review discipline as the original build. Each change is tested against the existing behavior, so improvements do not quietly break workflows that users depend on.',
    'Findings are delivered as a prioritized list with before-and-after measurements, so the team can decide what to fix now and what can wait instead of receiving a vague audit. The same method applies to accessibility and SEO checks, which are measured rather than assumed. Results are recorded in a short report the team can revisit after future releases.',
  ],
  'business-systems': [
    'Business systems succeed or fail on workflow fit. Before choosing screens, I map who creates a record, who approves it, what happens when it is rejected, and which reports management needs. Those answers define the roles, statuses, and data model.',
    'The build then connects those workflows through authenticated endpoints, role-based permissions, and interfaces that show each user only the work relevant to them. Exports, filters, and audit fields are treated as core features because operations teams rely on them daily.',
    'Records move through explicit states rather than vague toggles, and every transition has a visible owner. That prevents the classic problem where two departments each believe the other has handled a request.',
    'This service fits healthcare, workforce, logistics, and education operations moving from manual coordination to a shared system. The first release is scoped to the bottleneck that matters, with a clear path for later modules rather than a large up-front rewrite.',
    'Reports are defined from the decisions they support, not from the tables that happen to exist. Each permission is tied to a role and an action so administrators can answer who is allowed to approve, edit, or export a record without reading code. Where two teams share a record, the handoff is explicit rather than implied by a status label, which reduces duplicate work and missed follow-ups.',
  ],
  'custom-software': [
    'Custom software is appropriate when an off-the-shelf tool forces the business into the wrong workflow. The work begins with a narrow, honest scope: the smallest system that removes the real bottleneck, with a clear path to extend it.',
    'I build the first version with the same standards as a larger product: version control, migrations, validation, authentication, documentation, and a deployment process. Assumptions are written down, and anything unverified is raised as a question rather than silently guessed.',
    'The interface is kept deliberately plain where speed matters and more structured where accuracy matters. That balance comes from watching how the work is actually done, not from copying a generic admin template.',
    'The goal is software the team can operate and evolve, not a one-off script that only its author understands. Handover includes setup notes and a walkthrough, and the codebase stays documented enough for another developer to continue.',
    'A short written scope and an agreed definition of done protect both sides from silent expansion. The build stays in version control from the first commit, so the team owns the history and can continue the work with another developer if needed. Documentation is written for the person who inherits the system, and deployment steps are rehearsed before handover so the first release is not also the first test.',
  ],
};
