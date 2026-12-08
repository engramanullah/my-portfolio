// Verified career, training, internship, certification, and academic timeline records.
// Unknown exact dates remain marked honestly without invention.

export const careerSummary = {
  role: 'Full Stack Web Developer',
  company: 'Hubmicroo',
  duration: '3+ Years in Web Development',
  overview:
    'Working as a Full Stack Web Developer at Hubmicroo since April 21, 2025—following structured web development training and internship at Devicon Software House (2023–2024)—contributing to healthcare management systems, employee management platforms, admin dashboards, and database-driven business applications.',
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
    type: 'Work · Full-Time',
    role: 'Full Stack Web Developer',
    organization: 'Hubmicroo',
    period: 'April 21, 2025 — Present',
    location: 'Pakistan',
    description:
      'Working as a Full Stack Web Developer, contributing to modern web-based software solutions, healthcare management systems, employee management platforms, and business applications. Responsible for frontend and backend development, API integration, database management, and team collaboration.',
    responsibilities: [
      'Developing responsive and scalable web applications.',
      'Building frontend interfaces using React.js, JavaScript, Tailwind CSS, and Ant Design.',
      'Developing backend APIs using Node.js and Express.js.',
      'Working with PostgreSQL, MongoDB, and Prisma ORM.',
      'Implementing authentication, authorization, and role-based access control.',
      'Developing admin dashboards and management systems.',
      'Integrating REST APIs and real-time application features via Socket.IO.',
      'Working with Redux Toolkit and RTK Query for predictable state and caching.',
      'Collaborating with developers, debugging, testing, and improving application performance.',
    ],
    technologies: [
      'React.js',
      'JavaScript',
      'Redux Toolkit',
      'RTK Query',
      'Tailwind CSS',
      'Ant Design',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'Prisma',
      'Socket.IO',
      'Git',
      'GitHub',
    ],
    linkedProjects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'Employee Management System', slug: 'employee-management' },
      { title: 'Transportation Management System', slug: 'tms' },
      { title: 'Elara Laravel Portal', slug: 'elara-laravel' },
    ],
  },
  {
    id: 'devicon-internship',
    type: 'Internship · 6 Months',
    role: 'Web Developer Intern',
    organization: 'Devicon Software House',
    period: '2023–2024 · 6 Months',
    location: 'Pakistan',
    description:
      'Completed a six-month internship following the web development training program, gaining practical exposure to real-world software development, website builds, debugging, and team projects.',
    responsibilities: [
      'Worked on practical web development tasks in a collaborative software house workflow.',
      'Developed and improved responsive website interfaces.',
      'Practiced frontend and backend integration across project modules.',
      'Worked with relational databases and server-side application functionality.',
      'Improved programming, code debugging, and troubleshooting discipline.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Bootstrap', 'MySQL'],
    linkedProjects: [
      { title: 'Laravel Authentication Starter', slug: 'laravel-auth' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    id: 'devicon-training',
    type: 'Training · 6 Months',
    role: 'Web Development Trainee',
    organization: 'Devicon Software House',
    period: '2023–2024 · 6 Months',
    location: 'Pakistan',
    description:
      'Completed a six-month practical web development training program focused on programming fundamentals, frontend technologies, backend concepts, and database management.',
    responsibilities: [
      'Learned web development fundamentals and responsive page layout structure.',
      'Practiced HTML5, CSS3, Bootstrap, and JavaScript.',
      'Learned PHP and backend development concepts alongside MySQL database management.',
      'Completed practical development exercises and foundational projects.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Bootstrap', 'MySQL'],
    linkedProjects: [],
  },
  {
    id: 'devcastle-marketing',
    type: 'Certification · 4 Months',
    role: 'Digital Marketing Course',
    organization: 'Devcastle',
    period: 'Summer 2024 · 4 Months',
    location: 'Pakistan',
    description:
      'Completed a four-month Digital Marketing course at Devcastle during summer 2024, building practical skills in digital marketing strategies, online brand promotion, social media marketing, and digital presence management.',
    responsibilities: [
      'Studied digital marketing fundamentals and campaign structure.',
      'Practiced social media marketing and online brand promotion strategies.',
      'Applied digital presence management concepts useful for product launches.',
    ],
    technologies: [
      'Digital Marketing Fundamentals',
      'Social Media Marketing',
      'Online Brand Promotion',
      'Digital Presence Management',
    ],
    linkedProjects: [],
  },
  {
    id: 'iub-ryk',
    type: 'Education',
    role: 'BS Software Engineering',
    organization: 'Islamia University of Bahawalpur — Rahim Yar Khan Campus',
    period: '2023 — 2027 (In Progress)',
    description:
      'Undergraduate degree focused on software engineering principles, data structures, relational database management systems, and application architecture.',
    responsibilities: [
      'Applying software design patterns and relational database theory to full-stack systems.',
      'Studying algorithms, software requirements engineering, and system testing methodologies.',
    ],
    technologies: ['Software Architecture', 'DBMS', 'Data Structures', 'SDLC'],
    linkedProjects: [],
  },
  {
    id: 'khanpur-inter',
    type: 'Education',
    role: 'Intermediate (FSc Pre-Engineering)',
    organization: 'Govt. Post Graduate College Khanpur',
    period: '2021 — 2023',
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
    period: '2019 — 2021',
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
      'Enforcing authentication tokens or Laravel session guards paired with department-level role-based permissions across routes and views.',
  },
  {
    id: 'database-design',
    title: 'Database Design',
    description:
      'Normalizing relational schemas, foreign-key relations, and repeatable migrations across PostgreSQL (Prisma/Sequelize) and MySQL, plus MongoDB stores.',
  },
  {
    id: 'frontend-impl',
    title: 'Frontend Implementation',
    description:
      'Building responsive React.js dashboards with Redux Toolkit, RTK Query, Tailwind CSS, Ant Design, and accessible multi-step forms.',
  },
  {
    id: 'deployment-support',
    title: 'Deployment & Collaboration',
    description:
      'Configuring Vercel/production builds, Socket.IO real-time features, Cloudinary image workflows, Git team collaboration, and handover docs.',
  },
];

export const skillsInPractice = [
  {
    technology: 'React.js / Redux Toolkit / RTK Query',
    category: 'Frontend & State',
    usedFor: 'SPA dashboards, multi-role hospital workflows, API caching, Ant Design & Tailwind UIs',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
      { title: 'LMS Frontend', slug: 'lms-frontend' },
    ],
  },
  {
    technology: 'PHP / Laravel',
    category: 'Backend & MVC',
    usedFor: 'Custom web portals, superadmin inquiry ledgers, session auth, Eloquent workflows',
    projects: [
      { title: 'Elara Laravel Portal & Admin', slug: 'elara-laravel' },
      { title: 'Laravel Authentication Starter', slug: 'laravel-auth' },
      { title: 'My Laravel Project', slug: 'my-laravel-project' },
    ],
  },
  {
    technology: 'Node.js / Express.js / Socket.IO',
    category: 'Backend & Real-Time',
    usedFor: 'Separated REST APIs, real-time notifications/events, validation middleware, Cloudinary uploads',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'PostgreSQL / Prisma ORM / MongoDB',
    category: 'Databases',
    usedFor: 'Normalized relational tables across clinical billing, inventory, and orders alongside MongoDB collections',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'MySQL',
    category: 'Databases',
    usedFor: 'Laravel database migrations, portal tables, and administrative queries',
    projects: [
      { title: 'Elara Laravel Portal & Admin', slug: 'elara-laravel' },
      { title: 'My Laravel Project', slug: 'my-laravel-project' },
    ],
  },
  {
    technology: 'JWT / Auth & RBAC Guards',
    category: 'Security',
    usedFor: 'Authentication, authorization policies, and department-level access guards',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'ShopNow E-Commerce', slug: 'shopnow' },
    ],
  },
  {
    technology: 'Postman / Thunder Client / Swagger / Git',
    category: 'Tooling',
    usedFor: 'API verification, endpoint documentation, pull requests, and production deployments',
    projects: [
      { title: 'Hospital Management System', slug: 'hospital-management' },
      { title: 'Transportation Management System', slug: 'tms' },
    ],
  },
];

export const certifications = [
  {
    id: 'cert-devicon-training',
    title: 'Web Development Training (Web Development Course)',
    issuer: 'Devicon Software House',
    duration: '6 Months',
    date: '2023–2024',
    type: 'Professional Training',
    certificateAvailable: false,
    // Add assetUrl only when an actual certificate image/PDF exists in public/.
    assetUrl: null,
    summary:
      'Six-month structured web development training program covering HTML5, CSS3, JavaScript, PHP, responsive layouts, and MySQL database basics.',
  },
  {
    id: 'cert-devicon-internship',
    title: 'Web Development Internship',
    issuer: 'Devicon Software House',
    duration: '6 Months',
    date: '2023–2024',
    type: 'Internship Completion',
    certificateAvailable: false,
    assetUrl: null,
    summary:
      'Six-month practical internship applying frontend and backend web development skills to real project tasks, integration, and debugging.',
  },
  {
    id: 'cert-devcastle-marketing',
    title: 'Digital Marketing Course',
    issuer: 'Devcastle',
    duration: '4 Months',
    date: 'Summer 2024 · 4 Months',
    type: 'Professional Certification',
    certificateAvailable: true,
    // TODO: Place actual scanned Devcastle certificate file at public/images/certifications/devcastle-digital-marketing.webp and update assetUrl.
    assetUrl: null,
    summary:
      'Completed a four-month Digital Marketing course at Devcastle during summer 2024, gaining knowledge of digital marketing strategies, online brand promotion, social media marketing, and digital presence management.',
  },
];

export const workingStyle = [
  {
    title: 'Team Management & Collaboration',
    detail:
      'Collaborate across frontend and backend repositories at Hubmicroo, aligning API contracts and task priorities so developers deliver smoothly.',
  },
  {
    title: 'Problem Solving & Debugging',
    detail:
      'Diagnose state-sync edge cases, permission issues, and API validation bugs systematically using Postman, Thunder Client, and browser dev tools.',
  },
  {
    title: 'Technical Documentation',
    detail:
      'Maintain clean `.env.example` templates, Swagger/Postman specs, and repository setup instructions across projects.',
  },
  {
    title: 'Communication & SDLC Discipline',
    detail:
      'Provide clear milestone updates, track software development lifecycle steps cleanly, and coordinate directly with remote/international teams.',
  },
];
