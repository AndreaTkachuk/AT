import Link from "next/link";
import { basePath } from "@/lib/basePath";
import { cvFileName, localeLabels, locales, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ current, label, downloadLabel }: { current: Locale; label: string; downloadLabel: string }) {
  return (
    <nav aria-label={label} className="fixed top-4 right-4 z-50 flex gap-1 rounded border border-emerald-400/30 bg-black/80 p-1 text-sm backdrop-blur">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          hrefLang={locale}
          scroll={false}
          aria-current={locale === current ? "page" : undefined}
          className={`rounded px-2.5 py-1 ${locale === current ? "bg-emerald-400 text-black" : "hover:bg-emerald-400/20"}`}
        >
          {localeLabels[locale]}
        </Link>
      ))}
      <a href={`${basePath}/${current}/cv.pdf`} download={cvFileName(current)} title={downloadLabel} aria-label={downloadLabel} className="rounded border-l border-emerald-400/30 px-2.5 py-1 hover:bg-emerald-400/20">
        PDF ↓
      </a>
    </nav>
  );
}
