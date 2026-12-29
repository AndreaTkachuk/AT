import type { Metadata } from "next";
import { basePath } from "@/lib/basePath";
import { defaultLocale } from "@/lib/i18n";
import { name } from "@/lib/i18n/shared";

export const metadata: Metadata = { title: name };

// A static host cannot redirect on the server, so "/" forwards to the default language in the browser.
export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale}>
      <head>
        <meta httpEquiv="refresh" content={`0; url=${basePath}/${defaultLocale}/`} />
      </head>
      <body style={{ background: "#020805" }}>{children}</body>
    </html>
  );
}
