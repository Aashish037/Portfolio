// The content the site starts with. It is copied into the database once, from the admin page.
// After that, edit content at /admin. This file is only used when no database is connected.
import type { Certificate, Content, Project, Skill, Stop } from "./schema";

const site = {
  name: "Asish Singh",
  fullName: "Asish Kumar Singh",
  title: "Asish Singh, software developer moving into DevOps",
  description:
    "Software developer in Kolkata moving into DevOps: backend services, REST APIs, Linux, and automated builds and deployments.",
  email: "Aashishsingh1317@gmail.com",
  resume: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/asish037/",
  github: "https://github.com/Aashish037",
};

const hero = {
  lead: "Moving into DevOps with",
  rolling: [
    "CI/CD pipelines",
    "backend services",
    "Linux and shell",
    "REST APIs",
  ],
  intro:
    "I'm a software developer with over a year of experience, now moving into DevOps. At Riskman Consulting I build the backend of a [multi-tenant] compliance platform. I also work with Linux and shell scripting, and this site ships through an automated pipeline.",
  diagram: "pipeline" as const,
  caption:
    "How this site ships: every push is checked and built, and only a passing build goes live.",
};

const facts = [
  {
    label: "Now",
    title: "Riskman Consulting",
    text: "Associate Software Developer",
  },
  {
    label: "Core stack",
    title: "Django, PostgreSQL",
    text: "Linux, shell scripting",
  },
  {
    label: "Degree",
    title: "B.Tech, Computer Science",
    text: "JIS University, [CGPA 8.63]",
  },
];

const experience: Stop[] = [
  {
    title: "Riskman Consulting",
    when: "April 2026 to present",
    role: "Associate Software Developer",
    facts: [
      {
        label: "Platform",
        text: "Backend services in Django with a Next.js frontend, for a [multi-tenant] governance, risk and compliance product.",
      },
      {
        label: "Access control",
        text: "Designed and built role-based access control that isolates each tenant’s data and sets permission boundaries across client organizations.",
      },
      {
        label: "APIs and data",
        text: "Design the REST APIs and data models that power core product workflows.",
      },
      {
        label: "Ownership",
        text: "Take features end to end, from backend logic through frontend integration.",
      },
    ],
    tags: ["Django", "Next.js", "REST APIs", "RBAC", "Data modeling"],
  },
  {
    title: "Kus Software",
    when: "June 2025 to December 2025",
    role: "React Native Developer Intern",
    facts: [
      {
        label: "Mobile features",
        text: "Developed cross-platform features end to end in React Native, from the interface to state management and navigation.",
      },
      {
        label: "Integration",
        text: "Connected app screens to backend services over REST, handling authentication, data fetching and error states.",
      },
    ],
    tags: ["React Native", "REST APIs", "State management", "Authentication"],
  },
];

const projects: Project[] = [
  {
    title: "Portfolio and CMS",
    summary:
      "This website, with its own admin panel. Every push is linted, [type-checked] and built, and a failed check stops the release.",
    resultStrong: "Automatic releases",
    resultText: "to Vercel on every push to the main branch.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "GitHub Actions", "Vercel"],
    linkLabel: "View the code",
    linkHref: "https://github.com/Aashish037/Portfolio",
    drawing: "deploy-log",
    imageUrl: "",
    imageAlt: "",
    imageStyle: "full",
  },
  {
    title: "LetsMeet",
    summary:
      "A video conferencing platform for 50+ concurrent users, with screen sharing, recording and live chat.",
    resultStrong: "40% lower call latency",
    resultText: "after optimizing the WebRTC connections.",
    tags: [
      "Next.js",
      "TypeScript",
      "Stream SDK",
      "Clerk",
      "WebRTC",
      "Tailwind CSS",
    ],
    linkLabel: "Open the live site",
    linkHref: "https://meetup-steel-sigma.vercel.app/",
    drawing: "video-call",
    imageUrl: "/thumbnails/letsmeet.webp",
    imageAlt:
      "LetsMeet home screen with the time and buttons to start, join and schedule a meeting",
    imageStyle: "browser",
  },
  {
    title: "GrubHub",
    summary:
      "A cross-platform food delivery app with Google sign-in, a real-time cart and order tracking.",
    resultStrong: "35% shorter API response time",
    resultText: "through query optimization.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "Zustand",
      "Appwrite",
      "PostgreSQL",
    ],
    linkLabel: "View the code",
    linkHref: "https://github.com/Aashish037/GrubHub",
    drawing: "delivery-route",
    imageUrl: "/thumbnails/grubhub.webp",
    imageAlt: "GrubHub home screen on a phone, listing food offers",
    imageStyle: "phone",
  },
  {
    title: "RPS ML App",
    summary:
      "A rock, paper, scissors mobile game that reads your hand gestures in real time, using a trained CNN behind a FastAPI microservice.",
    resultStrong: "96% accuracy",
    resultText: "with 150 ms average inference time.",
    tags: ["React Native", "FastAPI", "PyTorch", "OpenCV", "TensorFlow"],
    linkLabel: "View the code",
    linkHref: "https://github.com/Aashish037/rpsMlApp",
    drawing: "gesture-scan",
    imageUrl: "",
    imageAlt: "",
    imageStyle: "full",
  },
];

const skills: Skill[] = [
  {
    title: "DevOps and tools",
    tags: [
      "Linux",
      "Shell scripting",
      "Git and GitHub",
      "GitHub Actions",
      "Vercel",
      "Celery",
      "Postman",
      "Figma",
    ],
    note: "This site is checked by GitHub Actions and runs on Vercel",
  },
  {
    title: "Backend",
    tags: [
      "Django",
      "Node.js",
      "Express",
      "RESTful APIs",
      "API design",
      "Data modeling",
    ],
    note: "Django services at Riskman, FastAPI in RPS ML App",
  },
  {
    title: "Frontend",
    tags: ["React Native", "Expo", "React", "Next.js", "Tailwind CSS"],
    note: "Next.js at Riskman and in LetsMeet, React Native at Kus",
  },
  {
    title: "Languages",
    tags: ["JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"],
    note: "Python at Riskman, TypeScript in LetsMeet and GrubHub",
  },
  {
    title: "Databases",
    tags: ["PostgreSQL", "MySQL", "Redis", "Firebase"],
    note: "PostgreSQL in GrubHub",
  },
  {
    title: "Architecture",
    tags: [
      "RBAC",
      "Multi-tenant architecture",
      "API integration",
      "Agile and Scrum",
    ],
    note: "Tenant isolation at Riskman, API integration at Kus",
  },
];

const degree: Stop = {
  title: "JIS University",
  when: "Graduated July 2025",
  role: "Bachelor of Technology",
  facts: [
    { label: "Subject", text: "Computer Science and Engineering" },
    { label: "CGPA", text: "8.63" },
    { label: "Campus", text: "North 24 Parganas, West Bengal" },
  ],
  tags: [],
};

const certificates: Certificate[] = [
  {
    title: "Goldman Sachs Software Engineering Virtual Experience",
    issuer: "Forage",
    year: "2024",
    href: "https://drive.google.com/file/d/1pPmtA2xaolwtMv-kuXBFj3ma6NK9xm06/view?pli=1",
  },
  {
    title: "AI for Everyone",
    issuer: "DeepLearning.AI on Coursera",
    year: "2023",
    href: "https://drive.google.com/file/d/1wrKnF6RJBqd0y2HuXAk_BEU6AwtlJq6z/view",
  },
  {
    title: "Practical Decision-Making Using [No-code] ML on AWS",
    issuer: "Coursera",
    year: "2023",
    href: "https://drive.google.com/file/d/1jcswwAaGCf2fCIIVv7V5f3En64teQ_Mh/view",
  },
];

const contact = {
  heading: "Have something to build? Write to me.",
  text: "Email is the quickest way to reach me about a DevOps role or a project.",
};

const headings = {
  experienceTitle: "Experience",
  experienceIntro: "Backend on a live SaaS product now, mobile before it.",
  workTitle: "Selected work",
  workIntro: "Projects I built across web, mobile and machine learning.",
  skillsTitle: "Skills",
  skillsIntro: "What I use, and where I have used it.",
  educationTitle: "Education and certificates",
  educationIntro:
    "My degree, and three courses with certificates you can open.",
  certificatesTitle: "Certificates",
  certificatesWhen: "2023 to 2024",
};

export const defaultContent: Content = {
  settings: {
    site,
    hero,
    strip: { facts, placeLabel: "Based in", place: "Kolkata, India" },
    headings,
    contact,
  },
  items: { projects, experience, skills, education: [degree], certificates },
};
