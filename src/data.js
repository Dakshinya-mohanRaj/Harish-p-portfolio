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
  heading: 'About-me',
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
  processTitle: 'seo_process',
  process: [
    { step: '01', title: 'Technical audit', detail: 'crawl, indexation, CWV, schema' },
    { step: '02', title: 'Keyword research', detail: 'intent, volume, SERP mapping' },
    { step: '03', title: 'On-page optimisation', detail: 'titles, meta, internal links' },
    { step: '04', title: 'Content strategy', detail: 'briefs, topical clusters, E-E-A-T' },
    { step: '05', title: 'Performance tracking', detail: 'GSC, GA4, rank & traffic review' },
  ],
  toolsTitle: 'stack',
  tools: ['GSC', 'GA4', 'Semrush', 'Looker Studio', 'WordPress'],
  focusTitle: 'focus',
  focus: ['SEO', 'AEO', 'GEO'],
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

/* One source of truth for every skill. row1/row2 feed the marquee and the
   groups feed the category cards, so a skill is defined once and shows up in
   both places with the same icon and colour. Skills for real tools use their
   official logo from /public/icons; the rest use a solid Font Awesome icon. */
const allSkills = [
  { icon: 'wordpress', logo: 'wordpress', name: 'WordPress SEO', color: '#21759B' },
  { icon: 'sitemap', name: 'Technical SEO', color: '#3ECF8E' },
  { icon: 'magnifying-glass', name: 'Keyword research', color: '#1572B6' },
  { icon: 'file-lines', name: 'On-page SEO', color: '#E34F26' },
  { icon: 'pen-nib', name: 'Content Strategy', color: '#F24E1E' },
  { icon: 'chart-line', name: 'SEO Analytics', color: '#F05032' },
  { icon: 'googlesearchconsole', logo: 'googlesearchconsole', name: 'Google Search Console', color: '#4285F4' },
  { icon: 'googleanalytics', logo: 'googleanalytics', name: 'GA4', color: '#E37400' },
  { icon: 'semrush', logo: 'semrush', name: 'Semrush', color: '#FF642D' },
  { icon: 'looker', logo: 'looker', name: 'Looker Studio', color: '#4285F4' },
  { icon: 'badge-check', name: 'E-E-A-T', color: '#8b38a4' },
  { icon: 'triangle-exclamation', name: 'YMYL', color: '#F05032' },
];

const skill = (name) => allSkills.find((s) => s.name === name);

export const skills = {
  row1: allSkills.slice(0, 6),
  row2: allSkills.slice(6),
  groups: [
    {
      icon: 'sitemap',
      title: 'seo-practice',
      blurb: 'What I optimise day to day',
      detail: 'Crawl and structure work, keyword mapping and on-page fixes that decide which pages are eligible to rank and for which terms.',
      items: [
        skill('On-page SEO'),
        skill('Technical SEO'),
        skill('Keyword research'),
        skill('Content Strategy'),
      ],
    },
    {
      icon: 'chart-line',
      title: 'measurement',
      blurb: 'How I prove the work moved',
      detail: 'Rankings, clicks and conversions tracked across GA4 and Search Console, reported through Semrush and Looker Studio.',
      items: [
        skill('SEO Analytics'),
        skill('GA4'),
        skill('Google Search Console'),
        skill('Semrush'),
        skill('Looker Studio'),
      ],
    },
    {
      icon: 'badge-check',
      title: 'authority-and-platforms',
      blurb: 'Trust signals and CMS work',
      detail: 'E-E-A-T and YMYL review for trust-sensitive pages, plus day-to-day WordPress SEO on live sites.',
      items: [skill('E-E-A-T'), skill('YMYL'), skill('WordPress SEO')],
    },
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

/* `logo` is optional: drop a file at public/logos/<name>.png and set the
   path to show it. Left empty, the card falls back to a numbered marker. */
export const experience = [
  {
    role: 'SEO Analyst',
    org: 'Webdoux',
    logo: '/logos/webdoux.png',
    type: 'Full-time',
    location: 'Chennai, Tamil Nadu, India',
    workMode: 'On-site',
    period: 'Jul 2025 – Present',
    duration: '1 yr 4 mos',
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

/* Mock SERP in the About panel. The questions are the real process areas
   from about.process phrased as searches, and each answer is that step's
   detail text verbatim. Nothing here is a ranking claim — the panel is a
   stylised illustration of the search features the work targets. */
export const serpFeatures = [
  { q: 'What does a technical SEO audit cover?', a: 'crawl, indexation, CWV, schema' },
  { q: 'How do you research keywords?', a: 'intent, volume, SERP mapping' },
  { q: 'What is on-page optimisation?', a: 'titles, meta, internal links' },
  { q: 'How do you plan topical content?', a: 'briefs, topical clusters, E-E-A-T' },
  { q: 'Which tools track SEO performance?', a: 'GSC, GA4, rank & traffic review' },
];

export const navLinks = [
  { label: 'home', href: '#home' },
  { label: 'about', href: '#about' },
  { label: 'experience', href: '#experience' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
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
