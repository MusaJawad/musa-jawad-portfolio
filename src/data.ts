import type { Experience, Profile, Project, Skill, Testimonial } from './types';

export const profile: Profile = {
  name: 'Musa Jawad',
  title: 'Backend Software Engineer',
  location: 'Calgary, AB, Canada',
  email: 'musajawad72@gmail.com',
  linkedin: 'https://www.linkedin.com/in/musa-jawad-208807239',
  github: 'https://github.com/MusaJawad',
  resume: '/Musa_Jawad_Resume.pdf',
  availability: 'Open to backend, .NET, and full-stack software engineering opportunities',
  intro:
    'I build production APIs and database-backed web applications using C#, ASP.NET Core, PostgreSQL, Django, React, and TypeScript. My flagship product, DayhomeFlow, is actively used by Calgary dayhome providers to manage attendance, child records, provider information, and monthly invoicing.',
};

export const projects: Project[] = [
  {
    id: 9,
    title: 'DayhomeFlow',
    slug: 'dayhomeflow',
    tagline:
      'Production childcare management platform actively used by Calgary dayhome providers.',
    summary:
      'Designed, built, and deployed a full-stack platform for managing child records, attendance, provider information, monthly records, and Excel invoice exports.',
    problem:
      'Dayhome providers were managing attendance, child information, and monthly records through disconnected manual workflows that were difficult to maintain and turn into consistent invoices.',
    solution:
      'Built a React and TypeScript frontend backed by a JWT-secured ASP.NET Core REST API, Entity Framework Core, PostgreSQL production storage, SQLite local development, user-isolated data access, and ClosedXML exports.',
    impact:
      'DayhomeFlow is actively used by Calgary dayhome providers for real operational work and has been deployed across Docker, Render, and Vercel with production fixes for CORS, routing, environment configuration, and database migrations.',
    stack:
      'C#, ASP.NET Core, Entity Framework Core, PostgreSQL, SQLite, React, TypeScript, JWT, Docker, Render, Vercel, ClosedXML, Swagger',
    stack_list: [
      'C#',
      'ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL',
      'React',
      'TypeScript',
      'JWT',
      'Docker',
      'Render',
      'Vercel',
      'ClosedXML',
      'Swagger',
    ],
    github_url: 'https://github.com/MusaJawad/Dayhome-Flow',
    demo_url: 'https://dayhome-flow.vercel.app',
    image_url: '',
    image_alt: 'DayhomeFlow dashboard and attendance management screens',
    links: [
      { label: 'Live app', href: 'https://dayhome-flow.vercel.app' },
      { label: 'Backend Swagger', href: 'https://dayhome-flow-api.onrender.com/swagger' },
      { label: 'GitHub', href: 'https://github.com/MusaJawad/Dayhome-Flow' },
    ],
    evidence: [
      'Live production app',
      'Active Calgary dayhome users',
      'JWT authentication',
      'PostgreSQL production database',
      'Excel invoice export',
      'Docker / Render / Vercel',
    ],
    featured: true,
    order: 1,
    year: '2026',
  },
  {
    id: 6,
    title: 'Job Tracker API',
    slug: 'job-tracker-api',
    tagline:
      'ASP.NET Core REST API for organizing job applications with persistent storage and interactive API documentation.',
    summary:
      'Built a backend API for creating, updating, filtering, and deleting job application records using ASP.NET Core, Entity Framework Core, SQLite, DTO-based request handling, and Swagger.',
    problem:
      'Job seekers need a structured way to track applications, companies, statuses, notes, and follow-up information instead of relying on scattered spreadsheets or documents.',
    solution:
      'Developed RESTful CRUD endpoints with ASP.NET Core, Entity Framework Core, SQLite persistence, DTOs, validation, migrations, and Swagger/OpenAPI documentation.',
    impact:
      'Created a focused backend project that demonstrates API design, relational persistence, validation, documentation, and maintainable request and response structures.',
    stack: 'C#, ASP.NET Core, Entity Framework Core, SQLite, Swagger, REST APIs',
    stack_list: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQLite', 'Swagger', 'REST APIs'],
    github_url: 'https://github.com/MusaJawad/job-tracker-api',
    demo_url: '',
    image_url: '',
    image_alt: 'Swagger documentation for the Job Tracker API',
    links: [],
    evidence: ['RESTful CRUD endpoints', 'SQLite persistence', 'Swagger API docs', 'EF Core migrations'],
    featured: true,
    order: 2,
    year: '2026',
  },
  {
    id: 1,
    title: 'Distributed Agar.io Clone — Team Project',
    slug: 'distributed-agario-clone',
    tagline:
      'Real-time multiplayer browser game built by a team using Django, WebSockets, Phaser, SQL, and distributed server replicas.',
    summary:
      'Collaborated on a team project that synchronized multiplayer game state through WebSockets and explored proxy routing, passive replication, replica health checks, Lamport timestamps, and leader-election concepts.',
    problem:
      'Real-time multiplayer systems need responsive client updates, consistent backend events, and clear separation between browser gameplay, routing, server logic, and persistence.',
    solution:
      'The team used a Phaser and TypeScript client, Django backend services, WebSocket communication, SQL persistence, proxy routing, replica health checks, and distributed-systems techniques for event ordering and failover.',
    impact:
      'Contributed to a working multiplayer game and a documented distributed architecture supported by gameplay media, an architecture diagram, and a technical report.',
    stack: 'Python, Django, SQL, WebSockets, TypeScript, Phaser, Distributed Systems',
    stack_list: ['Python', 'Django', 'SQL', 'WebSockets', 'TypeScript', 'Phaser', 'Distributed Systems'],
    github_url: '',
    demo_url: '',
    image_url: '/assets/projects/agario-architecture.webp',
    image_alt: 'Architecture diagram from the distributed Agar.io clone report',
    video_url: '/assets/videos/agario-showcase-captioned.mp4',
    video_poster: '/assets/projects/agario-walkthrough-poster.jpg',
    gallery: ['/assets/projects/agario-homepage.webp', '/assets/projects/agario-architecture.webp'],
    links: [
      { label: 'Technical report', href: '/assets/reports/agario-clone-report.pdf' },
      { label: 'Captioned walkthrough', href: '/assets/videos/agario-showcase-captioned.mp4' },
    ],
    evidence: ['Team project', 'Captioned walkthrough', 'Architecture diagram', 'Technical report'],
    featured: true,
    order: 3,
    year: '2026',
  },
  {
    id: 8,
    title: 'IntelliPK Business Website',
    slug: 'intellipk-business-website',
    tagline:
      'Production Shopify website created with the founder for a Pakistan-based water filtration company.',
    summary:
      'Worked directly with the founder to choose the platform, shape the information architecture, customize the storefront, launch the company’s first public website, and continue maintaining it.',
    problem:
      'The company needed a credible online presence that clearly explained its products and services, built customer trust, and remained easy for the business to maintain.',
    solution:
      'Recommended Shopify after evaluating platform options, then customized reusable product and service pages with Liquid, HTML, CSS, and JavaScript while iterating from stakeholder feedback.',
    impact:
      'Launched the company’s first production website and continue providing technical support, maintenance, content updates, and feature improvements as the business evolves.',
    stack: 'Shopify, Liquid, HTML, CSS, JavaScript, Responsive Design, Deployment',
    stack_list: ['Shopify', 'Liquid', 'HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Deployment'],
    github_url: '',
    demo_url: 'https://intellipk.com',
    image_url: '/assets/projects/intellipk-homepage.png',
    image_alt: 'IntelliPK water filtration company website homepage',
    gallery: ['/assets/projects/intellipk-homepage.png'],
    links: [{ label: 'Live website', href: 'https://intellipk.com' }],
    evidence: ['Live client website', 'Founder collaboration', 'Shopify / Liquid customization'],
    featured: true,
    order: 4,
    year: '2025',
  },
  {
    id: 2,
    title: 'MediScanner — Team Project',
    slug: 'mediscanner',
    tagline:
      'Medication lookup and accessibility project combining OCR, external APIs, Firebase, and image-capture hardware.',
    summary:
      'Collaborated on a web and mobile medication-scanning system that extracts DIN and NPN values from medication images, validates OCR output, and retrieves Canadian medication information.',
    problem:
      'Medication labels can be difficult to read or search manually, especially for older adults and users with accessibility needs, while low-quality images make text extraction unreliable.',
    solution:
      'The team combined OCR preprocessing, regex validation, external medication-data lookup, Firebase authentication and storage, accessible user flows, and a physical image-capture prototype.',
    impact:
      'Delivered an end-to-end workflow covering image capture, OCR validation, medication lookup, saved medications, reminders, and accessible result screens.',
    stack: 'React, Node.js, Firebase, PaddleOCR, Capacitor, Axios, REST APIs',
    stack_list: ['React', 'Node.js', 'Firebase', 'PaddleOCR', 'Capacitor', 'REST APIs', 'Accessibility'],
    github_url: '',
    demo_url: '',
    image_url: '/assets/projects/mediscanner-upload.webp',
    image_alt: 'MediScanner upload screen with medication image capture workflow',
    gallery: [
      '/assets/projects/mediscanner-login.webp',
      '/assets/projects/mediscanner-upload.webp',
      '/assets/projects/mediscanner-image-preview.webp',
      '/assets/projects/mediscanner-saved.webp',
      '/assets/projects/mediscanner-ibuprofen.webp',
      '/assets/projects/mediscanner-reminders.webp',
    ],
    links: [{ label: 'Technical report', href: '/assets/reports/mediscanner-technical-report.pdf' }],
    evidence: ['Team project', 'App screenshots', 'Technical report', 'OCR / API workflow'],
    featured: true,
    order: 5,
    year: '2025',
  },
  {
    id: 7,
    title: 'CookGPT AI Recipe Generator',
    slug: 'cookgpt-ai-recipe-generator',
    tagline:
      'Academic React application with recipe-generation flows and Selenium-based browser testing.',
    summary:
      'Built recipe-generation and dashboard flows, then validated major navigation and form interactions through Selenium tests and captured UI evidence.',
    problem:
      'Recipe applications need a low-friction path from user input to a useful result while keeping sign-in, navigation, loading, and output states testable.',
    solution:
      'Implemented React interfaces for dashboard and generation workflows and used Selenium to validate important browser interactions.',
    impact:
      'Completed and documented the main product flow with UI screenshots and browser-test evidence.',
    stack: 'React, JavaScript, Firebase, Selenium, HTML, CSS',
    stack_list: ['React', 'JavaScript', 'Firebase', 'Selenium', 'HTML/CSS'],
    github_url: '',
    demo_url: '',
    image_url: '/assets/projects/cookgpt-homepage.webp',
    image_alt: 'CookGPT recipe generator homepage',
    gallery: [
      '/assets/projects/cookgpt-homepage.webp',
      '/assets/projects/cookgpt-dashboard.webp',
      '/assets/projects/cookgpt-generate-popup.webp',
      '/assets/projects/cookgpt-selenium-testing.webp',
    ],
    links: [{ label: 'Shared project repository', href: 'https://github.com/macaylak/SENG401Project' }],
    evidence: ['Academic project', 'UI screenshots', 'Selenium test evidence'],
    featured: false,
    order: 6,
    year: '2025',
  },
  {
    id: 3,
    title: 'Airport Information Kiosk',
    slug: 'airport-information-kiosk',
    tagline:
      'Interactive airport kiosk prototype with maps, search, flights, transportation, Wi-Fi, directions, and bilingual flows.',
    summary:
      'Built a full-screen kiosk experience designed to help airport visitors navigate services and information through clear, accessible workflows.',
    problem:
      'Airport visitors need fast and low-friction access to directions, transportation, flights, Wi-Fi, and services in a time-sensitive environment.',
    solution:
      'Designed a multi-screen kiosk flow with bilingual landing pages, maps, search, flight information, transportation guidance, directions, and help utilities.',
    impact:
      'Produced a complete interactive prototype supported by a demo video and screen captures covering the primary user journeys.',
    stack: 'JavaScript, HTML, CSS, Kiosk UX, Accessibility, Product Flow',
    stack_list: ['JavaScript', 'HTML/CSS', 'Kiosk UX', 'Accessibility', 'Product Flow'],
    github_url: '',
    demo_url: '',
    image_url: '/assets/projects/airport-kiosk-montage.webp',
    image_alt: 'Screens from the YYC airport information kiosk prototype',
    video_url: '/assets/videos/airport-kiosk-demo.mp4',
    video_poster: '/assets/projects/airport-kiosk-poster.webp',
    gallery: [
      '/assets/projects/airport-landing.webp',
      '/assets/projects/airport-search.webp',
      '/assets/projects/airport-map.webp',
      '/assets/projects/airport-flights.webp',
      '/assets/projects/airport-directions.webp',
      '/assets/projects/airport-wifi.webp',
    ],
    evidence: ['Demo video', 'Screen captures', 'Bilingual flows'],
    featured: false,
    order: 7,
    year: '2025',
  },
  {
    id: 4,
    title: 'Brain Tumor Segmentation U-Net CNN',
    slug: 'brain-tumor-segmentation-unet',
    tagline:
      'Academic medical-image segmentation pipeline with preprocessing, model training, evaluation, and error analysis.',
    summary:
      'Developed and evaluated a U-Net convolutional neural network on grayscale MRI images for binary tumor segmentation.',
    problem:
      'Medical-image segmentation requires careful preprocessing, appropriate evaluation metrics, and visual error analysis to understand where predictions fail.',
    solution:
      'Prepared MRI inputs and masks, trained a U-Net-style model, evaluated Dice and IoU results, compared predictions visually, and documented limitations involving difficult regions and boundaries.',
    impact:
      'Completed the full experimental workflow from preprocessing and training to metric evaluation, visual comparison, and structured error analysis.',
    stack: 'Python, TensorFlow/Keras, OpenCV, NumPy, Matplotlib, U-Net',
    stack_list: ['Python', 'TensorFlow/Keras', 'OpenCV', 'NumPy', 'Matplotlib', 'U-Net'],
    github_url: '',
    demo_url: '',
    image_url: '/assets/projects/brain-tumor-results.webp',
    image_alt: 'Brain tumor segmentation results showing MRI masks and predictions',
    links: [
      { label: 'Technical report', href: '/assets/reports/brain-tumor-segmentation-report.pdf' },
      { label: 'Slide deck', href: '/assets/reports/brain-tumor-segmentation-slides.pdf' },
    ],
    evidence: ['Academic project', 'Technical report', 'MRI result visuals'],
    featured: false,
    order: 8,
    year: '2025',
  },
  {
    id: 5,
    title: 'Cloud ML Performance Benchmarking',
    slug: 'cloud-ml-performance-benchmarking',
    tagline:
      'Academic comparison of deep-learning workloads across AWS, Google Colab, and Azure.',
    summary:
      'Benchmarked comparable CNN and GAN workloads across multiple cloud environments and documented training, inference, and platform trade-offs.',
    problem:
      'Cloud platforms are difficult to compare without consistent workloads, measured results, and clear interpretation of performance trade-offs.',
    solution:
      'Ran comparable experiments across Google Colab, AWS, and Azure, recorded metrics, graphed results, and summarized platform strengths and limitations.',
    impact:
      'Produced a structured cloud-platform comparison supported by measured results, charts, and a research report.',
    stack: 'Python, CNNs, GANs, AWS, Azure, Google Colab, Matplotlib',
    stack_list: ['Python', 'CNNs', 'GANs', 'AWS', 'Azure', 'Google Colab', 'Matplotlib'],
    github_url: '',
    demo_url: '',
    image_url: '/assets/projects/cloud-ml-results.webp',
    image_alt: 'Graphs and tables from the cloud ML performance benchmarking report',
    links: [{ label: 'Research report', href: '/assets/reports/cloud-ml-performance-report.pdf' }],
    evidence: ['Academic project', 'Research report', 'Performance charts'],
    featured: false,
    order: 9,
    year: '2025',
  },
];

export const experience: Experience[] = [
  {
    id: 1,
    role: 'Freelance Software Developer',
    organization: 'IntelliPK',
    location: 'Remote',
    start: '2025',
    end: 'Present',
    summary:
      'Worked directly with the founder to plan, build, launch, and maintain the company’s first e-commerce website.',
    highlight_list: [
      'Translated business requirements into a production Shopify storefront and recommended the platform after evaluating maintainability, scalability, and content-management needs.',
      'Customized reusable product and service pages using Liquid, HTML, CSS, and JavaScript while iterating from stakeholder feedback.',
      'Continue providing website maintenance, technical support, content updates, and feature improvements as new requirements arise.',
    ],
    order: 1,
  },
  {
    id: 2,
    role: 'Software Developer Intern',
    organization: 'Self Justice',
    location: 'Remote',
    start: 'Feb 2024',
    end: 'Jul 2024',
    summary:
      'Collaborated on a five-developer Agile team to deliver a legal information platform.',
    highlight_list: [
      'Designed interactive JavaScript calculators that translated case information into filing deadlines and required legal forms.',
      'Built responsive WordPress pages using HTML, CSS, and custom extensions to turn complex legal processes into understandable user workflows.',
      'Integrated frontend interfaces with backend workflows and contributed to an on-time launch that received 5/5 client feedback.',
    ],
    order: 2,
  },
  {
    id: 3,
    role: 'Backend Developer Intern',
    organization: 'Inwit',
    location: 'Remote',
    start: 'Aug 2023',
    end: 'Jan 2024',
    summary:
      'Developed backend functionality within an existing PHP MVC application.',
    highlight_list: [
      'Integrated external APIs and transformed JSON responses into dynamic customer-facing application features.',
      'Built delivery-tracking functionality that updated customer notifications as shipment events changed.',
      'Queried relational data with SQL and implemented per-user caching to reduce repeated API and database requests.',
    ],
    order: 3,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    rating: '5.0',
    quote: 'They were all able to provide on the promise and deliver the project on time. Super happy on working with this team.',
    author: 'Mohammad Tahvili',
    role: 'CEO / Founder',
    organization: 'KIULOPER (Inwit)',
    project: 'Website Development',
    date: 'January 27, 2024',
  },
  {
    id: 2,
    rating: '5.0',
    quote: 'Optimized speed on four sites to be blazing fast, excellent work. Highly recommended, great research and implementation skills.',
    author: 'Richard Gastmeier',
    role: 'President',
    organization: 'Part Shops Canada Ltd.',
    project: 'RV Part Shop Redesign / ecommerce site optimization',
    date: 'March 3, 2024',
  },
  {
    id: 3,
    rating: '5.0',
    quote: 'Great work again!',
    author: 'Kyle Lacroix',
    role: 'Employer',
    organization: 'Self Justice',
    project: 'Website Development / Backend Features',
    date: 'March 29, 2024',
  },
];

export const skills: Skill[] = [
  { id: 1, name: 'C#', category: 'backend', order: 1 },
  { id: 2, name: 'ASP.NET Core', category: 'backend', order: 2 },
  { id: 3, name: 'Entity Framework Core', category: 'backend', order: 3 },
  { id: 4, name: 'REST APIs', category: 'backend', order: 4 },
  { id: 5, name: 'SQL', category: 'backend', order: 5 },
  { id: 6, name: 'PostgreSQL', category: 'backend', order: 6 },
  { id: 7, name: 'Django', category: 'backend', order: 7 },
  { id: 8, name: 'WebSockets', category: 'backend', order: 8 },
  { id: 9, name: 'PHP MVC', category: 'backend', order: 9 },
  { id: 10, name: 'React', category: 'frontend', order: 1 },
  { id: 11, name: 'TypeScript', category: 'frontend', order: 2 },
  { id: 12, name: 'JavaScript', category: 'frontend', order: 3 },
  { id: 13, name: 'HTML/CSS', category: 'frontend', order: 4 },
  { id: 14, name: 'Shopify Liquid', category: 'frontend', order: 5 },
  { id: 15, name: 'WordPress', category: 'frontend', order: 6 },
  { id: 16, name: 'Python', category: 'data_ai', order: 1 },
  { id: 17, name: 'TensorFlow/Keras', category: 'data_ai', order: 2 },
  { id: 18, name: 'OpenCV', category: 'data_ai', order: 3 },
  { id: 19, name: 'OCR Pipelines', category: 'data_ai', order: 4 },
  { id: 20, name: 'NumPy', category: 'data_ai', order: 5 },
  { id: 21, name: 'Docker', category: 'tools', order: 1 },
  { id: 22, name: 'Git/GitHub', category: 'tools', order: 2 },
  { id: 23, name: 'Swagger', category: 'tools', order: 3 },
  { id: 24, name: 'Render', category: 'tools', order: 4 },
  { id: 25, name: 'Vercel', category: 'tools', order: 5 },
  { id: 26, name: 'Firebase', category: 'tools', order: 6 },
  { id: 27, name: 'Selenium', category: 'tools', order: 7 },
];