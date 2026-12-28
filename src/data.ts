import type { Job, Link, Project, SmallProject, Testimonial } from './types';

export const email = 'musajawad72@gmail.com';
export const resume = '/Musa_Jawad_Resume.pdf';
export const github = 'https://github.com/MusaJawad';
export const linkedin = 'https://www.linkedin.com/in/musa-jawad/';

export const dayhomeflowLinks: Link[] = [
  { label: 'Open DayhomeFlow', href: 'https://dayhome-flow.vercel.app' },
  { label: 'Read the code', href: 'https://github.com/MusaJawad/Dayhome-Flow' },
];

export const readerLinks: Link[] = [
  { label: 'Try it on the DayhomeFlow homepage', href: 'https://dayhome-flow.vercel.app' },
  { label: 'How it was trained and tested', href: 'https://github.com/MusaJawad/Dayhome-Flow/tree/main/ml/scan' },
];

export const projects: Project[] = [
  {
    title: 'Multiplayer Agar.io clone',
    year: 'Jan to Apr 2025',
    kind: 'Team of five, University of Calgary',
    text: 'Players in different browsers share one game and see each other move. A proxy sends every move to a main server, which copies the game to backups. If the main server goes down, the backups elect a new one.',
    stack: 'Python, Django, WebSockets, Phaser, TypeScript, SQL',
    links: [{ label: 'Read the report', href: '/assets/reports/agario-clone-report.pdf' }],
    image: '/assets/projects/agario-two-players.webp',
    alt: 'Two browser windows side by side showing the same two players in one game',
    width: 1280,
    height: 720,
    video: '/assets/videos/agario-showcase-captioned.mp4',
  },
  {
    title: 'IntelliPK',
    year: '2025 to 2026',
    kind: 'Freelance client',
    text: 'A water filtration company in Pakistan had no website. I worked with the founder to pick Shopify, customized the product and service pages, and launched it. It scores 98 for mobile performance and 100 for SEO on PageSpeed Insights. I maintained it until December 2026.',
    stack: 'Shopify, Liquid, JavaScript, HTML, CSS',
    links: [{ label: 'Visit intellipk.com', href: 'https://intellipk.com' }],
    image: '/assets/projects/intellipk-homepage.webp',
    alt: 'The IntelliPK homepage with a water softener on a teal background',
    width: 1400,
    height: 667,
  },
  {
    title: 'MediScanner',
    year: 'Sep 2023 to Jun 2025',
    kind: 'University capstone, team of five',
    text: 'Medicine labels are hard to read, especially for older people. Take a photo and MediScanner finds the Canadian drug number, looks it up, and shows the dosage, interactions and side effects. We also built a stand that holds the package for the camera. I trained the text reader and wrote the Raspberry Pi code for the cameras and motors. As a team we read the drug number correctly 95.7% of the time over 500+ tests.',
    stack: 'React, Node.js, Firebase, PaddleOCR, Python, Raspberry Pi, Capacitor',
    links: [{ label: 'Read the report', href: '/assets/reports/mediscanner-technical-report.pdf' }],
    image: '/assets/projects/mediscanner-ibuprofen.webp',
    alt: 'MediScanner showing dosage, interactions and side effects for ibuprofen',
    width: 1262,
    height: 1084,
  },
];

export const smallProjects: SmallProject[] = [
  {
    title: 'Job Tracker API',
    text: 'A C# API for keeping track of job applications, with accounts, JWT sign-in and Swagger docs.',
    links: [{ label: 'Code', href: 'https://github.com/MusaJawad/job-tracker-api' }],
  },
  {
    title: 'Airport kiosk',
    text: 'A touchscreen prototype for Calgary’s airport, with maps, flights and directions.',
    links: [{ label: 'Video', href: '/assets/videos/airport-kiosk-demo.mp4' }],
  },
  {
    title: 'Brain tumour segmentation',
    text: 'A U-Net that outlines tumours in MRI scans, built with two classmates. Overall Dice score 0.91, IoU 0.83. The report also shows where it gets them wrong.',
    links: [
      { label: 'Report', href: '/assets/reports/brain-tumor-segmentation-report.pdf' },
      { label: 'Slides', href: '/assets/reports/brain-tumor-segmentation-slides.pdf' },
    ],
  },
  {
    title: 'Cloud ML benchmarks',
    text: 'The same deep learning jobs run on AWS, Azure and Google Colab, then compared.',
    links: [{ label: 'Report', href: '/assets/reports/cloud-ml-performance-report.pdf' }],
  },
  {
    title: 'CookGPT',
    text: 'A recipe generator in React, with its main screens tested in Selenium. Class project.',
    links: [{ label: 'Code', href: 'https://github.com/macaylak/SENG401Project' }],
  },
];

export const jobs: Job[] = [
  {
    role: 'Repair technician',
    organization: 'CaseMogul',
    dates: 'Dec 2026 to now',
    points: [
      'Repair phones, laptops and workstations, from diagnosis to parts, and explain the problem and the fix to customers.',
    ],
  },
  {
    role: 'Freelance software developer',
    organization: 'IntelliPK',
    dates: 'Aug 2025 to Dec 2026',
    points: ['Launched the company’s first website, then handled every update and taught the owner to run it.'],
  },
  {
    role: 'Software developer intern',
    organization: 'Self Justice',
    dates: 'Feb to Jul 2024',
    points: [
      'Built calculators that turn the facts of a legal case into filing deadlines and the forms you need.',
      'Worked in a team of five, tested edge cases with Jest, and finished with 5/5 feedback from the CEO.',
    ],
  },
  {
    role: 'Backend developer intern',
    organization: 'Inwit',
    dates: 'Aug 2023 to Jan 2024',
    points: [
      'Built delivery tracking that updates customers as their shipment moves, in a PHP MVC app.',
      'Connected outside APIs and cached results per user, so pages made fewer API and database calls.',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'Optimized speed on four sites to be blazing fast, excellent work. Highly recommended, great research and implementation skills.',
    author: 'Richard Gastmeier',
    from: 'President, Part Shops Canada',
  },
  {
    quote:
      'They were all able to provide on the promise and deliver the project on time. Super happy on working with this team.',
    author: 'Mohammad Tahvili',
    from: 'Founder, KIULOPER (Inwit)',
  },
  { quote: 'Great work again!', author: 'Kyle Lacroix', from: 'Self Justice' },
];
