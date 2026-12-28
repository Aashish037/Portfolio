// All page copy lives here, so roles, projects and skills can be edited without touching the layout.
// Words in [square brackets] are kept on one line (see components/copy.tsx).

export type Fact = { label: string; text: string };

export type Stop = {
  title: string;
  when: string;
  role: string;
  facts: Fact[];
  tags?: string[];
};

export type DrawingName = "video-call" | "delivery-route" | "gesture-scan";

export type Project = {
  title: string;
  summary: string;
  result: { strong: string; rest: string };
  tags: string[];
  link: { label: string; href: string };
  drawing: DrawingName;
};

export type Skill = { title: string; tags: string[]; note: string };

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  href: string;
};

export const site = {
  name: "Asish Singh",
  fullName: "Asish Kumar Singh",
  title: "Asish Singh, software developer",
  description:
    "Software developer in Kolkata building backend services, REST APIs, data models and mobile apps.",
  email: "Aashishsingh1317@gmail.com",
  resume: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/asish037/",
  github: "https://github.com/Aashish037",
};

export const navLinks = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  lead: "Software developer building",
  rolling: ["backend services", "REST APIs", "data models", "mobile apps"],
  leadLabel:
    "Software developer building backend services, REST APIs, data models and mobile apps.",
  intro:
    "I have over a year of experience in [full-stack] web and mobile development. At Riskman Consulting I build the backend of a [multi-tenant] compliance platform. Before that, I shipped React Native apps end to end.",
  caption:
    "What I work on: many clients share one platform, and each sees only its own data.",
};

export const strip = [
  {
    label: "Now",
    title: "Riskman Consulting",
    text: "Associate Software Developer",
  },
  {
    label: "Core stack",
    title: "Django, Next.js",
    text: "React Native, TypeScript",
  },
  {
    label: "Degree",
    title: "B.Tech, Computer Science",
    text: "JIS University, [CGPA 8.63]",
  },
];

export const experience: Stop[] = [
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

export const projects: Project[] = [
  {
    title: "LetsMeet",
    summary:
      "A video conferencing platform for 50+ concurrent users, with screen sharing, recording and live chat.",
    result: {
      strong: "40% lower call latency",
      rest: "after optimizing the WebRTC connections.",
    },
    tags: [
      "Next.js",
      "TypeScript",
      "Stream SDK",
      "Clerk",
      "WebRTC",
      "Tailwind CSS",
    ],
    link: {
      label: "Open the live site",
      href: "https://meetup-steel-sigma.vercel.app/",
    },
    drawing: "video-call",
  },
  {
    title: "GrubHub",
    summary:
      "A cross-platform food delivery app with Google sign-in, a real-time cart and order tracking.",
    result: {
      strong: "35% shorter API response time",
      rest: "through query optimization.",
    },
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "Zustand",
      "Appwrite",
      "PostgreSQL",
    ],
    link: {
      label: "View the code",
      href: "https://github.com/Aashish037/GrubHub",
    },
    drawing: "delivery-route",
  },
  {
    title: "RPS ML App",
    summary:
      "A rock, paper, scissors mobile game that reads your hand gestures in real time, using a trained CNN behind a FastAPI microservice.",
    result: {
      strong: "96% accuracy",
      rest: "with 150 ms average inference time.",
    },
    tags: ["React Native", "FastAPI", "PyTorch", "OpenCV", "TensorFlow"],
    link: {
      label: "View the code",
      href: "https://github.com/Aashish037/rpsMlApp",
    },
    drawing: "gesture-scan",
  },
];

export const skills: Skill[] = [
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
    tags: [
      "JavaScript",
      "TypeScript",
      "Python",
      "SQL",
      "HTML5",
      "CSS3",
      "Shell scripting",
    ],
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
  {
    title: "Tools",
    tags: ["Linux", "Celery", "Git and GitHub", "Postman", "Figma", "Vercel"],
    note: "LetsMeet runs on Vercel, project code is on GitHub",
  },
];

export const degree: Stop = {
  title: "JIS University",
  when: "Graduated July 2025",
  role: "Bachelor of Technology",
  facts: [
    { label: "Subject", text: "Computer Science and Engineering" },
    { label: "CGPA", text: "8.63" },
    { label: "Campus", text: "North 24 Parganas, West Bengal" },
  ],
};

export const certificatesWhen = "2023 to 2024";

export const certificates: Certificate[] = [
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

export const contact = {
  heading: "Have something to build? Write to me.",
  text: "Email is the quickest way to reach me about a role or a project.",
};
