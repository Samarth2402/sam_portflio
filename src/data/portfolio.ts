export type ProjectAccessType = "public" | "auth-required" | "private";

export interface FeaturedProject {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  category: string;
  contributionSummary: string;
  description: string;
  contributions: string[];
  highlights: string[];
  technologies: string[];
  liveUrl: string | null;
  accessType: ProjectAccessType;
  liveActionLabel?: string;
  accessNote?: string;
  architectureFlow: string;
  mediaNote: string;
}

export interface OtherProject {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  technologies: string[];
  statusNote: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export const PROFILE = {
  name: "Samarth Shiva Solanki",
  shortName: "SAMARTH SOLANKI",
  title: "AI/ML Engineer",
  positioning: "AI/ML Engineer | Computer Vision | Applied AI | Python Backend",
  heroHeadline:
    "Building Intelligent Systems Through AI, Computer Vision & Applied Machine Learning.",
  heroSubheadline:
    "AI/ML Engineer and Python Developer building machine learning applications, real-time computer vision pipelines, NLP systems, sensor analytics, and AI-powered automation.",
  summaryLead:
    "Turning real-world data, video streams, and sensor telemetry into production AI systems and scalable Python backends.",
  summaryParagraphs: [
    "I am an AI/ML Engineer and Python Developer with nearly 2 years of professional experience building machine learning applications, computer vision systems, NLP solutions, and AI-powered automation.",
    "My engineering work spans Python model development, real-world dataset preparation, LLM integration, FastAPI/Flask REST API development, sensor-based analytics, and AI agent workflows across sports analytics, interactive gaming, real-time safety monitoring, and intelligent automation.",
  ],
  coreDomains: [
    "Machine Learning and AI Development",
    "Computer Vision and Object Detection",
    "Python Backend Development",
    "REST API Development",
    "NLP and Generative AI",
    "Sensor Data Processing and IoT Integration",
    "AI Agents and Automation",
    "Real-Time Analytics Systems",
  ],
  location: "Ahmedabad, India",
  email: "ss9879086402@gmail.com",
  phone: "+91 9924779390",
  linkedin: "https://www.linkedin.com/in/samarth-solanki1902",
  github: "https://github.com/Samarth2402",
  portfolioUrl: "https://samarthsolanki.vercel.app",
  resumePath: "/Samarth_Shiva_Solanki_Resume.pdf",
  resumeFilename: "Samarth_Shiva_Solanki_Resume.pdf",
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Capermint Technology",
    role: "AI/ML Engineer",
    period: "05/2026 – Present",
    location: "Ahmedabad",
    isCurrent: true,
    bullets: [
      "Develop Python-based AI/ML applications involving computer vision, real-time detection, sensor-data processing, and intelligent automation.",
      "Prepare and analyze real-world datasets, train and evaluate machine learning models, and improve detection and classification workflows.",
      "Integrate AI models, IoT components, and backend APIs to deliver real-time monitoring, analytics, and application features.",
    ],
  },
  {
    company: "Isoftrend System",
    role: "AI/ML Engineer",
    period: "02/2025 – 05/2026",
    location: "Ahmedabad",
    isCurrent: false,
    bullets: [
      "Developed Python backend applications and REST APIs using Flask and FastAPI with database integration.",
      "Implemented machine learning and NLP workflows involving text preprocessing, feature extraction, and model-based matching.",
      "Integrated AI services and backend components to automate business workflows and deliver intelligent application features.",
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "pickvision",
    order: 1,
    title: "PickVision – Padel & Pickleball Vision AI",
    shortTitle: "PickVision",
    category: "Backend Engineering | Sports Analytics | AI Integration",
    contributionSummary: "Backend Development and Dashboard Integration",
    description:
      "PickVision is an AI-powered sports analytics platform for Padel and Pickleball that converts match analytics data into meaningful player and match performance insights.",
    contributions: [
      "Developed backend integration for an AI-powered sports analytics platform.",
      "Integrated match telemetry APIs for player statistics, shot events, rallies, KPIs and tactical radar data.",
      "Connected analytics data with dashboard components for match performance visualization and reporting.",
    ],
    highlights: [
      "Match analytics",
      "Player performance",
      "Shot and rally statistics",
      "Ball speed and distance metrics",
      "Tactical radar",
      "Match KPI dashboard",
    ],
    technologies: ["Python", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB", "JSON"],
    liveUrl: "https://pickvision.sportseye.si/",
    accessType: "public",
    liveActionLabel: "Live Project",
    architectureFlow: "MATCH TELEMETRY → FASTAPI INTEGRATION → POSTGRESQL / MONGODB → KPI & RADAR DASHBOARD",
    mediaNote: "Platform portal verified live (client-rendered SportsEye dashboard). Screenshots/walkthrough clip pending upload.",
  },
  {
    slug: "interactive-bowling",
    order: 2,
    title: "Interactive Bowling – Computer Vision and IoT-Based Projection System",
    shortTitle: "Interactive Bowling",
    category: "Computer Vision | Real-Time AI | Interactive Gaming",
    contributionSummary: "YOLO Ball Detection & Unity Coordinate Integration",
    description:
      "A real-time camera-based bowling ball detection system integrating computer vision with Unity and projector-based interactive animations.",
    contributions: [
      "Developing a real-time bowling ball detection system using YOLO and camera-based video processing.",
      "Processing ball coordinates and integrating detection outputs with Unity for interactive projector-based animations.",
    ],
    highlights: [
      "Real-time object detection",
      "Camera integration",
      "Ball coordinate tracking",
      "Unity integration",
      "Interactive projection",
    ],
    technologies: ["Python", "YOLO", "OpenCV", "Computer Vision", "REST APIs", "Unity"],
    liveUrl: "https://bowling.thefunzone.in/",
    accessType: "auth-required",
    liveActionLabel: "Cloud Portal",
    accessNote: "Web portal requires operator login; core detection runs on on-site camera + projector hardware.",
    architectureFlow: "LANE CAMERA FEED → YOLO + OPENCV DETECTION → COORDINATE MAPPING → UNITY PROJECTION",
    mediaNote: "Cloud portal verified live; live lane projection & camera demo media pending upload.",
  },
  {
    slug: "vyroiq",
    order: 3,
    title: "VyroIQ – AI-Powered Pickleball Smart Sensor Platform",
    shortTitle: "VyroIQ",
    category: "Artificial Intelligence | Machine Learning | Sports Technology",
    contributionSummary: "AI/ML Algorithm Development and Shot Classification",
    description:
      "VyroIQ is an AI-powered smart paddle sensor platform designed to analyze pickleball playing activities and provide intelligent performance insights.",
    contributions: [
      "Developed machine learning algorithms to analyze smart-paddle sensor data and classify different pickleball shot types.",
      "Worked on sensor-data processing, feature analysis and classification workflows for intelligent sports performance analytics.",
    ],
    highlights: [
      "AI-powered shot classification",
      "Sensor data analysis",
      "Feature engineering",
      "Machine learning",
      "Smart sports analytics",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Sensor Data Processing",
      "Classification Algorithms",
      "BLE",
    ],
    liveUrl: "https://vyroiq.automusk.ai/",
    accessType: "public",
    liveActionLabel: "Live Project",
    architectureFlow: "BLE MOTION TELEMETRY → SIGNAL PREPROCESSING → FEATURE ENGINEERING → SHOT CLASSIFICATION",
    mediaNote: "Product site verified live. Model evaluation visuals / shot classification clips pending upload.",
  },
  {
    slug: "go-karting-safety",
    order: 4,
    title: "Go-Karting Safety and Race Analytics Platform",
    shortTitle: "Go-Karting Safety",
    category: "Computer Vision | AI Monitoring | IoT",
    contributionSummary: "Accident Detection CV, RFID Integration & Race Analytics APIs",
    description:
      "A camera-based monitoring and race analytics platform designed to detect potential accidents, stopped karts and track events.",
    contributions: [
      "Developing camera-based monitoring to detect potential accidents and stopped karts during live races.",
      "Integrated computer vision and RFID-based tracking with backend APIs for kart identification, lap timing and race analytics.",
    ],
    highlights: [
      "Accident monitoring",
      "Kart identification",
      "RFID integration",
      "Lap tracking",
      "Real-time analytics",
    ],
    technologies: ["Python", "OpenCV", "Computer Vision", "Machine Learning", "RFID", "REST APIs"],
    liveUrl: "https://karting.automusk.ai/login",
    accessType: "auth-required",
    liveActionLabel: "Login Portal",
    accessNote: "Restricted operator portal (authentication required); public access to live race feeds is disabled.",
    architectureFlow: "TRACK CAMERAS + RFID → CV INCIDENT DETECTION → REST API ALERTS → LIVE RACE ANALYTICS",
    mediaNote: "Login portal verified live. Redacted incident-monitoring screenshots pending upload.",
  },
  {
    slug: "mobile-game-testing",
    order: 5,
    title: "AI-Powered Mobile Game Testing Platform",
    shortTitle: "Mobile Game Testing",
    category: "AI Agents | Test Automation | Backend Development",
    contributionSummary: "AI Test-Case Generation, Android Automation & Backend Services",
    description:
      "An AI-powered platform for automated Android game testing across physical devices and emulators.",
    contributions: [
      "Developed an AI-powered platform for automated Android game testing across physical devices and emulators.",
      "Integrated AI-driven test-case generation, device automation and backend services for automated test execution and result collection.",
    ],
    highlights: [
      "AI test-case generation",
      "Android automation",
      "AI agents",
      "Automated test execution",
      "Test-result collection",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Gemini",
      "AI Agents",
      "ADB",
      "Genymotion",
      "Android Automation",
    ],
    liveUrl: "https://testable.automusk.ai/",
    accessType: "public",
    liveActionLabel: "Project Portal",
    accessNote: "External deployment is currently intermittently unavailable (returned HTTP 502 during verification).",
    architectureFlow: "GEMINI AI AGENTS → TEST-CASE GENERATION → ADB / GENYMOTION → FASTAPI RESULT PIPELINE",
    mediaNote: "Platform walkthrough screenshots and test execution videos pending upload.",
  },
  {
    slug: "svm-scout",
    order: 6,
    title: "SVM Scout – AI Recruitment and Assessment Platform",
    shortTitle: "SVM Scout",
    category: "Machine Learning | NLP | Recruitment Automation",
    contributionSummary: "NLP Resume Parsing, SVM Matching & LLM Assessment Integration",
    description:
      "An AI-powered recruitment platform supporting resume parsing, skill extraction and candidate evaluation.",
    contributions: [
      "Developed an AI-powered recruitment platform with resume parsing, skill extraction and candidate evaluation.",
      "Implemented TF-IDF and SVM-based candidate-job matching with LLM API integration.",
    ],
    highlights: [
      "Resume parsing",
      "NLP skill extraction",
      "TF-IDF & SVM matching",
      "Candidate evaluation",
      "LLM API integration",
    ],
    technologies: ["Python", "Flask", "MySQL", "NLP", "TF-IDF", "SVM", "Groq API"],
    liveUrl: null,
    accessType: "private",
    accessNote: "No public project URL available; built as an internal/private recruitment platform.",
    architectureFlow: "RESUME PARSING → TF-IDF + SVM RANKING → GROQ LLM EVALUATION → MYSQL WORKFLOWS",
    mediaNote: "No public deployment URL; demo screenshots pending upload.",
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: "archon",
    title: "Archon – AI Game Documentation & Task Workflow",
    category: "AI Automation | Game Tooling",
    description:
      "An AI-powered workflow designed to analyze game screens, organize visual documentation, and convert findings into structured engineering tasks via Zoho.",
    details: [
      "Analyzes captured game screens and UI states",
      "Organizes screenshots and extracts structured documentation",
      "Generates actionable tasks integrated with Zoho workflows",
    ],
    technologies: ["Python", "AI Workflows", "Computer Vision", "Zoho API"],
    statusNote: "Internal automation workflow",
  },
  {
    id: "phone-money-agent",
    title: "Phone Money Agent",
    category: "AI Agent | Financial Automation",
    description:
      "An intelligent phone-based financial monitoring agent designed to parse, categorize, and summarize transaction activity automatically.",
    details: [
      "Monitors and parses incoming transaction notifications",
      "Classifies and organizes financial events into structured summaries",
      "Highlights key spending activity and recurring alerts",
    ],
    technologies: ["Python", "AI Agents", "NLP", "Automation"],
    statusNote: "Personal automation project",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    items: ["Python", "Java", "JavaScript", "C++", "SQL"],
  },
  {
    category: "Machine Learning",
    items: [
      "Scikit-learn",
      "SVM",
      "Random Forest",
      "Classification",
      "Feature Engineering",
      "Data Preprocessing",
      "Model Evaluation",
      "NumPy",
    ],
  },
  {
    category: "Computer Vision",
    items: [
      "OpenCV",
      "YOLO",
      "Object Detection",
      "Image Processing",
      "Video Analysis",
      "PyTorch",
    ],
  },
  {
    category: "NLP & Generative AI",
    items: [
      "NLP",
      "TF-IDF",
      "Resume Parsing",
      "LLM APIs",
      "Groq API",
      "Prompt Engineering",
    ],
  },
  {
    category: "Backend",
    items: [
      "Flask",
      "FastAPI",
      "Django",
      "REST APIs",
      "SQLAlchemy",
      "MySQL",
      "SQLite",
    ],
  },
  {
    category: "IoT & Integration",
    items: [
      "Sensor Data Processing",
      "IP Camera Integration",
      "RFID",
      "Unity Integration",
    ],
  },
  {
    category: "AI Automation",
    items: [
      "AI Agents",
      "Android Automation",
      "Test Case Generation",
      "Automated Test Execution",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "Linux", "ADB", "Genymotion"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "LJ University",
    year: "2026",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Swaminarayan College of Computer Science",
    year: "2024",
  },
];

export function getProjectBySlug(slug: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((project) => project.slug === slug);
}
