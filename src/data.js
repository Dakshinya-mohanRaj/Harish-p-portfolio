export const profile = {
  firstName: 'Harish',
  lastName: 'P',
  fullName: 'Harish P',
  role: 'SEO Analyst',
  company: 'Webdoux',
  city: 'Chennai',
  tagline: 'Organic growth & search systems',
  available: true,
  terminalUser: 'harish',
  terminalHost: 'portfolio',
};

export const contact = {
  email: 'pharishsurya123@gmail.com',
  socials: [
    {
      label: 'Email',
      icon: 'envelope',
      href: 'mailto:pharishsurya123@gmail.com',
      value: 'pharishsurya123@gmail.com',
      copyable: true,
    },
    {
      label: 'LinkedIn',
      icon: 'linkedin-in',
      href: 'https://www.linkedin.com/in/harish-p-381415269',
      value: 'Harish P',
      external: true,
    },
  ],
};

export const hero = {
  greeting: 'Hello,',
  title: 'Harish P',
  subheading: 'SEO Analyst at Webdoux',
  description:
    'Building measurable search visibility through SEO, AEO, and GEO — technical audits, keyword mapping, and content strategy for live client projects.',
  stat: {
    value: '5+',
    label: 'Websites on Page 1',
  },
};

export const quote = {
  text: 'Building measurable search visibility through SEO, AEO, and GEO.',
  author: 'Harish P',
};

export const about = {
  heading: 'about-me',
  intro: 'Behind the keywords',
  paragraphs: [
    "I'm Harish P, an SEO Analyst at Webdoux focused on building measurable search visibility through SEO, AEO, and GEO.",
    'I work across WordPress SEO, technical SEO, keyword research, on-page optimization, content strategy, and SEO analytics — using tools like Google Search Console, GA4, Semrush, and Looker Studio.',
  ],
  stat: {
    value: '5+',
    label: 'Websites on Page 1',
    detail:
      'Page 1 visibility on Google through my SEO work, while I continue exploring how AEO and GEO can improve visibility across AI-powered search experiences.',
  },
};

export const terminalLines = [
  { prefix: 'user', text: 'whoami' },
  { prefix: '', text: 'Harish P' },
  { prefix: 'user', text: 'cat /role' },
  { prefix: '', text: 'SEO Analyst · Webdoux' },
  { prefix: 'user', text: 'cat /location' },
  { prefix: '', text: 'Chennai, India' },
  { prefix: 'user', text: 'cat /stack' },
  { prefix: '', text: 'GSC · GA4 · Semrush · Looker Studio' },
  { prefix: 'user', text: './status' },
  { prefix: '', text: 'Ranking pages on page 1 ✨' },
];

export const skills = {
  row1: [
    { icon: 'wordpress', name: 'WordPress SEO', color: '#8b38a4' },
    { icon: 'sitemap', name: 'Technical SEO', color: '#3ECF8E' },
    { icon: 'magnifying-glass', name: 'Keyword research', color: '#1572B6' },
    { icon: 'file-lines', name: 'On-page SEO', color: '#E34F26' },
    { icon: 'pen-nib', name: 'Content Strategy', color: '#F24E1E' },
    { icon: 'chart-line', name: 'SEO Analytics', color: '#F05032' },
  ],
  row2: [
    { icon: 'magnifying-glass', name: 'Google Search Console', color: '#F7DF1E' },
    { icon: 'chart-column', name: 'GA4', color: '#F7DF1E' },
    { icon: 'gauge-high', name: 'Semrush', color: '#61DAFB' },
    { icon: 'table', name: 'Looker Studio', color: '#007396' },
    { icon: 'badge-check', name: 'E-E-A-T', color: '#8b38a4' },
    { icon: 'triangle-exclamation', name: 'YMYL', color: '#F05032' },
  ],
};

export const projects = [
  {
    title: 'ACE Renewtech',
    url: 'https://acerenewtech.com/',
    meta: 'Solar EPC · Multi-region SEO',
    tech: ['Technical SEO', 'Keyword mapping', 'Schema markup'],
    desc: 'Six service lines sold from one Chennai office across multiple Indian states and six overseas markets. Built service pages for EPC, BESS, IPP, biogas, hydrogen and O&M, plus project pages carrying MW capacity specs.',
    metrics: [
      { label: 'Service pages', value: '6' },
      { label: 'Project pages', value: '6' },
      { label: 'FAQ queries', value: '5' },
    ],
  },
  {
    title: 'Nagman Instruments',
    url: 'https://nagman.com/',
    meta: 'Calibration instruments · B2B SEO',
    tech: ['Technical SEO', 'Information architecture', 'Schema markup'],
    desc: 'Sixteen product families with model-level precision specs, exported to more than 100 countries. Rebuilt the category and model page hierarchy with spec-led content, dealer and downloads pages.',
    metrics: [
      { label: 'Product categories', value: '16' },
      { label: 'Model pages', value: '50+' },
      { label: 'Export markets', value: '100+' },
    ],
  },
  {
    title: 'Gandhimathi Constructions',
    url: 'https://gandhimathi.com/',
    meta: 'Residential construction · Local SEO',
    tech: ['Local SEO', 'Content strategy', 'Schema markup'],
    desc: 'Homebuyers search by locality and price band, not by developer name. Built a page per block carrying sq.ft, BHK type and price band, with location-intent guides for Perungalathur.',
    metrics: [
      { label: 'Project pages', value: '9' },
      { label: 'Location guides', value: '6' },
      { label: 'Price bands', value: '6' },
    ],
  },
  {
    title: 'Ponjesly Hospitals',
    url: 'https://ponjeslyhospital.in/',
    meta: 'Super speciality hospital · E-E-A-T',
    tech: ['YMYL', 'E-E-A-T', 'Local SEO'],
    desc: 'Patients search by symptom and emergency, not by the twenty department names the hospital uses internally. Delivered speciality and centre-of-excellence pages with individual doctor profiles.',
    metrics: [
      { label: 'Speciality pages', value: '20' },
      { label: 'Centre pages', value: '17' },
      { label: 'Doctor profiles', value: '60+' },
    ],
  },
  {
    title: 'Sai Marriage Catering',
    url: 'https://saimarriagecatering.com/',
    meta: 'Wedding catering · Local SEO',
    tech: ['Local SEO', 'Content strategy', 'Conversion'],
    desc: 'Wedding demand is seasonal and hyper-local, decided by menu and budget. Built a service page per occasion, a quote form segmented by event type and date, and a corporate enquiry path.',
    metrics: [
      { label: 'Service pages', value: '4' },
      { label: 'Event types', value: '6' },
      { label: 'Corporate clients', value: '7' },
    ],
  },
];

export const navLinks = [
  { label: 'home', href: '#home' },
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
  { label: 'contacts', href: '#contact' },
];

export const footer = {
  year: 2026,
  credit: 'Designed & Built by Harish P',
};
