// Everything shown on the site and printed in the CV lives here.
export const profile = {
  name: "Ki Arifin",
  role: "Full Stack Developer",
  location: "Phnom Penh, Cambodia",
  address: "2nd Bridge Prek Leap, National Road Number 6, Phnom Penh",
  email: "arifinki0001@gmail.com",
  phone: "+855 93 569 289",
  github: "https://github.com/Arifindepayjr1",
  cv: "/Ki-Arifin-CV.pdf",
  about: [
    "Full Stack Developer with hands-on experience building web and mobile applications using React, Flutter, and Node.js.",
    "Experienced in backend development with NestJS, TypeScript, RESTful API design, and PostgreSQL database management. Skilled in developing scalable backend services, integrating third-party tools, and working with Docker-based environments.",
    "Passionate about writing clean, maintainable code and continuously improving software engineering skills.",
  ],
};

export type Work = {
  id: string;
  title: string;
  kind: string;
  role: string;
  period: string;
  points: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const work: Work[] = [
  {
    id: "tms",
    title: "CamCyber Training Management System",
    kind: "Internship",
    role: "Full Stack Developer Intern",
    period: "Apr 2026 – Aug 2026",
    points: [
      "Primarily contributed to the CV Management Module, implementing backend functionality for trainees to create and manage their professional profiles.",
      "Developed RESTful APIs and CRUD operations for CV sections, including personal information, education, work experience, skills, languages, achievements, projects, references, and interests.",
      "Worked with NestJS, TypeScript, TypeORM, and PostgreSQL to implement backend logic and manage structured CV data and database relationships.",
      "Integrated JSReport to generate bilingual CV documents in PDF format, with preview and download functionality.",
      "Participated in API testing, frontend-backend integration, bug fixing, and backend validation using Bruno and GitLab.",
    ],
    stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL", "JSReport"],
    links: [{ label: "Visit the platform", href: "https://tms.dev.camcyber.com" }],
  },
  {
    id: "codify",
    title: "Codify",
    kind: "School project",
    role: "Backend Developer, code runner",
    period: "Sep 2025 – Apr 2026",
    points: [
      "Developed a scalable NestJS backend for executing user-submitted code in secure, isolated Docker containers.",
      "Designed and managed Docker and Docker Compose environments to orchestrate multiple execution services efficiently.",
      "Implemented asynchronous job processing using BullMQ, enabling the system to handle 300+ concurrent student code executions reliably.",
      "Ensured secure sandboxed execution, preventing system-level access and enforcing isolation.",
      "Built APIs to execute test cases and return structured results in real time.",
      "Followed Agile development practices, delivering features incrementally and validating progress sprint by sprint with the team.",
    ],
    stack: ["NestJS", "Docker", "BullMQ", "Redis", "PostgreSQL"],
    links: [
      { label: "Try it in the browser", href: "https://codify-code-runner.vercel.app/" },
      { label: "API docs", href: "https://codify-backend-71pi.onrender.com/api" },
      { label: "Read the code", href: "https://github.com/Arifindepayjr1/Codify-Backend" },
    ],
  },
  {
    id: "nham",
    title: "Nham Nham",
    kind: "School project",
    role: "Mobile Developer and Project Coordinator",
    period: "Nov 2025 – Jan 2026",
    points: [
      "Led development of a Flutter-based mobile application, handling both frontend and backend integration.",
      "Designed and implemented reusable UI widgets to improve code maintainability and development speed.",
      "Developed multiple screens with smooth navigation flow, enhancing user experience.",
      "Implemented add-to-cart and ordering features for seamless food ordering.",
      "Integrated local storage to persist user order information, with lightweight state management for efficient UI updates.",
      "Coordinated team workflow and ensured timely delivery of project milestones.",
    ],
    stack: ["Flutter", "Dart", "Google Maps", "Local storage"],
    links: [
      { label: "Try it in the browser", href: "https://arifindepayjr1.github.io/Nham-Nham/" },
      { label: "Read the code", href: "https://github.com/Arifindepayjr1/Nham-Nham" },
    ],
  },
  {
    id: "blue",
    title: "Blue Horizon",
    kind: "School project",
    role: "Lead Full Stack Developer",
    period: "May 2025 – Jul 2025",
    points: [
      "Led the development team and coordinated the project workflow.",
      "Built the frontend and an MVC-based backend for a blogging platform.",
      "Created RESTful APIs for posts, comments, likes, tags, users and save-for-later, with hand-written SQL.",
      "Implemented user authentication with hashed passwords.",
    ],
    stack: ["React", "Express.js", "PostgreSQL", "Cloudinary"],
    links: [
      { label: "Open the site", href: "https://blue-horizon-five-gamma.vercel.app/dashboard" },
      { label: "Read the code", href: "https://github.com/Arifindepayjr1/Blue-Horizon" },
    ],
  },
];

// Shown on the site only: it isn't part of the CV. The repository is private, so there is no link.
export const merl: Work = {
  id: "merl",
  title: "Merl 1 Jivit",
  kind: "Personal project",
  role: "Mobile Developer",
  period: "Jan 2026",
  points: [],
  stack: ["Flutter", "Dart", "Riverpod", "Dio", "TMDB API"],
  links: [{ label: "Try it in the browser", href: "https://www.arifin.live/merl/" }],
};

export const skills: [string, string[]][] = [
  ["Frontend", ["React", "Angular", "JavaScript", "HTML", "CSS"]],
  ["Backend", ["Node.js", "Express.js", "NestJS"]],
  ["Mobile", ["Flutter", "Dart"]],
  ["Database", ["PostgreSQL"]],
  ["Tools", ["Docker", "Git & GitHub", "Jira", "Bordio"]],
  ["Other", ["REST APIs", "Telegram Bot", "JSReport", "Nodemailer", "Bruno"]],
];

export const softSkills = ["Problem solving", "Communication", "Team collaboration", "Adaptability"];

export const education = {
  school: "Cambodia Academy of Digital Technology (CADT)",
  degree: "Bachelor Degree in Computer Science",
  major: "Major in Software Engineering",
  period: "2024 – Present",
};

export const languages: [string, string][] = [
  ["Khmer", "Native language"],
  ["English", "Fluent"],
];
