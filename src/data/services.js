export const services = [
  {
    id: 'full-stack-apps',
    displayOrder: 1,
    visible: true,
    iconName: 'layers',
    title: 'Full Stack Web Application Development',
    description:
      'End-to-end web applications uniting responsive React interfaces, structured PHP/Laravel or Node.js backends, and normalized SQL/NoSQL data models.',
    tags: ['React.js', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL'],
    whatItIs:
      'Complete production web systems combining frontend state, RESTful APIs or MVC controllers, authentication, and database storage into one cohesive platform.',
    whoItIsFor:
      'Organizations and startups replacing manual workflows with structured web platforms across healthcare, workforce, logistics, and commerce.',
    included: [
      'Requirements analysis and relational entity modeling',
      'Backend API / MVC routes with input validation and role guards',
      'Responsive React or Blade views wired to live endpoints',
      'Production build configuration and handover documentation',
    ],
    deliverables: [
      'Modular frontend and backend Git repositories',
      'Versioned SQL/Prisma migrations',
      'Environment configuration guide and deployment notes',
    ],
    relatedProjectSlug: 'hospital-management',
    relatedProjectTitle: 'Hospital Management System',
  },
  {
    id: 'custom-websites',
    displayOrder: 2,
    visible: true,
    iconName: 'globe',
    title: 'Custom Website Development',
    description:
      'Tailored, responsive business websites and web portals engineered for clarity, fast load performance, accessibility, and clean maintainable code.',
    tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Tailwind CSS', 'React.js'],
    whatItIs:
      'Purpose-built public websites and inquiry portals coded cleanly without heavy page builders or bloated templates.',
    whoItIsFor:
      'Companies, clinics, service teams, and founders needing credible web presence integrated with inquiry workflows.',
    included: [
      'Mobile-first layouts verified across 360px to 1440px screens',
      'Semantic HTML5 structure and SEO/Open Graph meta configuration',
      'Clean UI transitions respecting reduced-motion preferences',
      'Direct contact and inquiry dispatch setup',
    ],
    deliverables: [
      'Accessible multi-page or portfolio web repository',
      'Optimized WebP visual assets and meta tags',
      'Deployment configuration for Vercel or static hosting',
    ],
    relatedProjectSlug: 'elara-laravel',
    relatedProjectTitle: 'Elara Laravel Portal & Admin',
  },
  {
    id: 'laravel-php',
    displayOrder: 3,
    visible: true,
    iconName: 'server',
    title: 'Laravel & PHP Development',
    description:
      'Maintainable server-rendered portals, CMS modules, and JSON backends built on Laravel conventions, Eloquent ORM, and MySQL.',
    tags: ['PHP', 'Laravel', 'MySQL', 'Backend Architecture'],
    whatItIs:
      'Structured PHP and Laravel applications following clean MVC separation, FormRequest validation, Blade templates, and relational migrations.',
    whoItIsFor:
      'Businesses needing admin-connected portals, CMS workflows, and reliable MySQL data management.',
    included: [
      'Controllers, Services, and Eloquent relational models',
      'Session authentication, middleware guards, and authorization policies',
      'Blade administrative panels and inquiry ledgers',
      'Normalized MySQL schema migrations',
    ],
    deliverables: [
      'Clean Laravel repository following standard Artisan conventions',
      'MySQL migration history and `.env.example` template',
      'Verified superadmin and user route workflows',
    ],
    relatedProjectSlug: 'elara-laravel',
    relatedProjectTitle: 'Elara Laravel Portal & Admin',
  },
  {
    id: 'react-frontend',
    displayOrder: 4,
    visible: true,
    iconName: 'layout',
    title: 'React.js Frontend Development',
    description:
      'Modular React.js user interfaces powered by Redux Toolkit, RTK Query, Tailwind CSS, Ant Design, and accessible keyboard navigation.',
    tags: ['React.js', 'Redux Toolkit', 'RTK Query', 'Ant Design', 'Tailwind CSS'],
    whatItIs:
      'Component-driven SPAs designed around predictable client state, API query caching, responsive grids, and accessible form validation.',
    whoItIsFor:
      'Teams requiring fast interactive operational consoles, LMS modules, or storefront UIs backed by REST APIs.',
    included: [
      'Reusable UI primitives with consistent spacing and theme tokens',
      'State management via Redux Toolkit, RTK Query, Zustand, or TanStack Query',
      'Validated forms and error/empty/loading state handling',
      'ESLint clean pass and bundle optimization',
    ],
    deliverables: [
      'Structured Vite/React component codebase',
      'Clean production bundle ready for CDN or Vercel',
      'Tested responsive breakpoints across devices',
    ],
    relatedProjectSlug: 'lms-frontend',
    relatedProjectTitle: 'LMS Frontend',
  },
  {
    id: 'nodejs-backend',
    displayOrder: 5,
    visible: true,
    iconName: 'cpu',
    title: 'Node.js Backend Development',
    description:
      'Modular Node.js and Express.js backend services featuring Prisma ORM, PostgreSQL/MongoDB persistence, JWT auth, and Socket.IO real-time events.',
    tags: ['Node.js', 'Express.js', 'Prisma ORM', 'Socket.IO', 'MongoDB'],
    whatItIs:
      'Scalable JavaScript server applications structuring business logic, authentication, real-time sockets, and cloud media uploads.',
    whoItIsFor:
      'Products requiring separated Node.js API servers, live status synchronization, or high-concurrency JSON endpoints.',
    included: [
      'Express routing with centralized validation and error middleware',
      'PostgreSQL via Prisma ORM or MongoDB document models',
      'Authentication tokens and role-based route protection',
      'Real-time bidirectional events with Socket.IO & Cloudinary uploads',
    ],
    deliverables: [
      'Separated Node.js/Express service codebase',
      'Prisma schema and repeatable seed setup',
      'Postman / Swagger API test specs',
    ],
    relatedProjectSlug: 'shopnow',
    relatedProjectTitle: 'ShopNow E-Commerce Platform',
  },
  {
    id: 'rest-apis',
    displayOrder: 6,
    visible: true,
    iconName: 'gitBranch',
    title: 'REST API Development & Integration',
    description:
      'Predictable JSON endpoints and third-party API integrations with request validation, pagination, Swagger/OpenAPI docs, and Postman test suites.',
    tags: ['RESTful APIs', 'Postman', 'Thunder Client', 'Swagger / OpenAPI'],
    whatItIs:
      'Well-defined API contracts bridging React frontends, third-party tools, and external web services reliably.',
    whoItIsFor:
      'Web platforms connecting decoupled frontends to backend services or integrating payment/media/AI APIs.',
    included: [
      'Resource-structured REST endpoints with uniform response shapes',
      'Authentication headers, rate safety, and validation error clarity',
      'Postman / Thunder Client request collections and Swagger/OpenAPI schemas',
      'Frontend RTK Query / Axios integration hooks',
    ],
    deliverables: [
      'Documented API endpoints and schema definitions',
      'Exported Postman/Swagger testing collection',
      'Clean environment variable definitions for external API keys',
    ],
    relatedProjectSlug: 'hospital-management',
    relatedProjectTitle: 'Hospital Management System',
  },
  {
    id: 'admin-cms',
    displayOrder: 7,
    visible: true,
    iconName: 'grid',
    title: 'Admin Dashboard & CMS Development',
    description:
      'Role-protected internal consoles, content management workflows, KPI views, and approval ledgers built for everyday operational teams.',
    tags: ['Admin Dashboard', 'CMS Development', 'RBAC', 'Ant Design'],
    whatItIs:
      'Central management portals giving administrators structured control over listings, users, inquiries, content, and reporting tables.',
    whoItIsFor:
      'Operations leads, clinic admins, managers, and content owners managing structured business data securely.',
    included: [
      'Role-based access control separating superadmin, staff, and standard users',
      'Searchable, filterable, paginated management tables',
      'CMS CRUD modules with image optimization and upload guards',
      'Operational audit trails and clear status notifications',
    ],
    deliverables: [
      'Authenticated admin workspace connected to backend records',
      'Role-to-permission configuration matrix',
      'Clean UI tables usable across tablet and desktop viewports',
    ],
    relatedProjectSlug: 'winkup-dashboard',
    relatedProjectTitle: 'Winkup Dashboard',
  },
  {
    id: 'database-design',
    displayOrder: 8,
    visible: true,
    iconName: 'database',
    title: 'Database Design & Management',
    description:
      'Normalized relational schemas, foreign-key integrity, migrations, and document storage across MySQL, PostgreSQL, MongoDB, and Prisma ORM.',
    tags: ['MySQL', 'PostgreSQL', 'MongoDB', 'Prisma ORM'],
    whatItIs:
      'Thoughtful database structure designed to prevent inconsistent records and keep joins and queries reliable under growth.',
    whoItIsFor:
      'Projects starting fresh architecture or refactoring unindexed schemas and duplicate tables.',
    included: [
      'Normalized PostgreSQL and MySQL table design',
      'Schema versioning through Prisma ORM, Sequelize, or Laravel migrations',
      'Primary/foreign keys, lookup indexes, and clean constraints',
      'MongoDB modeling where schema flexibility makes sense',
    ],
    deliverables: [
      'Normalized `schema.prisma` or SQL migration history',
      'Entity relationship notes across core business tables',
      'Repeatable seed/setup scripts for local and team onboarding',
    ],
    relatedProjectSlug: 'employee-management',
    relatedProjectTitle: 'Employee Management System',
  },
  {
    id: 'ai-integration',
    displayOrder: 9,
    visible: true,
    iconName: 'cpu',
    title: 'AI Integration & Intelligent Web Applications',
    description:
      'Connecting web applications cleanly with Generative AI APIs, structured RAG retrieval workflows, and practical AI-assisted user features.',
    tags: ['AI API Integration', 'Generative AI', 'RAG', 'AI Web Apps'],
    whatItIs:
      'Application-layer integrations connecting user interfaces cleanly to LLM/Generative AI APIs and Retrieval-Augmented Generation workflows via secure backend proxies.',
    whoItIsFor:
      'Teams adding document search, intelligent summarization, or AI-assisted workflows safely behind server-side API keys.',
    included: [
      'Server-side API key isolation so credentials never ship to browsers',
      'Generative AI prompt & structured JSON response handling',
      'Retrieval-Augmented Generation (RAG) document lookup pipelines',
      'Graceful loading, fallback, and error states in React UI',
    ],
    deliverables: [
      'Server-side AI integration endpoint module',
      'React frontend hooks & streaming/response views',
      'Prompt and safety fallback notes',
    ],
    relatedProjectSlug: null,
    relatedProjectTitle: 'Available on New Client Engagements',
  },
  {
    id: 'maintenance-perf',
    displayOrder: 10,
    visible: true,
    iconName: 'activity',
    title: 'Website Maintenance & Performance Optimization',
    description:
      'Security cleanup, dependency audits, ESLint standardization, WebP image optimization, lazy loading, and Core Web Vitals tuning.',
    tags: ['Performance Optimization', 'Application Security', 'Vite', 'SEO'],
    whatItIs:
      'Targeted diagnostics, dependency hardening, asset optimization, and bug resolution for existing React or Laravel sites.',
    whoItIsFor:
      'Businesses inheriting legacy builds, slow initial bundle loads, broken routes, or security hygiene issues.',
    included: [
      'Dependency & config audit with `npm audit` remediation',
      'Route-level code splitting and unused asset cleanup',
      'Image format & aspect-ratio optimization + responsive bug fixes',
      'Zero-warning ESLint pass and production build verification',
    ],
    deliverables: [
      'Clean verified production build (`dist`)',
      'Before/after optimization checklist',
      'Resolved regression bugs and documentation',
    ],
    relatedProjectSlug: 'animated-website',
    relatedProjectTitle: 'Animated Website',
  },
  {
    id: 'business-systems',
    displayOrder: 11,
    visible: true,
    iconName: 'briefcase',
    title: 'Business Management Systems',
    description:
      'Purpose-built operational platforms connecting staff directories, logistics dispatches, clinical tracking, inventory, and internal reporting.',
    tags: ['RBAC', 'React.js', 'PostgreSQL', 'Node.js', 'Laravel'],
    whatItIs:
      'Multi-role internal platforms crafted around your exact departmental processes—proven across healthcare, HR, and transportation projects.',
    whoItIsFor:
      'Clinics, logistics coordinators, HR managers, and businesses outgrowing spreadsheets.',
    included: [
      'Department-level roles and permissions (RBAC)',
      'Structured operational ledgers, inventory, and status transitions',
      'Unified search, filters, and export-ready reports',
      'Real-time notifications or dispatch updates where required',
    ],
    deliverables: [
      'End-to-end custom management system',
      'Admin/staff role architecture',
      'Production deployment & onboarding walkthrough',
    ],
    relatedProjectSlug: 'tms',
    relatedProjectTitle: 'Transportation Management System (TMS)',
  },
  {
    id: 'custom-software',
    displayOrder: 12,
    visible: true,
    iconName: 'code',
    title: 'Custom Software Solutions',
    description:
      'Practical software engineering tailored to unique workflows—covering technical architecture, custom integrations, and full delivery lifecycles.',
    tags: ['Full Stack', 'SDLC', 'Architecture', 'Integrations'],
    whatItIs:
      'Bespoke full-stack solutions when off-the-shelf tools force awkward workarounds or expose sensitive multi-role workflows.',
    whoItIsFor:
      'Founders, agencies, and enterprises looking for clean maintainable engineering tailored to specific rules.',
    included: [
      'Discovery and technical feasibility scoping',
      'Custom system architecture across React, Laravel, and Node.js',
      'Third-party integrations (Cloudinary, REST webhooks, auth providers)',
      'Structured documentation and post-handoff guidance',
    ],
    deliverables: [
      'Custom software repository owned by client',
      'Documented setup and architectural overview',
      'Milestone-verified deployment',
    ],
    relatedProjectSlug: 'real-estate',
    relatedProjectTitle: 'Real Estate Platform',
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
    pricing: 'Discuss scope in a requirements call',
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
    pricing: 'Discuss scope in a requirements call',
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
    pricing: 'Discuss scope in a requirements call',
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
    tool: 'Postman, Thunder Client & Swagger',
    role: 'Testing request/response payloads and documenting REST contracts for clients.',
  },
  {
    tool: 'WhatsApp & Email Updates',
    role: 'Direct asynchronous progress summaries, question resolution, and staging link sharing.',
  },
  {
    tool: 'Issue & Board Tracking',
    role: 'Adapted to client workflow (GitHub Issues, Trello, or team boards).',
  },
];
