// Central personal profile, contact, navigation, social, and metadata config.
// Edit fields here without touching component code.

export const profile = {
  name: 'Aman Ullah',
  shortMark: 'A',
  title: 'Full Stack Web Developer',
  specialization: 'Laravel, PHP, React.js & Modern Web Application Development',
  company: 'Hubmicroo',
  experienceDuration: '3+ Years',
  location: 'Rahim Yar Khan, Punjab, Pakistan',
  timezone: {
    label: 'PKT (UTC+5)',
    iana: 'Asia/Karachi',
    note: 'Pakistan Standard Time',
  },
  availability: 'Open to New Opportunities',
  careerObjective:
    'Seeking professional Full Stack Web Developer opportunities, remote jobs, and international collaborations.',
  // Canonical production host (Vercel). Update here only if a custom domain is connected.
  siteUrl: 'https://engr-amanullah.vercel.app',

  heroSummary:
    'Specializing in Laravel, PHP, React.js, Node.js, and modern web application development—building responsive systems, REST APIs, and role-based platforms.',

  aboutParagraph:
    'I am a Full Stack Web Developer with 3+ years of experience in building modern, responsive, and scalable web applications. I specialize in PHP, Laravel, React.js, JavaScript, and backend development.',

  aboutFacts: [
    {
      label: 'Current Role',
      value: 'Full Stack Web Developer at Hubmicroo (April 21, 2025 — Present)',
    },
    {
      label: 'Experience',
      value: '3+ Years',
    },
    {
      label: 'Education',
      value: 'BS Software Engineering — Islamia University of Bahawalpur (Rahim Yar Khan Campus), In Progress',
    },
    {
      label: 'Certifications',
      value: 'Devicon Web Development (Training & Internship) · Devcastle Digital Marketing',
    },
  ],

  // Proficiency levels are intentionally not displayed until supplied.
  languages: [
    { name: 'Urdu' },
    { name: 'Punjabi' },
    { name: 'Saraiki' },
    { name: 'English' },
  ],

  contact: {
    email: 'amanullah310ab@gmail.com',
    whatsappDisplay: '+92 349 8673236',
    whatsappHref: 'https://wa.me/923498673236',
    linkedin: 'https://www.linkedin.com/in/amanullah-anjum',
    linkedinLabel: 'linkedin.com/in/amanullah-anjum',
    github: 'https://github.com/engramanullah',
    githubLabel: 'github.com/engramanullah',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/engramanullah',
      url: 'https://github.com/engramanullah',
      note: 'Previously indexed as Amanullah236',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/amanullah-anjum',
      url: 'https://www.linkedin.com/in/amanullah-anjum',
      note: 'Professional profile',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'facebook.com/aman.ullah.876719',
      url: 'https://www.facebook.com/aman.ullah.876719',
      note: 'Verified profile link',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@amanullah.developer',
      url: 'https://www.instagram.com/amanullah.developer?igsh=b3o4MmF4YXBwYzZo',
      note: 'Developer updates',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: 'tiktok.com/@engr.amanullah',
      url: 'https://www.tiktok.com/@engr.amanullah',
      note: 'Developer videos',
    },
  ],

  profileImage: {
    src: '/images/profile.webp',
    alt: 'Portrait of Aman Ullah, full stack web developer',
    width: 400,
    height: 400,
  },

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experience', to: '/experience' },
    { label: 'Contact', to: '/contact' },
  ],

  resume: {
    summary:
      'Full Stack Web Developer with 3+ years of experience building modern, responsive web applications, REST APIs, healthcare and workforce management systems, admin dashboards, and database-driven platforms using PHP, Laravel, React.js, Node.js, PostgreSQL, and MySQL.',
    hasPdfFile: true,
    pdfPath: '/Aman-Ullah-Resume.pdf',
    downloadName: 'Aman-Ullah-Full-Stack-Developer-Resume.pdf',
  },
};
