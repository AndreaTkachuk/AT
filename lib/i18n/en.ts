import { projectLinks, sololearnCertificate, tech } from "./shared";

export const en = {
  role: "Full-Stack Developer",
  description: "Full-Stack Developer in Rome: TypeScript, React, Next.js, NestJS and web GIS.",
  location: "Rome, Italy · remote · open to relocating to Milan",
  typed: ["Full-Stack Developer", "TypeScript · React · Next.js · NestJS", "Web GIS with ArcGIS Maps SDK"],
  ui: { scroll: "↓ scroll down", demo: "demo", code: "code", courses: "courses", languageSwitcher: "Language" },
  pdf: {"download":"Download CV (PDF)","summary":"Summary","skills":"Skills","experience":"Experience","projects":"Projects","previous":"Previous experience","education":"Education","courses":"Additional education","achievements":"Achievements","languages":"Languages"},
  skillGroups: {"languages":"Languages","react":"React","styling":"Styling","backend":"Backend","gis":"GIS","data":"Data","devops":"DevOps","also":"Also","testing":"Testing","process":"Process"},
  contactLabels: { email: "email", phone: "phone", whatsapp: "whatsapp", linkedin: "linkedin", github: "github" },
  about:
    "Full-Stack Developer with professional experience in TypeScript and JavaScript, combined with a Master's Degree in Software Engineering. Within a year took ownership of a complex web GIS application (Angular, TypeScript, ArcGIS Maps SDK) used by public administrations in several Italian regions, delivered two production releases, and now lead two client projects together with junior developers. I estimate effort in days, make technical decisions and communicate directly with clients. Building my React stack (Next.js, NestJS, PostgreSQL, GitHub Actions) in personal projects.",
  experience: [
    {
      period: "June 2025 — present",
      role: "Frontend Developer",
      company: "Where Tech srl, Rome",
      tech: tech.whereTech,
      points: [
        "Cut the application's initial load time by 20% by loading its widgets on first use instead of at startup.",
        "Upgraded the ArcGIS Maps SDK for JavaScript, added new functionality and delivered two production releases.",
        "Modernised a legacy PHP/Joomla map application: replaced the outdated map component, updated Bootstrap and restored advanced search and metadata features.",
        "Took ownership of the project, then of a second one (Vue): distribute tasks between two junior developers, review their code, estimate effort in days, choose technologies and talk directly to clients from several Italian regions.",
        "Adding AI to the application: integrated the Esri ArcGIS Assistant and building a custom LLM assistant with switchable models and a whitelist of allowed actions (in progress).",
      ],
    },
    {
      period: "Oct 2024 — Oct 2026",
      role: "Frontend Developer",
      company: "Pet Helsi (volunteer project), Ukraine",
      tech: tech.petHelsi,
      points: [
        "Contributed to a web application for managing and tracking pets as part of a team (React, Next.js, TypeScript, Tailwind CSS).",
        "Built responsive interface components and integrated REST APIs.",
      ],
    },
  ],
  projects: [
    {
      title: "Riflessi di auto",
      text: "Car catalogue and comparison platform for the Italian market. Authentication and role permissions in NestJS; API and web app containerised; GitHub Actions runs tests on every push and deploys the API to Google Cloud Run. Frontend on Vercel, PostgreSQL on Neon.",
      ...projectLinks.riflessi,
    },
    {
      title: "Radio museum",
      text: "Gallery website for a private radio collector: a public read-only gallery of vintage radios and an admin panel where the client adds, edits and deletes radios and photos himself.",
      ...projectLinks.radio,
    },
    {
      title: "React Phone Catalog",
      text: "Responsive web app for browsing and purchasing devices, with bilingual support, dark and light themes, advanced filtering and loading animations.",
      ...projectLinks.catalog,
    },
  ],
  previous: [
    {
      period: "April 2022 — Nov 2024",
      role: "Truck Driver",
      company: "FMTrasporti",
      points: ["Planned and optimised delivery routes across Italy to ensure timely shipments.", "Gained proficiency in Italian."],
    },
    {
      period: "April 2007 — Nov 2021",
      role: "Sales Manager",
      company: "Helga LTD",
      points: [
        "Coordinated sales team activities and conducted client needs assessments.",
        "Screened and trained new hires.",
        "Developed and implemented sales strategies.",
        "Maintained strong client relationships.",
      ],
    },
  ],
  education: [
    { period: "2002 — 2007", title: "Master's Degree in Software Engineering", place: 'Institute of Management and Economics "Galytska Academy"' },
  ],
  courses: [
    { title: "Full Stack course, Mate academy (Git, HTML, CSS, JavaScript, TypeScript, React)" },
    { title: "JavaScript course, SoloLearn", href: sololearnCertificate },
    { title: "SoftServe React Marathon" },
    { title: "Codewars: 200 katas completed" },
  ] as { title: string; href?: string }[],
  achievements: [
    "Within a year took ownership of a complex web GIS application used by public administrations in different Italian regions.",
    "Promoted to Lead Client Manager after two years, entrusted with high-value, special clients due to consistent performance and relationship-building skills.",
  ],
  languages: [
    { name: "Ukrainian", level: "Native" },
    { name: "English", level: "Upper-intermediate" },
    { name: "Italian", level: "Upper-intermediate" },
    { name: "Polish", level: "Intermediate" },
  ],
};

export type Dictionary = typeof en;
