import { en, type Dictionary } from "./en";
import { it } from "./it";
import { uk } from "./uk";

export type { Dictionary };

export const locales = ["it", "en", "uk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "it";

export const localeLabels: Record<Locale, string> = { en: "EN", it: "IT", uk: "UA" };

export const dictionaries: Record<Locale, Dictionary> = { en, it, uk };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const cvFileName = (locale: Locale) => `Andrii_Tkachuk_CV_${locale.toUpperCase()}.pdf`;
