import { Project, Milestone, Certification, SkillGroup, EducationItem } from '../types';
import generatedRepositoryData from './generatedProjects.json';
import { RepositoryMetadata } from '../types';

export const personalInfo = {
  name: 'Om Rajendra Bharambe',
  headline: 'Aspiring Software Development Engineer',
  roles: [
    'Backend & Full-Stack Development',
    'Systems & Cloud',
    'AI & Machine Learning',
    'Mobile Development'
  ],
  tagline: 'Backend & Full-Stack Development | Cloud Systems | AI/ML',
  shortBio: 'Curious about what can be built, improved, or engineered differently. Hands-on builder focused on taking ideas from initial concepts to functional prototypes: architecting scalable web backends, training edge computer vision models, and engineering distributed IoT hardware.',
  about: [
    'I am an Information Technology student at Pimpri Chinchwad College of Engineering (PCCOE) who builds end-to-end software across backend systems, mobile apps, and applied AI.',
    'My work spans FastAPI and Spring Boot services, Flutter mobile applications, edge computer vision pipelines, and ESP32-based IoT telemetry. I focus on practical architecture, clean code, and shipping reliable prototypes.',
    'Open to software engineering internships, open-source collaborations, and challenging technical projects.'
  ],
  education: {
    institution: "Pimpri Chinchwad College of Engineering (PCCOE)",
    parentTrust: "PCET",
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology',
    period: '2024 - 2028',
    location: 'Pune, Maharashtra, India',
    details: 'Focusing on distributed systems, data structures, cloud infrastructure, and embedded hardware development.'
  },
  contacts: {
    email: 'ombharambe901@gmail.com',
    linkedin: 'https://www.linkedin.com/in/om29dev',
    github: 'https://github.com/om29dev',
    telegram: 'https://t.me/om29dev',
    location: 'Pune / Pimpri-Chinchwad, India'
  }
};

export const siteContent = {
  navigation: [
    { label: 'Projects', href: '#projects' },
    { label: 'Contributions', href: '#contributions' },
    { label: 'Skills', href: '#skills' },
    { label: 'Milestones', href: '#milestones' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Education', href: '#education' }
  ],
  hero: {
    availability: 'Available for Internships & Collaborations',
    educationBadge: 'PCCOE Pune (B.Tech IT 2024 - 2028)',
    actions: {
      projects: 'Explore Projects',
      milestones: 'View Milestones',
      contact: 'Contact Details'
    }
  },
  sections: {
    projects: {
      eyebrow: 'Engineering Work',
      title: 'Featured Projects',
      description: 'Production-oriented systems spanning responsive web applications, distributed backend services, and edge sensor telemetry.'
    },
    milestones: {
      eyebrow: 'Achievements & Competitions',
      title: 'Milestones & Recognition',
      description: 'National hackathons, competitive prototypes, and international research grants engineered with Team Hustlers.'
    },
    skills: {
      eyebrow: 'Capabilities',
      title: 'Technical Stack & Skills',
      description: 'Technologies and toolsets applied across daily engineering workflows and competitive hackathons.'
    },
    education: {
      eyebrow: 'Academic Background',
      title: 'Education',
      description: 'Formal undergraduate engineering studies, secondary milestones, and verified board credentials.'
    },
    certifications: {
      eyebrow: 'Verified Credentials',
      title: 'Certifications & Awards',
      description: 'Directly attached proof documents for hackathons, engineering internships, and specialized course completions.'
    },
    contributions: {
      eyebrow: 'Open Source',
      title: 'Contributions',
      description: 'Merged pull requests across open source organizations.',
      activityLink: 'View GitHub activity'
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: 'Contact & Collaboration',
      description: 'Open to internship opportunities, software collaborations, and technical projects.',
      emailLabel: 'Email Inbox',
      composeEmail: 'Compose Email',
      telegram: 'Telegram',
      linkedinLabel: 'Professional Network',
      linkedinProfile: 'LinkedIn Profile',
      connectLinkedIn: 'Connect on LinkedIn',
      githubLabel: 'Code Repositories',
      githubProfile: 'GitHub Profile',
      exploreRepositories: 'Explore Repositories',
      locationBanner: 'Based in Pune / Pimpri-Chinchwad, Maharashtra, India (IST / UTC+5:30)',
      locationStatus: 'Available for remote and on-site opportunities'
    }
  },
  footer: {
    education: 'B.Tech IT, PCCOE Pune.',
    builtWith: 'Built with React, Vite, and Tailwind CSS.'
  }
};

export const milestones: Milestone[] = [
  {
    id: 'alphabyte',
    title: '1st Place Winner',
    competition: 'Alphabyte 3.0 - 24-Hour National Hackathon',
    award: 'National Champion',
    date: '2025',
    team: 'Team Hustlers',
    description: 'Spearheaded backend architecture, relational database design, core application logic, and cross-service integrations during an intensive 24-hour sprint. Competed against university teams across the country to secure first place.',
    tags: ['Backend Architecture', 'Database Design', 'API Integration', 'Team Lead'],
    previewUrl: './certificates/gdgc-alphabyte-3-winner.webp'
  },
  {
    id: 'ieee-r10',
    title: '1st Place Round 1 & 3rd Prize Finals',
    competition: 'IEEE R10 ACEI INV.ENT Pitch Competition 2026',
    award: 'Regional Podium Winner',
    date: '2026',
    team: 'Team Hustlers',
    description: 'Engineered and demonstrated NIRIKSHA, a functional environmental monitoring and early-hazard alert system prototype. Recognized by IEEE Pune Section and faculty evaluators for feasibility, real-world utility, and hardware-software integration.',
    tags: ['IoT Sensor Mesh', 'Hazard Detection', 'Embedded Systems', 'Hardware Prototype'],
    previewUrl: './certificates/ieee-smart-cities-invent-pitch-3rd-prize.webp'
  },
  {
    id: 'latrobe-tigc',
    title: 'Phase II Qualifier & International Grant',
    competition: 'Technology Infusion Grand Challenge (TIGC)',
    award: 'AUD 750 Innovation Grant',
    date: '2025',
    team: 'Team Hustlers',
    grant: 'AUD 750',
    description: 'Qualified for Phase II in the international innovation competition organized in collaboration with La Trobe University, Australia. Awarded an AUD 750 research and development grant to advance Civic Aegis from concept to physical deployment.',
    tags: ['Civic Aegis', 'International Grant', 'Smart City Telemetry', 'Research & Dev']
  },
  {
    id: 'ai-for-bharat',
    title: 'Top Innovator Shortlist & Prototype Phase',
    competition: 'AI for Bharat National Hackathon',
    award: 'Top Innovator',
    date: '2025',
    team: 'Team Hustlers',
    description: 'Selected as Top Innovator for project Jago Bharat Jago and advanced into the Prototype Development Phase, utilizing AWS cloud services to construct an accessible intelligence layer for civic challenges.',
    tags: ['Artificial Intelligence', 'AWS Cloud', 'Civic Tech', 'Edge Model'],
    previewUrl: './certificates/aws-hack2skill-ai-for-bharat.webp'
  }
];

const curatedProjects: Project[] = [
  {
    id: 'niriksha',
    title: 'NIRIKSHA',
    subtitle: 'Distributed IoT Environmental & Hazard Monitoring Network',
    category: 'systems',
    featured: true,
    description: 'An offline-capable environmental and infrastructure hazard monitoring system built around ESP32 sensor nodes and a 2.4 GHz painlessMesh network. The platform brings together flood and water-level sensing, voltage-leak detection, gas and fire monitoring, structural tilt detection, and grid power telemetry. A FastAPI backend ingests serial or MQTT telemetry, applies filtering and anomaly detection, stores records in PostgreSQL, and streams live data to a React dashboard with local Ollama-assisted diagnostics.',
    tags: ['ESP32', 'C++', 'painlessMesh', 'MQTT', 'FastAPI', 'React', 'PostgreSQL', 'Ollama'],
    githubUrl: 'https://github.com/om29dev/niriksha',
    metrics: 'Multi-node telemetry and hazard analytics',
  },
  {
    id: 'krishimitra',
    title: 'KrishiMitra',
    subtitle: 'Offline-First Precision Agriculture & Soil Intelligence',
    category: 'mobile',
    featured: true,
    description: 'An agricultural decision-support platform combining a Flutter mobile app, FastAPI machine-learning backend, and ESP32 soil telemetry. It tracks soil nutrients and field conditions, recommends fertilizer use for crop contexts, supports AI-assisted leaf disease diagnosis, and caches information locally for low-connectivity field use. The project includes multilingual support and a sensor node that streams soil data to the app.',
    tags: ['Flutter', 'Dart', 'FastAPI', 'Python', 'ESP32', 'RS485', 'Machine Learning', 'Hive', 'Agriculture'],
    repositoryVisibility: 'private',
    metrics: 'Soil telemetry, fertilizer guidance & crop diagnostics',
  },
  {
    id: 'probetrail',
    title: 'ProbeTrail',
    subtitle: 'Linux Hardware Lifecycle & Diagnostics Platform',
    category: 'systems',
    featured: true,
    description: 'A Go-based Linux hardware monitoring and diagnostics tool that discovers devices through sysfs and udev, collects live hardware events, reconstructs device lifecycles, and diagnoses failures from collected evidence. It includes SQLite-backed history and state comparison, extensible hardware plugins, diagnostic reporting, and a terminal UI.',
    tags: ['Go', 'Linux', 'sysfs', 'udev', 'Netlink', 'SQLite', 'Hardware Diagnostics', 'Bubble Tea'],
    githubUrl: 'https://github.com/om29dev/probetrail',
    metrics: 'Device discovery, event history & diagnostics',
  },
  {
    id: 'nivora',
    title: 'Nivora',
    subtitle: 'AI-Native Mobile Development Workstation for Android',
    category: 'mobile',
    featured: true,
    description: 'A Flutter-based Android development workstation designed to bring repository-aware coding workflows to mobile devices. It combines a code editor, AI assistance through cloud and on-device models, repository scanning and AST-based intelligence, terminal and Git tools, an in-app local development server with live preview, camera-based debugging, and an optional desktop companion for screen mirroring and build offloading.',
    tags: ['Flutter', 'Dart', 'Android', 'Riverpod', 'On-Device AI', 'Gemini', 'Git', 'Developer Tools'],
    githubUrl: 'https://github.com/om29dev/Nivora',
    metrics: 'Mobile-first development environment',
  },
  {
    id: 'weedsight',
    title: 'MH-Weed16 - YOLO26 Weed Detection Pipeline',
    subtitle: 'Agronomic Computer Vision, Feature Engineering & Edge Deployment',
    category: 'ai',
    featured: true,
    description: 'An end-to-end agricultural vision pipeline built around the MH-Weed16 field-image dataset. It uses custom YOLO26 detection architectures for 15 weed classes, compares seven model variants for parameter count, model size and CPU inference performance, and extracts 29 geometry, colour, texture and vegetation-index features per annotated instance. The workflow also includes PCA/t-SNE exploration, Isolation Forest outlier auditing, SAHI sliced inference, and FP32/FP16 ONNX export for edge deployment.',
    tags: ['Python', 'YOLO26', 'Ultralytics', 'OpenCV', 'PyTorch', 'PCA', 'ONNX Runtime', 'SAHI'],
    githubUrl: 'https://github.com/om29dev/weedsight',
    metrics: '7 architecture variants benchmarked',
  },
  {
    id: 'astrolog',
    title: 'AstroLog',
    subtitle: 'AI-Powered Natural-Language Space Mission Database Explorer',
    category: 'backend',
    featured: true,
    description: 'A web application for querying a space-mission database using natural language. The React frontend sends questions to a FastAPI backend, where Google Gemini generates SQL for an SQLite database. Users can inspect the generated SQL alongside tabular results, continue within a session-based chat history, clear the conversation, and export query results to XLSX.',
    tags: ['React', 'JavaScript', 'FastAPI', 'Python', 'Google Gemini', 'SQLite', 'Pandas', 'Bootstrap'],
    githubUrl: 'https://github.com/om29dev/astrolog',
    metrics: 'Natural-language to SQL workflow',
  },
  {
    id: 'pandharpur-city-simulator',
    title: 'Pandharpur City Simulator',
    subtitle: '3D Pilgrimage City Simulation & DAA Algorithm Visualizer',
    category: 'backend',
    featured: true,
    description: 'An interactive 3D simulation of Pandharpur that combines key pilgrimage landmarks with a browser-based Design and Analysis of Algorithms learning lab. The 3D city experience uses React and Three.js, while the visualizer demonstrates Dijkstra, A*, BFS, DFS, Kruskal, and multi-stop route planning with step-by-step exploration of graph state, route costs, and complexity.',
    tags: ['React', 'Three.js', 'React Three Fiber', 'WebGL', 'Vite', 'Zustand', 'Graph Algorithms'],
    githubUrl: 'https://github.com/om29dev/Pandharpur-City-Simulator',
    metrics: '3D city with interactive algorithm visualizations',
  },
  {
    id: 'quiz-portal-server',
    title: 'Quiz Portal Server',
    subtitle: 'Classroom-Based Quiz & PDF Assessment Backend',
    category: 'backend',
    featured: false,
    description: 'A Spring Boot backend for a classroom quiz portal. It supports session-based authentication and role-based access for admins, teachers, and students; classroom creation and enrollment; PDF-based test creation; test start and end workflows; answer saving and submission; and result retrieval. It uses Spring Data JPA and Hibernate with MySQL or PostgreSQL connectivity, and Apache PDFBox for PDF processing.',
    tags: ['Java 25', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'MySQL', 'PostgreSQL', 'PDFBox'],
    githubUrl: 'https://github.com/om29dev/server',
    metrics: 'Role-based classroom assessment backend',
  },
  {
    id: 'tessiq',
    title: 'TESSIQ',
    subtitle: 'Endless Mental Arithmetic Puzzle Game',
    category: 'mobile',
    featured: false,
    description: 'A Flutter puzzle game in which players select numbers from a 3×3 grid to reach a target sum before a 30-second timer expires. It features randomized puzzles with guaranteed two-tile and three-tile solutions, a bonus for optimal two-tile solves, streak-based progression through 100 increasingly difficult levels, and locally persisted current and best streaks. The repository includes tests for puzzle generation and its backtracking subset-sum solver.',
    tags: ['Flutter', 'Dart', 'Android', 'Puzzle Generation', 'Backtracking', 'SharedPreferences', 'Unit Testing'],
    githubUrl: 'https://github.com/om29dev/tessiq',
    metrics: '100-level streak-based puzzle progression',
  },
  {
    id: 'ucsn',
    title: 'UCSN (Indradhanu)',
    subtitle: 'Urban Climate Shield Network & 3D Digital Twin',
    category: 'ai',
    featured: true,
    description: 'A full-stack urban climate resilience platform that integrates an interactive Three.js 3D digital twin with an AI/ML-powered FastAPI backend. City planners can visualize real-time environmental overlays, building footprints, road networks, and forecast heat islands, air quality, flood risks, and energy patterns.',
    tags: ['React', 'Three.js', 'FastAPI', 'Python', 'MongoDB', 'AI/ML', 'Digital Twin'],
    githubUrl: 'https://github.com/om29dev/UCSN',
    metrics: '3D digital twin & climate risk forecasting',
  },
  {
    id: 'vatsalya',
    title: 'Vatsalya',
    subtitle: 'Maternal & Infant Care Companion with AI Intelligence',
    category: 'mobile',
    featured: true,
    description: 'A Flutter mobile application built with Clean MVVM architecture to support parents through pregnancy and early childhood. It combines health tracking, medical record management, and Google Gemini-powered AI assistance with a Node.js backend.',
    tags: ['Flutter', 'Dart', 'Node.js', 'Google Gemini', 'MVVM', 'Mobile'],
    githubUrl: 'https://github.com/om29dev/Vatsalya',
    metrics: 'Clean MVVM maternal & infant care platform',
  },
  {
    id: 'finmate',
    title: 'FinMate',
    subtitle: 'AI-Powered Personal Finance & Investing Companion',
    category: 'mobile',
    featured: true,
    description: 'A full-stack personal finance and investing assistant built with Flutter, FastAPI, and Google Gemini. Designed for students and young earners, it helps automate expense tracking, manage budgets, and deliver AI-guided financial insights.',
    tags: ['Flutter', 'Dart', 'FastAPI', 'Python', 'Google Gemini', 'FinTech'],
    githubUrl: 'https://github.com/om29dev/FinMate',
    metrics: 'AI-assisted expense & investing workflows',
  },
  {
    id: 'clubmate',
    title: 'Clubmate',
    subtitle: 'AI-Powered Event & College Club Management Platform',
    category: 'mobile',
    featured: true,
    description: 'A full-stack, AI-powered event and college club management platform built with Flutter, FastAPI, Supabase, and Google Gemini. It streamlines club coordination with role-based access control, smart task recommendations, AI event planning, real-time WebSocket club messaging, role-restricted finance tracking, alumni mentorship connections, and a resume builder.',
    tags: ['Flutter', 'Dart', 'FastAPI', 'Python', 'Supabase', 'PostgreSQL', 'Google Gemini', 'WebSockets'],
    githubUrl: 'https://github.com/om29dev/Clubmate',
    metrics: 'Full-stack club, event & AI workflow hub',
  },
];

const generatedRepositories: RepositoryMetadata[] = generatedRepositoryData;

const repositoryNameFromUrl = (url: string | undefined) => {
  if (!url) return undefined;
  return new URL(url).pathname.replace(/^\/|\/$/g, '').toLowerCase();
};

const categoryForRepository = (repository: RepositoryMetadata): Exclude<Project['category'], 'all'> => {
  const topics = new Set(repository.topics.map((topic) => topic.toLowerCase()));
  if (['ai', 'machine-learning', 'computer-vision', 'deep-learning'].some((topic) => topics.has(topic))) return 'ai';
  if (['mobile', 'flutter', 'android', 'ios'].some((topic) => topics.has(topic))) return 'mobile';
  if (['backend', 'full-stack', 'fullstack', 'api', 'web'].some((topic) => topics.has(topic))) return 'backend';
  return 'systems';
};

const projectFromRepository = (repository: RepositoryMetadata): Project => {
  const projectTopics = repository.topics.filter((topic) => topic !== 'portfolio');
  const tags = [...new Set([repository.language, ...projectTopics].filter((tag): tag is string => Boolean(tag)))];

  return {
    id: repository.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title: repository.name,
    subtitle: repository.language ? `${repository.language} - Public repository` : 'Public GitHub repository',
    description: repository.description ?? 'Project details are available in the linked GitHub repository.',
    category: categoryForRepository(repository),
    tags: tags.slice(0, 8),
    githubUrl: repository.url,
    repositoryVisibility: 'public',
    featured: false,
    repositoryMetadata: repository
  };
};

const curatedRepositoryNames = new Set(
  curatedProjects.map((project) => repositoryNameFromUrl(project.githubUrl)).filter((name): name is string => Boolean(name))
);
const generatedByName = new Map(generatedRepositories.map((repository) => [repository.fullName.toLowerCase(), repository]));

export const projects: Project[] = [
  ...curatedProjects.map((project) => {
    const repositoryName = repositoryNameFromUrl(project.githubUrl);
    const repositoryMetadata = repositoryName ? generatedByName.get(repositoryName) : undefined;
    return repositoryMetadata ? { ...project, repositoryMetadata } : project;
  }),
  ...generatedRepositories
    .filter((repository) => !curatedRepositoryNames.has(repository.fullName.toLowerCase()))
    .map(projectFromRepository)
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'C++', 'SQL', 'Dart']
  },
  {
    category: 'Frontend & Mobile',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Flutter', 'HTML5 / CSS3', 'REST Integration']
  },
  {
    category: 'Backend & Cloud',
    skills: ['Node.js', 'Express', 'FastAPI', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS']
  },
  {
    category: 'AI & Edge Vision',
    skills: ['PyTorch', 'YOLOv8', 'OpenCV', 'Model Quantization', 'Computer Vision Pipeline', 'Edge Inference']
  },
  {
    category: 'IoT & Embedded',
    skills: ['ESP32', 'Arduino', 'Sensor Interfacing', 'MQTT', 'Microcontroller Firmware', 'Hardware Prototyping']
  },
  {
    category: 'Tools & DevOps',
    skills: ['Git & GitHub', 'Docker', 'Linux', 'Postman', 'CI/CD Pipelines', 'Vercel', 'VS Code']
  }
];

export const certifications: Certification[] = [
  {
    id: 'gdgc-alphabyte-winner',
    title: '1st Place Winner - Alphabyte 3.0 National Hackathon',
    issuer: 'Google Developer Groups On Campus, PCCOE',
    date: '2025',
    type: 'Hackathon Champion',
    details: 'Awarded 1st place in the 24-hour national level hackathon as Team Hustlers.',
    previewUrl: './certificates/gdgc-alphabyte-3-winner.webp',
    category: 'competitions'
  },
  {
    id: 'ieee-smart-cities-pitch',
    title: '3rd Prize - IEEE InvEnt Pitch Competition 2026',
    issuer: 'IEEE Pune Section & SIG Smart City (with IEEE R10 ACEI)',
    date: 'Aug 2026',
    type: 'Competition Podium',
    details: 'Awarded 3rd prize for outstanding performance in the InvEnt Pitch Competition with Team Hustlers.',
    previewUrl: './certificates/ieee-smart-cities-invent-pitch-3rd-prize.webp',
    category: 'competitions'
  },
  {
    id: 'ieee-r10-pitch-position',
    title: '3rd Position - Inv.Ent Pitch Competition 2025',
    issuer: 'IEEE Region 10 ACEI & IEEE Pune Section',
    date: '2025',
    type: 'Competition Podium',
    details: 'Secured 3rd position in the regional entrepreneurship and innovation pitch competition.',
    previewUrl: './certificates/ieee-r10-invent-pitch-3rd-position.webp',
    category: 'competitions'
  },
  {
    id: 'aws-ai-bharat',
    title: 'AI for Bharat Hackathon - Prototype Execution',
    issuer: 'Amazon Web Services (AWS) & Hack2skill',
    date: 'March 2026',
    type: 'National Hackathon',
    details: 'Successfully built and submitted a qualified prototype demonstrating generative AI tools on AWS (ID: 2026H2S04AIFB-P03086).',
    previewUrl: './certificates/aws-hack2skill-ai-for-bharat.webp',
    category: 'competitions'
  },
  {
    id: 'hacktopia-finale',
    title: 'Hacktopia 2025 - Grand Finale 24-Hour Hackathon',
    issuer: 'PCCOE ACM Student Chapter & Unstop',
    date: '2025',
    type: 'Hackathon Finalist',
    details: 'Competed in the 24-hour offline hackathon grand finale as Team Hustlers.',
    previewUrl: './certificates/hacktopia-2025-grand-finale.webp',
    category: 'competitions'
  },
  {
    id: 'mlsc-bluebit',
    title: 'Bluebit Hackathon 2025',
    issuer: 'Microsoft Learn Student Chapter (MLSC), PCCOE',
    date: '2025',
    type: 'Hackathon',
    details: 'Active participation in the 2025 edition of the Bluebit Hackathon.',
    previewUrl: './certificates/mlsc-bluebit-hackathon-2025.webp',
    category: 'competitions'
  },
  {
    id: 'nutan-ideathon',
    title: 'IDEATHON Competition 2025',
    issuer: 'Nutan Incubation Centre & NMIET Pune',
    date: '2025',
    type: 'Innovation Pitch',
    details: 'Certificate of appreciation for active participation in the campus IDEATHON competition.',
    previewUrl: './certificates/nutan-ideathon-2025.webp',
    category: 'competitions'
  },
  {
    id: 'my-job-grow-internship',
    title: 'Artificial Intelligence Internship Completion',
    issuer: 'My Job Grow (in collab with IIT Bombay Techfest)',
    date: 'April 2025',
    type: 'Internship Completion',
    details: 'Issued for outstanding achievement in AI and successful execution of advanced project milestones (ID: MJG0824AI809).',
    previewUrl: './certificates/my-job-grow-ai-internship.webp',
    category: 'courses'
  },
  {
    id: 'my-job-grow-declaration',
    title: 'AI Hybrid Internship Completion Declaration',
    issuer: 'My Job Grow',
    date: 'April 2025',
    type: 'Internship Recommendation',
    details: 'Official letter of completion covering cloud-based AI model development, data processing, and distributed AI systems.',
    previewUrl: './certificates/my-job-grow-ai-internship-declaration.webp',
    category: 'courses'
  },
  {
    id: 'my-job-grow-upskilling',
    title: 'Artificial Intelligence Upskilling Course',
    issuer: 'My Job Grow',
    date: 'March 2025',
    type: 'AI Course',
    details: '15 hours of structured curriculum covering applied AI, neural representations, and ML model workflows.',
    previewUrl: './certificates/my-job-grow-ai-upskilling-course.webp',
    category: 'courses'
  },
  {
    id: 'udemy-fullstack',
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Udemy (Dr. Angela Yu)',
    date: 'Feb 2025',
    type: 'Professional Bootcamp',
    details: '61.5 total hours covering React, Node.js, Express, PostgreSQL, MongoDB, REST APIs, and web security.',
    previewUrl: './certificates/udemy-fullstack-web-development-bootcamp.webp',
    verificationUrl: 'https://ude.my/UC-806fe9a7-7a21-445b-acae-cda0526420fb',
    category: 'courses'
  },
  {
    id: 'udemy-java',
    title: 'Java Masterclass 2025: 130+ Hours of Expert Lessons',
    issuer: 'Udemy (Tim Buchalka)',
    date: 'Feb 2025',
    type: 'Professional Masterclass',
    details: '135.5 total hours of comprehensive Java, OOP design, concurrency, memory models, and JVM internals.',
    previewUrl: './certificates/udemy-java-masterclass-2025.webp',
    verificationUrl: 'https://ude.my/UC-5ae2b1e6-7aba-4bad-a40b-3164c7e3878d',
    category: 'courses'
  },
  {
    id: 'gdgc-webdev',
    title: 'Web Development Workshop (MERN Stack)',
    issuer: 'Google Developer Groups On Campus, PCCOE',
    date: '2025',
    type: 'Technical Workshop',
    details: 'Certificate of completion for hands-on MERN stack engineering workshop (MongoDB, Express, React, Node.js).',
    previewUrl: './certificates/gdgc-web-development-workshop.webp',
    category: 'workshops'
  },
  {
    id: 'gdgc-flutter',
    title: 'Flutter Workshop 2025',
    issuer: 'Google Developer Groups On Campus, PCCOE',
    date: '2025',
    type: 'Technical Workshop',
    details: 'Certificate of completion for mobile application development using Flutter and Dart.',
    previewUrl: './certificates/gdgc-flutter-workshop-2025.webp',
    category: 'workshops'
  },
  {
    id: 'mlsc-techroom',
    title: 'AI / Data Science TechRoom Session',
    issuer: 'Microsoft Learn Student Chapter (MLSC), PCCOE',
    date: '2025',
    type: 'Technical Seminar',
    details: 'Certificate of appreciation for active participation in the AI/DS TechRoom technical session.',
    previewUrl: './certificates/mlsc-ai-ds-techroom-appreciation.webp',
    category: 'workshops'
  },
  {
    id: 'pccoe-spectrum',
    title: 'Volunteer - Blind Coding Team | SPECTRUM \'25',
    issuer: 'PCCOE Department of Applied Sciences and Humanities',
    date: 'March 2025',
    type: 'Technical Volunteering',
    details: 'Certificate of appreciation for contributing as a volunteer in the Blind Coding technical team.',
    previewUrl: './certificates/pccoe-spectrum-blind-coding-volunteer.webp',
    category: 'workshops'
  }
];

export const educationList: EducationItem[] = [
  {
    id: 'pccoe-btech',
    institution: 'Pimpri Chinchwad College of Engineering (PCCOE)',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology',
    period: '2024 - 2028',
    location: 'Pune, Maharashtra, India',
    score: '8.5 CGPA',
    scoreLabel: 'Cumulative: 8.5 CGPA (Sem III: 8.6 | Sem IV: 8.1)',
    badge: 'Undergraduate Program',
    logoUrl: './education/pccoe-pune-logo.webp',
    details: 'Pursuing undergraduate engineering with core emphasis on distributed systems, data structures, cloud computing, and embedded IoT architectures.',
    previewUrl: './education/om-bharambe-pccoe-btech-grade-report.webp',
    subjects: [
      'Object-Oriented Programming (Grade O)',
      'Data Science Laboratory (Grade O)',
      'Computer Networks & Lab (Grades B, O)',
      'Database Management Systems & Lab (Grades A, A+)',
      'Computer Organization & Architecture (Grade A+)',
      'AI for Financial Modelling (Grade A+)',
      'Technologies Enabling IoT (Grade A)',
      'Data Structures & Lab (Grades B+, A+)'
    ]
  },
  {
    id: 'matoshri-hsc',
    institution: 'Matoshri Junior College',
    degree: 'Higher Secondary Certificate (HSC - 12th)',
    field: 'Science Stream',
    period: '2022 - 2024',
    location: 'Eklahare, Nashik, Maharashtra',
    score: '86.83%',
    scoreLabel: 'Score: 521 / 600 Marks',
    badge: 'HSC Science',
    details: 'Completed Higher Secondary Certificate in Science under Maharashtra State Board (Nashik Divisional Board) with First Class Distinction.',
    previewUrl: './education/om-bharambe-hsc-12th-marksheet.webp',
    subjects: [
      'Information Technology (91/100)',
      'Mathematics & Statistics (91/100)',
      'Geography (89/100)',
      'Physics (87/100)',
      'Chemistry (84/100)',
      'English (79/100)'
    ]
  },
  {
    id: 'st-lawrence-ssc',
    institution: 'St. Lawrence High School and Junior College',
    degree: 'Secondary School Certificate (SSC - 10th)',
    field: 'General & Foundation Studies',
    period: 'Passed March 2022',
    location: 'Nashik, Maharashtra, India',
    score: '90.80%',
    scoreLabel: 'Score: 454 / 500 Marks',
    badge: 'SSC Board Exam',
    logoUrl: './education/st-lawrence-school-nashik.webp',
    details: 'Completed Secondary School Certificate under Maharashtra State Board (Nashik Divisional Board) with First Class Distinction.',
    previewUrl: './education/om-bharambe-ssc-10th-marksheet.webp',
    subjects: [
      'Social Sciences (95/100)',
      'English (92/100)',
      'Mathematics (91/100)',
      'Hindi (87/100)',
      'Science & Technology (86/100)',
      'Marathi (76/100)'
    ]
  }
];


