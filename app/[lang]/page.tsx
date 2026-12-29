import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Particles, Reveal, Tilt, Typewriter } from "@/components/effects";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { basePath } from "@/lib/basePath";
import { cvFileName, dictionaries, hasLocale } from "@/lib/i18n";
import { contacts, name, skills } from "@/lib/i18n/shared";

const link = "underline underline-offset-4 hover:text-white";

function External({ href, children, className = link }: { href: string; children: ReactNode; className?: string }) {
  const newTab = href.startsWith("http");
  return (
    <a href={href} className={className} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  );
}

function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <Tilt className="rounded-xl border border-emerald-400/25 bg-black/70 backdrop-blur">
        <h2 className="flex items-center gap-2 border-b border-emerald-400/20 px-4 py-2.5">
          <span aria-hidden className="h-3 w-3 rounded-full bg-red-400" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-yellow-300" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs text-emerald-200/60">{title}</span>
        </h2>
        <div className="p-5 md:p-7">{children}</div>
      </Tilt>
    </Reveal>
  );
}

function Job({ period, role, company, points, tech }: { period: string; role: string; company: string; points: string[]; tech?: string[] }) {
  return (
    <article>
      <p className="text-yellow-300">* {period}</p>
      <h3 className="mt-1 font-bold text-white">{role} @ {company}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-emerald-200/80">
        {points.map((p) => (
          <li key={p} className="flex gap-2"><span aria-hidden className="text-emerald-400">+</span>{p}</li>
        ))}
      </ul>
      {tech && <p className="mt-3 text-xs text-emerald-400">{tech.map((t) => `#${t}`).join(" ")}</p>}
    </article>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];

  return (
    <div className="min-h-screen bg-[#020805] font-mono text-emerald-100">
      <Particles />
      <LanguageSwitcher current={lang} label={t.ui.languageSwitcher} downloadLabel={t.pdf.download} />
      <main className="relative mx-auto max-w-3xl space-y-10 px-5 pb-32">
        <header className="flex min-h-screen flex-col justify-center">
          <p className="text-emerald-400">$ whoami</p>
          <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">{name}</h1>
          <p className="mt-6 min-h-16 text-lg text-emerald-300 md:text-xl">&gt; <Typewriter key={lang} words={t.typed} /></p>
          <p className="text-sm text-emerald-200/70">{t.location}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            {contacts.map((c) => (
              <External key={c.id} href={c.href} className="rounded border border-emerald-400/30 px-3 py-1.5 transition hover:-translate-y-1 hover:bg-emerald-400 hover:text-black">
                {t.contactLabels[c.id]}
              </External>
            ))}
          </div>
          <a href={`${basePath}/${lang}/cv.pdf`} download={cvFileName(lang)} className="mt-4 self-start rounded bg-emerald-400 px-4 py-2.5 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-emerald-300">
            {t.pdf.download} ↓
          </a>
          <p className="mt-10 text-sm text-emerald-200/50">{t.ui.scroll}</p>
        </header>

        <Window title="about.md"><p className="leading-8">{t.about}</p></Window>

        <Window title="skills.json">
          <dl className="space-y-4">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 sm:grid-cols-[110px_1fr]">
                <dt className="py-1 text-sm text-yellow-300">&quot;{s.group}&quot;:</dt>
                <dd className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="rounded border border-emerald-400/30 px-2.5 py-1 text-sm transition hover:-translate-y-1 hover:bg-emerald-400 hover:text-black">{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Window>

        <Window title="git log --experience">
          <div className="space-y-10">
            {t.experience.map((e) => <Job key={e.company} {...e} />)}
          </div>
        </Window>

        <Window title="ls ~/projects">
          <div className="space-y-4">
            {t.projects.map((p) => (
              <article key={p.title} className="rounded-lg border border-emerald-400/20 p-4 transition hover:border-emerald-300 hover:bg-emerald-400/10">
                <h3 className="font-bold text-white">./{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-emerald-200/80">{p.text}</p>
                <p className="mt-3 text-xs text-emerald-400">{p.tech.map((item) => `#${item}`).join(" ")}</p>
                <p className="mt-3 flex gap-5 text-sm">
                  <External href={p.demo}>{t.ui.demo} ↗</External>
                  <External href={p.code}>{t.ui.code} ↗</External>
                </p>
              </article>
            ))}
          </div>
        </Window>

        <Window title="git log --before-code">
          <div className="space-y-10">
            {t.previous.map((e) => <Job key={e.company} {...e} />)}
          </div>
        </Window>

        <Window title="cat education.txt">
          {t.education.map((e) => (
            <div key={e.title}>
              <p className="text-yellow-300">* {e.period}</p>
              <h3 className="mt-1 font-bold text-white">{e.title}</h3>
              <p className="mt-1 text-sm text-emerald-200/80">{e.place}</p>
            </div>
          ))}
          <p className="mt-6 text-emerald-400"># {t.ui.courses}</p>
          <ul className="mt-2 space-y-2 text-sm leading-6">
            {t.courses.map((c) => (
              <li key={c.title}>- {c.href ? <External href={c.href}>{c.title} ↗</External> : c.title}</li>
            ))}
          </ul>
        </Window>

        <Window title="achievements.log">
          <ul className="space-y-3 text-sm leading-6">
            {t.achievements.map((a) => <li key={a}>★ {a}</li>)}
          </ul>
        </Window>

        <Window title="locale -a">
          <ul className="grid gap-2 sm:grid-cols-2">
            {t.languages.map((l) => (
              <li key={l.name}>{l.name} <span className="text-emerald-200/60">— {l.level}</span></li>
            ))}
          </ul>
        </Window>

        <Window title="contact.sh">
          <ul className="space-y-2">
            {contacts.map((c) => (
              <li key={c.id} className="break-all">
                <span className="text-emerald-400">$ {t.contactLabels[c.id]}</span> <External href={c.href}>{c.value}</External>
              </li>
            ))}
          </ul>
        </Window>
      </main>
    </div>
  );
}
