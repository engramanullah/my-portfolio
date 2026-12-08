export const aboutContent = {
  introHeading: 'Full Stack Web Developer focused on Laravel, PHP, React.js & scalable web systems',
  introParagraphs: [
    'I am a Full Stack Web Developer with 3+ years of experience in building modern, responsive, and scalable web applications. I specialize in PHP, Laravel, React.js, JavaScript, and backend development.',
    'My professional journey includes structured web development training, practical internship experience, and working as a Full Stack Web Developer at Hubmicroo. I have experience developing business applications, healthcare management systems, employee management platforms, admin dashboards, and database-driven solutions.',
    'Alongside software development, I have also completed professional training in Digital Marketing, which has helped me understand online business promotion and digital presence management.',
    'I enjoy solving real-world problems through technology, collaborating with development teams, and continuously improving my technical skills. I am open to new professional opportunities and international collaborations.',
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
      'Technology choices should fit the system lifecycle and the team that maintains it—not trends. Across production client work, I work primarily across PHP/Laravel with MySQL and React.js with Node.js/Express and PostgreSQL/MongoDB.',
      'For teams that need structured server-rendered workflows, MVC/Blade portals, CMS/admin dashboards, built-in validation, and relational reporting on MySQL hosting, PHP and Laravel deliver reliable conventions from day one.',
      'When an application centers on an interactive SPA, real-time Socket.IO updates, AI API integration, or multi-client REST consumers requiring Redux Toolkit, RTK Query, or TanStack Query caching, Node.js/Express with PostgreSQL/Prisma or MongoDB keeps data contracts responsive and modular.',
    ],
    comparisonTable: [
      {
        dimension: 'Primary Ecosystem',
        laravel: 'PHP + Laravel (MVC / REST)',
        node: 'React.js + Node.js + Express',
      },
      {
        dimension: 'Database Pairing',
        laravel: 'MySQL with Eloquent ORM & Migrations',
        node: 'PostgreSQL (Prisma ORM) or MongoDB',
      },
      {
        dimension: 'Auth & Permissions',
        laravel: 'Session guards, policies, middleware',
        node: 'JWT / Authorization tokens + RBAC guards',
      },
      {
        dimension: 'Best Fit',
        laravel: 'CMS/admin portals, business apps, Blade + API backends',
        node: 'Real-time dashboards (Socket.IO), healthcare & SaaS SPAs, AI integrations',
      },
    ],
  },

  beyondCode: {
    summary:
      'Outside day-to-day application delivery at Hubmicroo, I continue BS Software Engineering studies at the Islamia University of Bahawalpur (Rahim Yar Khan Campus), study modern AI API integrations (Generative AI and RAG patterns), and apply Digital Marketing knowledge from Devcastle training.',
    items: [
      {
        label: 'Academic Study & Peer Learning',
        detail:
          'Studying software engineering principles, relational databases, and algorithms alongside fellow BS Software Engineering peers at IUB RYK.',
      },
      {
        label: 'Technical Writing & Documentation',
        detail:
          'Writing implementation notes, API usage guidance, and repository setup documentation for full-stack projects.',
      },
      {
        label: 'Open Code Repositories',
        detail:
          'Maintaining public templates, frontend architectures, and full-stack repositories on GitHub.',
        linkLabel: 'View GitHub Profile',
        linkHref: 'https://github.com/engramanullah',
      },
    ],
  },
};
