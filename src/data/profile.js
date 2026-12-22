import hospital from '../assets/hospital.jpg';
import teztrade from '../assets/teztrade.jpg';
import certificateQr from '../assets/certificate_frontend_qr-code.png';
import photo from '../assets/myphoto.jpg';

export const profile = {
  name: 'Saidazizxon Saydinabiyev',
  shortName: 'Saidazizxon',
  role: 'Software Engineering Student · Frontend Developer',
  location: 'Tashkent, Uzbekistan',
  tagline:
    'Second-year Software Engineering student at Inha University in Tashkent. I build responsive, accessible web interfaces with React and Tailwind CSS, backed by a solid foundation in C++, Java and object-oriented design, and I am now learning backend development with Python and Django.',
  email: 'saidazizsaidnabiev209@gmail.com',
  phone: '+998 99 323-83-22',
  // One-page PDF in /public, printed from src/components/PrintResume.jsx.
  // Re-create it after editing this file (see README).
  // When null, the button opens the print dialog with a print-optimised layout,
  // so the visitor can "Save as PDF".
  resumeUrl: '/resume.pdf',
  photo,
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Saidazizxon24', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saidazizxon-saydinabiyev', icon: 'linkedin' },
  { label: 'Telegram', href: 'https://t.me/saidazizxon_24', icon: 'telegram' },
  { label: 'Instagram', href: 'https://instagram.com/saidazizxon_24', icon: 'instagram' },
  { label: 'YouTube', href: 'https://youtube.com/@saidazizsaidnabiev', icon: 'youtube' },
];

export const about = [
  'I am a second-year Software Engineering student at Inha University in Tashkent and a frontend developer. Before university I studied exact sciences, with a focus on mathematics and English.',
  'At university I learned object-oriented programming in C++ in my first year and am now studying Java. Before that, I trained in frontend development at Coddy Camp IT Academy, going from semantic HTML and modern CSS to component-based single-page apps in React. In 2025 I completed a six-month internship at the Main Center of Informatization in Tashkent, where I learned how software teams work and started TezTrade, an agricultural trade platform.',
  'I care about clean structure, accessibility and performance: every component should be readable, every page should load fast, and every user should be able to navigate it.',
  'Right now I am strengthening my Java fundamentals and learning backend development at Proweb with Python, Django, SQL and PostgreSQL, so I can build complete web applications from the database to the interface.',
];

export const skills = [
  { group: 'Programming', items: ['C++', 'Java', 'Python', 'JavaScript (ES6+)', 'Object-Oriented Programming'] },
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Responsive Design', 'Vite', 'EmailJS'] },
  { group: 'Backend & Databases', items: ['Django', 'Node.js', 'SQL', 'PostgreSQL', 'JSON'] },
  { group: 'Tools & Workflow', items: ['Git', 'GitHub', 'Linux', 'Jira', 'Agile (Scrum, Kanban)', 'Networking Basics (Cisco)', 'Netlify', 'npm', 'ESLint'] },
  { group: 'Design', items: ['Figma', 'Wireframing', 'Prototyping', 'UI/UX Basics'] },
];

export const experience = [
  {
    role: 'Web Developer Intern',
    org: 'Main Center of Informatization',
    period: 'Jun 2025 — Nov 2025',
    points: [
      'Designed a Figma prototype for TezTrade, a platform connecting Uzbek farmers with global buyers, and began building its frontend.',
      'Studied Agile, Scrum, Kanban, Jira, Node.js and networking basics (IP, TCP, UDP) with a project manager as mentor.',
    ],
  },
  {
    role: 'Frontend Development Student',
    org: 'Coddy Camp IT Academy',
    period: 'Dec 2023 — Dec 2024',
    points: [
      'Completed a year-long frontend track covering HTML, CSS, JavaScript and React, focusing on real-world projects.',
      'Built and deployed three multi-page websites to Netlify, including a clinic appointment platform and a restaurant chain landing page.',
      'Practised a Git and GitHub workflow with version-controlled projects, translating Figma mockups into responsive layouts.',
    ],
  },
  {
    role: 'Freelance & Personal Projects',
    org: 'Self-directed',
    period: '2024 — Present',
    points: [
      'Designed and built this portfolio in React and Tailwind CSS with dark/light themes, keyboard navigation and a working contact form.',
      'Integrated EmailJS so visitors can message me directly from the browser without a custom backend.',
      'Iterate on past projects to improve accessibility, performance and mobile layouts.',
    ],
  },
];

export const projects = [
  {
    title: 'TezTrade (in progress)',
    problem: 'Farmers in Uzbekistan need a direct way to reach foreign buyers and get export paperwork started.',
    solution:
      'An import and export platform for dried and seasonal fruit where farmers can also apply for an ISO certificate. The Figma prototype is ready; the frontend is in development.',
    image: teztrade,
    stack: ['Figma', 'UI/UX Design', 'Prototyping'],
    demo: 'https://www.figma.com/proto/QISjNNSrVs5dHgivYxu37q/Agro_website?node-id=1-2&starting-point-node-id=1%3A2',
    demoLabel: 'Figma prototype',
    github: null,
  },
  {
    title: 'Local Hospital',
    problem: 'Booking a doctor usually means phone queues and paper forms.',
    solution:
      'A clinic website where patients can browse services, schedule appointments and reach their doctor in a few clicks.',
    image: hospital,
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    demo: 'https://tranquil-tanuki-506aa8.netlify.app/',
    github: 'https://github.com/Saidazizxon24',
  },
  {
    title: 'Eco-City',
    problem: 'Sustainable urban design is hard to picture for the general public.',
    solution:
      'An informational site presenting the eco-city concept — renewable energy, green materials and rainwater harvesting — in a clear, visual format.',
    image:
      'https://skipper.org/cdn/shop/articles/eco_friendly_120cd6de-0473-47d2-bbf4-45f526c82391.png?v=1659684410',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    demo: 'https://luxury-dango-fcc475.netlify.app/indexs',
    github: 'https://github.com/Saidazizxon24',
  },
  {
    title: 'Evos Restaurant Landing',
    problem: 'A chain of 65+ restaurants needs a fast, mobile-friendly place to present its brand and menu.',
    solution:
      'A study project: a landing page for the Evos fast-food chain with its brand story, menu highlights and delivery.',
    image: 'https://resto.uz/data/resto/49/4810/evos-4642.jpg',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    demo: 'https://inquisitive-peony-e82ba0.netlify.app/',
    github: 'https://github.com/Saidazizxon24',
  },
  {
    title: 'Personal Portfolio',
    problem: 'My previous portfolio was a template with placeholder content and no clear structure.',
    solution:
      'A rebuilt single-page resume with dark/light themes, an experience timeline, a working contact form and a print-ready PDF layout.',
    image: null,
    stack: ['React', 'Tailwind CSS', 'Vite', 'EmailJS'],
    demo: null,
    github: 'https://github.com/Saidazizxon24/Resume',
  },
];

export const education = [
  {
    degree: 'B.Sc. in Software Engineering (2nd year)',
    school: 'Inha University in Tashkent',
    period: '2025 — 2029 (expected)',
    details: ['Object-Oriented Programming (C++)', 'Java Programming'],
  },
  {
    degree: 'Backend Development Course',
    school: 'Proweb',
    period: 'Jun 2026 — Jan 2027 (expected)',
    details: ['Python', 'Django', 'SQL', 'PostgreSQL', 'JSON', 'Linux'],
  },
  {
    degree: 'Frontend Development Certificate',
    school: 'Coddy Camp IT Academy',
    period: 'Dec 2023 — Dec 2024',
    details: ['HTML & CSS', 'JavaScript', 'React', 'Git & GitHub', 'Figma'],
    certificateQr,
  },
  {
    degree: 'Secondary Education — Exact Sciences',
    school: 'Academic Lyceum of Turin Polytechnic University in Tashkent',
    period: '2023 — 2025',
    details: ['Mathematics', 'English'],
  },
];

export const certifications = [
  {
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    date: 'Oct 2026',
  },
  {
    name: 'IELTS Academic — 6.5 overall',
    issuer: 'IDP Education',
    date: 'Apr 2025 — valid until Apr 2027',
    note: 'Listening 8.0 · Reading 7.0 · Writing 5.5 · Speaking 6.0',
  },
  {
    name: 'CEFR English — B2',
    issuer: 'Ministry of Higher Education, Science and Innovations of Uzbekistan',
    date: 'May 2025 — valid until May 2027',
  },
];

export const emailjsConfig = {
  serviceId: 'service_naejbr1',
  templateId: 'template_4po6m0i',
  publicKey: 'ZIywmIyu3WLO95VOS',
};
