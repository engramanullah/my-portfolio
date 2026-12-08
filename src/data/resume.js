// Single source of truth for /resume, public/resume.txt, and public/Aman-Ullah-Resume.pdf.
// TODO comments are intentionally kept inside this data file so draft markers never leak into the printable ATS resume.

export const resumeData = {
  pdfFileName: 'Aman-Ullah-Resume.pdf',
  downloadFileName: 'Aman-Ullah-Full-Stack-Developer-Resume.pdf',
  pdfMetadata: {
    title: 'Aman Ullah - Full Stack Web Developer Resume',
    author: 'Aman Ullah',
    subject: 'Full Stack Web Developer Resume',
    language: 'en',
  },

  header: {
    // TODO: Confirm whether you prefer 'Aman Ullah' (formal CV) or 'Engr. Amanullah' (site display title).
    name: 'Aman Ullah',
    title: 'Full Stack Web Developer',
    location: 'Rahim Yar Khan, Punjab, Pakistan',
    links: [
      {
        label: 'amanullah310ab@gmail.com',
        url: 'mailto:amanullah310ab@gmail.com',
      },
      {
        label: '+92 349 8673236',
        url: 'https://wa.me/923498673236',
      },
      {
        label: 'amanullah-portfolio.vercel.app',
        // TODO: Update with final custom production domain on Vercel.
        url: 'https://amanullah-portfolio.vercel.app',
      },
      {
        label: 'linkedin.com/in/amanullah-anjum',
        url: 'https://www.linkedin.com/in/amanullah-anjum',
      },
      {
        label: 'github.com/engramanullah',
        // Note: Earlier github.com/Amanullah236 handle returns 404; engramanullah is active.
        url: 'https://github.com/engramanullah',
      },
    ],
  },

  summary:
    'Full Stack Web Developer with about 3.5 years of web development experience building operational web applications, REST APIs, and relational database architectures across Laravel, PHP, React.js, Node.js, Express.js, PostgreSQL, and MySQL. Engineered multi-department healthcare systems, role-based access control (RBAC) workflows, workforce management tools, logistics backends, and e-commerce platforms.',

  skills: [
    {
      group: 'Frontend',
      items:
        'HTML5, CSS3, JavaScript, React.js, Next.js, Redux Toolkit, RTK Query, Tailwind CSS, Bootstrap, Ant Design',
    },
    {
      group: 'Backend',
      items: 'PHP, Laravel, Node.js, Express.js, REST APIs, JWT, RBAC',
    },
    {
      group: 'Databases',
      items: 'PostgreSQL, MySQL, MongoDB, Prisma',
    },
    {
      group: 'Tools and DevOps',
      items: 'Git, GitHub, Postman, Swagger, Docker, AWS, Vercel, Cloudinary',
    },
  ],

  experience: [
    {
      id: 'hubmicroo',
      role: 'Full Stack Web Developer',
      organization: 'Hubmicroo',
      location: 'Pakistan',
      // TODO: Resolve timeline note — Hubmicroo start date was given as April 21, 2025 alongside ~3.5 years total web development experience.
      period: 'April 21, 2025 - Present',
      bullets: [
        // TODO: Add verified throughput or user-scale metric once confirmed.
        'Build Hospital Management System modules across React.js, Redux Toolkit, and RTK Query covering patient intake, appointments, OPD/IPD encounters, EMR, pharmacy stock, laboratory and radiology tracking, ward and bed management, and billing.',
        // TODO: Add verified API endpoint or permission scope count if desired.
        'Implement REST API endpoints with Node.js, Express.js, stateless JWT authentication, and department-level role-based access control (RBAC).',
        'Design normalized PostgreSQL schemas using Prisma ORM paired with responsive Tailwind CSS and Ant Design administrative screens.',
        'Develop decoupled employee management and transportation management system (TMS) frontends connected to dedicated backend REST services.',
        'Build real estate listing portals, e-commerce platforms, and Laravel/PHP business applications backed by MySQL migrations.',
      ],
    },
    {
      id: 'devicon-intern',
      role: 'Web Developer Intern',
      organization: 'Devicon Software House',
      location: 'Pakistan',
      // TODO: Confirm exact start/end months (conflict across records: 1 Year / 4 Months / 6-month training + 6-month internship in 2023-2024).
      period: '2023 - 2024 (6 Months)',
      bullets: [
        'Built responsive frontend layouts using HTML5, CSS3, Bootstrap, and JavaScript across project tasks.',
        'Integrated PHP server-side controllers with MySQL databases and resolved frontend-to-backend debugging issues.',
      ],
    },
    {
      id: 'devicon-trainee',
      role: 'Web Development Trainee',
      organization: 'Devicon Software House',
      location: 'Pakistan',
      period: '2023 - 2024 (6 Months)',
      bullets: [
        'Completed six months of structured training covering frontend fundamentals, PHP backend concepts, and MySQL database management.',
        'Developed foundational full-stack CRUD modules and practiced input validation workflows.',
      ],
    },
  ],

  projects: [
    {
      name: 'Hospital Management System',
      description:
        'Multi-department hospital operations system integrating clinical encounters, inventory, diagnostics, billing, and RBAC.',
      stack: 'React.js, Redux Toolkit, RTK Query, Tailwind CSS, Ant Design, Node.js, Express.js, PostgreSQL, Prisma, JWT, Cloudinary',
      links: [
        { label: 'Live Demo', url: 'https://clinic-frontend-pi.vercel.app/' },
        {
          label: 'Case Study',
          url: 'https://amanullah-portfolio.vercel.app/projects/hospital-management',
        },
      ],
      repoNote: 'Private Org Repos: hubmicroo-hue/hospital-management & HMS-Backend',
      bullets: [
        'Implemented patient registration, OPD/IPD consultations, EMR records, lab/radiology queues, pharmacy stock, ward bed management, and consolidated billing workflows.',
        'Built Node.js/Express REST APIs backed by PostgreSQL/Prisma schemas with JWT authentication and department-level RBAC guards.',
      ],
    },
    {
      name: 'Employee Management System',
      description:
        'Decoupled workforce management frontend client and backend API service for organizing employee records.',
      stack: 'React.js, REST API, Full Stack Architecture',
      links: [
        {
          label: 'Case Study',
          url: 'https://amanullah-portfolio.vercel.app/projects/employee-management',
        },
      ],
      repoNote: 'Private Org Repos: hubmicroo-hue/employee-management & employee-management-backend',
      bullets: [
        'Separated staff directory UI state from dedicated backend REST endpoints for employee record workflows.',
        'Structured repository and API request boundaries for maintainable workforce administration modules.',
      ],
    },
    {
      name: 'Transportation Management System (TMS)',
      description:
        'Separated logistics client and backend API application coordinating transport dispatches and routes.',
      stack: 'Frontend Client, REST API, Logistics Workflow Architecture',
      links: [
        {
          label: 'Case Study',
          url: 'https://amanullah-portfolio.vercel.app/projects/tms',
        },
      ],
      repoNote: 'Private Org Repos: hubmicroo-hue/TMS & tms-backend',
      bullets: [
        'Developed separated TMS frontend views and backend REST APIs for organizing dispatch and transport records.',
        'Replaced ad-hoc manual tracking steps with structured route and operational status workflows.',
      ],
    },
    {
      name: 'ShopNow E-Commerce Platform',
      description:
        'Full-stack storefront and Express/PostgreSQL REST API with client cache management and JWT auth.',
      stack: 'React.js, Tailwind CSS, TanStack Query, Zustand, Node.js, Express.js, PostgreSQL, Sequelize, JWT',
      links: [
        { label: 'Frontend Repo', url: 'https://github.com/engramanullah/shopnow-frontend' },
        { label: 'Backend Repo', url: 'https://github.com/engramanullah/shopnow-backend' },
      ],
      repoNote: null,
      bullets: [
        'Built a React storefront managing client cart state with Zustand and server query caching via TanStack Query.',
        'Implemented Express REST endpoints backed by PostgreSQL, Sequelize ORM, JWT authentication, and server validation.',
      ],
    },
    {
      name: 'Real Estate Platform',
      description:
        'Web platform for browsing residential and commercial property listings, specifications, and inquiries.',
      stack: 'Full Stack Web Application, Listing Catalog & Filtering',
      links: [
        {
          label: 'Case Study',
          url: 'https://amanullah-portfolio.vercel.app/projects/real-estate',
        },
      ],
      repoNote: 'Private Org Repo: hubmicroo-hue/real-estate',
      bullets: [
        'Built structured property categorization, specification displays, and inquiry pathways across listings.',
        'Designed responsive card layouts and browsing flows for desktop and mobile property searches.',
      ],
    },
  ],

  education: [
    {
      degree: 'BS Software Engineering',
      institution: 'Islamia University of Bahawalpur, Rahim Yar Khan Campus',
      period: '2023 - 2027 (Expected)',
      details:
        'Coursework focused on software engineering principles, data structures, relational database management systems, and software design.',
    },
    {
      degree: 'Intermediate (FSc Pre-Engineering)',
      institution: 'Govt. Post Graduate College Khanpur',
      period: '2021 - 2023',
      details:
        'Pre-engineering studies in mathematics, physics, and foundational computing concepts.',
    },
    {
      degree: 'Matriculation (Computer Science)',
      institution: 'Govt. Boys High School Chak No.225/1-L Head Fareed, Cholistan',
      period: '2019 - 2021',
      details:
        'Foundational studies in mathematics and introductory computer science.',
    },
  ],

  certifications: [
    {
      title: 'Full Stack Web Developer Certification',
      issuer: 'Devicon Software House',
      // TODO: Add exact issue date and credential ID once supplied.
      period: '2023 - 2024',
    },
    {
      title: 'Digital Marketing Training',
      issuer: 'Devcastle',
      period: 'Summer 2024 · 4 Months',
    },
  ],

  // TODO: Confirm whether to list English level explicitly (previous pre-refactor site noted C1).
  languages: ['Urdu', 'Punjabi', 'Saraiki', 'English'],
};

export function generatePlainTextResume(data = resumeData) {
  const lines = [];
  lines.push(`${data.header.name} | ${data.header.title}`);
  lines.push(data.header.location);
  lines.push(data.header.links.map((l) => `${l.label} (${l.url})`).join(' | '));
  lines.push('');

  lines.push('SUMMARY');
  lines.push('-------');
  lines.push(data.summary);
  lines.push('');

  lines.push('SKILLS');
  lines.push('------');
  data.skills.forEach((s) => {
    lines.push(`${s.group}: ${s.items}`);
  });
  lines.push('');

  lines.push('EXPERIENCE');
  lines.push('----------');
  data.experience.forEach((exp) => {
    lines.push(`${exp.role} | ${exp.organization} (${exp.location}) | ${exp.period}`);
    exp.bullets.forEach((b) => lines.push(`- ${b}`));
    lines.push('');
  });

  lines.push('PROJECTS');
  lines.push('--------');
  data.projects.forEach((proj) => {
    lines.push(`${proj.name} - ${proj.description}`);
    lines.push(`Stack: ${proj.stack}`);
    const refText = proj.links.map((l) => `${l.label}: ${l.url}`).join(' | ');
    if (refText) lines.push(`Links: ${refText}`);
    if (proj.repoNote) lines.push(`Note: ${proj.repoNote}`);
    proj.bullets.forEach((b) => lines.push(`- ${b}`));
    lines.push('');
  });

  lines.push('EDUCATION');
  lines.push('---------');
  data.education.forEach((edu) => {
    lines.push(`${edu.degree} | ${edu.institution} | ${edu.period}`);
    lines.push(edu.details);
    lines.push('');
  });

  lines.push('CERTIFICATIONS');
  lines.push('--------------');
  data.certifications.forEach((cert) => {
    lines.push(`${cert.title} - ${cert.issuer} (${cert.period})`);
  });
  lines.push('');

  lines.push('LANGUAGES');
  lines.push('---------');
  lines.push(data.languages.join(', '));
  lines.push('');

  return lines.join('\n');
}
