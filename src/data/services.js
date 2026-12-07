export const services = [
  {
    id: 'full-stack-apps',
    title: 'Full Stack Web Applications',
    description:
      'End-to-end web applications built with structured frontend state, typed API contracts, and relational data models ready for real users.',
    tags: ['React', 'Laravel', 'Node.js', 'PostgreSQL'],
    whatItIs:
      'Complete production web applications combining frontend interfaces, backend API business logic, authentication, and database storage into one cohesive system.',
    whoItIsFor:
      'Teams replacing spreadsheets or fragmented manual tools with structured operational platforms such as clinics, logistics dispatch desks, HR portals, and storefronts.',
    included: [
      'Requirements breakdown and entity-relationship database modeling',
      'REST API or server-rendered MVC controllers with request validation',
      'Responsive React or Blade interface connected to live data endpoints',
      'Environment setup and production deployment configuration',
    ],
    deliverables: [
      'Structured frontend and backend Git repositories',
      'Database migrations and seed scripts',
      'Environment configuration checklist and deployment notes',
    ],
    relatedProjectSlug: 'hospital-management',
    relatedProjectTitle: 'Hospital Management System',
  },
  {
    id: 'backend-rest-apis',
    title: 'Backend and REST API Development',
    description:
      'Predictable REST endpoints with input validation, pagination, error handling, and API documentation for web and mobile clients.',
    tags: ['Node.js', 'Express.js', 'Laravel', 'Swagger'],
    whatItIs:
      'Dedicated server-side API layers structured cleanly so web dashboards, storefronts, and external clients consume consistent JSON responses.',
    whoItIsFor:
      'Frontend teams or businesses needing a clean Express.js or Laravel REST backend decoupled from client presentation.',
    included: [
      'Resource-oriented REST endpoints with validation middleware',
      'Pagination, sorting, filtering, and uniform error response envelopes',
      'ORM integration via Prisma, Sequelize, or Eloquent',
      'Postman collections and Swagger/OpenAPI endpoint documentation',
    ],
    deliverables: [
      'Modular Node.js/Express or Laravel API codebase',
      'Exported Postman collection / API contract reference',
      'Environment secrets guide without committed credentials',
    ],
    relatedProjectSlug: 'shopnow',
    relatedProjectTitle: 'ShopNow E-Commerce Platform',
  },
  {
    id: 'laravel-development',
    title: 'Laravel Development',
    description:
      'Maintainable server-rendered portals, admin panels, and API backends built on Laravel conventions, Eloquent ORM, and MySQL.',
    tags: ['PHP', 'Laravel', 'MySQL', 'REST APIs'],
    whatItIs:
      'Structured PHP/Laravel applications using clean MVC routing, FormRequest validation, Blade templates, and MySQL migrations.',
    whoItIsFor:
      'Organizations seeking fast, maintainable business portals, inquiry management ledgers, and superadmin dashboards.',
    included: [
      'Controller, Service, and Eloquent Model separation',
      'Blade admin panels and authenticated management routes',
      'MySQL migrations, relationships, and FormRequest validation',
      'Middleware guards and session-based security defaults',
    ],
    deliverables: [
      'Clean Laravel repository following standard Artisan conventions',
      'MySQL migration history and schema documentation',
      'Server deployment and `.env.example` template',
    ],
    relatedProjectSlug: 'elara-laravel',
    relatedProjectTitle: 'Elara Laravel Portal & Admin',
  },
  {
    id: 'react-frontend',
    title: 'React Frontend Development',
    description:
      'Component-driven interfaces with predictable state management, API caching, responsive layouts, and accessible keyboard navigation.',
    tags: ['React', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS'],
    whatItIs:
      'Modular React and Next.js client applications designed around fast initial loads, accessible forms, and reliable client-server state synchronization.',
    whoItIsFor:
      'Products requiring administrative dashboards, interactive data tables, multi-role forms, or custom storefronts.',
    included: [
      'Reusable UI component architecture styled with Tailwind CSS, Ant Design, or Material UI',
      'State management with Redux Toolkit, RTK Query, Zustand, or TanStack Query',
      'Form validation with React Hook Form and accessible error states',
      'Responsive verification across 360px mobile to 1440px desktop viewports',
    ],
    deliverables: [
      'Modular React/Vite or Next.js codebase',
      'Zero-warning ESLint pass and production build bundle',
      'Responsive & accessible form and navigation patterns',
    ],
    relatedProjectSlug: 'lms-frontend',
    relatedProjectTitle: 'LMS Frontend',
  },
  {
    id: 'auth-rbac',
    title: 'Authentication and RBAC Systems',
    description:
      'Token and session authentication paired with granular role-based access control across multi-department dashboards and workflows.',
    tags: ['JWT', 'RBAC', 'Protected Routes', 'Session Auth'],
    whatItIs:
      'Security and permission layers ensuring users can only inspect records, perform actions, and view department modules matching their assigned roles.',
    whoItIsFor:
      'Multi-role platforms like hospitals, workforce directories, and admin consoles where staff, managers, and superadmins require strict separation.',
    included: [
      'JWT token verification or HTTP-only session authentication flows',
      'Server-side role/permission middleware on protected routes',
      'Frontend route guards aligned with authenticated user roles',
      'Password hashing, token validation, and structured 401/403 responses',
    ],
    deliverables: [
      'Role-to-permission access matrix',
      'Protected route middleware and frontend auth context',
      'Verified positive and unauthorized access check cases',
    ],
    relatedProjectSlug: 'laravel-auth',
    relatedProjectTitle: 'Laravel Authentication Starter',
  },
  {
    id: 'database-design',
    title: 'Database Design and Optimization',
    description:
      'Normalized schemas, foreign-key relationships, migrations, and query indexing across PostgreSQL, MySQL, MongoDB, and Prisma.',
    tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma'],
    whatItIs:
      'Practical relational and document schema architecture built to prevent duplicate data anomalies and keep reporting queries reliable as records grow.',
    whoItIsFor:
      'Applications struggling with messy table structures, unindexed lookups, or unclear foreign-key constraints across linked modules.',
    included: [
      'Entity normalization across PostgreSQL or MySQL tables',
      'Versioned schema definitions using Prisma, Sequelize, or Laravel Migrations',
      'Foreign-key constraints and composite query indexing',
      'Clean document modeling in MongoDB where unstructured records fit best',
    ],
    deliverables: [
      'Normalized schema files (`schema.prisma` or SQL migrations)',
      'Relationship documentation across core entities',
      'Repeatable seed/setup scripts for local and staging teams',
    ],
    relatedProjectSlug: 'employee-management',
    relatedProjectTitle: 'Employee Management System',
  },
];

export const industries = [
  {
    id: 'healthcare',
    domain: 'Healthcare & Clinics',
    summary: 'OPD/IPD tracking, electronic medical records, lab/pharmacy inventory, ward beds, and clinical billing.',
    projectSlug: 'hospital-management',
    projectTitle: 'Hospital Management System',
  },
  {
    id: 'workforce',
    domain: 'Workforce & HR',
    summary: 'Decoupled employee directories, staff profiles, operational workflow views, and REST services.',
    projectSlug: 'employee-management',
    projectTitle: 'Employee Management System',
  },
  {
    id: 'logistics',
    domain: 'Transportation & Logistics',
    summary: 'Fleet and dispatch record systems separating TMS client operations from backend REST coordination.',
    projectSlug: 'tms',
    projectTitle: 'Transportation Management System (TMS)',
  },
  {
    id: 'ecommerce',
    domain: 'E-commerce Storefronts',
    summary: 'Product catalogs, cart state management, order APIs, and validated customer checkout workflows.',
    projectSlug: 'shopnow',
    projectTitle: 'ShopNow E-Commerce Platform',
  },
  {
    id: 'real-estate',
    domain: 'Real Estate Platforms',
    summary: 'Property listing catalogs, category browsing, specifications, and direct buyer inquiry management.',
    projectSlug: 'real-estate',
    projectTitle: 'Real Estate Platform',
  },
  {
    id: 'education',
    domain: 'Education & LMS',
    summary: 'Course navigation, student/instructor modules, progress analytics charts, and dashboard interfaces.',
    projectSlug: 'lms-frontend',
    projectTitle: 'LMS Frontend',
  },
  {
    id: 'dashboards',
    domain: 'Admin & Operations Dashboards',
    summary: 'Role-protected internal consoles, inquiry ledgers, KPI tables, and superadmin management views.',
    projectSlug: 'winkup-dashboard',
    projectTitle: 'Winkup Dashboard',
  },
];

export const engagementModels = [
  {
    id: 'fixed-scope',
    title: 'Fixed-scope project',
    summary:
      'Suited for defined deliverables—such as a company portal, API backend, or v1 MVP—where features and workflows are agreed upfront.',
    howItWorks: [
      'Scoping specification agreed before writing application code',
      'Structured delivery across clear implementation milestones',
      'Staging previews reviewed at each milestone sign-off',
    ],
    bestFor: 'Well-defined portals, MVPs, or bounded module builds.',
    pricing: 'Discuss scope (TODO: Publish standard rate guide)',
  },
  {
    id: 'ongoing-dev',
    title: 'Ongoing development',
    summary:
      'Continuous weekly or sprint-based engineering support for evolving products, multi-module operational platforms, and feature expansion.',
    howItWorks: [
      'Prioritized sprint backlog managed via Git branches and PRs',
      'Regular check-ins over email, WhatsApp, or scheduled calls',
      'Continuous shipping alongside existing product or backend teams',
    ],
    bestFor: 'Growing systems requiring ongoing iteration and maintenance.',
    pricing: 'Discuss scope (TODO: Confirm retainer / hourly approach)',
  },
  {
    id: 'consulting',
    title: 'Technical consulting & code review',
    summary:
      'Focused review of existing React, Laravel, or Express repositories to catch permission bugs, clean API boundaries, or refine database schemas.',
    howItWorks: [
      'Structured audit of architecture, auth guards, and data models',
      'Written findings list prioritized by security and maintainability',
      'Optional hands-on remediation and walkthrough with your developers',
    ],
    bestFor: 'Teams validating code quality, RBAC safety, or schema structure.',
    pricing: 'Discuss scope (TODO: Confirm review session scope)',
  },
];

export const workProcess = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Clarify user roles, core workflows, constraints, and technical requirements before writing application code.',
    clientReceives: 'Scoped feature list, user role matrix, and stack recommendation.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Define database schemas, API routes, permission boundaries, and clean interface layouts.',
    clientReceives: 'Entity schema plan, endpoint definitions, and layout structure.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Implement backend endpoints, database migrations, and responsive frontend modules in small, reviewable increments.',
    clientReceives: 'Incremental commits and live preview URLs as modules land.',
  },
  {
    step: '04',
    title: 'Test',
    description:
      'Verify API payloads in Postman, check edge cases and role permissions, and test responsive breakpoints.',
    clientReceives: 'Verified Postman/API test suite and UI check across screen widths.',
  },
  {
    step: '05',
    title: 'Deliver',
    description:
      'Deploy to production with environment configuration, repository documentation, and post-handoff walkthrough.',
    clientReceives: 'Complete repository ownership, `.env.example`, and setup notes.',
  },
];

export const deliverablesChecklist = [
  {
    title: 'Source code repository',
    detail: 'Clean commit history, modular directories, and zero hardcoded secrets or build artifacts.',
  },
  {
    title: 'Documented API endpoints',
    detail: 'Consistent JSON routes paired with Postman or Swagger endpoint examples where APIs are part of scope.',
  },
  {
    title: 'Database schema & migrations',
    detail: 'Repeatable Prisma, Sequelize, or Laravel migrations so local and production databases stay aligned.',
  },
  {
    title: 'Deployment configuration',
    detail: 'Production build verification (`vite build`, Vercel/server setup notes, and SPA routing rules).',
  },
  {
    title: 'Technical handover notes',
    detail: 'Written README covering setup commands, environment variables, and admin entry points.',
  },
];

export const collaborationTools = [
  {
    tool: 'Git & GitHub',
    role: 'Version control, branch separation, and reviewable pull requests.',
  },
  {
    tool: 'Postman & Swagger',
    role: 'Testing request/response payloads and documenting REST contracts for clients.',
  },
  {
    tool: 'WhatsApp & Email Updates',
    role: 'Direct asynchronous progress summaries, question resolution, and staging link sharing.',
  },
  {
    tool: 'Issue & Board Tracking',
    role: 'Adapted to client workflow (GitHub Issues, Trello, or team boards). TODO: Specify primary board preference if applicable.',
  },
];
