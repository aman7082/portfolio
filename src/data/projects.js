/**
 * Featured projects sourced strictly from Aman Verma's resume.
 * Replace `image` imports or populate `githubUrl` / `liveUrl` when public links are available.
 */
import virtualBookstoreImg from '../assets/images/project-virtual-bookstore.jpg';
import lofoAppImg from '../assets/images/project-lofo-app.jpg';

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'web', label: 'Web' },
  { id: 'desktop', label: 'Desktop' },
];

export const projects = [
  {
    id: 'rxi-care',
    number: '01',
    title: 'RXI Care',
    category: 'Healthcare Mobile Application',
    filterGroup: 'mobile',
    shortTag: 'Mobile App',
    description:
      'Contributed to the development of a healthcare mobile application using Flutter and Dart. Worked on application setup, mobile screens, feature development, manual testing, workflow validation, and bug fixing.',
    techStack: ['Flutter', 'Dart', 'Mobile Application Development', 'Manual Testing'],
    highlights: [
      'Mobile application development',
      'UI implementation',
      'Functional testing',
      'Bug identification and retesting',
    ],
    image: '',
    mockupType: 'rxi-care',
    imageAlt: 'Conceptual preview of the RXI Care healthcare Flutter mobile application',
    imageIsPlaceholder: true,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'virtual-bookstore',
    number: '02',
    title: 'Virtual Bookstore',
    category: 'Full Stack E-commerce Application',
    filterGroup: 'fullstack',
    shortTag: 'Full Stack',
    description:
      'Developed a full-stack e-commerce application featuring book browsing, product catalog, shopping cart, and order functionality. Integrated RESTful APIs and real UPI payment functionality.',
    techStack: ['React.js', 'Spring Boot', 'Spring Data JPA', 'Tailwind CSS', 'H2 Database'],
    highlights: [
      'Full-stack application development',
      'E-commerce functionality',
      'REST API integration',
      'Payment integration',
    ],
    image: virtualBookstoreImg,
    mockupType: '',
    imageAlt: 'Conceptual preview of the Virtual Bookstore React.js and Spring Boot e-commerce platform',
    imageIsPlaceholder: true,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'java-online-test',
    number: '03',
    title: 'Java Online Test Application',
    category: 'Desktop Application',
    filterGroup: 'desktop',
    shortTag: 'Desktop App',
    description:
      'Developed an interactive Java Swing quiz application containing 25 Java programming questions with a 10-minute timer, automatic scoring, question navigation, and multithreaded timer functionality.',
    techStack: ['Java', 'Java Swing', 'Multithreading', 'GUI Development'],
    highlights: [
      '25 Java programming questions',
      '10-minute multithreaded timer',
      'Automatic scoring logic',
      'Interactive question navigation',
    ],
    image: '',
    mockupType: 'java-quiz',
    imageAlt: 'Conceptual preview of the Java Online Test desktop quiz application',
    imageIsPlaceholder: true,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'pg-website',
    number: '04',
    title: 'PG Website',
    category: 'Property Rental Platform',
    filterGroup: 'web',
    shortTag: 'Web Platform',
    description:
      'Built a property rental platform with dynamic property listings and backend integration to support real-time updates.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Bootstrap'],
    highlights: [
      'Dynamic property listings',
      'Backend integration with PHP',
      'Real-time listing updates',
      'Responsive Bootstrap layout',
    ],
    image: '',
    mockupType: 'pg-website',
    imageAlt: 'Conceptual preview of the PG Website property rental platform',
    imageIsPlaceholder: true,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'lofo-app',
    number: '05',
    title: 'Lost & Found App (LoFo)',
    category: 'Android Application',
    filterGroup: 'mobile',
    shortTag: 'Android App',
    description:
      'Developed a native Android application that allows users to report and search for lost items. Implemented dynamic listings, local database storage, and a user-friendly interface.',
    techStack: ['Java', 'SQLite', 'XML', 'Android Studio'],
    highlights: [
      'Native Android development',
      'Lost item reporting and search',
      'Local SQLite database storage',
      'Dynamic listings interface',
    ],
    image: lofoAppImg,
    mockupType: '',
    imageAlt: 'Conceptual preview of the Lost and Found App (LoFo) native Android application',
    imageIsPlaceholder: true,
    githubUrl: '',
    liveUrl: '',
  },
];
