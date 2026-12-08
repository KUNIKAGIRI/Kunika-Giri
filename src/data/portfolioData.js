export const LAYOUT_SETTINGS = {
  heroAlign: 'split',
  sectionHeaderAlign: 'left',
  experienceAlign: 'alternating',
  projectsAlign: 'left',
};

export const PROFILE = {
  name: 'Kunika Giri',
  initials: 'KG',
  avatar: '',
  title: 'Python Full Stack Developer',
  subtitle: 'Enterprise Odoo ERP & Scalable Web Applications',
  coreStatement:
    'I am a Python Full Stack Developer who can build real-world applications and customize enterprise ERP solutions.',
  heroIntro:
    'Specializing in Python, Odoo ERP & ORM, React.js, Django, PostgreSQL, and Docker. I design clean full-stack web architectures, payment gateway integrations, and custom POS & eCommerce workflows for modern businesses.',
  location: 'NIT Faridabad, Haryana 121005',
  phone: '+91 9625687544',
  email: 'csekunikagiri@gmail.com',
  web3formsKey: '',
  contactEndpoint: '',
  linkedin: 'https://www.linkedin.com/in/kunika-giri-69505025b/',
  github: 'https://github.com/KUNIKAGIRI',
  resumeUrl: '/Kunika_Giri_Resume.pdf',
  resumeFileName: 'Kunika_Giri_Resume.pdf',
  availability: 'Python Full Stack Developer @ Weblytic Labs',
  floatingSkills: [
    { id: 'fs-python', label: 'Python & Django', faIcon: 'fa-brands fa-python', x: 64, y: 1 },
    { id: 'fs-odoo', label: 'Odoo ERP & ORM', faIcon: 'fa-solid fa-layer-group', x: 2, y: 2 },
    { id: 'fs-react', label: 'React.js', faIcon: 'fa-brands fa-react', x: 82, y: 38 },
    { id: 'fs-pg', label: 'PostgreSQL', faIcon: 'fa-solid fa-database', x: -2, y: 66 },
    { id: 'fs-docker', label: 'Docker', faIcon: 'fa-brands fa-docker', x: 8, y: 93 },
    { id: 'fs-js', label: 'JavaScript & REST', faIcon: 'fa-brands fa-js', x: 58, y: 93 },
  ],
};

export const ABOUT_DATA = {
  summary:
    'I am a B.Tech Computer Science Engineering student (2022–2026) at Rawal Institute of Engineering & Technology and a Python Full Stack Developer at Weblytic Labs Pvt Ltd. My work bridges modern frontend engineering with deep enterprise backend customization—turning complex business requirements into reliable, maintainable software.',
  pillars: [
    {
      label: 'Education Foundation',
      title: 'B.Tech in Computer Science Engineering',
      detail:
        'Building strong fundamentals in Data Structures & Algorithms, OOP, DBMS & SQL, and software architecture (Aug 2022 – 2026).',
    },
    {
      label: 'Industry Experience',
      title: 'Enterprise ERP & Full-Stack Delivery',
      detail:
        'Hands-on production experience customizing Odoo ERP, POS, and eCommerce modules, designing PostgreSQL schemas, building React.js interfaces, and containerizing deployments with Docker.',
    },
    {
      label: 'Career Goals',
      title: 'Scalable Systems & ERP Architecture',
      detail:
        'Aiming to architect high-impact full-stack web platforms and enterprise ERP ecosystems using Python, Django, Odoo, React.js, and cloud-ready PostgreSQL infrastructure.',
    },
  ],
  highlights: [
    { value: '5+', label: 'Production & Academic Projects' },
    { value: 'Odoo + React', label: 'ERP & Full-Stack Synergy' },
    { value: 'PostgreSQL', label: 'Schema & Query Optimization' },
    { value: 'Docker', label: 'Containerized Environments' },
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'backend',
    category: 'Backend & ERP',
    faIcon: 'fa-solid fa-server',
    description: 'Enterprise business logic, ORM customization, and API integrations',
    skills: ['Python', 'Odoo ERP', 'Odoo ORM', 'Odoo POS', 'Django', 'Java', 'REST APIs'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    faIcon: 'fa-solid fa-code',
    description: 'Responsive, accessible user interfaces and dynamic ERP views',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'XML'],
  },
  {
    id: 'databases',
    category: 'Databases',
    faIcon: 'fa-solid fa-database',
    description: 'Relational data modeling, indexing, and query optimization',
    skills: ['PostgreSQL', 'MySQL', 'ORM'],
  },
  {
    id: 'tools',
    category: 'Tools & Platforms',
    faIcon: 'fa-solid fa-wrench',
    description: 'Containerization, version control, build tooling, and payment APIs',
    skills: ['Docker', 'Git', 'GitHub', 'VS Code', 'JDBC', 'Maven', 'PayPal API'],
  },
  {
    id: 'core',
    category: 'Core Concepts',
    faIcon: 'fa-solid fa-microchip',
    description: 'Computer science fundamentals for clean, scalable engineering',
    skills: ['OOPs', 'DOM Manipulation', 'DBMS & SQL', 'DSA'],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'weblytic-labs',
    company: 'Weblytic Labs Pvt Ltd',
    role: 'Python Full Stack Developer',
    period: 'Dec 2025 – Present',
    type: 'Full-Time',
    location: 'On-site / Hybrid',
    image: '/experience/weblytic-erp.svg',
    responsibilities: [
      'Developed and customized Odoo ERP modules using Python, XML, and the Odoo ORM to automate business workflows.',
      'Designed and optimized PostgreSQL database schemas and queries to support scalable module functionality.',
      'Built responsive front-end interfaces with ReactJS, integrated with Odoo back-end APIs for seamless data flow.',
      'Containerized development and deployment environments using Docker to ensure consistency across systems.',
      'Collaborated with cross-functional teams to gather requirements, debug issues, and deliver client-ready ERP solutions.',
    ],
    technologies: ['Python', 'Odoo ORM', 'XML', 'React.js', 'PostgreSQL', 'Docker', 'REST APIs'],
  },
  {
    id: 'codsoft',
    company: 'CodSoft',
    role: 'Web Developer Intern',
    period: 'Jul 2024',
    type: 'Internship',
    location: 'Remote',
    image: '/experience/codsoft-web.svg',
    responsibilities: [
      'Developed responsive web pages including a portfolio, landing page, and calculator using HTML5, CSS3, and JavaScript.',
      'Collaborated with senior developers to review code, debug issues, and follow structured development practices.',
      'Gained practical exposure to real-world project timelines, task prioritization, and remote team workflows.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation', 'Git'],
  },
];

export const EDUCATION_LIST = [
  {
    id: 'btech',
    degree: 'B.Tech, Computer Science Engineering',
    institution: 'Rawal Institute of Engineering & Technology',
    period: 'Aug 2022 – 2026',
    status: 'Pursuing',
    focus: 'Core coursework in Data Structures & Algorithms, DBMS, Operating Systems, OOPs, and Web Engineering.',
  },
  {
    id: '12th',
    degree: 'Senior Secondary (12th)',
    institution: 'Rawal International School',
    period: 'Mar 2019 – 2020',
    status: 'Completed',
    focus: 'Higher secondary education with strong analytical and quantitative foundation.',
  },
  {
    id: '10th',
    degree: 'Secondary School (10th)',
    institution: 'Swami Dharmanand Sr Sec School',
    period: 'Mar 2017 – 2018',
    status: 'Completed',
    focus: 'Secondary school foundation in mathematics, science, and computing.',
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 'custom-product-field',
    title: 'Custom Product Field',
    category: 'Odoo ERP',
    tagline: 'Dynamic Odoo eCommerce custom attribute configurator synced end-to-end.',
    description:
      'Built an Odoo eCommerce module enabling custom product fields (Text, Number, Date, Dropdown, Multi-Select, Checkbox, Color, Attachment, Dependent Fields) for personalized customer input on product pages, with data auto-synced to Sales Orders, Delivery Orders, and Invoices.',
    highlights: [
      'Supports 9 dynamic input types including color pickers, file attachments, and conditional dependent fields.',
      'Seamless ORM pipeline syncing customer selections across Sales Orders, Pickings, and Invoices.',
      'PostgreSQL-backed configuration model for high-volume eCommerce catalogs.',
    ],
    technologies: ['Odoo', 'Python', 'XML', 'PostgreSQL'],
    screenshot: '/projects/custom-product-field.svg',
    githubUrl: 'https://github.com/KUNIKAGIRI',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'paypal-payment-gateway',
    title: 'PayPal Payment Gateway with Refund',
    category: 'Odoo ERP',
    tagline: 'Cross-border Odoo–PayPal payment links and automated refund tracking.',
    description:
      'Developed an Odoo-PayPal integration enabling secure payment link generation from quotations/invoices, multi-currency and cross-border transaction support, and backend tracking of payments and refunds via the Odoo and PayPal sandbox dashboards.',
    highlights: [
      'One-click secure payment link generation directly from Odoo Quotations & Customer Invoices.',
      'Multi-currency and cross-border payment verification with webhook/API state sync.',
      'End-to-end refund reconciliation across Odoo accounting and PayPal sandbox dashboards.',
    ],
    technologies: ['Odoo', 'Python', 'PayPal API', 'REST APIs'],
    screenshot: '/projects/paypal-gateway.svg',
    githubUrl: 'https://github.com/KUNIKAGIRI',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'pos-payment-restriction',
    title: 'POS Payment Method Restriction',
    category: 'Odoo POS',
    tagline: 'Granular Point of Sale checkout control for multi-store retail.',
    description:
      'Built a POS module to restrict payment method visibility by customer, country, shop, cashier, product, calendar, and order amount, improving checkout control and preventing unauthorized payment usage for retail and multi-store businesses.',
    highlights: [
      '7-dimensional rule evaluation: customer, country, store, cashier, product, schedule, and order total.',
      'Real-time POS terminal filtering prevents unauthorized tender selection at checkout.',
      'Designed for multi-branch retail chains requiring strict compliance rules.',
    ],
    technologies: ['Odoo POS', 'Python', 'XML', 'JavaScript'],
    screenshot: '/projects/pos-restriction.svg',
    githubUrl: 'https://github.com/KUNIKAGIRI',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'pos-affiliate',
    title: 'POS Affiliate',
    category: 'Odoo POS',
    tagline: 'In-store affiliate attribution & commission management inside Odoo POS.',
    description:
      'Developed an Odoo POS affiliate tracking module to manage affiliate-linked sales and commissions within the Point of Sale workflow.',
    highlights: [
      'Links POS receipts and customer orders directly to affiliate partner profiles.',
      'Automates commission calculation and reporting inside the Odoo backend.',
      'Streamlines retail partner incentive tracking without leaving the POS screen.',
    ],
    technologies: ['Odoo POS', 'Python', 'XML', 'PostgreSQL'],
    screenshot: '/projects/pos-affiliate.svg',
    githubUrl: 'https://github.com/KUNIKAGIRI',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'roadbuddy',
    title: 'RoadBuddy — Roadside & EV Assistance',
    category: 'Full Stack',
    tagline: 'Python Flask + MySQL platform for mechanic dispatch & EV charger lookup.',
    description:
      'Built a full-stack Python Flask web application with MySQL persistence to connect drivers with nearby mechanics and EV charging stations using Haversine distance matching, OTP email verification, QR codes, and live booking updates.',
    highlights: [
      'REST endpoints for EV charging station lookup (/api/ev_stations) and instant booking (/api/book_now).',
      'Email OTP verification via Python smtplib plus role-based User and Mechanic profiles.',
      'MySQL database integration, QR code generation, and live mechanic location tracking.',
    ],
    technologies: ['Python', 'Flask', 'MySQL', 'REST APIs', 'HTML5', 'CSS3', 'JavaScript'],
    screenshot: '/projects/roadbuddy.svg',
    githubUrl: 'https://github.com/KUNIKAGIRI/roadbuddy',
    liveUrl: '',
    featured: true,
  },
  {
    id: 'bank-management-system',
    title: 'Bank Management System',
    category: 'Desktop / Java',
    tagline: 'Transactional desktop banking suite powered by Java Swing & MySQL.',
    description:
      'Developed a desktop application to manage customer accounts and banking transactions, including account creation, balance inquiry, deposit, and withdrawal, with MySQL for secure data storage.',
    highlights: [
      'Structured GUI workflows built with Java AWT & Swing for fast teller operations.',
      'Transactional persistence using JDBC and normalized MySQL tables.',
      'Enforces balance validation and clean account lifecycle operations.',
    ],
    technologies: ['Java', 'AWT', 'Swing', 'MySQL', 'JDBC'],
    screenshot: '/projects/bank-management.svg',
    githubUrl: 'https://github.com/KUNIKAGIRI/bank-management-system',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'new-portfolio-ui',
    title: 'Interactive Web Portfolio (V1)',
    category: 'Full Stack',
    tagline: 'Responsive personal portfolio crafted with HTML5, CSS3 & JavaScript.',
    description:
      'Designed and built an earlier interactive personal portfolio featuring responsive multi-section layout, CSS animations, and JavaScript DOM interactions, complete with walkthrough demo video.',
    highlights: [
      'Responsive single-page design using semantic HTML5 and modern CSS3.',
      'Interactive JavaScript navigation and UI state transitions.',
      'Includes recorded video walkthrough of the live interface.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    screenshot: '/projects/new-portfolio-ui.svg',
    videos: ['https://github.com/KUNIKAGIRI/New_Portfolio/raw/main/New_portfolio_demovideo%20(1)%20(1).mp4'],
    githubUrl: 'https://github.com/KUNIKAGIRI/New_Portfolio',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'codsoft-landing-page',
    title: 'CodSoft Responsive Landing Page',
    category: 'Full Stack',
    tagline: 'Modern responsive marketing landing page built during CodSoft internship.',
    description:
      'Created a clean, responsive product landing page during the CodSoft Web Development internship using HTML5, CSS3, and JavaScript, complete with structured layout sections and demo video.',
    highlights: [
      'Responsive hero, feature cards, and call-to-action sections.',
      'Clean CSS styling and interactive JavaScript behaviors.',
      'Includes recorded demo video walkthrough.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    screenshot: '/projects/codsoft-landing.svg',
    videos: ['https://github.com/KUNIKAGIRI/CODSOFT-LANDING-PAGE/raw/main/Landing%20page%20demo%20video.mp4'],
    githubUrl: 'https://github.com/KUNIKAGIRI/CODSOFT-LANDING-PAGE',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'simple-calculator',
    title: 'Responsive Web Calculator',
    category: 'Full Stack',
    tagline: 'Clean interactive calculator built with HTML5, CSS3 & JavaScript.',
    description:
      'Built an interactive arithmetic calculator web utility during the CodSoft internship featuring responsive button grid, clear/delete actions, and instant expression evaluation.',
    highlights: [
      'Clean calculator keypad layout with responsive CSS Grid.',
      'Supports chained arithmetic operations and instant reset.',
      'Includes recorded demo video walkthrough.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    screenshot: '/projects/simple-calculator.svg',
    videos: ['https://github.com/KUNIKAGIRI/simple-calculator/raw/main/Calculator%20demo%20video.mp4'],
    githubUrl: 'https://github.com/KUNIKAGIRI/simple-calculator',
    liveUrl: '',
    featured: false,
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors Game',
    category: 'Full Stack',
    tagline: 'Interactive browser game with avatars, sound effects & live scoreboard.',
    description:
      'Developed an interactive Rock-Paper-Scissors browser game using HTML5, CSS3, and JavaScript featuring player avatar selection, background audio effects, randomized CPU turns, and live score tracking.',
    highlights: [
      'Player avatar selection and interactive turn-based game loop.',
      'Custom CSS animations, sound effects, and live win/loss scoreboard.',
      'Includes recorded gameplay demo video.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    screenshot: '/projects/rock-paper-scissors.svg',
    videos: ['https://github.com/KUNIKAGIRI/rock-paper-scissors/raw/main/RPS%20demo%20video%20-%20Made%20with%20Clipchamp.mp4'],
    githubUrl: 'https://github.com/KUNIKAGIRI/rock-paper-scissors',
    liveUrl: '',
    featured: false,
  },
];

export const INITIAL_CERTIFICATIONS = [
  {
    id: 'be10x-ai-tools-2026',
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10X',
    date: 'Dec 2026',
    credentialId: 'be10X Verified',
    credentialUrl: '/certificates/be10x-ai-tools.jpg',
    skills: ['AI Tools', 'Claude', 'Data Analysis', 'AI Debugging'],
    summary:
      'Completed hands-on AI Tools & Claude Workshop covering rapid presentation workflows, AI data analysis, and AI-assisted coding & debugging.',
    image: '/certificates/be10x-ai-tools.jpg',
  },
  {
    id: 'nptel-natural-resources-2025',
    title: 'Natural Resources Management (Elite)',
    issuer: 'NPTEL · IIT Guwahati (SWAYAM)',
    date: 'Jul – Oct 2025',
    credentialId: 'NPTEL25AG26S1065400713',
    credentialUrl: '/certificates/nptel-natural-resources.pdf',
    skills: ['12-Week Course', '67% Score', 'Elite Certification'],
    summary:
      'Completed 12-week MoE-funded NPTEL certification from IIT Guwahati with an Elite consolidated score of 67% (Assignments: 22.44/25, Exam: 45/75).',
    image: '/certificates/nptel-natural-resources.jpg',
  },
  {
    id: 'codsoft-internship-cert',
    title: 'Web Development Virtual Internship',
    issuer: 'CodSoft (ISO 9001:2015 · MSME)',
    date: 'Jul – Aug 2024',
    credentialId: 'C.ID: 063240e',
    credentialUrl: '/certificates/codsoft-internship.jpg',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    summary:
      'Completed 4-week virtual internship program in Web Development at CodSoft (01/07/2024 – 31/07/2024), delivering responsive front-end tasks and projects.',
    image: '/certificates/codsoft-internship.jpg',
  },
  {
    id: 'nptel-public-speaking-2024',
    title: 'Public Speaking',
    issuer: 'NPTEL · IIT Roorkee (SWAYAM)',
    date: 'Jul – Oct 2024',
    credentialId: 'NPTEL24HS143S850401703',
    credentialUrl: '/certificates/nptel-public-speaking.pdf',
    skills: ['12-Week Course', '58% Score', 'Communication'],
    summary:
      'Completed 12-week NPTEL certification in Public Speaking from IIT Roorkee with a consolidated score of 58% (Assignments: 22.25/25, Exam: 35.25/75).',
    image: '/certificates/nptel-public-speaking.jpg',
  },
  {
    id: 'nptel-soft-skills-2023',
    title: 'Soft Skills',
    issuer: 'NPTEL · IIT Roorkee (SWAYAM)',
    date: 'Jul – Oct 2023',
    credentialId: 'NPTEL23HS145S735500196',
    credentialUrl: '/certificates/nptel-soft-skills.pdf',
    skills: ['12-Week Course', '54% Score', 'Team Communication'],
    summary:
      'Completed 12-week NPTEL certification in Soft Skills from IIT Roorkee with a consolidated score of 54% (Assignments: 22.25/25, Exam: 31.5/75).',
    image: '/certificates/nptel-soft-skills.jpg',
  },
  {
    id: 'nptel-training-dev-2023',
    title: 'Training and Development (Elite)',
    issuer: 'NPTEL · IIT Kharagpur (SWAYAM)',
    date: 'Jan – Apr 2023',
    credentialId: 'NPTEL23HS18S53550310',
    credentialUrl: '/certificates/nptel-training-development.jpg',
    skills: ['12-Week Course', '78% Score', 'Elite + Silver'],
    summary:
      'Completed 12-week NPTEL certification from IIT Kharagpur with an Elite Silver score of 78% (Assignments: 25/25, Exam: 52.5/75).',
    image: '/certificates/nptel-training-development.jpg',
  },
];
