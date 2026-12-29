import type { Dictionary } from "./en";
import { projectLinks, sololearnCertificate, tech } from "./shared";

export const uk: Dictionary = {
  role: "Full-Stack розробник",
  description: "Full-Stack розробник у Римі: TypeScript, React, Next.js, NestJS та веб-ГІС.",
  location: "Рим, Італія · віддалено · можливий переїзд до Мілана",
  typed: ["Full-Stack розробник", "TypeScript · React · Next.js · NestJS", "Веб-ГІС на ArcGIS Maps SDK"],
  ui: { scroll: "↓ прокрутіть униз", demo: "демо", code: "код", courses: "курси", languageSwitcher: "Мова" },
  pdf: {"download":"Завантажити CV (PDF)","summary":"Про мене","skills":"Навички","experience":"Досвід роботи","projects":"Проєкти","previous":"Попередній досвід","education":"Освіта","courses":"Додаткова освіта","achievements":"Досягнення","languages":"Мови"},
  skillGroups: {"languages":"Мови програмування","react":"React","styling":"Стилі","backend":"Backend","gis":"ГІС","data":"Дані","devops":"DevOps","also":"Також","testing":"Тестування","process":"Процеси"},
  contactLabels: { email: "email", phone: "телефон", whatsapp: "whatsapp", linkedin: "linkedin", github: "github" },
  about:
    "Full-Stack розробник із комерційним досвідом TypeScript і JavaScript та ступенем магістра з програмної інженерії. За рік — повна відповідальність за складний веб-ГІС застосунок (Angular, TypeScript, ArcGIS Maps SDK), яким користуються органи влади кількох регіонів Італії, та два релізи в продакшн. Зараз веду два клієнтські проєкти разом із junior-розробниками: оцінюю обсяг робіт у днях, ухвалюю технічні рішення та напряму спілкуюся з клієнтами. У власних проєктах розвиваю свій React-стек (Next.js, NestJS, PostgreSQL, GitHub Actions).",
  experience: [
    {
      period: "Червень 2025 — дотепер",
      role: "Frontend-розробник",
      company: "Where Tech srl, Рим",
      tech: tech.whereTech,
      points: [
        "Скорочення часу початкового завантаження застосунку на 20%: віджети завантажуються під час першого використання, а не на старті.",
        "Оновлення ArcGIS Maps SDK for JavaScript, новий функціонал і два релізи в продакшн.",
        "Модернізація застарілого картографічного застосунку на PHP/Joomla: заміна старого компонента карти, оновлення Bootstrap, відновлення розширеного пошуку та метаданих.",
        "Відповідальність за цей проєкт, а згодом і за другий (Vue): розподіляю задачі між двома junior-розробниками, роблю код-рев'ю, оцінюю обсяг робіт у днях, обираю технології та напряму спілкуюся з клієнтами з кількох регіонів Італії.",
        "Додаю ШІ в застосунок: інтеграція Esri ArcGIS Assistant і власний LLM-асистент зі змінними моделями та білим списком дозволених дій (у процесі).",
      ],
    },
    {
      period: "Жовтень 2024 — жовтень 2026",
      role: "Frontend-розробник",
      company: "Pet Helsi (волонтерський проєкт), Україна",
      tech: tech.petHelsi,
      points: [
        "Участь у командній розробці вебзастосунку для обліку та відстеження домашніх тварин (React, Next.js, TypeScript, Tailwind CSS).",
        "Адаптивні компоненти інтерфейсу та інтеграція REST API.",
      ],
    },
  ],
  projects: [
    {
      title: "Riflessi di auto",
      text: "Платформа-каталог і порівняння авто для італійського ринку. Автентифікація та ролі в NestJS; API та вебзастосунок у контейнерах; GitHub Actions запускає тести на кожен push і деплоїть API в Google Cloud Run. Фронтенд на Vercel, PostgreSQL на Neon.",
      ...projectLinks.riflessi,
    },
    {
      title: "Radio museum",
      text: "Сайт-галерея для приватного колекціонера радіоприймачів: публічна галерея вінтажних радіо лише для перегляду та адмін-панель, де клієнт самостійно додає, редагує й видаляє приймачі та фото.",
      ...projectLinks.radio,
    },
    {
      title: "React Phone Catalog",
      text: "Адаптивний вебзастосунок для перегляду та купівлі пристроїв: дві мови, темна і світла теми, розширені фільтри та анімації завантаження.",
      ...projectLinks.catalog,
    },
  ],
  previous: [
    {
      period: "Квітень 2022 — листопад 2024",
      role: "Водій вантажівки",
      company: "FMTrasporti",
      points: ["Планування та оптимізація маршрутів доставки по всій Італії для вчасних перевезень.", "Опанування італійської мови."],
    },
    {
      period: "Квітень 2007 — листопад 2021",
      role: "Менеджер з продажу",
      company: "Helga LTD",
      points: [
        "Координація роботи відділу продажу та аналіз потреб клієнтів.",
        "Відбір і навчання нових співробітників.",
        "Розробка та впровадження стратегій продажу.",
        "Підтримка міцних відносин із клієнтами.",
      ],
    },
  ],
  education: [
    { period: "2002 — 2007", title: "Магістр з програмної інженерії", place: "Інститут менеджменту та економіки «Галицька академія»" },
  ],
  courses: [
    { title: "Курс Full Stack, Mate academy (Git, HTML, CSS, JavaScript, TypeScript, React)" },
    { title: "Курс JavaScript, SoloLearn", href: sololearnCertificate },
    { title: "SoftServe React Marathon" },
    { title: "Codewars: 200 розв'язаних kata" },
  ],
  achievements: [
    "За рік — повна відповідальність за складний веб-ГІС застосунок, яким користуються органи влади різних регіонів Італії.",
    "Підвищення до Lead Client Manager через два роки: робота з особливими та найціннішими клієнтами завдяки стабільним результатам і вмінню будувати відносини.",
  ],
  languages: [
    { name: "Українська", level: "Рідна" },
    { name: "Англійська", level: "Вище середнього" },
    { name: "Італійська", level: "Вище середнього" },
    { name: "Польська", level: "Середній" },
  ],
};
