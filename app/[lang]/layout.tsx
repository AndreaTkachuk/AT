import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { basePath } from "@/lib/basePath";
import { dictionaries, hasLocale, locales } from "@/lib/i18n";
import { name } from "@/lib/i18n/shared";
import "../globals.css";

const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "cyrillic"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    title: `${name} — ${t.role}`,
    description: t.description,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${basePath}/${l}/`])) },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${mono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
