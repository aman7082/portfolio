/**
 * Editable portfolio configuration & single source of truth for personal metadata.
 * Update your LinkedIn URL, profile image, or contact form endpoint here.
 */
export const siteConfig = {
  name: 'Aman Verma',
  initials: 'AV',
  role: 'Full Stack Developer',
  heroTypedRoles: [
    'Full Stack Developer',
    'React.js Developer',
    'Flutter Developer',
    'Machine Learning Practitioner',
  ],
  heroLabel: "HELLO, I'M AMAN VERMA",
  heroDescription:
    "I'm a Full Stack Developer with nearly one year of professional experience building web and mobile applications using React.js, Node.js, Flutter, REST APIs, databases, and Machine Learning solutions.",
  availability: {
    status: 'Open to opportunities',
    available: true,
  },
  location: 'Panchkula, Haryana, India',
  city: 'Panchkula, Haryana',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Panchkula,%20Haryana,%20India&t=&z=12&ie=UTF8&iwloc=&output=embed',
  mapLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Panchkula%2C+Haryana%2C+India',
  degree: 'MCA (Kurukshetra University)',
  email: 'aman.verma2001@yahoo.com',
  phone: '+917082158240',
  phoneDisplay: '+91 70821 58240',
  whatsappNumber: '917082158240',
  githubUsername: 'aman7082',
  githubUrl: 'https://github.com/aman7082',
  linkedinUrl: 'https://www.linkedin.com/in/aman7082/',
  // Optional: configure a backend form endpoint (e.g., Formspree URL) via VITE_CONTACT_ENDPOINT in .env
  // Never expose API keys in frontend source files.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  about: {
    heading: 'Full Stack Developer & Mobile App Engineer.',
    intro:
      'Passionate about building real-world software applications and solving practical problems through clean, dependable code.',
    paragraphs: [
      "I'm Aman Verma, a Full Stack Developer currently working at Instep Technology, where I contribute to web and mobile application development using React.js, JavaScript, Flutter, and Dart.",
      'My experience also includes REST API integration, database management, Machine Learning model training, and manual application testing. I enjoy learning new technologies, building meaningful products, and transforming ideas into reliable digital experiences.',
    ],
  },
  // Editable statistics — presented accurately without inflated estimates
  stats: [
    {
      value: 1,
      prefix: '0',
      suffix: '',
      unit: 'Year',
      label: 'Professional Experience',
      note: 'Nearly one year',
      icon: 'Briefcase',
    },
    {
      value: 2,
      prefix: '0',
      suffix: '',
      unit: '',
      label: 'Internship Experiences',
      note: 'Code Harmony & Internshala',
      icon: 'Award',
    },
    {
      value: 5,
      prefix: '0',
      suffix: '',
      unit: '',
      label: 'Featured Projects',
      note: 'Web, Mobile & Desktop',
      icon: 'FolderKanban',
    },
    {
      value: 3,
      prefix: '0',
      suffix: '',
      unit: '',
      label: 'Development Areas',
      note: 'Web, Mobile & ML',
      icon: 'Layers',
    },
  ],
  navLinks: [
    { label: 'Home', href: '#hero', icon: 'Home' },
    { label: 'About', href: '#about', icon: 'User' },
    { label: 'Skills', href: '#skills', icon: 'Code2' },
    { label: 'Resume', href: '#resume', icon: 'FileText' },
    { label: 'Portfolio', href: '#portfolio', icon: 'Images' },
    { label: 'Services', href: '#services', icon: 'Server' },
    { label: 'Achievements', href: '#achievements', icon: 'Award' },
    { label: 'Contact', href: '#contact', icon: 'Mail' },
  ],
};
