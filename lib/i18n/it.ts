import type { Dictionary } from "./en";
import { projectLinks, sololearnCertificate, tech } from "./shared";

export const it: Dictionary = {
  role: "Sviluppatore Full-Stack",
  description: "Sviluppatore Full-Stack a Roma: TypeScript, React, Next.js, NestJS e web GIS.",
  location: "Roma, Italia · da remoto · disponibile al trasferimento a Milano",
  typed: ["Sviluppatore Full-Stack", "TypeScript · React · Next.js · NestJS", "Web GIS con ArcGIS Maps SDK"],
  ui: { scroll: "↓ scorri", demo: "demo", code: "codice", courses: "corsi", languageSwitcher: "Lingua" },
  pdf: {"download":"Scarica CV (PDF)","summary":"Profilo","skills":"Competenze","experience":"Esperienza","projects":"Progetti","previous":"Esperienze precedenti","education":"Istruzione","courses":"Formazione aggiuntiva","achievements":"Risultati","languages":"Lingue"},
  skillGroups: {"languages":"Linguaggi","react":"React","styling":"Stili","backend":"Backend","gis":"GIS","data":"Dati","devops":"DevOps","also":"Altro","testing":"Testing","process":"Metodologie"},
  contactLabels: { email: "email", phone: "telefono", whatsapp: "whatsapp", linkedin: "linkedin", github: "github" },
  about:
    "Sviluppatore Full-Stack con esperienza professionale in TypeScript e JavaScript e una laurea magistrale in Ingegneria del Software. In un anno ho preso in carico una complessa applicazione web GIS (Angular, TypeScript, ArcGIS Maps SDK) usata dalle pubbliche amministrazioni di diverse regioni italiane, ho consegnato due release in produzione e oggi guido due progetti per clienti insieme a sviluppatori junior. Stimo i tempi in giornate, prendo decisioni tecniche e comunico direttamente con i clienti. Nei progetti personali sto costruendo il mio stack React (Next.js, NestJS, PostgreSQL, GitHub Actions).",
  experience: [
    {
      period: "Giugno 2025 — oggi",
      role: "Frontend Developer",
      company: "Where Tech srl, Roma",
      tech: tech.whereTech,
      points: [
        "Ho ridotto del 20% il tempo di caricamento iniziale dell'applicazione caricando i widget al primo utilizzo anziché all'avvio.",
        "Ho aggiornato l'ArcGIS Maps SDK for JavaScript, aggiunto nuove funzionalità e consegnato due release in produzione.",
        "Ho modernizzato un'applicazione cartografica legacy in PHP/Joomla: sostituito il componente mappa obsoleto, aggiornato Bootstrap e ripristinato la ricerca avanzata e i metadati.",
        "Ho preso in carico il progetto e poi un secondo (Vue): distribuisco le attività tra due sviluppatori junior, ne revisiono il codice, stimo i tempi in giornate, scelgo le tecnologie e parlo direttamente con clienti di diverse regioni italiane.",
        "Sto integrando l'IA nell'applicazione: ho aggiunto l'Esri ArcGIS Assistant e sto sviluppando un assistente LLM su misura con modelli intercambiabili e una whitelist di azioni consentite (in corso).",
      ],
    },
    {
      period: "Ottobre 2024 — Ottobre 2026",
      role: "Frontend Developer",
      company: "Pet Helsi (progetto di volontariato), Ucraina",
      tech: tech.petHelsi,
      points: [
        "Ho contribuito in team a un'applicazione web per la gestione e il monitoraggio degli animali domestici (React, Next.js, TypeScript, Tailwind CSS).",
        "Ho realizzato componenti di interfaccia responsive e integrato API REST.",
      ],
    },
  ],
  projects: [
    {
      title: "Riflessi di auto",
      text: "Piattaforma di catalogo e confronto auto per il mercato italiano. Autenticazione e permessi per ruolo in NestJS; API e web app in container; GitHub Actions esegue i test a ogni push e distribuisce l'API su Google Cloud Run. Frontend su Vercel, PostgreSQL su Neon.",
      ...projectLinks.riflessi,
    },
    {
      title: "Radio museum",
      text: "Sito galleria per un collezionista privato di radio: una galleria pubblica in sola lettura di radio d'epoca e un pannello di amministrazione con cui il cliente aggiunge, modifica ed elimina da sé radio e foto.",
      ...projectLinks.radio,
    },
    {
      title: "React Phone Catalog",
      text: "Web app responsive per sfogliare e acquistare dispositivi, con supporto bilingue, temi chiaro e scuro, filtri avanzati e animazioni di caricamento.",
      ...projectLinks.catalog,
    },
  ],
  previous: [
    {
      period: "Aprile 2022 — Novembre 2024",
      role: "Autista di camion",
      company: "FMTrasporti",
      points: ["Ho pianificato e ottimizzato i percorsi di consegna in tutta Italia per garantire spedizioni puntuali.", "Ho acquisito padronanza della lingua italiana."],
    },
    {
      period: "Aprile 2007 — Novembre 2021",
      role: "Sales Manager",
      company: "Helga LTD",
      points: [
        "Ho coordinato le attività del team di vendita e analizzato le esigenze dei clienti.",
        "Ho selezionato e formato i nuovi assunti.",
        "Ho sviluppato e attuato strategie di vendita.",
        "Ho mantenuto solide relazioni con i clienti.",
      ],
    },
  ],
  education: [
    { period: "2002 — 2007", title: "Laurea magistrale in Ingegneria del Software", place: "Istituto di Management ed Economia «Galytska Academy»" },
  ],
  courses: [
    { title: "Corso Full Stack, Mate academy (Git, HTML, CSS, JavaScript, TypeScript, React)" },
    { title: "Corso JavaScript, SoloLearn", href: sololearnCertificate },
    { title: "SoftServe React Marathon" },
    { title: "Codewars: 200 kata completati" },
  ],
  achievements: [
    "In un anno ho preso in carico una complessa applicazione web GIS usata dalle pubbliche amministrazioni di diverse regioni italiane.",
    "Promozione a Lead Client Manager dopo due anni, con l'affidamento di clienti speciali e di alto valore grazie a risultati costanti e capacità relazionali.",
  ],
  languages: [
    { name: "Ucraino", level: "Madrelingua" },
    { name: "Inglese", level: "Intermedio superiore" },
    { name: "Italiano", level: "Intermedio superiore" },
    { name: "Polacco", level: "Intermedio" },
  ],
};
