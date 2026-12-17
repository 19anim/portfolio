import ancestorsTree from "../assets/ancestorstree.png";
import fcoHub from "../assets/fcohub.png";
import playAndShare from "../assets/playandshare.png";

export const navItems = [
  ["01", "about", "About"],
  ["02", "experience", "Experience"],
  ["03", "projects", "Projects"],
  ["04", "contact", "Contact"],
];

export const skills = [
  "React",
  "Redux Toolkit",
  "JavaScript (ES6+)",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "gRPC",
  "Tailwind CSS",
  "REST APIs",
  "MCP servers",
  "Playwright",
  "Vitest",
  "Git",
];

export const experience = [
  {
    period: "Jul 2025 - Present",
    company: "Fujifilm Business Innovation Vietnam",
    role: "Senior Software Engineer",
    description:
      "P5-rated key engineer on the Copy application for Fujifilm's enterprise MFP Panel UI. I take most of the team's hardest tickets, build Panel UI features in JavaScript over gRPC with C++ backend work when needed, review teammates' code, solutions and implementation docs, and run knowledge-sharing sessions. I also build the team's tooling: Work Support, an Electron desktop app that puts daily tasks, deadlines, PR status, agent-generated unit tests and printer ROM installs in one place; a one-click Japanese test-case translator for Confluence (~99% less effort); a PR analysis extension and an Excel reporting app (~90% less effort each); and an MCP server that gives AI agents Copy domain knowledge.",
    tools: ["JavaScript", "gRPC", "C++", "Node.js", "MCP", "Electron", "AI agents", "Browser extensions", "Jira", "Confluence", "Bitbucket"],
  },
  {
    period: "Apr 2022 - Jul 2025",
    company: "Bosch Global Software Technologies",
    role: "Frontend Developer",
    description:
      'Developed and maintained workflow-based enterprise applications on an internal platform integrated with Jira, used in production by multiple teams. Worked directly with customers to turn business needs into tailored solutions, mentored interns, and collaborated with international Agile teams. Recognized as "Associate of the Month" in October 2024.',
    tools: ["JavaScript", "HTML & CSS", "Jira", "Agile/Scrum", "Customer collaboration"],
  },
  {
    period: "Jan 2021 - Mar 2022",
    company: "Netcompany",
    role: "QA/QC Engineer",
    description:
      "Performed functional and regression testing for Sedex, a UK-based audit platform, to keep releases stable. Reported and tracked defects and worked with developers and stakeholders to validate business requirements.",
    tools: ["Functional testing", "Regression testing", "Postman"],
  },
];

export const projects = [
  {
    number: "01",
    title: "AncestorsTree",
    type: "Full-stack collaborative family-tree PWA",
    image: ancestorsTree,
    description:
      "A collaborative family-tree (gia phả) platform for Vietnamese families: co-edit large trees on a scrapbook-style board, with death-anniversary reminders from the Vietnamese lunar calendar by email and web push. A custom React Flow layout in a Web Worker opens a 2,000-person tree in 0.8 s instead of 12.2 s.",
    tools: ["React", "TypeScript", "React Flow", "Node.js", "Express", "MongoDB", "Zod", "Playwright"],
    href: "https://ancestorstree.netlify.app/",
  },
  {
    number: "02",
    title: "FCO Hub",
    type: "Full-stack FC Online companion platform",
    image: fcoHub,
    description:
      "An FC Online companion platform built solo end-to-end: advanced player search, a drag-and-drop squad builder, upgrade simulation, and live team-color evaluation. Backed by a layered Express API with a permission-based admin system and audit logging, plus an automated Playwright/Cheerio data pipeline that keeps player data in sync.",
    tools: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Playwright", "Cheerio", "Vitest"],
    href: "https://fcodaphim.netlify.app/",
  },
  {
    number: "03",
    title: "Play And Share",
    type: "Full-stack travel platform",
    image: playAndShare,
    description:
      "A social travel app for sharing destinations, building drag-and-drop trip timelines, collaborative trip planning, and splitting expenses with friends. Deployed on Netlify and Render with a cron keep-alive job to avoid cold starts.",
    tools: ["React", "Redux Toolkit", "DnD-Kit", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Cloudinary"],
    href: "https://playandshare.netlify.app/",
  },
];

export const otherProjects = [
  {
    number: "01",
    title: "TAMT Wedding",
    type: "Online wedding invitation",
    description:
      "A responsive wedding invitation with event details, schedules, location information, mobile-optimized animations, and RSVP management for guests.",
    tools: ["React", "Tailwind CSS", "Motion", "DaisyUI", "SheetDB"],
    href: "https://tamtwedding.netlify.app/",
  },
  {
    number: "02",
    title: "JAGERTHEJAGER Shop",
    type: "Full-stack e-commerce",
    description:
      "An online store with product browsing, accounts, cart and checkout flows, shipping estimates, plus an admin dashboard for products and orders.",
    tools: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    href: "https://jagerthejagershop.netlify.app/",
  },
];
