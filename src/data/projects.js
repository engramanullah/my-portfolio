export const projectCategories = [
  'All',
  'Healthcare',
  'Web Platforms',
  'Workforce',
  'Logistics',
  'E-commerce',
  'Real Estate',
  'Laravel',
  'Dashboards',
];

// Central project catalog read by Home, /projects, /projects/:slug, and Resume.
// Unknown dates or metrics are explicitly marked with TODO rather than invented.
export const projects = [
  {
    id: 'hospital-management',
    slug: 'hospital-management',
    order: 1,
    featuredRank: 1,
    yearLabel: 'Client project',
    title: 'Hospital Management System',
    category: 'Healthcare',
    featured: true,
    primaryFeatured: true,
    summary:
      'Multi-department hospital operations platform connecting OPD/IPD, EMR, pharmacy, diagnostics, billing, ward beds, and role-based access.',
    outcomeLine:
      'Unified patient workflows, pharmacy/lab tracking, ward allocations, and billing behind strict JWT & department RBAC.',
    stack: [
      'React',
      'Redux Toolkit',
      'RTK Query',
      'Tailwind CSS',
      'Ant Design',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'JWT',
      'Cloudinary',
    ],
    caseStudy: {
      overview:
        'Clinics and hospitals managing patient intake, consultations, lab orders, pharmacy stock, bed allocation, and billing need one connected operational platform across medical and administrative staff.',
      problem:
        'Managing OPD/IPD visits, diagnostic reports, pharmacy stock, ward bed transfers, and patient invoicing across disconnected sheets or separate tools causes manual handoffs and permission exposure across departments.',
      solution:
        'Built a separated full-stack system featuring a React + Redux Toolkit + RTK Query frontend and an Express + PostgreSQL/Prisma REST backend enforcing JWT authentication and role-based access permissions.',
      architecture:
        'Decoupled React SPA communicating over authenticated JSON endpoints to Express routers, Prisma ORM models backed by PostgreSQL, role guard middleware per clinical department, and Cloudinary media storage.',
      features: [
        'Patient registration, appointment scheduling, and OPD/IPD workflows',
        'Electronic Medical Records (EMR) and consultation history tracking',
        'Pharmacy inventory, laboratory diagnostics, and radiology request queues',
        'Ward and bed allocation management paired with consolidated billing',
        'Role-based access control (RBAC), operational notifications, and dashboards',
      ],
      challenges:
        'Coordinating relational state transitions across billing, pharmacy inventory updates, and OPD/IPD encounters while isolating sensitive records strictly by clinical role.',
      outcomes:
        'Live clinic frontend preview deployed at clinic-frontend-pi.vercel.app. Clinical throughput and adoption metrics are not published because the system handles private patient data.',
      role: 'Full Stack Web Developer — frontend modules, REST API endpoints, Prisma schema design, JWT/RBAC permissions, and media integration.',
    },
    image: '/images/projects/hospital-management.webp',
    imageSourceType: 'Live capture (clinic-frontend-pi.vercel.app)',
    liveUrl: 'https://clinic-frontend-pi.vercel.app/',
    repos: [
      {
        label: 'Frontend Repo (Private)',
        repoPath: 'hubmicroo-hue/hospital-management',
        visibility: 'private',
        url: null,
      },
      {
        label: 'Backend Repo (Private)',
        repoPath: 'hubmicroo-hue/HMS-Backend',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'aam-healthcare',
    slug: 'aam-healthcare',
    order: 13,
    featuredRank: 2,
    yearLabel: 'Live project',
    title: 'AAM Healthcare Solutions',
    category: 'Healthcare',
    featured: true,
    primaryFeatured: false,
    summary:
      'Live medical billing and revenue cycle management (RCM) web platform handling end-to-end billing, credentialing, denial management, and practice audit requests.',
    outcomeLine:
      'Production healthcare web platform deployed at aamcred.com connecting medical practices to billing, credentialing, and audit scheduling workflows.',
    stack: ['React', 'JavaScript', 'CSS3', 'Responsive UI', 'Web Application'],
    caseStudy: {
      overview:
        'AAM Healthcare Solutions is a live, physician-founded medical billing and revenue cycle management web platform serving healthcare practices.',
      problem:
        'Medical practices evaluating outsourced billing and credentialing services need clear service breakdowns, specialty coverage details, and immediate paths to book an audit or consultation.',
      solution:
        'Built and deployed a responsive React web application organizing end-to-end RCM services, credentialing workflows, specialty coverage, and direct practice audit scheduling.',
      architecture:
        'Component-based React single-page application bundled with Vite, featuring dedicated sections for services, Who We Help, Where We Work, consultation scheduling, and direct contact channels.',
      features: [
        'Service showcases for medical billing, credentialing, and denial management',
        'Dedicated practice audit request and meeting scheduling entry points',
        'Structured Who We Help, Where We Work, About Us, and Contact views',
        'Responsive desktop and mobile navigation with direct phone access',
      ],
      challenges:
        'Presenting complex healthcare billing and credentialing workflows clearly so clinic decision-makers can evaluate services and schedule audits in minimal clicks.',
      outcomes:
        'Live production website running at aamcred.com. Internal practice volume and billing metrics remain private to AAM Healthcare Solutions.',
      role: 'Full Stack Web Developer — frontend architecture, responsive UI implementation, and production deployment.',
    },
    image: '/images/projects/aam-healthcare.jpg',
    imageSourceType: 'Live capture (aamcred.com)',
    liveUrl: 'https://aamcred.com/',
    repos: [],
  },
  {
    id: 'hi-events-360',
    slug: 'hi-events-360',
    order: 14,
    featuredRank: 3,
    yearLabel: 'Live project',
    title: 'HI Events 360',
    category: 'Web Platforms',
    featured: true,
    primaryFeatured: false,
    summary:
      'Live Pakistani events marketplace and event planning web platform (Hakim And Ibrahim Events 360) uniting services, rentals, venues, products, marriage aid, and portals.',
    outcomeLine:
      'Production events marketplace deployed at hievents360.com connecting wedding and corporate event clients with booking, quote, and portal workflows.',
    stack: ['React', 'JavaScript', 'CSS3', 'Responsive UI', 'Web Application'],
    caseStudy: {
      overview:
        'HI Events 360 (Hakim And Ibrahim Events 360) is a live Pakistani events marketplace and event production platform covering weddings, receptions, and corporate galas.',
      problem:
        'Event clients planning large-scale weddings and corporate events often coordinate separate vendors for venues, rentals, products, and planning instead of using one unified marketplace.',
      solution:
        'Developed and shipped a multi-module React web platform bringing event services, rentals, venues, products, marriage aid, user portals, and quote requests into a single interface.',
      architecture:
        'Vite-bundled React single-page application structured around modular marketplace routes (Services, Products, Rentals, Venues, Marriage Aid, Portals), sign-in entry, and direct quote/WhatsApp intake.',
      features: [
        'Unified navigation across Services, Products, Rentals, Venues, Marriage Aid, and Portals',
        'Direct Get a Quote, Book Your Event, and Sign In client pathways',
        'Event showcase tailored for Pakistani weddings, receptions, and corporate galas',
        'Responsive dark-and-gold editorial interface with quick WhatsApp contact',
      ],
      challenges:
        'Organizing a broad multi-category marketplace (rentals, venues, products, and portals) in a clean top-level navigation and conversion-focused landing layout.',
      outcomes:
        'Live production platform running at hievents360.com. Private booking and vendor transaction figures are not published publicly.',
      role: 'Full Stack Web Developer — UI architecture, multi-section marketplace interface, and live deployment.',
    },
    image: '/images/projects/hi-events-360.jpg',
    imageSourceType: 'Live capture (hievents360.com)',
    liveUrl: 'https://hievents360.com/',
    repos: [],
  },
  {
    id: 'hubmicroo',
    slug: 'hubmicroo',
    order: 15,
    featuredRank: 4,
    yearLabel: 'Live project',
    title: 'Hubmicroo Platform',
    category: 'Web Platforms',
    featured: true,
    primaryFeatured: false,
    summary:
      'Live Next.js official web platform for Hubmicroo showcasing custom web apps, mobile apps, AI solutions, interactive portfolio previews, case studies, and client intake.',
    outcomeLine:
      'Production Next.js agency platform deployed at hubmicroo.com with interactive portfolio showcase, theme toggle, case studies, and project inquiry flows.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Responsive UI', 'Web Application'],
    caseStudy: {
      overview:
        'Hubmicroo (hubmicroo.com) is the live official company platform for a full-service web, mobile app, and AI development team.',
      problem:
        'A software and digital solutions agency needs a fast, modern showcase that demonstrates engineering polish, organizes multi-discipline services, and converts visitors into scoped project inquiries.',
      solution:
        'Built and deployed a Next.js and React web application featuring an interactive portfolio showcase, service breakdowns, client testimonials, dark/light theme switching, and direct lead capture.',
      architecture:
        'Next.js application with Turbopack bundling, React UI components, self-hosted WOFF2 typography, optimized WebP showcase assets, and dedicated routes for Services, Portfolio, Testimonials, About Us, and Contact.',
      features: [
        'Interactive hero showcase displaying live project previews and case study updates',
        'Dedicated navigation for Services, Portfolio, What Our Clients Say, About Us, and Contact Us',
        'Dark and light theme toggle paired with Get Started and Talk to Us conversion flows',
        'Responsive layout with self-hosted fonts and integrated WhatsApp quick contact',
      ],
      challenges:
        'Delivering rich visual showcase cards and smooth theme transitions while keeping page load performance crisp across desktop and mobile devices.',
      outcomes:
        'Live company platform operating at hubmicroo.com.',
      role: 'Full Stack Web Developer — frontend implementation, Next.js components, responsive styling, and deployment support.',
    },
    image: '/images/projects/hubmicroo.jpg',
    imageSourceType: 'Live capture (hubmicroo.com)',
    liveUrl: 'https://hubmicroo.com/',
    repos: [],
  },
  {
    id: 'employee-management',
    slug: 'employee-management',
    order: 2,
    featuredRank: 5,
    yearLabel: 'Client project',
    title: 'Employee Management System',
    category: 'Workforce',
    featured: true,
    primaryFeatured: false,
    summary:
      'Separated frontend and backend workforce management system for organizing staff records and operational workflows.',
    outcomeLine:
      'Decoupled workforce web interface connected to dedicated REST services for staff records and directory administration.',
    // TODO: Confirm exact dependency packages from private hubmicroo-hue workforce repositories.
    stack: ['Frontend Client', 'Backend REST API', 'Full Stack Architecture'],
    caseStudy: {
      overview:
        'Internal workforce operations platform separating presentation views from backend business logic and employee record services.',
      problem:
        'Growing teams need a structured central system to manage employee records and internal administrative workflows instead of scattered spreadsheets.',
      solution:
        'Developed a decoupled frontend application paired with dedicated backend API services to separate UI state from business logic and data persistence.',
      architecture:
        'Modular client repository connected through HTTP JSON contracts to a dedicated backend workforce service. ORM and database details stay inside the private organization repository.',
      features: [
        'Centralized employee directory and structured staff profiles',
        'Separated frontend client (`employee-management`) and backend API services',
        'Clean service boundaries for workforce record lifecycle updates',
      ],
      challenges:
        'Standardizing API payload contracts across frontend modules and parallel backend service implementations.',
      outcomes:
        'Established separated repositories for internal workforce administration. Team size and usage figures remain unpublished because the repositories are private.',
      role: 'Full Stack Web Developer — frontend architecture and backend API integration.',
    },
    image: '/images/projects/employee-management.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Frontend Repo (Private)',
        repoPath: 'hubmicroo-hue/employee-management',
        visibility: 'private',
        url: null,
      },
      {
        label: 'Backend Repo (Private)',
        repoPath: 'hubmicroo-hue/employee-management-backend',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'tms',
    slug: 'tms',
    order: 3,
    featuredRank: 6,
    yearLabel: 'Client project',
    title: 'Transportation Management System (TMS)',
    category: 'Logistics',
    featured: true,
    primaryFeatured: false,
    summary:
      'Full-stack logistics platform split across a dedicated TMS frontend and backend API service.',
    outcomeLine:
      'Structured route, dispatch, and shipment coordination backed by separated client and REST API layers.',
    // TODO: Confirm exact stack dependencies from private hubmicroo-hue TMS repositories.
    stack: ['Frontend Client', 'Backend REST API', 'Logistics Workflow'],
    caseStudy: {
      overview:
        'Full-stack Transportation Management System coordinating transport records, route planning, and operational status workflows.',
      problem:
        'Logistics operations require coordinated tracking across routes, dispatches, and operational records without manual spreadsheet bottlenecks.',
      solution:
        'Implemented a separated TMS web client and backend API service (`tms-backend`) to organize transportation records and dispatch views cleanly.',
      architecture:
        'Two-repository architecture separating TMS interface views from server business endpoints in `tms-backend`. Internal database details are not part of the public case study.',
      features: [
        'Decoupled TMS frontend and backend API repositories',
        'Structured workflows for dispatch and transport coordination',
        'Separated operational views for tracking logistics records',
      ],
      challenges:
        'Maintaining clear state transitions and consistent validation across transport and dispatch steps.',
      outcomes:
        'Structured dispatch workflow foundations in the Hubmicroo private repository suite. Operational dispatch metrics remain internal.',
      role: 'Full Stack Web Developer — client interface and backend service development.',
    },
    image: '/images/projects/tms.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Frontend Repo (Private)',
        repoPath: 'hubmicroo-hue/TMS',
        visibility: 'private',
        url: null,
      },
      {
        label: 'Backend Repo (Private)',
        repoPath: 'hubmicroo-hue/tms-backend',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'shopnow',
    slug: 'shopnow',
    order: 4,
    featuredRank: 7,
    yearLabel: 'Personal project',
    title: 'ShopNow E-Commerce Platform',
    category: 'E-commerce',
    featured: true,
    primaryFeatured: false,
    summary:
      'Full-stack storefront and REST API built with React 19, TanStack Query, Zustand, Express, PostgreSQL, Sequelize, and JWT.',
    outcomeLine:
      'Responsive storefront with Zustand client state, TanStack Query server caching, and Express/PostgreSQL order APIs.',
    stack: [
      'React',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'JWT',
    ],
    caseStudy: {
      overview:
        'Decoupled e-commerce web application pairing a modern React 19 customer storefront with an authenticated Express.js REST backend.',
      problem:
        'Online retail storefronts need responsive catalog browsing, reliable cart synchronization, and server-validated order and auth APIs.',
      solution:
        'Built `shopnow-frontend` (React 19, Zustand, TanStack Query, Tailwind CSS) paired with `shopnow-backend` using Node.js, Express, Sequelize/PostgreSQL, and JWT authentication.',
      architecture:
        'SPA storefront caching remote product queries with TanStack Query and local cart state via Zustand, backed by Express controllers and Sequelize models.',
      features: [
        'Separated storefront client (`shopnow-frontend`) and REST API (`shopnow-backend`)',
        'Client cart state and server query synchronization with Zustand and TanStack Query',
        'JWT authentication flow and server-side request validation',
      ],
      challenges:
        'Keeping local cart mutations cleanly synchronized with authenticated checkout and backend validation responses.',
      outcomes:
        'Publicly verifiable split frontend and backend repositories under github.com/engramanullah.',
      role: 'Full Stack Web Developer — frontend state architecture and backend REST API implementation.',
    },
    image: '/images/projects/shopnow.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Frontend Repo',
        repoPath: 'engramanullah/shopnow-frontend',
        visibility: 'public',
        url: 'https://github.com/engramanullah/shopnow-frontend',
      },
      {
        label: 'Backend Repo',
        repoPath: 'engramanullah/shopnow-backend',
        visibility: 'public',
        url: 'https://github.com/engramanullah/shopnow-backend',
      },
    ],
  },
  {
    id: 'e-commerce',
    slug: 'e-commerce',
    order: 5,
    featuredRank: 8,
    yearLabel: 'Client project',
    title: 'E-Commerce Storefront',
    category: 'E-commerce',
    featured: false,
    summary:
      'E-commerce web application built under the Hubmicroo organization repository.',
    outcomeLine:
      'Structured retail catalog and order management workflows inside the Hubmicroo project suite.',
    // TODO: Confirm exact frontend/backend packages inside private repository.
    stack: ['E-Commerce', 'Web Application'],
    caseStudy: {
      overview:
        'Storefront and catalog management application developed within Hubmicroo.',
      problem:
        'Retail teams need structured product catalogs, order status tracking, and straightforward checkout interfaces.',
      solution:
        'Built an e-commerce storefront module organizing product views, order workflows, and responsive catalog layouts.',
      architecture:
        'Modular storefront structure separating catalog views from order workflows. Framework and database details live in the private Hubmicroo repository.',
      features: [
        'Structured product catalog and order listing workflows',
        'Responsive storefront layout across desktop and mobile',
      ],
      challenges:
        'Balancing compact mobile browsing cards with detailed order and variant metadata.',
      outcomes:
        'Delivered core storefront views under Hubmicroo private repository suite.',
      role: 'Full Stack Web Developer — storefront implementation.',
    },
    image: '/images/projects/e-commerce.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Organization Repo (Private)',
        repoPath: 'hubmicroo-hue/e-commerce',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'real-estate',
    slug: 'real-estate',
    order: 6,
    featuredRank: 9,
    yearLabel: 'Client project',
    title: 'Real Estate Platform',
    category: 'Real Estate',
    featured: false,
    summary:
      'Property listing and real estate web platform built for browsing and managing listings.',
    outcomeLine:
      'Structured commercial and residential listing views with attribute filtering and direct buyer inquiry routes.',
    // TODO: Confirm underlying framework packages from private repo.
    stack: ['Real Estate', 'Web Application'],
    caseStudy: {
      overview:
        'Property catalog web platform allowing prospective buyers and property agents to organize and review real estate listings.',
      problem:
        'Property buyers and agents need clean property categorization, clear specifications, and direct inquiry workflows.',
      solution:
        'Developed a real estate listing platform structuring property attributes, category browsing, and listing presentation.',
      architecture:
        'Listing catalog and detail views structured for attribute filtering, with persistence handled inside the private Hubmicroo application.',
      features: [
        'Residential and commercial property listing views',
        'Structured property specifications and category filtering',
      ],
      challenges:
        'Presenting multi-attribute property metadata (size, location, pricing, status) cleanly without visual clutter.',
      outcomes:
        'Delivered responsive listing browsing flows within Hubmicroo workspace.',
      role: 'Full Stack Web Developer — application interface and listing workflows.',
    },
    image: '/images/projects/real-estate.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Organization Repo (Private)',
        repoPath: 'hubmicroo-hue/real-estate',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'elara-laravel',
    slug: 'elara-laravel',
    order: 7,
    featuredRank: 10,
    yearLabel: 'Client project',
    title: 'Elara Laravel Portal & Admin',
    category: 'Laravel',
    featured: false,
    summary:
      'Laravel web application with a public event/services site and a superadmin inquiry management dashboard.',
    outcomeLine:
      'Connected public service pages directly to a role-protected Laravel superadmin inquiry ledger.',
    stack: ['PHP', 'Laravel', 'MySQL', 'Admin Dashboard'],
    caseStudy: {
      overview:
        'Server-rendered PHP/Laravel platform linking a public-facing service/event portal to an authenticated superadmin dashboard.',
      problem:
        'Service businesses need a public-facing portal connected directly to an administrative inquiry ledger for timely client follow-up.',
      solution:
        'Built a Laravel application combining public showcase pages with an authenticated superadmin dashboard, inquiry inbox, and reply workflow.',
      architecture:
        'Standard Laravel MVC structure with Blade views, MySQL relational tables for services/inquiries/users, and authentication middleware.',
      features: [
        'Public-facing service showcase and inquiry submission',
        'Superadmin dashboard with inquiry ledger and response tracking',
        'Role-protected administrative routes in Laravel',
      ],
      challenges:
        'Organizing multi-inquiry status updates cleanly while protecting administrative routes strictly behind authenticated guards.',
      outcomes:
        'Captured verified local application views including authenticated superadmin inquiry dashboard.',
      role: 'Full Stack Web Developer — Laravel backend, Blade/admin views, and MySQL schema.',
    },
    image: '/images/projects/elara-laravel.webp',
    imageSourceType: 'Real app screenshot',
    liveUrl: null,
    repos: [
      {
        label: 'Organization Repo (Private)',
        repoPath: 'hubmicroo-hue/elara-laravel',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'laravel-auth',
    slug: 'laravel-auth',
    order: 8,
    featuredRank: 11,
    yearLabel: 'Client project',
    title: 'Laravel Authentication Starter',
    category: 'Laravel',
    featured: false,
    summary:
      'Structured authentication workflow implementation built with Laravel.',
    outcomeLine:
      'Reusable Laravel session guard, middleware protection, and account verification starter.',
    stack: ['PHP', 'Laravel', 'Authentication'],
    caseStudy: {
      overview:
        'Dedicated Laravel authentication foundation providing reusable login, registration, and route-guard conventions.',
      problem:
        'Server-rendered Laravel projects require consistent authentication guards, middleware protection, and account verification workflows.',
      solution:
        'Implemented a clean Laravel authentication baseline covering login, registration, middleware guards, and protected routes.',
      architecture:
        'Laravel session drivers, controller validation, middleware route groups, and Blade forms.',
      features: [
        'Session-based authentication and route middleware protection',
        'Registration, login, and account verification flow structure',
      ],
      challenges:
        'Keeping session lifecycle and protected redirect behaviors clean without duplicating controller checks.',
      outcomes:
        'Reusable authentication baseline for PHP/Laravel internal projects.',
      role: 'Backend / Laravel Developer — authentication routes, controllers, and guards.',
    },
    image: '/images/projects/laravel-auth.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Organization Repo (Private)',
        repoPath: 'hubmicroo-hue/laravel-auth',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'my-laravel-project',
    slug: 'my-laravel-project',
    order: 9,
    featuredRank: 12,
    yearLabel: 'Personal project',
    title: 'My Laravel Project',
    category: 'Laravel',
    featured: false,
    summary:
      'Full-stack Laravel application implementing MVC routing, database migrations, and server-side views.',
    outcomeLine:
      'Structured Eloquent CRUD application with FormRequest validation, Blade templates, and MySQL migrations.',
    stack: ['PHP', 'Laravel', 'MySQL'],
    caseStudy: {
      overview:
        'Full-stack Laravel CRUD project demonstrating MVC architecture, migrations, and validated server-side workflows.',
      problem:
        'Structured CRUD web applications need clean MVC separation, validated requests, and relational database migrations.',
      solution:
        'Built an MVC Laravel application using Eloquent models, FormRequest validation, Blade templates, and MySQL migrations.',
      architecture:
        'Laravel resource routing, Eloquent relational models, MySQL migrations, and Blade templates.',
      features: [
        'MVC controllers, Eloquent ORM models, and database migrations',
        'Server-side FormRequest validation and Blade view composition',
      ],
      challenges:
        'Enforcing clean server-side validation rules and foreign-key integrity across resource mutations.',
      outcomes:
        'Core Laravel MVC practice application (note: previous Amanullah236 repo URL is private or removed).',
      role: 'Full Stack Laravel Developer — database design, controllers, and Blade views.',
    },
    image: '/images/projects/my-laravel-project.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Archive Note (Private / Unavailable)',
        repoPath: 'Amanullah236/my-laravel-project',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'winkup-dashboard',
    slug: 'winkup-dashboard',
    order: 10,
    featuredRank: 13,
    yearLabel: 'Client project',
    title: 'Winkup Dashboard',
    category: 'Dashboards',
    featured: false,
    summary:
      'Interactive analytics and administrative dashboard frontend interface.',
    outcomeLine:
      'Clean operations and analytics workspace uniting KPI summary cards, activity tables, and metric views.',
    stack: ['Dashboard UI', 'Frontend'],
    caseStudy: {
      overview:
        'Responsive administrative dashboard layout designed for clear KPI reporting and activity monitoring.',
      problem:
        'Administrative teams require clear metric summaries, activity feeds, and structured tables in one dashboard view.',
      solution:
        'Designed and implemented a responsive dashboard layout organizing KPI cards, charts, and activity feeds cleanly.',
      architecture:
        'Component-structured frontend dashboard layout with responsive CSS grids. Chart and UI library choices are not published because the repository is private.',
      features: [
        'KPI summary grid and responsive dashboard sidebar navigation',
        'Structured activity log and metric card presentation',
      ],
      challenges:
        'Keeping dense tabular metrics readable across narrow tablet and mobile viewports.',
      outcomes:
        'Delivered administrative dashboard templates under Hubmicroo workspace.',
      role: 'Frontend Developer — dashboard layout and UI components.',
    },
    image: '/images/projects/winkup-dashboard.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Organization Repo (Private)',
        repoPath: 'hubmicroo-hue/winkup-dashboard',
        visibility: 'private',
        url: null,
      },
    ],
  },
  {
    id: 'lms-frontend',
    slug: 'lms-frontend',
    order: 11,
    featuredRank: 14,
    yearLabel: 'Personal project',
    title: 'LMS Frontend',
    category: 'Dashboards',
    featured: false,
    summary:
      'Learning Management System frontend built with React, Material UI, Recharts, Chart.js, Axios, and Firebase.',
    outcomeLine:
      'Modular React LMS client enabling student progress analytics, course tracking, and role-specific views.',
    stack: ['React', 'Material UI', 'Chart.js', 'Recharts', 'Axios', 'Firebase'],
    caseStudy: {
      overview:
        'Client-side layer for a Learning Management System built for students, instructors, and administrators to manage courses and track learning progress.',
      problem:
        'Students and instructors in online learning platforms need structured course navigation and visual progress tracking.',
      solution:
        'Built a React LMS frontend combining Material UI components, Recharts and Chart.js analytics views, Axios data fetching, and Firebase integration.',
      architecture:
        'Modular React SPA layer separating role dashboards, Axios HTTP client wrappers, Recharts/Chart.js visualizations, and Firebase services.',
      features: [
        'Course modules, progress tracking charts (Chart.js & Recharts), and student dashboard',
        'Role-aware layout structure built with React, Material UI, Axios, and Firebase',
      ],
      challenges:
        'Organizing multi-role LMS workflows cleanly across student and instructor dashboard routes.',
      outcomes:
        'Publicly available open repository under github.com/engramanullah/lms-frontend.',
      role: 'Frontend Developer — React UI modules, data visualizations, and API integration.',
    },
    image: '/images/projects/lms-frontend.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'GitHub Repo',
        repoPath: 'engramanullah/lms-frontend',
        visibility: 'public',
        url: 'https://github.com/engramanullah/lms-frontend',
      },
    ],
  },
  {
    id: 'animated-website',
    slug: 'animated-website',
    order: 12,
    featuredRank: 15,
    yearLabel: 'Client project',
    title: 'Animated Website',
    category: 'Dashboards',
    featured: false,
    summary:
      'Frontend web project focused on responsive layout and structured UI motion.',
    outcomeLine:
      'Responsive UI showcase engineered with smooth layout transitions and zero horizontal overflow.',
    stack: ['Frontend', 'UI Motion'],
    caseStudy: {
      overview:
        'Frontend project exploring responsive section choreography and interactive component state transitions.',
      problem:
        'Showcase web interfaces need crisp motion cues that guide visual hierarchy without causing layout shift or mobile lag.',
      solution:
        'Implemented responsive section choreography and GPU-friendly component transitions across mobile and desktop viewports.',
      architecture:
        'Responsive frontend architecture focusing on transform/opacity animations and mobile breakpoint safety.',
      features: [
        'Responsive section transitions and interactive hover/focus states',
        'Mobile-ready layout tested across modern viewport sizes',
      ],
      challenges:
        'Preventing scroll overflow and keeping motion crisp on constrained mobile screens.',
      outcomes:
        'Delivered motion-focused showcase module within Hubmicroo workspace.',
      role: 'Frontend Developer — responsive styling and motion implementation.',
    },
    image: '/images/projects/animated-website.webp',
    imageSourceType: 'UI preview mockup',
    liveUrl: null,
    repos: [
      {
        label: 'Organization Repo (Private)',
        repoPath: 'hubmicroo-hue/animated-website',
        visibility: 'private',
        url: null,
      },
    ],
  },
];
