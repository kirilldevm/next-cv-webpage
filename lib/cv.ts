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
  title: "About me",
  lead: "I’m Kirill Makliuk — a full-stack developer who likes products that still work after the demo.",
  paragraphs: [
    "I have about five years building TypeScript SaaS: React and Next.js on the client, Node.js and NestJS on the server, PostgreSQL in the middle, and AWS when files, jobs, or traffic actually need it. Day to day that means dashboards, auth, partner APIs, and the unglamorous glue — billing checks, retries, and recovery when a meeting bot or a transcription job fails.",
    "The thread through my recent work is AI that stays inside the product. On GitHub I describe myself as LLM integration and AI agents; in production that looks like OpenAI, Anthropic Claude, and Google Gemini with structured outputs, fallbacks, and async jobs — meeting recaps on Notero.ai, essay coaching on GoodGoblin, company research on Synthro. I would rather ship a boring fallback than a clever prompt that dies in production.",
    "I learn by building. I keep a public GitHub with dozens of full-stack experiments — Kafka ecommerce, Supabase consoles, serverless SES, GraphQL, Socket.IO load tests — so the next client problem is rarely the first time I have touched the stack. I work in English (B2) and Ukrainian, remotely, and I am open to full-time or contract product work.",
  ],
  facts: [
    { label: "Experience", value: "5 years in IT" },
    { label: "Engagement", value: "Full-time · contract" },
    { label: "Work", value: "Remote · available" },
    { label: "Education", value: "BCompSc · Computer Science" },
    { label: "English", value: "B2 · Upper-Intermediate" },
    { label: "Focus", value: "AI-native TypeScript SaaS" },
  ],
}

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Material UI",
      "Framer Motion",
      "Three.js",
      "Vite",
      "TanStack Query",
      "Zustand",
      "Redux Toolkit",
      "React Hook Form",
      "Zod",
      "next-intl",
    ],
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
      "Prisma",
      "TypeORM",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "JWT",
      "OAuth 2.0",
      "Passport",
      "RBAC",
    ],
  },
  {
    title: "AI & cloud",
    items: [
      "OpenAI",
      "Anthropic Claude",
      "Google Gemini",
      "DeepSeek",
      "Grok",
      "MCP",
      "AWS",
      "S3",
      "Lambda",
      "EC2",
      "CloudFront",
      "DynamoDB",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "CI/CD",
      "Firebase",
      "Supabase",
      "Stripe",
      "Sentry",
      "Jest",
      "Vitest",
    ],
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

export const experience = [
  {
    id: "notero",
    title: "Full-Stack Developer — Notero.ai",
    period: "AI-powered meeting platform",
    bullets: [
      "Partner integration API: API-key auth, bot session init, billing checks, transcript endpoints, and a UI for status and failures.",
      "NestJS transcription via Recall and Soniox — speaker-aware splits, concurrent processing, per-participant streams for long recordings.",
      "Bot dispatch: org-scoped naming, one-bot-per-meeting dedupe, and recovery for weekly recurring calendar events.",
      "MCP servers with Terraform (EC2, security groups, CloudWatch, SNS), Docker Compose, and GitHub Actions.",
      "AWS media path: S3, CloudFront, Lambda, IAM, SNS; Chrome extension mixes tab audio with the mic and live translation on Meet/Teams.",
      "next-intl marketing including Ukrainian, CTA and SEO metadata, and Markdown-to-HTML meeting recap emails.",
    ],
  },
  {
    id: "trackmate",
    title: "Full-Stack Developer — TrackMate",
    period: "SaaS · fleet & telematics",
    bullets: [
      "Live GPS and route visualization with Google Maps and Mapbox.",
      "Telemetry dashboards, trip playback, and operational reporting.",
      "WebSocket vehicle status sync and Elasticsearch search over fleet data.",
      "Passport / OAuth2 / JWT RBAC and AWS EC2, S3, and RDS.",
    ],
  },
  {
    id: "metric",
    title: "Full-Stack Developer — Metric+",
    period: "Production quoting · 3D",
    bullets: [
      "Room Builder for custom surfaces, doors, niches, and shower zones.",
      "Tile layout, L-cuts, mitre joints, and dihedral angle calculations.",
      "Three.js / R3F 3D preview kept in sync with 2D layouts.",
      "DXF, PDF, and XLSX exports plus Vitest coverage on geometry.",
    ],
  },
  {
    id: "other",
    title: "Full-Stack Developer — GoodGoblin, Synthro, Sam Movers",
    period: "EdTech, M&A research, lead-gen sites",
    bullets: [
      "Multi-provider LLM essay coaching with structured output validation and Redis caching.",
      "PE target discovery UI, NextAuth, and demo booking with Google Calendar.",
      "SEO-first Next.js + Express lead platform with Lambda-triggered WhatsApp alerts.",
    ],
  },
]

export const education = [
  {
    id: "nuwee",
    school: "National University of Water and Environmental Engineering",
    degree: "Bachelor's degree",
    field: "Computer Science",
    period: "2022 — 2026",
    detail: "Bachelor of Computer Science (BCompSc). Technical Professional College of NUWEE.",
  },
  {
    id: "itstep",
    school: "IT STEP Computer Academy",
    degree: "IT STEP Computer Academy",
    field: "",
    period: "2019 — 2021",
  },
]

export const courses = [
  "Building Generative AI Apps to Talk to Your Data",
  "AWS Essential Training for Developers",
  "Rust AWS Lambda",
]

export const languages = [
  { name: "English", level: "B2 · Upper-Intermediate" },
  { name: "Ukrainian", level: "Native" },
]

export const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]
