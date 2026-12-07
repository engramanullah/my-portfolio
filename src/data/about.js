export const aboutContent = {
  introHeading: 'Building dependable web systems with clear data models and predictable APIs',
  introParagraphs: [
    'I am Aman Ullah, a Full Stack Web Developer working at Hubmicroo with about 3.5 years of hands-on experience delivering production web systems. Most of my work sits at the intersection of operational workflows—hospital clinics, employee directories, fleet dispatch systems, retail storefronts, and Laravel admin portals.',
    'On the backend, I design normalized PostgreSQL and MySQL schemas alongside MongoDB document stores, structuring validation, JWT or session authentication, and granular role-based access control (RBAC) across Node.js/Express and PHP/Laravel.',
    'On the frontend, I focus on component-driven React interfaces with clear state management (Redux Toolkit, RTK Query, Zustand, TanStack Query) so admin dashboards and day-to-day operational screens stay responsive, readable, and straightforward to maintain.',
  ],

  principles: [
    {
      id: 'requirements-first',
      title: 'Requirements first',
      description:
        'Map user roles, permissions, and edge cases before opening an editor so features solve the actual workflow rather than guessing mid-build.',
    },
    {
      id: 'security-by-default',
      title: 'Security by default',
      description:
        'Validate input at API boundaries, isolate private environment secrets, and enforce role checks server-side instead of hiding UI controls alone.',
    },
    {
      id: 'clear-architecture',
      title: 'Clear architecture',
      description:
        'Separate route handlers, validation logic, database queries, and frontend state hooks so every layer has one predictable job.',
    },
    {
      id: 'maintainable-code',
      title: 'Maintainable code',
      description:
        'Follow consistent naming, normalized migrations, and small modular components that future engineers on your team can inspect without guesswork.',
    },
    {
      id: 'clear-communication',
      title: 'Clear communication',
      description:
        'Flag blockers, trade-offs, and scope questions early via plain written notes and reviewable commits rather than surfacing surprises late.',
    },
    {
      id: 'delivery-handover',
      title: 'Delivery and handover',
      description:
        'Provide environment variable templates, schema documentation, and walkthrough notes so deployments stay repeatable after launch.',
    },
  ],

  approachSteps: [
    {
      step: '01',
      title: 'Understand',
      description:
        'Clarify actors, business rules, data relationships, and existing system constraints through structured scoping questions.',
      clientReceives: 'Confirmed feature checklist, role matrix, and clear milestone outline.',
    },
    {
      step: '02',
      title: 'Design',
      description:
        'Draft relational database schemas, API endpoint contracts, authentication boundaries, and screen layouts.',
      clientReceives: 'Database schema plan, route specifications, and component structure.',
    },
    {
      step: '03',
      title: 'Build',
      description:
        'Implement migrations, REST controllers, RBAC middleware, and responsive frontend screens in small reviewable increments.',
      clientReceives: 'Incremental Git commits and staging preview deployments to inspect progress.',
    },
    {
      step: '04',
      title: 'Test',
      description:
        'Validate endpoint payloads in Postman, verify invalid-input handling and permission guards, and test responsive breakpoints.',
      clientReceives: 'Tested API collection, verification checks, and resolved edge-case fixes.',
    },
    {
      step: '05',
      title: 'Deliver',
      description:
        'Configure production environment variables, verify builds cleanly, and walk through repository operations.',
      clientReceives: 'Clean source repository, environment checklist, and deployment handover notes.',
    },
  ],

  philosophy: {
    paragraphs: [
      'Technology choices should fit the system lifecycle and the team that maintains it—not trends. Across production client work, I work primarily in two complementary ecosystems: PHP/Laravel with MySQL, and JavaScript/Node.js with Express paired with React frontends.',
      'For teams that need rapid server-rendered workflows, Blade/MVC dashboards, built-in authentication scaffolding, scheduled jobs, and relational reporting on standard MySQL hosting, Laravel provides strong structure out of the box.',
      'When an application centers on an interactive SPA or multiple decoupled clients (web dashboards, React portals, third-party integrations) requiring rich client-side state caching via RTK Query or TanStack Query, Node.js/Express with PostgreSQL/Prisma or Sequelize keeps API contracts fast and flexible.',
    ],
    comparisonTable: [
      {
        dimension: 'Primary Ecosystem',
        laravel: 'PHP + Laravel (MVC / REST)',
        node: 'Node.js + Express + React',
      },
      {
        dimension: 'Database Pairing',
        laravel: 'MySQL with Eloquent ORM & Migrations',
        node: 'PostgreSQL (Prisma / Sequelize) or MongoDB',
      },
      {
        dimension: 'Auth & Permissions',
        laravel: 'Session guards, policies, middleware',
        node: 'Stateless JWT tokens + middleware RBAC',
      },
      {
        dimension: 'Best Fit',
        laravel: 'Integrated admin portals, rapid CRUD, Blade + API backends',
        node: 'API-first SPAs, complex client state, multi-client dashboards',
      },
    ],
  },

  beyondCode: {
    summary:
      'Outside day-to-day application delivery at Hubmicroo, I dedicate time to software engineering coursework at the Islamia University of Bahawalpur (Rahim Yar Khan Campus), study system design patterns, and follow technical communities focused on React and Laravel architecture.',
    items: [
      {
        label: 'Academic Study & Peer Learning',
        detail:
          'Studying software engineering principles, relational databases, and algorithms alongside fellow BS Software Engineering peers at IUB RYK.',
      },
      {
        label: 'Technical Content & Notes (YouTube)',
        detail:
          'Planning and sharing structured web development walkthroughs and implementation notes. Channel URL will be linked once verified.',
        statusNote: 'TODO: Add verified YouTube channel URL in src/data/profile.js',
      },
      {
        label: 'Open Code Repositories',
        detail:
          'Maintaining public learning templates, frontend architectures, and full-stack experiments on GitHub.',
        linkLabel: 'View GitHub Profile',
        linkHref: 'https://github.com/engramanullah',
      },
    ],
  },
};
