import resumePdf from "../../Yash_Kamble_Developer_Resume (2).pdf";

export const PROFILE = {
  name: "Yash Deepak Kamble",
  role: "Full-stack developer",
  location: "Mumbai, Maharashtra",
  email: "yashkamble.tech@gmail.com",
  phone: "+91 8356987186",
  github: "https://github.com/YashTheTechie",
  linkedin: "https://linkedin.com/in/yashdkamble",
  resume: resumePdf,
  tagline:
    "I'm an aspiring software engineer creating web applications and AI tools that solve real problems and are simple to use and maintain.",
  summary:
    "Software engineering enthusiast with strong foundations in Java, data structures, OOP, DBMS, operating systems and networks. I build scalable backends, REST APIs and full-stack web apps with Node.js, React and SQL/NoSQL databases. I have solved 150+ LeetCode problems.",
};

export const STATS = [
  { v: "9.02", l: "B.Sc. IT CGPA" },
  { v: "150+", l: "LeetCode problems" },
  { v: "4", l: "Roles since 2024" },
];

export const EDUCATION = [
  { t: "MCA", s: "BVIMIT, University of Mumbai", d: "Sep 2026 – 2028 (expected)" },
  { t: "B.Sc. Information Technology", s: "V.G. Vaze College, University of Mumbai", d: "2023 – 2026 · CGPA 9.02" },
  { t: "HSC", s: "Ruia College, Mumbai", d: "2022 · 90%" },
];

export const SKILLS = [
  { icon: "code", t: "Languages", items: ["Java", "C++", "Python", "JavaScript", "SQL"] },
  { icon: "layout", t: "Frontend", items: ["React.js", "HTML5", "CSS3", "Responsive design"] },
  { icon: "server", t: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Role-based access"] },
  { icon: "db", t: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Drizzle ORM"] },
  { icon: "tool", t: "Tools", items: ["Git & GitHub", "Linux", "Postman", "Azure", "AWS (basic)", "Jira"] },
  { icon: "chip", t: "Core CS", items: ["DSA", "OOP", "DBMS", "OS", "Computer Networks", "System design basics"] },
];

export const EXPERIENCE = [
  {
    role: "Web Development Intern",
    org: "InAmigos Foundation",
    date: "Nov 2026 – Dec 2026",
    pts: [
      "Built and improved web pages for the foundation's programs.",
      "Worked with the team to turn ideas into responsive, accessible interfaces.",
    ],
  },
  {
    role: "Software Developer 1",
    org: "MITR Learning and Media",
    date: "Jul 2026 – Nov 2026 · Remote",
    pts: [
      "Built responsive React.js front ends for education clients, including a Dubai-based institute.",
      "Worked with QA in Jira to triage and fix bugs, which sped up releases.",
      "Shipped feature updates and kept live client sites stable across browsers.",
    ],
  },
  {
    role: "Data Science and Analytics Intern",
    org: "Imarticus Learning",
    date: "Nov 2025 – Jan 2026",
    pts: [
      "Wrote Python scripts to clean and transform datasets.",
      "Optimized SQL queries and cut query time by 30%.",
      "Debugged data pipeline issues to keep outputs accurate.",
    ],
  },
  {
    role: "Associate",
    org: "Wipro Limited",
    date: "Jun 2024 – Aug 2024",
    pts: [
      "Analyzed healthcare data in Excel to find trends for client reports.",
      "Maintained patient records with a focus on accuracy and confidentiality.",
    ],
  },
];

export const PROJECTS = [
  {
    t: "Quick AI",
    k: "AI SaaS application",
    d: "A full-stack SaaS platform combining multiple AI content and productivity utilities in one dashboard with user authentication and usage-based access.",
    tags: ["React", "Node.js", "AI API", "PostgreSQL"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
  {
    t: "PrivacyShield",
    k: "Document redaction platform",
    d: "Full-stack document redaction platform featuring automated OCR scanning, PDF and image redaction, batch scanning, a manual editor, and viewable scan reports.",
    tags: ["React.js", "Vite", "Java", "Spring Boot", "PostgreSQL", "OCR"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
  {
    t: "DriftShare",
    k: "Real-time sharing platform",
    d: "Real-time file, clipboard, and live chat sharing app with custom share codes and expiry presets, Markdown/LaTeX rendering, room presence, typing indicators, and a collaborative whiteboard.",
    tags: ["React", "Tailwind CSS", "STOMP/SockJS", "WebSockets"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
  {
    t: "MediFlow",
    k: "Clinic management system",
    d: "A clinic app built for a practicing doctor and improved through her feedback. Handles appointment scheduling and patient records.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
  {
    t: "InterviewAtlas",
    k: "AI mock interview platform",
    d: "Generates role-specific technical and behavioral questions with Gemini AI, scores each answer and shows progress on an analytics dashboard.",
    tags: ["React", "Node.js", "Gemini AI", "Drizzle ORM", "PostgreSQL"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
  {
    t: "AI Powered Mock Interview",
    k: "AI interview practice app",
    d: "An AI-driven mock interview app that asks interview questions, evaluates answers and gives feedback so candidates can practice and improve.",
    tags: ["React", "Node.js", "AI API"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
  {
    t: "Customer Help Desk",
    k: "Support ticketing CRM",
    d: "Employees raise tickets and track them from Created to In Progress to Resolved. Includes two-way messaging, OTP-verified admins and a dashboard of ticket counts.",
    tags: ["React", "Node.js", "MongoDB", "JWT", "OTP"],
    code: "https://github.com/YashTheTechie",
    live: "",
  },
];

export const NAV = ["home", "about", "skills", "experience", "projects", "contact"];