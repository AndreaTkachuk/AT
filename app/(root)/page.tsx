import Link from "next/link";
import { defaultLocale } from "@/lib/i18n";
import { name } from "@/lib/i18n/shared";

export default function Root() {
  return (
    <p style={{ padding: 24 }}>
      <Link href={`/${defaultLocale}`} style={{ color: "#6ee7b7" }}>{name} — CV</Link>
    </p>
  );
}
