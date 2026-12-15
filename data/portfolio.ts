export type SkillStage = "Applied in Projects" | "Foundational" | "Developing" | "Workflow Tool";

export interface SkillItem {
  name: string;
  stage: SkillStage;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "code" | "layout" | "server" | "database" | "chart" | "wrench";
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Data Analytics" | "Backend & SQL" | "Full-Stack Web" | "Academic Engineering";
  summary: string;
  highlights: string[];
  technologies: string[];
  /** Replace null with your actual repository URL when ready */
  githubUrl: string | null;
  /** Replace null with your actual live deployment URL when ready */
  liveUrl: string | null;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: "Internship" | "Education";
  highlights: string[];
  score?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: "Embedded & IoT" | "Robotics" | "Cybersecurity" | "Cloud";
  focus: string;
  credentialNote: string;
}

export const PROFILE = {
  fullName: "Hari Narayana Reddy Machupalli",
  displayName: "Hari Narayana Reddy",
  shortBrand: "HNR",
  roleLine: "Aspiring Data Science & Data Analytics Professional | Python | SQL | AI/ML",
  heroTagline:
    "Build meaningful digital experiences through code, creativity, and problem-solving.",
  careerObjective:
    "Aspiring Data Science and Data Analytics professional with a B.Tech in Mechanical Engineering and foundational skills in Python, SQL, MySQL, Excel, Power BI, and AI/ML. Interested in an entry-level opportunity to apply analytical thinking, programming, and problem-solving skills to real-world business problems.",
  aboutParagraphs: [
    "I am an enthusiastic technology learner with a Mechanical Engineering background (B.Tech, 2022–2026 at Rajeev Gandhi Memorial College of Engineering and Technology), currently developing my skills in Python, SQL, Data Science, and Full-Stack Development.",
    "My engineering training and industrial internships shaped a structured approach to root-cause analysis, process discipline, and practical design. Today, I channel that same mindset into cleaning datasets, uncovering business insights with Pandas and Matplotlib, modeling relational data in MySQL, and building clean web interfaces.",
    "I enjoy solving problems, learning new technologies, and building practical projects that bridge analytical rigor with usable software.",
  ],
  location: "Hyderabad, Telangana, India",
  email: "harireddu2003@gmail.com",
  phone: "+91 8247236312",
  linkedinUrl: "https://www.linkedin.com/in/hari-narayana-reddy-790740280",
  /** Replace with your actual GitHub profile URL once published */
  githubUrl: "https://github.com/Harireddy24" as string | null,
  resumePdfPath: "/Hari_Narayana_Reddy_Resume.pdf",
  softSkills: [
    "Problem-Solving",
    "Teamwork",
    "Quick Learning",
    "Adaptability",
    "Time Management",
  ],
  languages: ["Telugu", "English", "Hindi"],
  coursework: [
    "Python Programming",
    "SQL and MySQL",
    "Excel for Data Analysis",
    "Data Science Fundamentals",
    "AI/ML Fundamentals",
    "CSV Handling & EDA",
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core scripting, querying, and web logic",
    iconName: "code",
    skills: [
      { name: "Python", stage: "Applied in Projects", note: "Data cleaning, analysis scripts" },
      { name: "SQL", stage: "Applied in Projects", note: "Relational queries & CRUD" },
      { name: "JavaScript", stage: "Developing", note: "DOM & modern ES6+ basics" },
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    subtitle: "EDA, cleaning, visualization, and ML basics",
    iconName: "chart",
    skills: [
      { name: "Pandas", stage: "Applied in Projects", note: "CSV handling & aggregations" },
      { name: "Matplotlib", stage: "Applied in Projects", note: "Revenue & trend charts" },
      { name: "Excel", stage: "Applied in Projects", note: "Data analysis & reporting" },
      { name: "NumPy", stage: "Foundational", note: "Numerical arrays & computation" },
      { name: "Machine Learning fundamentals", stage: "Foundational", note: "Core AI/ML concepts" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Structured storage and data modeling",
    iconName: "database",
    skills: [
      { name: "MySQL", stage: "Applied in Projects", note: "Schema & CRUD operations" },
      { name: "MongoDB", stage: "Developing", note: "Document store fundamentals" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Responsive interfaces and modern styling",
    iconName: "layout",
    skills: [
      { name: "HTML", stage: "Foundational", note: "Semantic markup & accessibility" },
      { name: "CSS", stage: "Foundational", note: "Flexbox, Grid & responsive layout" },
      { name: "React.js", stage: "Developing", note: "Reusable UI components" },
      { name: "Next.js", stage: "Developing", note: "App Router & metadata" },
      { name: "Tailwind CSS", stage: "Developing", note: "Utility-first styling" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server-side fundamentals and APIs",
    iconName: "server",
    skills: [
      { name: "Node.js", stage: "Developing", note: "Runtime & API routes" },
      { name: "Express.js", stage: "Developing", note: "Routing & middleware" },
      { name: "REST APIs", stage: "Developing", note: "JSON request/response flows" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Environments",
    subtitle: "Daily notebooks, editors, and version control",
    iconName: "wrench",
    skills: [
      { name: "Jupyter Notebook", stage: "Workflow Tool", note: "Interactive Python EDA" },
      { name: "Google Colab", stage: "Workflow Tool", note: "Cloud Python notebooks" },
      { name: "VS Code", stage: "Workflow Tool", note: "Primary code editor" },
      { name: "Git", stage: "Workflow Tool", note: "Version tracking" },
      { name: "GitHub", stage: "Workflow Tool", note: "Repository hosting" },
    ],
  },
];

/**
 * Easy to extend: add, edit, or reorder entries below to update the Projects section.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "sales-data-analysis",
    title: "Sales Data Analysis",
    category: "Data Analytics",
    featured: true,
    summary:
      "End-to-end exploratory data analysis on a CSV sales dataset to uncover revenue drivers, monthly sales trends, and product-level performance.",
    highlights: [
      "Calculated revenue from quantity and unit price to build product-wise sales summaries.",
      "Used Pandas to examine monthly sales trends and Matplotlib to generate product-wise revenue bar charts.",
      "Performed data-quality checks for missing values and duplicate records prior to aggregation.",
    ],
    technologies: ["Python", "Pandas", "Matplotlib", "CSV"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "zetesis-ai-personal-assistant",
    title: "ZETESIS – AI Personal Assistant",
    category: "Backend & SQL",
    featured: true,
    summary:
      "An AI-powered personal assistant in active development, designed to process user queries and provide intelligent responses through a locally developed backend.",
    highlights: [
      "Setting up and testing a local backend environment using FastAPI.",
      "Exploring AI API integration, voice recognition, and text-to-speech capabilities.",
      "Working on information retrieval and exploring Tavily API integration for web search.",
      "Planning a multi-agent architecture to route tasks to specialized AI agents.",
    ],
    technologies: ["Python", "AI APIs", "FastAPI", "Tavily API"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "employee-management-system",
    title: "Employee Management System",
    category: "Backend & SQL",
    featured: true,
    summary:
      "Database-backed employee record management application supporting structured storage and complete Create, Read, Update, and Delete workflows.",
    highlights: [
      "Designed relational MySQL tables to store employee profiles, departments, and roles.",
      "Implemented Python-to-MySQL CRUD operations with clean input validation and SQL queries.",
      "Structured modular database helpers for reliable record lookup and updates.",
    ],
    technologies: ["Python", "SQL", "MySQL"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    category: "Full-Stack Web",
    featured: true,
    summary:
      "Modern, responsive developer portfolio built with Next.js App Router, Tailwind CSS, Framer Motion, and a validated server-side contact API.",
    highlights: [
      "Crafted dark/light theme support, glassmorphism surfaces, and smooth Framer Motion reveals.",
      "Built reusable TypeScript components driven by a centralized portfolio data layer.",
      "Implemented accessible contact form validation with a Vercel-ready API route.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Harireddy24/portfolieo",
    liveUrl: "https://portfolieo-nu.vercel.app/",
  },
  {
    id: "waste-to-energy-academic",
    title: "Generation of Electricity from Waste Materials",
    category: "Academic Engineering",
    featured: false,
    summary:
      "Mechanical Engineering academic project investigating waste-to-energy conversion methodologies, environmental impact, and practical deployment.",
    highlights: [
      "Evaluated waste-to-energy generation methods for converting municipal and organic waste into usable power.",
      "Assessed environmental benefits, energy recovery efficiency, and real-world engineering feasibility.",
    ],
    technologies: ["Mechanical Engineering", "Waste-to-Energy", "Feasibility Study"],
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    id: "rgmcet-btech",
    role: "B.Tech, Mechanical Engineering",
    organization: "Rajeev Gandhi Memorial College of Engineering and Technology",
    location: "Nandyal, Andhra Pradesh",
    period: "2022 – 2026",
    type: "Education",
    score: "CGPA: 7.20 / 10",
    highlights: [
      "Developed strong analytical problem-solving, engineering fundamentals, and structured project execution.",
      "Completed academic research on Generation of Electricity from Waste Materials.",
      "Combined core engineering coursework with self-driven training in Python, SQL, and Data Analytics.",
    ],
  },
];

export const INTERNSHIPS: ExperienceItem[] = [
  {
    id: "temple-metal-intern",
    role: "Industrial Intern",
    organization: "Temple Metal Precision Products Pvt. Ltd.",
    location: "Tamil Nadu",
    period: "Industrial Internship",
    type: "Internship",
    highlights: [
      "Gained hands-on exposure to manufacturing operations, precision machining, quality control, and production planning.",
      "Observed process workflows and quality checkpoints to understand operational efficiency on the shop floor.",
    ],
  },
  {
    id: "skill-dzire-intern",
    role: "Product Engineering Intern",
    organization: "Skill Dzire",
    location: "Remote / Training",
    period: "Engineering Internship",
    type: "Internship",
    highlights: [
      "Learned product design concepts and structured engineering methodologies through guided assignments.",
      "Applied analytical thinking to break down product requirements and engineering constraints.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nptel-iot",
    title: "Internet of Things (IoT)",
    issuer: "NPTEL",
    category: "Embedded & IoT",
    focus: "Connected sensors, IoT architectures, communication protocols, and smart device integration.",
    credentialNote: "Verified NPTEL Course",
  },
  {
    id: "nptel-robotics",
    title: "Advanced Robotics",
    issuer: "NPTEL",
    category: "Robotics",
    focus: "Robotic kinematics, control fundamentals, automation concepts, and electromechanical systems.",
    credentialNote: "Verified NPTEL Course",
  },
  {
    id: "microchip-embedded",
    title: "Microchip Embedded Systems",
    issuer: "AICTE / Microchip",
    category: "Embedded & IoT",
    focus: "Microcontroller fundamentals, embedded C concepts, peripherals, and hardware interfacing.",
    credentialNote: "AICTE Certified Program",
  },
  {
    id: "palo-alto-cybersecurity",
    title: "Palo Alto Cybersecurity",
    issuer: "Palo Alto Networks",
    category: "Cybersecurity",
    focus: "Network security fundamentals, threat landscapes, zero-trust principles, and cloud defense basics.",
    credentialNote: "Cybersecurity Certification",
  },
  {
    id: "aws-cloud",
    title: "AWS Cloud",
    issuer: "Amazon Web Services",
    category: "Cloud",
    focus: "Core cloud concepts, compute/storage fundamentals, IAM security basics, and scalable architectures.",
    credentialNote: "Cloud Foundations",
  },
];
