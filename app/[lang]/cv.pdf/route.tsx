import { renderToBuffer } from "@react-pdf/renderer";
import { hasLocale, locales } from "@/lib/i18n";
import CvDocument from "@/lib/pdf/CvDocument";

// Each PDF is written to a file at build time.
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/cv.pdf">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(await renderToBuffer(<CvDocument lang={lang} />)), {
    headers: { "Content-Type": "application/pdf" },
  });
}
