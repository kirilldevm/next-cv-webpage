export const profile = {
  name: "Kirill Makliuk",
  shortName: "Kirill M.",
  title: "Full-Stack Developer",
  location: "Remote",
  availability: "Available for work",
  email: "kirill.makliuk.dev@gmail.com",
  github: "https://github.com/kirilldevm",
  githubLabel: "github.com/kirilldevm",
  linkedin: "https://www.linkedin.com/in/kirill-makliuk-47b168315",
  linkedinLabel: "linkedin.com/in/kirill-makliuk-47b168315",
  youtubeId: "bMqMBjpwK74",
  cvPdf: "/kirill-makliuk-cv.pdf",
  photo: "/kirill-makliuk.jpg",
  logo: "/logo.png",
  headline: "Full-Stack Developer — TypeScript SaaS, LLM integrations, and production APIs.",
  subheadline:
    "Five years of commercial work: React and Next.js on the client, NestJS on the server, OpenAI / Claude / Gemini in the product, AWS when jobs and files need it.",
  pageDescription:
    "Kirill Makliuk is a remote full-stack developer with five years of commercial TypeScript work. He builds React and Next.js interfaces, NestJS APIs, and production LLM features with OpenAI, Claude, and Gemini — including meeting recaps, EdTech coaching, and B2B research SaaS.",
}

export const summary = `Results-driven Full-Stack Developer specializing in TypeScript, React/Next.js, and NestJS. I own features across frontend, backend, and cloud — real-time UIs, AI-assisted workflows, media/transcription pipelines, partner APIs, and MCP connectivity. GitHub bio: LLM integration and AI agents, plus JavaScript/TypeScript, AWS, Docker, OpenAI, and Anthropic. Recent commercial work includes automated meeting recaps, AI-powered essay feedback, and production REST APIs.`

export const about = {
  kicker: "// about",
  title: "Full-Stack Developer",
  subtitle: "Frontend, Backend & Cloud Infrastructure.",
  paragraphs: [
    "**Full-Stack Developer** with 5 years of commercial experience building TypeScript SaaS. I work across the lifecycle — React and Next.js interfaces, NestJS APIs, and production deploys that have to survive real traffic.",
    "On the front-end I specialize in **JavaScript** and **TypeScript**, using **React** and **Next.js**. I build dashboards, multi-step workflows, and data-heavy tables with **Tailwind CSS**, **shadcn/ui**, **Material UI**, **TanStack Query**, and **Zustand**.",
    "On the backend I ship **Node.js**, **NestJS**, and **Express** services with **PostgreSQL**, **MongoDB**, **Prisma**, **Redis**, and **Elasticsearch**. I integrate **Stripe**, **OAuth 2.0**, **JWT**, and real-time features with **WebSockets** and **Socket.IO**.",
    "Recent product work is AI that stays in the app: **OpenAI**, **Anthropic Claude**, and **Google Gemini** with structured outputs and fallbacks. Cloud and DevOps: **AWS** (EC2, S3, Lambda, RDS, CloudFront), **Docker**, **Terraform**, and **CI/CD**.",
  ],
  facts: [
    { value: "5+ Years exp." },
    { value: "Remote availability" },
    { value: "SaaS & AI products" },
    { value: "B2 English" },
  ],
}

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Vite",
      "next-intl",
    ],
  },
  {
    title: "UI & styling",
    items: [
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Material UI",
      "HTML5",
      "CSS3",
      "Framer Motion",
      "Three.js",
    ],
  },
  {
    title: "AI",
    items: ["OpenAI", "Anthropic Claude", "Google Gemini", "DeepSeek", "Grok", "MCP"],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "REST",
      "GraphQL",
      "WebSockets",
      "Socket.IO",
      "BullMQ",
      "Kafka",
      "RabbitMQ",
      "JWT",
      "OAuth 2.0",
      "Passport",
      "RBAC",
    ],
  },
  {
    title: "Databases",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "Prisma",
      "TypeORM",
      "Firebase",
      "Supabase",
      "DynamoDB",
    ],
  },
  {
    title: "DevOps & cloud",
    items: [
      "AWS",
      "S3",
      "Lambda",
      "EC2",
      "CloudFront",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "Testing & tools",
    items: ["Jest", "Vitest", "Sentry", "Stripe"],
  },
]

export const projects = [
  {
    id: "notero",
    name: "Notero AI",
    role: "Full-Stack Developer",
    tag: "AI meetings",
    url: "https://notero.ai/en",
    summary:
      "AI meeting platform that captures, transcribes, and summarizes Google Meet, Teams, and Zoom — bots, Chrome extension, partner APIs, and AWS media pipelines.",
    stack: [
      "Next.js",
      "NestJS",
      "OpenAI",
      "Anthropic Claude",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "AWS S3",
      "Lambda",
      "CloudFront",
      "Terraform",
      "Socket.IO",
      "MCP",
    ],
  },
  {
    id: "trackmate",
    name: "TrackMate",
    role: "Full-Stack Developer",
    tag: "Fleet SaaS",
    url: "https://www.trackmategps.com/shop/",
    summary:
      "Fleet management and telematics for logistics: live GPS, telemetry dashboards, trip playback, alerts, and Elasticsearch search over operational data.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Elasticsearch",
      "Socket.IO",
      "Mapbox",
      "Google Maps",
      "Passport",
      "OAuth 2.0",
      "JWT",
      "AWS EC2",
      "RDS",
    ],
  },
  {
    id: "metric",
    name: "Metric+",
    role: "Full-Stack Developer",
    tag: "3D production",
    url: "https://metric-iota.vercel.app",
    summary:
      "Tile quoting platform with a Room Builder, Three.js visualizer, cut/mitre geometry, and DXF/PDF/XLSX export for manufacturing.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Three.js",
      "React Three Fiber",
      "shadcn/ui",
      "Supabase",
      "Vitest",
      "DXF",
    ],
  },
  {
    id: "goodgoblin",
    name: "GoodGoblin",
    role: "Full-Stack Developer",
    tag: "EdTech AI",
    url: "https://www.goodgoblin.ai/",
    summary:
      "College-admissions SaaS with Reach/Target/Safety matching, essay coaching, and a unified OpenAI / Claude / Gemini layer with Stripe plans.",
    stack: [
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "Stripe",
      "structured outputs",
    ],
  },
  {
    id: "synthro",
    name: "Synthro Search",
    role: "Full-Stack Developer",
    tag: "B2B AI",
    url: "https://synthrosearch.com/",
    summary:
      "AI research product for PE and corporate buyers: natural-language company discovery, strategic-fit scoring, and deal workflows.",
    stack: [
      "Next.js",
      "TypeScript",
      "OpenAI",
      "Google Gemini",
      "NextAuth",
      "Framer Motion",
      "PWA",
      "Google Calendar",
    ],
  },
  {
    id: "movers",
    name: "Sam Movers 4u",
    role: "Full-Stack Developer",
    tag: "Lead gen",
    url: "https://sammovers4u.com/",
    summary:
      "Removal-company site with SEO location pages, quote forms, PostgreSQL leads, and AWS Lambda notifications into WhatsApp.",
    stack: [
      "Next.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "AWS Lambda",
      "WhatsApp",
      "SSR/SSG",
      "SEO",
    ],
  },
]

export const githubProjects = [
  {
    id: "helpdesk",
    name: "AI helpdesk",
    tag: "AI agents",
    url: "https://github.com/kirilldevm/claude-fullstack-helpdes-app",
    summary: "AI-powered ticket management for support teams — Claude-backed workflows on a TypeScript full-stack app.",
  },
  {
    id: "kafka",
    name: "Ecommerce + Kafka",
    tag: "Microservices",
    url: "https://github.com/kirilldevm/ecommerce-kafka-docker-es",
    summary: "Event-driven e-commerce with microservices, Kafka, Docker Compose, and a React frontend.",
  },
  {
    id: "toolrent",
    name: "ToolRent console",
    tag: "Supabase",
    url: "https://github.com/kirilldevm/supabase-ts-vite-toolrent-app",
    summary: "Operator console for rental inventory: Vite, React, Supabase CLI, auth, RBAC, and row-level security.",
  },
  {
    id: "ses",
    name: "AWS SES sender",
    tag: "Serverless",
    url: "https://github.com/kirilldevm/aws-ses-email-sender",
    summary: "Lambda + API Gateway REST endpoint that sends mail through Amazon SES.",
  },
  {
    id: "issues",
    name: "Next.js issue tracker",
    tag: "SaaS UI",
    url: "https://github.com/kirilldevm/next-issue-tracker",
    summary: "Issue tracker in Next.js and TypeScript for managing software work items.",
  },
  {
    id: "socket",
    name: "Socket.IO load test",
    tag: "Realtime",
    url: "https://github.com/kirilldevm/socketio-performance-load-test",
    summary: "Performance harness for Socket.IO — React UI, Node server, and a Node client that simulates load.",
  },
]

export const employment = [
  {
    id: "incode",
    company: "Incode Group",
    role: "Full-Stack Engineer",
    workMode: "Remote",
    period: "2024 — 2026",
    duration: "about 2 years",
    stack: ["React", "Next.js", "Node.js", "TypeScript", "SaaS & AI"],
    bullets: [
      "Worked as a Full-Stack Engineer on SaaS platforms, AI-powered applications, and custom web products across multiple industries, including EdTech, business intelligence, and logistics.",
      "Deliver end-to-end features across EdTech SaaS, real estate, enterprise insurance and AI-powered B2B platforms.",
      "Design and ship REST APIs and backend services in Node.js and NestJS backed by PostgreSQL, MongoDB and Supabase.",
      "Build data-intensive React and Next.js interfaces: dashboards, paginated tables, advanced filtering and multi-step workflows.",
      "Implement authentication and authorization systems using OAuth 2.0, JWT and RBAC.",
      "Integrate Stripe subscription billing, Socket.IO real-time communication and LLM providers (OpenAI, Gemini, DeepSeek, Grok).",
      "Contribute to CI/CD pipelines, code reviews, testing, debugging and production deployments.",
      "Collaborate with QA engineers, designers and product owners in Agile/Scrum teams.",
    ],
  },
  {
    id: "natife",
    company: "Natife",
    role: "Full-Stack Engineer · Web Developer",
    workMode: "Remote",
    period: "2022 — 2024",
    duration: "about 2 years",
    stack: ["React", "Next.js", "Node.js", "TypeScript"],
    bullets: [
      "Worked as a Full-Stack Developer, contributing to the development and maintenance of commercial web applications and custom software solutions.",
    ],
  },
]

export const education = [
  {
    id: "nuwee",
    school: "National University of Water and Environmental Engineering",
    degree: "Bachelor's degree",
    field: "Computer Science",
    detail: "Bachelor of Computer Science (BCompSc). Technical Professional College of NUWEE.",
  },
  {
    id: "itstep",
    school: "IT STEP Computer Academy",
    degree: "IT STEP Computer Academy",
    field: "",
  },
]

export const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]
