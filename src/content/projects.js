import { studies } from "./caseStudies";
import project5 from "../assets/project-5.jpg";
import project7 from "../assets/project-7.jpg";
import project8 from "../assets/project-8.png";
import project9 from "../assets/project9.png";
import antroph from "../assets/antroph.jpeg";
import anzen from "../assets/anzen.webp";
import cashdrive from "../assets/cashdrive.png";
import notwaiting from "../assets/notwaiting.webp";
import prodculator from "../assets/prodculator.png";
import studio14 from "../assets/studio14.webp";
import tenTrials from "../assets/10trials.webp";

export const projects = [
  {
    title: "10Trials",
    slug: "10trials",
    focus: "Personalised exam practice",
    image: tenTrials,
    imageFit: "contain",
    imageBackground: "#fdfdfd",
    description:
      "10Trials turns an exam description into practice questions drawn from the relevant curriculum. Learners can review their answers and see which topics need more practice.",
    technologies: ["OpenAI", "FastAPI", "Next.js", "PostgreSQL"],
    url: "https://10trials.vercel.app/",
  },
  {
    title: "Prodculator",
    slug: "prodculator",
    focus: "Film budgeting and planning",
    image: prodculator,
    description:
      "Prodculator reads a screenplay and brings crew costs, tax incentives and comparable productions into one report. Producers can compare locations and explain their budget to investors.",
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Anthropic",
      "OpenAI",
      "Stripe",
      "AWS",
    ],
    url: "https://app.prodculator.com/",
  },
  {
    title: "Aura by Antroph",
    slug: "aura",
    focus: "Spoken replies and expressions",
    image: antroph,
    description:
      "Aura responds to choices in an interactive story with a spoken reply. The backend streams the voice and coordinates the companion’s expressions with its speech.",
    technologies: [
      "FastAPI",
      "OpenAI",
      "WebSockets",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Sentry",
    ],
    url: "https://apps.apple.com/ng/app/aura-by-antroph/id6758225797",
  },
  {
    title: "Studio14",
    slug: "studio14",
    focus: "AI portraits from one photo",
    image: studio14,
    description:
      "Studio14 turns one photo into three coordinated studio portraits. Each shoot has a distinct combination of lighting, styling and poses.",
    technologies: ["Next.js", "FastAPI", "Black Forest Labs", "AWS"],
    url: "https://studio14-beta.vercel.app/",
    linkLabel: "Product site",
  },
  {
    title: "Magical Docs",
    slug: "magical-docs",
    focus: "Answers backed by source code",
    image: project8,
    description:
      "Magical Docs is a GitHub app that answers questions about a repository. It links each explanation to the relevant source files so readers can verify it without running the code.",
    technologies: [
      "LangChain",
      "OpenAI",
      "RAG",
      "React",
      "Node.js",
      "Embeddings",
    ],
  },
  {
    title: "Anzen",
    focus: "Security findings explained",
    image: anzen,
    imageBackground: "#101d2c",
    description:
      "Anzen helps software teams prioritise security issues before launch. Each finding includes the supporting evidence and an explanation of what could go wrong.",
    technologies: ["OpenAI", "Next.js", "Fastify", "PostgreSQL"],
    url: "https://anzen-landing-one.vercel.app/",
    linkLabel: "Product site",
  },
  {
    title: "#NotWaiting",
    focus: "AI-assisted storytelling",
    image: notwaiting,
    imageFit: "contain",
    imageBackground: "#06543b",
    description:
      "#NotWaiting helps African creators and changemakers tell their stories. It asks what they built and why it matters, then turns their answers into a draft they can edit and share.",
    technologies: ["Anthropic", "React", "Express", "Supabase"],
    url: "https://www.notwaiting.africa/",
    linkLabel: "Campaign site",
  },
  {
    title: "Nitoons Scriptwriter",
    focus: "Screenwriting and AI storytelling",
    articleSlug: "building-nitoons-cross-platform-scriptwriting",
    image: project7,
    description:
      "Nitoons Scriptwriter lets writers draft and edit screenplays on mobile. The wider Nitoons suite can read dialogue aloud, analyse scripts and generate images for scenes.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "NestJS",
      "OpenAI",
      "FFmpeg",
    ],
    url: "https://apps.apple.com/ng/app/scripts-by-nitoons/id6748554295",
  },
  {
    title: "CashDrive AirTag Fleet Monitor",
    focus: "Vehicle locations and alerts",
    image: cashdrive,
    imageFit: "scale-down",
    imageBackground: "#092c27",
    description:
      "This internal pilot reads AirTag information from Apple’s Find My app and turns it into records for a fleet dashboard. Operators can review vehicle locations and alerts without retyping each reading.",
    technologies: ["Python", "FastAPI", "React", "Tauri"],
  },
  {
    title: "TradeByBartr",
    focus: "Trading goods and services",
    category: "software",
    image: project9,
    description:
      "TradeByBartr is a marketplace for swapping goods, services and skills. Listings, chat and live updates keep both sides of a trade informed as the offer changes.",
    technologies: [
      "NestJS",
      "MongoDB",
      "React",
      "TypeScript",
      "Socket.IO",
      "Redis",
      "Paystack",
    ],
    url: "https://app.tradebybartr.com/",
    git: "https://github.com/tradebybartr",
  },
  {
    title: "OneTake Admin Dashboard",
    articleSlug: "observability-admin-dashboards-metrics-ux",
    focus: "Casting platform management",
    category: "software",
    image: project5,
    description:
      "OneTake helps casting teams manage actor profiles, auditions and videos. The dashboard brings registrations, submissions and recent activity into a single view.",
    technologies: ["React", "Node.js", "MongoDB", "Material UI"],
    url: "https://admindashboard.onetake.pro/",
  },
];

export const caseStudies = projects
  .filter((project) => project.slug)
  .map((project) => ({ ...project, ...studies[project.slug] }));
