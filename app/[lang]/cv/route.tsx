import { renderToBuffer } from "@react-pdf/renderer";
import { cacheLife } from "next/cache";
import { hasLocale, locales, type Locale } from "@/lib/i18n";
import CvDocument from "@/lib/pdf/CvDocument";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// The CV only changes with a new deployment, so each PDF is built once.
async function renderCv(lang: Locale) {
  "use cache";
  cacheLife("max");
  return new Uint8Array(await renderToBuffer(<CvDocument lang={lang} />));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/cv">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });

  return new Response(await renderCv(lang), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Andrii_Tkachuk_CV_${lang.toUpperCase()}.pdf"`,
    },
  });
}
