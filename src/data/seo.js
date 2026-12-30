// Central SEO configuration shared by the React app (client-side navigation)
// and the build-time prerender script. Keep this file free of React/DOM imports.

import { profile } from './profile.js';
import { projects } from './projects.js';
import { services } from './services.js';
import { faqs } from './faq.js';

export const siteUrl = profile.siteUrl.replace(/\/$/, '');
export const siteName = `${profile.name} Portfolio`;

export const absUrl = (path = '/') =>
  path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`;

const PERSON_ID = `${siteUrl}/#person`;

const KNOWS_ABOUT = [
  'Laravel',
  'PHP',
  'React.js',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Prisma ORM',
  'REST API development',
  'Role-based access control (RBAC)',
  'JWT authentication',
  'Tailwind CSS',
  'Redux Toolkit',
  'RTK Query',
  'Socket.IO',
  'PHPUnit-style testing and API verification',
];

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  alternateName: 'Engr.Amanullah',
  jobTitle: profile.title,
  description:
    'Full stack web developer in Rahim Yar Khan, Pakistan, building Laravel, React and Node.js applications, REST APIs, and role-based systems.',
  url: absUrl('/'),
  image: absUrl(profile.profileImage.src),
  email: profile.contact.email,
  worksFor: {
    '@type': 'Organization',
    name: profile.company,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Islamia University of Bahawalpur',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rahim Yar Khan',
    addressRegion: 'Punjab',
    addressCountry: 'PK',
  },
  sameAs: profile.socials.filter((s) => s.url).map((s) => s.url),
  knowsAbout: KNOWS_ABOUT,
  knowsLanguage: ['Urdu', 'Punjabi', 'Saraiki', 'English'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: siteName,
  alternateName: `${profile.name} — Full Stack Web Developer`,
  url: absUrl('/'),
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

export const staticPages = {
  '/': {
    key: 'home',
    title: 'Aman Ullah | Full Stack Web Developer (Laravel, React, Node.js)',
    description:
      'Portfolio of Aman Ullah, a full stack web developer in Pakistan building Laravel, React and Node.js systems, REST APIs, RBAC and healthcare management software.',
    ogTitle: 'Aman Ullah — Full Stack Web Developer',
    ogSubtitle: 'Laravel · React · Node.js · REST APIs · RBAC',
  },
  '/about': {
    key: 'about',
    title: 'About Aman Ullah | Laravel & React Developer in Pakistan',
    description:
      'Learn about Aman Ullah: BS Software Engineering student at IUB, full stack developer at Hubmicroo, and builder of Laravel, React and Node.js web systems.',
    ogTitle: 'About Aman Ullah',
    ogSubtitle: 'Software Engineering student · Full stack developer',
  },
  '/services': {
    key: 'services',
    title: 'Laravel, React & Node.js Development Services | Aman Ullah',
    description:
      'Laravel, React.js and Node.js development services: full stack web apps, REST APIs, admin dashboards, RBAC, database design and AI integrations.',
    ogTitle: 'Full Stack Development Services',
    ogSubtitle: 'Laravel · React · Node.js · APIs · Databases',
  },
  '/projects': {
    key: 'projects',
    title: 'Full Stack Projects in Laravel, React & Node.js | Aman Ullah',
    description:
      'Explore full stack web development projects by Aman Ullah, including a hospital management system, employee platform, TMS, e-commerce storefronts and LMS.',
    ogTitle: 'Projects & Case Studies',
    ogSubtitle: 'Healthcare · Workforce · Logistics · Commerce',
  },
  '/experience': {
    key: 'experience',
    title: 'Experience & Tech Stack | Aman Ullah, Laravel Developer',
    description:
      "Aman Ullah's experience at Hubmicroo, Devicon training and internship, digital marketing certification, BS Software Engineering timeline and skills matrix.",
    ogTitle: 'Experience & Tech Stack',
    ogSubtitle: 'Hubmicroo · Devicon · IUB · Laravel & React',
  },
  '/contact': {
    key: 'contact',
    title: 'Contact Aman Ullah | Hire a Laravel & React Developer',
    description:
      'Contact Aman Ullah for Laravel, React or Node.js development work. Send project requirements, email directly, or message on WhatsApp from Rahim Yar Khan, Pakistan.',
    ogTitle: 'Contact Aman Ullah',
    ogSubtitle: 'Laravel · React · Node.js · WhatsApp · Email',
  },
  '/resume': {
    key: 'resume',
    title: 'Resume | Aman Ullah, Full Stack Developer in Pakistan',
    description:
      'View and download the resume of Aman Ullah, a full stack web developer experienced in Laravel, PHP, React.js, Node.js, PostgreSQL and MySQL.',
    ogTitle: 'Resume — Aman Ullah',
    ogSubtitle: 'Laravel · React · Node.js · PostgreSQL · MySQL',
  },
};

const PROJECT_SEO = {
  'hospital-management': {
    title: 'Hospital Management System Case Study | Aman Ullah',
    description:
      'Case study of a hospital management system by Aman Ullah: OPD/IPD workflows, EMR, pharmacy, lab and radiology queues, ward beds and billing with RBAC.',
  },
  'aam-healthcare': {
    title: 'AAM Healthcare Solutions Case Study | Aman Ullah',
    description:
      'Live medical billing and revenue cycle management web platform for AAM Healthcare Solutions featuring credentialing, service pages, and practice audit flows.',
  },
  'hi-events-360': {
    title: 'HI Events 360 Marketplace Case Study | Aman Ullah',
    description:
      'Live Pakistani events marketplace and planning platform for HI Events 360 covering venues, rentals, products, marriage aid, user portals, and quote requests.',
  },
  hubmicroo: {
    title: 'Hubmicroo Company Platform Case Study | Aman Ullah',
    description:
      'Live Next.js company platform for Hubmicroo showcasing web, app, and AI services, interactive portfolio previews, client testimonials, and project inquiries.',
  },
  'employee-management': {
    title: 'Employee Management System Case Study | Aman Ullah',
    description:
      'Employee management system case study: a decoupled React frontend and dedicated REST API for staff records, directory administration and workforce workflows.',
  },
  tms: {
    title: 'Transportation Management System Case Study | Aman Ullah',
    description:
      'Transportation management system case study: separated frontend and backend REST services for dispatch, route and transport records in logistics operations.',
  },
  shopnow: {
    title: 'ShopNow E-Commerce Platform Case Study | Aman Ullah',
    description:
      'ShopNow e-commerce case study: React storefront with Zustand cart state, TanStack Query caching, and an Express, PostgreSQL and Sequelize REST backend.',
  },
  'e-commerce': {
    title: 'E-Commerce Storefront Case Study with React | Aman Ullah',
    description:
      'E-commerce storefront case study by Aman Ullah covering product catalog browsing, cart and order flows, responsive UI and API-backed customer workflows.',
  },
  'real-estate': {
    title: 'Real Estate Listing Platform Case Study | Aman Ullah',
    description:
      'Real estate portal case study: property listing catalogs, category filtering, specifications and buyer inquiry flows built as a responsive web application.',
  },
  'elara-laravel': {
    title: 'Elara Laravel Portal & Admin Case Study | Aman Ullah',
    description:
      'Elara Laravel portal case study: a Laravel and MySQL admin system with a superadmin inquiry ledger, session authentication, middleware guards and Blade views.',
  },
  'laravel-auth': {
    title: 'Laravel Authentication System Case Study | Aman Ullah',
    description:
      'Laravel authentication starter case study: registration, login, session guards and protected routes built on Laravel conventions and MySQL migrations.',
  },
  'my-laravel-project': {
    title: 'Laravel MVC Web Application Case Study | Aman Ullah',
    description:
      'Laravel project case study by Aman Ullah: a PHP and MySQL application demonstrating MVC structure, migrations, FormRequest validation and Blade admin flows.',
  },
  'winkup-dashboard': {
    title: 'Winkup Admin Dashboard Case Study in React | Aman Ullah',
    description:
      'Winkup dashboard case study: an administrative frontend with KPI summary cards, activity tables and analytics views for operational monitoring.',
  },
  'lms-frontend': {
    title: 'LMS Frontend Case Study in React and Redux | Aman Ullah',
    description:
      'LMS frontend case study: a React learning platform with student and instructor modules, course tracking, progress analytics and dashboard views.',
  },
  'animated-website': {
    title: 'Animated Marketing Website Case Study | Aman Ullah',
    description:
      'Animated website case study: a responsive marketing site with motion-driven sections, clean layout and performance-conscious frontend implementation.',
  },
};

const NOT_FOUND_SEO = {
  title: 'Page Not Found | Aman Ullah',
  description:
    'The requested page could not be found on the Aman Ullah portfolio. Return to the homepage, browse projects, or open the resume.',
  robots: 'noindex, follow',
};

function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absUrl(crumb.path),
    })),
  };
}

const HOME_TRAIL = [{ name: 'Home', path: '/' }];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: absUrl('/services'),
    provider: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: profile.name,
      url: absUrl('/'),
    },
    areaServed: {
      '@type': 'Place',
      name: 'Remote and international clients',
    },
  };
}

function projectSchema(project) {
  const publicRepo = (project.repos || []).find((repo) => repo.url);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.caseStudy?.overview || project.summary,
    url: absUrl(`/projects/${project.slug}`),
    image: absUrl(project.image),
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: profile.name,
      url: absUrl('/'),
    },
    creator: { '@id': PERSON_ID },
    keywords: project.stack.join(', '),
    programmingLanguage: project.stack.filter(
      (item) => !['Frontend Client', 'Backend REST API', 'Full Stack Architecture', 'E-Commerce', 'Web Application', 'Real Estate', 'Dashboard UI', 'Frontend', 'UI Motion', 'Authentication', 'Admin Dashboard', 'Responsive UI'].includes(item)
    ),
  };
  if (publicRepo?.url) {
    schema.codeRepository = publicRepo.url;
  }
  return schema;
}

function projectDetail(jsonLd, project) {
  return {
    title: PROJECT_SEO[project.slug]?.title || `${project.title} Case Study | ${profile.name}`,
    description:
      PROJECT_SEO[project.slug]?.description ||
      `${project.title}: ${project.summary}`,
    ogImage: `/og/projects/${project.slug}.png`,
    ogTitle: `${project.title} — Case Study`,
    ogSubtitle: project.category,
    ogType: 'article',
    jsonLd: [
      breadcrumbSchema([
        ...HOME_TRAIL,
        { name: 'Projects', path: '/projects' },
        { name: project.title, path: `/projects/${project.slug}` },
      ]),
      projectSchema(project),
    ],
  };
}

export function getSeo(rawPath = '/') {
  let path = (rawPath || '/').split('?')[0].split('#')[0];
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);

  if (path === '/404') {
    return {
      ...NOT_FOUND_SEO,
      canonical: null,
      ogImage: '/og/home.png',
      ogType: 'website',
      jsonLd: [],
    };
  }

  if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '');
    const project = projects.find((item) => item.slug === slug);
    if (project) {
      return { ...projectDetail(null, project), canonical: absUrl(path) };
    }
    return {
      ...NOT_FOUND_SEO,
      canonical: null,
      ogImage: '/og/home.png',
      ogType: 'website',
      jsonLd: [],
    };
  }

  const page = staticPages[path];
  if (!page) {
    return {
      ...NOT_FOUND_SEO,
      canonical: null,
      ogImage: '/og/home.png',
      ogType: 'website',
      jsonLd: [],
    };
  }

  const base = {
    title: page.title,
    description: page.description,
    canonical: absUrl(path),
    ogImage: `/og/${page.key}.png`,
    ogTitle: page.ogTitle,
    ogSubtitle: page.ogSubtitle,
    ogType: 'website',
  };

  switch (path) {
    case '/':
      return {
        ...base,
        jsonLd: [personSchema, websiteSchema, breadcrumbSchema(HOME_TRAIL)],
      };
    case '/about':
      return {
        ...base,
        jsonLd: [
          personSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            name: `About ${profile.name}`,
            url: absUrl('/about'),
            mainEntity: { '@id': PERSON_ID },
            isPartOf: { '@id': `${siteUrl}/#website` },
          },
          breadcrumbSchema([...HOME_TRAIL, { name: 'About', path: '/about' }]),
        ],
      };
    case '/services':
      return {
        ...base,
        jsonLd: [
          personSchema,
          breadcrumbSchema([...HOME_TRAIL, { name: 'Services', path: '/services' }]),
          ...services.filter((service) => service.visible !== false).map(serviceSchema),
          FAQ_SCHEMA,
        ],
      };
    case '/projects':
      return {
        ...base,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Full Stack Web Development Projects',
            url: absUrl('/projects'),
            inLanguage: 'en',
            isPartOf: { '@id': `${siteUrl}/#website` },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: projects.map((project, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: project.title,
                url: absUrl(`/projects/${project.slug}`),
              })),
            },
          },
          breadcrumbSchema([...HOME_TRAIL, { name: 'Projects', path: '/projects' }]),
        ],
      };
    case '/experience':
      return {
        ...base,
        jsonLd: [
          personSchema,
          breadcrumbSchema([
            ...HOME_TRAIL,
            { name: 'Experience', path: '/experience' },
          ]),
        ],
      };
    case '/contact':
      return {
        ...base,
        jsonLd: [
          personSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: `Contact ${profile.name}`,
            url: absUrl('/contact'),
            mainEntity: { '@id': PERSON_ID },
            isPartOf: { '@id': `${siteUrl}/#website` },
          },
          breadcrumbSchema([...HOME_TRAIL, { name: 'Contact', path: '/contact' }]),
          FAQ_SCHEMA,
        ],
      };
    case '/resume':
      return {
        ...base,
        jsonLd: [
          personSchema,
          breadcrumbSchema([...HOME_TRAIL, { name: 'Resume', path: '/resume' }]),
        ],
      };
    default:
      return { ...base, jsonLd: [] };
  }
}

// Ordered route list used by the sitemap generator and the prerenderer.
export const staticRoutes = [
  { path: '/', priority: '1.0', source: 'src/data/profile.js' },
  { path: '/about', priority: '0.8', source: 'src/data/about.js' },
  { path: '/services', priority: '0.9', source: 'src/data/services.js' },
  { path: '/projects', priority: '0.9', source: 'src/data/projects.js' },
  { path: '/experience', priority: '0.7', source: 'src/data/experience.js' },
  { path: '/contact', priority: '0.8', source: 'src/data/contact.js' },
  { path: '/resume', priority: '0.6', source: 'src/data/resume.js' },
];

export const projectRoutes = projects.map((project) => ({
  path: `/projects/${project.slug}`,
  priority: project.featured ? '0.8' : '0.6',
  source: 'src/data/projects.js',
}));

export const allRoutes = [...staticRoutes, ...projectRoutes];
