// Static configuration & verified fallback repository data for /projects.
// Live public repositories are fetched client-side from GitHub API and cached in
// sessionStorage for 10 minutes. Note: personal account Amanullah236 was renamed to engramanullah.

export const REPO_CACHE_KEY = 'amanullah_github_repos_v1';
export const REPO_CACHE_TTL_MS = 10 * 60 * 1000;

export const githubAccounts = [
  {
    id: 'engramanullah',
    displayHandle: 'engramanullah (formerly Amanullah236)',
    profileUrl: 'https://github.com/engramanullah',
    apiUrl: 'https://api.github.com/users/engramanullah/repos?sort=updated&per_page=100',
    note: 'Personal GitHub profile hosting public React, Express, and Laravel practice/portfolio repositories.',
  },
  {
    id: 'hubmicroo-hue',
    displayHandle: 'hubmicroo-hue',
    profileUrl: 'https://github.com/hubmicroo-hue',
    apiUrl: 'https://api.github.com/users/hubmicroo-hue/repos?sort=updated&per_page=100',
    note: 'Team organization GitHub account. Public repositories load via GitHub API; private enterprise repos are noted in static records.',
  },
];

// Used automatically if GitHub API is offline, rate-limited, or private repos cannot be listed via unauthenticated API.
export const fallbackRepositories = {
  engramanullah: [
    {
      name: 'lms-frontend',
      description:
        'Responsive Learning Management System frontend built with React, Material UI, Chart.js, Recharts, Axios, and Firebase.',
      language: 'JavaScript',
      stars: 0,
      visibility: 'public',
      url: 'https://github.com/engramanullah/lms-frontend',
      projectSlug: 'lms-frontend',
    },
    {
      name: 'shopnow-backend',
      description:
        'Backend REST API for the ShopNow e-commerce application built with Node.js, Express, PostgreSQL, Sequelize, and JWT.',
      language: 'JavaScript',
      stars: 0,
      visibility: 'public',
      url: 'https://github.com/engramanullah/shopnow-backend',
      projectSlug: 'shopnow',
    },
    {
      name: 'shopnow-frontend',
      description:
        'Storefront frontend for the ShopNow e-commerce platform using React 19, Zustand, TanStack Query, and Tailwind CSS.',
      language: 'JavaScript',
      stars: 0,
      visibility: 'public',
      url: 'https://github.com/engramanullah/shopnow-frontend',
      projectSlug: 'shopnow',
    },
    {
      name: 'my-portfolio',
      description:
        'Personal Full Stack Web Developer portfolio source repository built with React 19, Vite, and Tailwind CSS 4.',
      language: 'JavaScript',
      stars: 1,
      visibility: 'public',
      url: 'https://github.com/engramanullah/my-portfolio',
      projectSlug: null,
    },
    {
      name: 'restaurant-',
      description: "Restaurant management web application built with Laravel Blade templates.",
      language: 'Blade',
      stars: 0,
      visibility: 'public',
      url: 'https://github.com/engramanullah/restaurant-',
      projectSlug: null,
    },
  ],
  'hubmicroo-hue': [
    {
      name: 'medicare-admin',
      description: 'Public TypeScript administrative frontend under Hubmicroo organization.',
      language: 'TypeScript',
      stars: 0,
      visibility: 'public',
      url: 'https://github.com/hubmicroo-hue/medicare-admin',
      projectSlug: null,
    },
    {
      name: 'school-mana-backend',
      description: 'Public school management backend repository under Hubmicroo organization.',
      language: null,
      stars: 0,
      visibility: 'public',
      url: 'https://github.com/hubmicroo-hue/school-mana-backend',
      projectSlug: null,
    },
    {
      name: 'hospital-management / HMS-Backend',
      description: 'Healthcare hospital management frontend and Express + PostgreSQL/Prisma API.',
      language: 'JavaScript / React',
      stars: null,
      visibility: 'private',
      url: null,
      projectSlug: 'hospital-management',
    },
    {
      name: 'employee-management & backend repos',
      description: 'Workforce directory client and separated REST backend APIs.',
      language: 'Full Stack',
      stars: null,
      visibility: 'private',
      url: null,
      projectSlug: 'employee-management',
    },
    {
      name: 'TMS / tms-backend',
      description: 'Transportation Management System frontend and logistics API repositories.',
      language: 'Full Stack',
      stars: null,
      visibility: 'private',
      url: null,
      projectSlug: 'tms',
    },
  ],
};
