// Exact dates and metrics where unconfirmed are marked with TODO so you can update them accurately.

export const careerSummary = {
  role: 'Full Stack Web Developer',
  company: 'Hubmicroo',
  duration: 'About 3.5 years in web development',
  overview:
    'At Hubmicroo, I build and maintain end-to-end web systems spanning React single-page interfaces, Laravel portals, REST APIs, role-based access systems, and normalized SQL/NoSQL data models.',
  areasOfWork: [
    { domain: 'Healthcare & Clinic Systems', projectSlug: 'hospital-management' },
    { domain: 'Workforce & HR Directories', projectSlug: 'employee-management' },
    { domain: 'Transportation & Logistics (TMS)', projectSlug: 'tms' },
    { domain: 'E-commerce Storefronts & APIs', projectSlug: 'shopnow' },
    { domain: 'Real Estate Listing Portals', projectSlug: 'real-estate' },
    { domain: 'Education / LMS Dashboards', projectSlug: 'lms-frontend' },
    { domain: 'Laravel Admin Systems', projectSlug: 'elara-laravel' },
  ],
};

export const timelineItems = [
  {
    id: 'hubmicroo',
    type: 'Work',
    role: 'Full Stack Web Developer',
    organization: 'Hubmicroo',
    // TODO: Add exact start month/year at Hubmicroo (previous resume mentioned 2026 - Present; confirm full ~3.5-year timeline).
    period: 'TODO: Start Date — Present',
    description:
      'Building and maintaining full-stack web systems across healthcare, workforce, logistics, e-commerce, and real estate using React, Laravel, Node.js, and SQL/NoSQL databases.',
    responsibilities: [
      'Architect full-stack client interfaces and separated REST backend services.',
      'Design PostgreSQL and MySQL relational schemas using Prisma, Sequelize, and Eloquent ORM.',
      'Implement JWT authentication, session guards, and department-level role-based access control (RBAC).',
      'Coordinate feature scoping, staging verification, and production deployments.',
    ],
    technologies: ['React', 'Redux Toolkit', 'RTK Query', 'Laravel', 'Node.js', 'Express.js', 'PostgreSQL', 'MySQL'],
    linkedProjects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'Employee Management System', slug: 'employee-management' },
      { title: 'Transportation Management System', slug: 'tms' },
      { title: 'Elara Laravel Portal', slug: 'elara-laravel' },
    ],
  },
  {
    id: 'devicon',
    type: 'Certification',
    role: 'Full Stack Web Developer Certification',
    organization: 'Devicon Software House',
    // TODO: Confirm exact completion month/year and duration (previous CV noted 4 Months / 1 Year at Devicon).
    period: 'TODO: Completion Date',
    description:
      'Completed practical full-stack web development training and certification covering frontend interfaces, backend API architecture, and database integration.',
    responsibilities: [
      'Built structured multi-page frontend layouts using HTML5, CSS3, JavaScript, Bootstrap, and React.',
      'Developed server-side application routes and database-backed workflows.',
      'Completed practical evaluations covering REST API contracts and relational schemas.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'PHP', 'Laravel', 'MySQL'],
    linkedProjects: [
      { title: 'Laravel Authentication Starter', slug: 'laravel-auth' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    id: 'iub-ryk',
    type: 'Education',
    role: 'BS Software Engineering',
    organization: 'Islamia University of Bahawalpur — Rahim Yar Khan Campus',
    // TODO: Add exact enrollment year and expected graduation year.
    period: 'In Progress (TODO: Start — Expected Year)',
    description:
      'Undergraduate degree focused on software engineering principles, data structures, relational database management systems, and application architecture.',
    responsibilities: [
      'Applying software design patterns and relational database theory to full-stack systems.',
      'Studying algorithms, software requirements engineering, and system testing methodologies.',
    ],
    technologies: ['Software Architecture', 'DBMS', 'Data Structures', 'Testing'],
    linkedProjects: [],
  },
  {
    id: 'khanpur-inter',
    type: 'Education',
    role: 'Intermediate (Pre-Engineering)',
    organization: 'Govt. Post Graduate College Khanpur',
    // TODO: Add exact years (start — completion).
    period: 'Completed (TODO: Years)',
    description:
      'Pre-engineering studies focused on mathematics, physics, and foundational computing concepts.',
    responsibilities: [],
    technologies: ['Mathematics', 'Physics', 'Pre-Engineering'],
    linkedProjects: [],
  },
  {
    id: 'cholistan-matric',
    type: 'Education',
    role: 'Matriculation (Computer Science)',
    organization: 'Govt. Boys High School Chak No.225/1-L Head Fareed, Cholistan',
    // TODO: Add exact years (start — completion).
    period: 'Completed (TODO: Years)',
    description:
      'Foundational studies in mathematics and introductory computer programming.',
    responsibilities: [],
    technologies: ['Computer Science', 'Mathematics'],
    linkedProjects: [],
  },
];

export const ownershipAreas = [
  {
    id: 'api-architecture',
    title: 'Architecture & API Design',
    description:
      'Structuring clean REST endpoints, input validation middleware, consistent JSON error responses, and clear client-server state boundaries.',
  },
  {
    id: 'auth-rbac',
    title: 'Authentication & RBAC',
    description:
      'Enforcing stateless JWT verification or Laravel session guards paired with department-level permissions across routes and views.',
  },
  {
    id: 'database-design',
    title: 'Database Design',
    description:
      'Normalizing relational tables, foreign-key relations, and repeatable migrations across PostgreSQL (Prisma/Sequelize) and MySQL (Eloquent).',
  },
  {
    id: 'frontend-impl',
    title: 'Frontend Implementation',
    description:
      'Shipping responsive React dashboards, filtered catalogs, accessible forms, and clean CSS-token themes tested from 360px to 1440px.',
  },
  {
    id: 'deployment-support',
    title: 'Deployment Support',
    description:
      'Configuring production Vite/Laravel builds, `.env.example` isolation, SPA routing rules on Vercel, and post-handoff setup documentation.',
  },
];

export const skillsInPractice = [
  {
    technology: 'React / Next.js',
    category: 'Frontend',
    usedFor: 'SPA interfaces, multi-role admin dashboards, storefront UI, accessible forms',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
      { title: 'LMS Frontend', slug: 'lms-frontend' },
    ],
  },
  {
    technology: 'Redux Toolkit / RTK Query / Zustand / TanStack Query',
    category: 'State & Data',
    usedFor: 'Normalized client state, API request caching, mutations, and optimistic UI updates',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'PHP / Laravel',
    category: 'Backend & MVC',
    usedFor: 'Public showcases, superadmin inquiry ledgers, session auth, Eloquent workflows',
    projects: [
      { title: 'Elara Laravel Portal & Admin', slug: 'elara-laravel' },
      { title: 'Laravel Authentication Starter', slug: 'laravel-auth' },
      { title: 'My Laravel Project', slug: 'my-laravel-project' },
    ],
  },
  {
    technology: 'Node.js / Express.js',
    category: 'Backend APIs',
    usedFor: 'Separated REST API servers, validation middleware, file upload & notification routing',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'PostgreSQL / Prisma / Sequelize',
    category: 'Database',
    usedFor: 'Relational schemas connecting patients, billing, orders, stock, and user accounts',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'MySQL',
    category: 'Database',
    usedFor: 'Relational database storage and Laravel migrations for portals and dashboards',
    projects: [
      { title: 'Elara Laravel Portal & Admin', slug: 'elara-laravel' },
      { title: 'My Laravel Project', slug: 'my-laravel-project' },
    ],
  },
  {
    technology: 'JWT / RBAC',
    category: 'Security',
    usedFor: 'Stateless token auth and multi-department route/action authorization',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'Tailwind CSS / Ant Design / Material UI',
    category: 'UI Systems',
    usedFor: 'Enterprise forms, tabular admin views, charts, and responsive layout grids',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'LMS Frontend', slug: 'lms-frontend' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
];

export const certifications = [
  {
    title: 'Full Stack Web Developer Certification',
    issuer: 'Devicon Software House',
    // TODO: Add exact issue date and credential ID if available.
    date: 'TODO: Issue Date / Credential ID',
    summary:
      'Structured practical training and evaluation in full-stack web application development with frontend interfaces, REST APIs, and relational database workflows.',
    // TODO: Upload certificate image/PDF if you want it downloadable/embedded and set assetUrl.
    assetUrl: null,
  },
];

export const workingStyle = [
  {
    title: 'Collaboration',
    detail:
      'Work comfortably across frontend and backend repositories, splitting clear API boundaries so team members can build in parallel without stepping on each other.',
  },
  {
    title: 'Code review',
    detail:
      'Keep pull requests focused by module, clean up dead code or unused dependencies early, and verify lint rules before requesting sign-off.',
  },
  {
    title: 'Documentation',
    detail:
      'Maintain clean `.env.example` templates, Postman/Swagger request specs, and concise setup notes rather than leaving knowledge locked in one developer’s head.',
  },
  {
    title: 'Communication',
    detail:
      'Share progress screenshots, deployed staging previews, and direct written updates on blockers or trade-offs so stakeholders stay informed.',
  },
];
