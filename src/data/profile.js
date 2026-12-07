// Central personal profile, contact, navigation, social, and metadata config.
// Edit fields here without touching component code.

export const profile = {
  name: 'Aman Ullah',
  shortMark: 'AU',
  title: 'Full Stack Web Developer',
  company: 'Hubmicroo',
  experienceDuration: 'About 3.5 years',
  location: 'Rahim Yar Khan, Punjab, Pakistan',
  timezone: {
    label: 'PKT (UTC+5)',
    iana: 'Asia/Karachi',
    note: 'Pakistan Standard Time',
  },
  // TODO: Update availability text if your current status changes.
  availability: 'Available for remote roles and select client projects',
  // TODO: Replace with your final custom domain once configured on Vercel.
  siteUrl: 'https://amanullah-portfolio.vercel.app',

  heroSummary:
    'I build production web applications, REST APIs, and role-based management systems with React, Laravel, and Node.js.',

  aboutParagraph:
    'I work as a Full Stack Web Developer at Hubmicroo with about 3.5 years of experience shipping web applications across healthcare, workforce, logistics, e-commerce, and real estate. My focus is clean backend architecture, predictable REST APIs, and fast React interfaces that stay maintainable as teams and requirements grow.',

  aboutFacts: [
    {
      label: 'Current Role',
      value: 'Full Stack Web Developer at Hubmicroo',
    },
    {
      label: 'Certification',
      value: 'Full Stack Web Developer — Devicon Software House',
    },
    {
      label: 'Education',
      value: 'BS Software Engineering — Islamia University of Bahawalpur (Rahim Yar Khan Campus), In Progress',
    },
    {
      label: 'Core Stack',
      value: 'React, Laravel, Node.js, PostgreSQL, MySQL, MongoDB',
    },
  ],

  // Proficiency markers stay TODO unless explicitly supplied by you.
  languages: [
    { name: 'Urdu', level: 'TODO: Confirm proficiency level' },
    { name: 'Punjabi', level: 'TODO: Confirm proficiency level' },
    { name: 'Saraiki', level: 'TODO: Confirm proficiency level' },
    { name: 'English', level: 'TODO: Confirm proficiency level' },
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
      id: 'youtube',
      label: 'YouTube',
      handle: 'TODO: Channel URL',
      // TODO: Add your verified YouTube channel URL once ready.
      url: null,
      note: 'TODO: Supply verified YouTube URL',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: 'TODO: Profile URL',
      // TODO: Add your verified TikTok URL if active.
      url: null,
      note: 'TODO: Supply verified TikTok URL',
    },
  ],

  profileImage: {
    src: '/images/profile.webp',
    alt: 'Portrait of Aman Ullah, Full Stack Web Developer',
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
      'Full Stack Web Developer at Hubmicroo with about 3.5 years of experience building React, Laravel, and Node.js applications, REST APIs, role-based access systems, and relational database architectures.',
    // TODO: Place your static PDF at public/resume.pdf and set hasPdfFile to true.
    hasPdfFile: false,
    pdfPath: '/resume.pdf',
  },
};
