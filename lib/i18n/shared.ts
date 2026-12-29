// Data that is the same in every language: contacts, links, technologies.

export const name = "Andrii Tkachuk";

const phone = "+39 351 600 9908";

export const contacts = [
  { id: "email", value: "andrii.tkachuk.fs@gmail.com", href: "mailto:andrii.tkachuk.fs@gmail.com" },
  { id: "phone", value: phone, href: "tel:+393516009908" },
  { id: "whatsapp", value: phone, href: "https://wa.me/393516009908" },
  { id: "linkedin", value: "in/andrii-tkachuk-fs", href: "https://www.linkedin.com/in/andrii-tkachuk-fs/" },
  { id: "github", value: "AndreaTkachuk", href: "https://github.com/AndreaTkachuk/" },
] as const;

export const skills = [
  { group: "languages", items: ["TypeScript", "JavaScript"] },
  { group: "react", items: ["React", "Redux Toolkit", "Next.js"] },
  { group: "styling", items: ["HTML5", "CSS3", "Sass (SCSS)", "BEM", "Material UI", "Tailwind", "Bootstrap"] },
  { group: "backend", items: ["Node.js", "Express", "NestJS", "REST API", "Fetch", "WebSockets"] },
  { group: "gis", items: ["GIS", "ArcGIS Maps SDK for JavaScript"] },
  { group: "data", items: ["SQL", "PostgreSQL", "Sequelize", "Prisma"] },
  { group: "devops", items: ["Docker", "Podman", "GitHub Actions", "Git", "GitHub", "GitLab", "Bitbucket", "SVN"] },
  { group: "also", items: ["Angular", "RxJS", "Vue", "Pinia", "PHP", "Java"] },
  { group: "testing", items: ["Jest", "Cypress", "Playwright", "Selenium"] },
  { group: "process", items: ["Scrum", "Kanban", "JIRA"] },
];

export const tech = {
  whereTech: ["JavaScript", "TypeScript", "React", "Angular", "HTML", "CSS", "BEM", "Node.js"],
  petHelsi: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS", "BEM", "Node.js", "WebSocket"],
};

export const projectLinks = {
  riflessi: {
    tech: ["Next.js", "React", "NestJS", "PostgreSQL", "Docker", "Podman", "GitHub Actions", "Cloud Run", "Vercel"],
    demo: "https://riflessi-auto.vercel.app/",
    code: "https://github.com/AndreaTkachuk/riflessi-auto",
  },
  radio: {
    tech: ["Angular", "TypeScript", "Firebase Auth", "Firestore", "Firebase Hosting"],
    demo: "https://radio-collezione.firebaseapp.com/",
    code: "https://github.com/AndreaTkachuk/radio-museum",
  },
  catalog: {
    tech: ["React", "TypeScript", "Redux", "SCSS", "REST API", "LocalStorage", "Figma"],
    demo: "https://AndreaTkachuk.github.io/Nice-gadgets-store/",
    code: "https://github.com/AndreaTkachuk/Nice-gadgets-store",
  },
};

export const sololearnCertificate = "https://www.sololearn.com/Certificate/CT-TPPGKVPJ/png";
