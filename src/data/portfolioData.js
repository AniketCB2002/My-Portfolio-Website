export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export const heroStats = [
  { target: 3, suffix: '+', label: 'Years Experience' },
  { target: 20, suffix: '+', label: 'Projects Delivered' },
  { target: 99, suffix: '%', label: 'Client Satisfaction' },
];

export const skills = [
  { name: 'React', level: 30 },
  { name: 'JavaScript', level: 40 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'HTML5', level: 95 },
  { name: 'CSS3', level: 93 },
  { name: 'Bootstrap', level: 20 },
  { name: 'Responsive Design', level: 98 },
];

export const aboutTabs = [
  {
    id: 'story',
    label: 'My Story',
    title: 'Crafting fast, memorable web interfaces.',
    body: 'I’m Aniket, a frontend developer passionate about turning ideas into clean, responsive, and high-converting web experiences. I blend modern UI/UX principles with clean React and CSS architecture so every site feels effortless on desktop and mobile.I’m Aniket, a frontend developer passionate about turning ideas into clean, responsive, and high-converting web experiences. I blend modern UI/UX principles with clean React and CSS architecture so every site feels effortless on desktop and mobile.',
    highlights: ['Pixel-Accurate UI', 'Performance First', 'Clean Architecture'],
  },
  {
    id: 'process',
    label: 'Design Process',
    title: 'From concept to production-ready code.',
    body: 'Every project starts with understanding user goals, structuring a clear visual hierarchy, and prototyping responsive layouts before writing modular React components and smooth micro-interactions.',
    highlights: ['01. Wireframe & UX', '02. Visual Polish', '03. React & Deploy'],
  },
  {
    id: 'values',
    label: 'What Drives Me',
    title: 'Details that make users stay.',
    body: 'Great design is invisible—fast load times, accessible contrast, intuitive navigation, and subtle motion that guides attention without getting in the way.',
    highlights: ['Mobile-First', 'Accessible UX', 'Fast Delivery'],
  },
];

export const projects = [
  {
    id: 1,
    visualClass: 'one',
    image: '/public/images/Aditi.png',
    tags: ['React', 'TailwindCss'],
    title: 'Aditi-Boutique',
    description: 'An Online platform for boutique that helps to sell clothes online',
    link: 'https://aditi-boutique.wasmer.app/',
  },
  {
    id: 2,
    visualClass: 'two',
    image: '/images/aniketdev.png',
    tags: ['React', 'TailwindCss', 'JavaScript'],
    title: 'Portfolio Website',
    description: 'My Personal Protfolio Website',
    link: 'https://aniketcb2002.github.io/My-Portfolio-Website/',
  },
  {
    id: 3,
    visualClass: 'three',
    image: '/public/images/ice.png',
    tags: ['React', 'Bootstrap', 'E-Commerce'],
    title: 'E-commerce UI',
    description: 'Clean storefront interface designed to improve product discovery and trust.',
    link: 'https://thandai.wasmer.app/',
  },
  {
    id: 4,
    visualClass: 'four',
    image: '/images/project-4.jpg',
    tags: ['React', 'Chart.js', 'Dashboard'],
    title: 'SaaS Analytics Dashboard',
    description: 'Data visualization platform with real-time metrics, interactive charts, and dark mode.',
    link: '#',
  },
  {
    id: 5,
    visualClass: 'five',
    image: '/images/project-5.jpg',
    tags: ['JavaScript', 'Drag & Drop', 'Web App'],
    title: 'Task & Workflow Manager',
    description: 'Interactive kanban board application with drag-and-drop organization and team tracking.',
    link: '#',
  },
  {
    id: 6,
    visualClass: 'six',
    images: ['/images/stady-black.png', '/images/stady-white.png'],
    tags: ['HTML', 'Tailwind Css', 'JavaScript'],
    title: 'Focus on Study',
    description: 'A minimalist study app that combines a Pomodoro timer with curated ambient soundscapes to help users stay focused and minimize distractions.',
    link: 'https://aniketcb2002.github.io/Stady/',
  },
];

export const services = [
  {
    number: '01',
    title: 'Landing Pages',
    description: 'High-converting single-page experiences built to capture attention and action.',
  },
  {
    number: '02',
    title: 'Responsive Design',
    description: 'Websites that look great and work smoothly across laptops, tablets, and phones.',
  },
  {
    number: '03',
    title: 'Website Maintenance',
    description: 'Support for updates, improvements, and performance fixes after launch.',
  },
];

export const colorThemes = [
  {
    id: 'violet',
    name: 'Violet Cyber',
    primary: '#8b5cf6',
    primaryStrong: '#6d28d9',
    cyan: '#22d3ee',
    pink: '#f472b6',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    primary: '#3b82f6',
    primaryStrong: '#1d4ed8',
    cyan: '#38bdf8',
    pink: '#818cf8',
  },
  {
    id: 'emerald',
    name: 'Emerald Mint',
    primary: '#10b981',
    primaryStrong: '#047857',
    cyan: '#2dd4bf',
    pink: '#34d399',
  },
  {
    id: 'sunset',
    name: 'Sunset Coral',
    primary: '#f97316',
    primaryStrong: '#c2410c',
    cyan: '#fbbf24',
    pink: '#fb7185',
  },
  {
    id: 'rose',
    name: 'Rose Neon',
    primary: '#ec4899',
    primaryStrong: '#be185d',
    cyan: '#f472b6',
    pink: '#a855f7',
  },
  {
    id: 'amber',
    name: 'Amber Gold',
    primary: '#eab308',
    primaryStrong: '#a16207',
    cyan: '#fde047',
    pink: '#f97316',
  },
  {
    id: 'crimson',
    name: 'Crimson Ruby',
    primary: '#ef4444',
    primaryStrong: '#b91c1c',
    cyan: '#fb7185',
    pink: '#f43f5e',
  },
];

export const contactInfo = {
  email: 'aniketpom8982@gmail.com',
  phone: '+91 8910574796',
  phoneHref: 'tel:+918910574796',
  location: 'India,West Bengal,Bensberia',
  formspreeAction: 'https://formspree.io/f/YOUR_FORM_ID',
};
