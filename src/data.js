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

export const resume = {
  url: '/Harish-P-Resume.pdf',
  fileName: 'Harish-P-Resume.pdf',
};

export const quote = {
  text: 'Building measurable search visibility through SEO, AEO, and GEO.',
  author: 'Harish P',
};

export const about = {
  heading: 'About-me',
  kicker: 'profile',
  subheading: 'Behind the Search Strategy',
  paragraphs: [
    "I'm Harish P, a results-driven SEO Analyst with 2 years of experience in improving website visibility, organic traffic and search performance.",
    'Currently working at Webdoux Pvt. Ltd., I specialize in developing data-driven SEO strategies, technical optimization and search performance analysis.',
    'My expertise extends across traditional SEO and emerging AI-powered search optimization, including Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO).',
    'I focus on identifying search opportunities, improving website performance and building sustainable organic growth through strategic optimization.',
  ],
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

/* SEO expertise, grouped into the areas the portfolio presents as cards. */
export const skills = {
  groups: [
    {
      icon: 'bullseye',
      title: 'SEO Strategy',
      blurb: 'Planning, visibility and authority',
      items: [
        'SEO Strategy',
        'On-Page SEO',
        'Off-Page SEO',
        'Local SEO',
        'Link Building',
        'Backlink Analysis',
      ],
    },
    {
      icon: 'gears',
      title: 'Technical SEO',
      blurb: 'Crawl, index and performance',
      items: [
        'Website Audits',
        'Crawlability & Indexation',
        'XML Sitemaps',
        'Robots.txt',
        'Canonical Tags',
        'Schema Markup',
        'Core Web Vitals',
        'Page Speed Optimization',
      ],
    },
    {
      icon: 'magnifying-glass',
      title: 'Content & Research',
      blurb: 'Research, structure and optimisation',
      items: [
        'Keyword Research',
        'Competitor Analysis',
        'Content Gap Analysis',
        'Meta Tags Optimization',
        'Content Optimization',
        'Featured Snippets',
        'Blog Automation',
      ],
    },
    {
      icon: 'robot',
      title: 'AI Search Optimization',
      blurb: 'Visibility across AI-powered search',
      items: [
        'Answer Engine Optimization (AEO)',
        'Generative Engine Optimization (GEO)',
        'Google AI Overviews Optimization',
        'ChatGPT',
        'Perplexity',
      ],
    },
  ],
};

/* Tools are a separate section from the skills above, presented as two
   horizontally scrolling logo rails. */
export const tools = {
  google: [
    { name: 'Google Search Console', logo: '/icons/googlesearchconsole.svg' },
    { name: 'Google Analytics', logo: '/icons/googleanalytics.svg' },
    { name: 'Google Tag Manager', logo: '/icons/tools/google-tag-manager.png' },
    { name: 'Google Keyword Planner', logo: '/icons/tools/google-keyword-planner.svg' },
    { name: 'Google Business Profile', logo: '/icons/tools/google-business-profile.png' },
  ],
  seo: [
    { name: 'Screaming Frog', logo: '/icons/tools/screaming-frog-transparent.png' },
    { name: 'Semrush', logo: '/icons/semrush.svg' },
    { name: 'Ubersuggest', logo: '/icons/tools/ubersuggest-dark.svg' },
    { name: 'Labrika', logo: '/icons/tools/labrika-transparent.png' },
    { name: 'Localo', logo: '/icons/tools/localo.webp' },
    { name: 'WordPress', logo: '/icons/wordpress.svg' },
    { name: 'SE Ranking', logo: '/icons/tools/se-ranking-dark.svg' },
    { name: 'Microsoft Clarity', logo: '/icons/tools/microsoft-clarity.png' },
  ],
};

export const projects = [
  {
    slug: 'ace-renewtech',
    cardImage: '/projects/ace-renewtech.png',
    title: 'ACE Renewtech',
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
    slug: 'nagman-instruments',
    cardImage: '/projects/nagman-instruments.jpg',
    title: 'Nagman Instruments',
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
    slug: 'gandhimathi-constructions',
    cardImage: '/projects/gandhimathi-constructions.jpg',
    title: 'Gandhimathi Constructions',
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
    slug: 'ponjesly-hospitals',
    cardImage: '/projects/ponjesly-hospitals.jpg',
    title: 'Ponjesly Hospitals',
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
    slug: 'sai-marriage-catering',
    cardImage: '/projects/sai-marriage-catering.jpg',
    title: 'Sai Marriage Catering',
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

/* SEO Automation projects displayed in the dedicated section below Projects.
   Add additional objects to this array as you share each project. */
export const automationProjects = [
  {
    slug: 'seo-newsroom',
    icon: 'newspaper',
    category: 'Automated SEO Media & Audit Platform',
    status: 'Live',
    title: 'SEO Newsroom',
    domain: 'seonewsroom.in',
    image: '/projects/seonewsroom-home.jpg',
    desc: 'Automated daily SEO news and Google Algorithm Update intelligence platform (English & Tamil), paired with a 10-pillar technical SEO audit engine with PDF/Word export and 36 free browser-based SEO utilities.',
    steps: [
      'Algorithm & News Feed',
      'Automated Content & AEO/GEO',
      'JSON-LD & Sitemap Sync',
      'Vercel Edge Publish',
    ],
    apis: [
      '/api/tools/audit',
      '/api/search',
      '/api/subscribe',
      '/api/media/[id]',
    ],
    metrics: [
      { label: 'Free SEO Tools', value: '36' },
      { label: 'Indexed URLs', value: '217+' },
      { label: 'Audit Pillars', value: '10' },
    ],
    tags: [
      'Next.js App Router',
      'React',
      'Tailwind CSS',
      'Vercel',
      'JSON-LD Schema',
      'Blog Automation',
    ],
    link: 'https://seonewsroom.in/',
    linkLabel: 'Visit Live Site',
  },
];

/* `logo` is optional: drop a file at public/logos/<name>.png and set the
   path to show it. Left empty, the card falls back to a numbered marker. */
// Centralized experience start date for the current role (used for auto duration).
export const EXPERIENCE_START_DATE = '2025-07-01';

export function getExperienceDuration(startDate, endDate = new Date()) {
  const start = new Date(startDate);
  const end = endDate instanceof Date ? endDate : new Date(endDate);
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();

  if (end.getDate() < start.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'Year' : 'Years'}`);
  if (months > 0 || parts.length === 0) {
    parts.push(`${months} ${months === 1 ? 'Month' : 'Months'}`);
  }
  return parts.join(' ');
}

export const experience = [
  {
    role: 'SEO Analyst',
    org: 'Webdoux',
    logo: '/logos/webdoux.png',
    type: 'Full-time',
    location: 'Chennai, Tamil Nadu, India',
    workMode: 'On-site',
    period: 'Jul 2025 – Present',
    startDate: EXPERIENCE_START_DATE,
    tags: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Local SEO', 'AEO', 'GEO','WordPress SEO'],
  },
  {
    role: 'SEO Analyst',
    org: 'Earthy Origins',
    logo: '/logos/earthyorigins_logo.jpeg',
    type: 'Internship',
    location: 'Tiruchengodu, Tamil Nadu, India',
    workMode: 'On-site',
    period: 'Jan 2025 – Jul 2025',
    duration: '7 mos',
    tags: [],
  },
];

export const education = [
  {
    degree: 'Bachelor of Engineering (BE)',
    field: 'Computer Science and Engineering',
    org: 'KSR College of Engineering',
    logo: '/logos/images.jpeg',
    period: 'Sep 2021 – May 2025',
    duration: '4 yrs',
    score: 'CGPA 8.1',
  },
];

export const navLinks = [
  { label: 'home', href: '#home' },
  { label: 'about', href: '#about' },
  { label: 'experience', href: '#experience' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
  { label: 'automation', href: '#seo-automation' },
  { label: 'contacts', href: '#contact' },
];

export const footer = {
  year: 2026,
  credit: 'Designed & Built by Harish P',
};

/* ------------------------------------------------------------------
   SEO report screenshots, extracted from the shared Google Doc.
   The doc holds 5 report blocks (one per client tab). All five
   mappings below were confirmed by Harish on 2026-09-30 - do not
   "fix" them without re-checking with him first.
   To re-assign a project to a different report, just change its
   number below. Nothing else needs editing.
   Extracted 2026-09-30. 53 images, 4.7 MB, loaded per-modal only.
   ------------------------------------------------------------------ */
export const REPORT_BLOCK = {
  'ace-renewtech': 2,
  'nagman-instruments': 1,
  'gandhimathi-constructions': 3,
  'ponjesly-hospitals': 5,
  'sai-marriage-catering': 4,
};

const img = (src, w, h) => ({ src, w, h });

export const reportBlocks = {
  1: [
    {
      heading: 'Domain Overview',
      images: [
        img('/reports/block-1/01-overview.png', 1078, 395),
      ],
    },
    {
      heading: 'Keywords positions',
      images: [
        img('/reports/block-1/02-keywords-positions.png', 502, 460),
        img('/reports/block-1/03-keywords-positions.png', 1351, 539),
        img('/reports/block-1/04-keywords-positions.png', 1322, 574),
      ],
    },
    {
      heading: 'AI Overview Performance',
      images: [
        img('/reports/block-1/05-ai-overview-performance.png', 1348, 469),
      ],
    },
    {
      heading: 'AI Overview and Feature Snippets',
      images: [
        img('/reports/block-1/06-ai-overview-and-feature-snippets.png', 951, 614),
        img('/reports/block-1/07-ai-overview-and-feature-snippets.png', 862, 530),
        img('/reports/block-1/08-ai-overview-and-feature-snippets.png', 1086, 526),
        img('/reports/block-1/09-ai-overview-and-feature-snippets.png', 893, 396),
      ],
    },
    {
      heading: 'GEO Performance',
      images: [
        img('/reports/block-1/10-geo-performance.png', 1090, 522),
      ],
    },
    {
      heading: '2. calibration test bench',
      images: [
        img('/reports/block-1/11-2-calibration-test-bench.png', 862, 440),
        img('/reports/block-1/12-2-calibration-test-bench.png', 862, 432),
        img('/reports/block-1/13-2-calibration-test-bench.png', 862, 385),
      ],
    },
  ],
  2: [
    {
      heading: 'Domain Overview',
      images: [
        img('/reports/block-2/01-domain-overview.png', 1071, 425),
        img('/reports/block-2/02-domain-overview.png', 485, 318),
      ],
    },
    {
      heading: 'Search console performance',
      images: [
        img('/reports/block-2/03-search-console-performance.png', 1356, 466),
      ],
    },
    {
      heading: 'Google Analytics Performance-Organic Results',
      images: [
        img('/reports/block-2/04-google-analytics-performance-organic-results.png', 1285, 581),
      ],
    },
    {
      heading: 'AI Overview Performance',
      images: [
        img('/reports/block-2/05-ai-overview-performance.png', 1350, 528),
      ],
    },
    {
      heading: 'AI Overview and Feature Snippets',
      images: [
        img('/reports/block-2/06-ai-overview-and-feature-snippets.png', 917, 583),
        img('/reports/block-2/07-ai-overview-and-feature-snippets.png', 910, 648),
        img('/reports/block-2/08-ai-overview-and-feature-snippets.png', 950, 619),
        img('/reports/block-2/09-ai-overview-and-feature-snippets.jpg', 615, 280),
        img('/reports/block-2/10-ai-overview-and-feature-snippets.jpg', 559, 430),
        img('/reports/block-2/11-ai-overview-and-feature-snippets.jpg', 606, 406),
      ],
    },
  ],
  3: [
    {
      heading: 'Domain Overview',
      images: [
        img('/reports/block-3/01-domain-overview.png', 1290, 420),
      ],
    },
    {
      heading: 'Keywords positions',
      images: [
        img('/reports/block-3/02-keywords-positions.png', 450, 337),
      ],
    },
    {
      heading: 'Search console performance',
      images: [
        img('/reports/block-3/03-search-console-performance.png', 1353, 462),
      ],
    },
    {
      heading: 'Google Analytics Performance-Organic Results',
      images: [
        img('/reports/block-3/04-google-analytics-performance-organic-results.png', 1317, 607),
      ],
    },
    {
      heading: 'AI Overview Performance',
      images: [
        img('/reports/block-3/05-ai-overview-performance.png', 1295, 563),
      ],
    },
    {
      heading: 'AI Overview and Feature Snippets',
      images: [
        img('/reports/block-3/06-ai-overview-and-feature-snippets.jpg', 908, 456),
        img('/reports/block-3/07-ai-overview-and-feature-snippets.jpg', 1101, 525),
        img('/reports/block-3/08-ai-overview-and-feature-snippets.png', 902, 403),
        img('/reports/block-3/09-ai-overview-and-feature-snippets.png', 893, 452),
        img('/reports/block-3/10-ai-overview-and-feature-snippets.png', 971, 406),
      ],
    },
  ],
  4: [
    {
      heading: 'Domain Overview',
      images: [
        img('/reports/block-4/01-domain-overview.png', 1074, 392),
      ],
    },
    {
      heading: 'Keywords positions',
      images: [
        img('/reports/block-4/02-keywords-positions.png', 489, 404),
      ],
    },
    {
      heading: 'Search console performance',
      images: [
        img('/reports/block-4/03-search-console-performance.png', 1366, 532),
      ],
    },
    {
      heading: 'Google Analytics Performance-Organic Results',
      images: [
        img('/reports/block-4/04-google-analytics-performance-organic-results.png', 1270, 614),
      ],
    },
    {
      heading: 'AI Overview Performance',
      images: [
        img('/reports/block-4/05-ai-overview-performance.png', 1359, 543),
      ],
    },
    {
      heading: 'AI Overview and Feature Snippets',
      images: [
        img('/reports/block-4/06-ai-overview-and-feature-snippets.jpg', 1147, 604),
        img('/reports/block-4/07-ai-overview-and-feature-snippets.jpg', 960, 480),
        img('/reports/block-4/08-ai-overview-and-feature-snippets.jpg', 864, 477),
      ],
    },
    {
      heading: 'GEO performance',
      images: [
        img('/reports/block-4/09-geo-performance.png', 1030, 689),
        img('/reports/block-4/10-geo-performance.png', 1044, 465),
      ],
    },
  ],
  5: [
    {
      heading: 'Domain Overview',
      images: [
        img('/reports/block-5/01-domain-overview.png', 1076, 438),
      ],
    },
    {
      heading: 'Keywords positions',
      images: [
        img('/reports/block-5/02-keywords-positions.png', 388, 453),
      ],
    },
    {
      heading: 'Search console performance',
      images: [
        img('/reports/block-5/03-search-console-performance.png', 1354, 466),
      ],
    },
    {
      heading: 'Google Analytics Performance-Organic Results',
      images: [
        img('/reports/block-5/04-google-analytics-performance-organic-results.png', 1298, 645),
      ],
    },
    {
      heading: 'AI Overview Performance',
      images: [
        img('/reports/block-5/05-ai-overview-performance.png', 1359, 530),
      ],
    },
    {
      heading: 'AI Overview and Feature Snippets',
      images: [
        img('/reports/block-5/06-ai-overview-and-feature-snippets.png', 902, 530),
        img('/reports/block-5/07-ai-overview-and-feature-snippets.png', 908, 552),
        img('/reports/block-5/08-ai-overview-and-feature-snippets.png', 900, 637),
        img('/reports/block-5/09-ai-overview-and-feature-snippets.png', 896, 560),
      ],
    },
  ],
};

export const getReport = (project) =>
  REPORT_BLOCK[project.slug] !== undefined
    ? reportBlocks[REPORT_BLOCK[project.slug]]
    : null;
