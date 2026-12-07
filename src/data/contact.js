export const contactData = {
  projectTypes: [
    { id: 'full-stack', label: 'Full Stack Web Application', hint: 'React + Node/Laravel + Database' },
    { id: 'rest-api', label: 'Backend & REST API', hint: 'Node.js/Express or Laravel JSON API' },
    { id: 'laravel', label: 'Laravel Portal / Admin', hint: 'PHP/Laravel MVC + MySQL dashboard' },
    { id: 'react-ui', label: 'React Frontend / Dashboard', hint: 'Interactive UI, forms, charts, filters' },
    { id: 'auth-rbac', label: 'Auth & RBAC Integration', hint: 'JWT/Session auth & role guards' },
    { id: 'consulting', label: 'Code Review / Consulting', hint: 'Architecture or schema audit' },
  ],

  projectFeatures: [
    'User authentication & multi-role RBAC',
    'REST API design & Postman/Swagger docs',
    'Admin dashboard & reporting tables',
    'Normalized PostgreSQL or MySQL database',
    'E-commerce catalog, cart & order flows',
    'Responsive UI polish & deployment setup',
  ],

  timelineOptions: [
    'Flexible / Exploratory',
    '2 to 4 Weeks (Small scope / review)',
    '1 to 2 Months (Standard build)',
    '3+ Months (Multi-module system)',
  ],

  // Keep options non-fabricated; mark explicit ranges as Discuss / TODO until confirmed.
  budgetOptions: [
    'Discuss scope after requirements call (Recommended)',
    'Fixed-milestone quote needed',
    'Ongoing sprint engagement',
    'TODO: Confirm explicit budget range bands if desired',
  ],

  nextSteps: [
    {
      step: '01',
      title: 'I review & reply',
      detail:
        'I inspect your project notes, constraints, and existing repository links if shared.',
      timing: 'TODO: Confirm exact response SLA (e.g., within 1 business day)',
    },
    {
      step: '02',
      title: 'We discuss scope',
      detail:
        'We clarify user roles, integrations, security permissions, and target launch dates.',
      timing: 'Short scoping call or structured email thread',
    },
    {
      step: '03',
      title: 'I send a proposal',
      detail:
        'You receive a clear module breakdown, suggested tech stack, and milestone delivery plan.',
      timing: 'Written scope & delivery outline',
    },
    {
      step: '04',
      title: 'We start building',
      detail:
        'Repository setup, database migrations, and incremental commits begin immediately upon sign-off.',
      timing: 'Milestone kickoff',
    },
  ],

  availabilityInfo: {
    // TODO: Confirm exact daily working hours in PKT.
    workingHours: 'TODO: Confirm working hours in PKT (UTC+5), Monday – Friday',
    remoteOverlap:
      'Available for scheduled afternoon/evening overlap with UK, EU, Gulf, and US East teams.',
    preferredChannel: 'Email for detailed project briefs; WhatsApp for quick follow-ups.',
  },

  beforeContactChecklist: [
    {
      item: 'Goal',
      detail: 'One or two sentences explaining the workflow or bottleneck you want solved.',
    },
    {
      item: 'Users & roles',
      detail: 'Who uses the system (e.g., admins, doctors, staff, customers) and how they differ.',
    },
    {
      item: 'Core features',
      detail: 'Top 3–5 capabilities required for v1 versus optional later additions.',
    },
    {
      item: 'Target deadline',
      detail: 'Whether you are working toward a specific launch date or evaluating timelines.',
    },
    {
      item: 'Scope & budget approach',
      detail: 'Whether you prefer a fixed-scope milestone build or ongoing sprint collaboration.',
    },
  ],
};
