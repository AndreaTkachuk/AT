import path from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { Children, type ReactNode } from "react";
import { dictionaries, type Locale } from "@/lib/i18n";
import { contacts, name, skills } from "@/lib/i18n/shared";

// Inter covers both Latin and Cyrillic, which the built-in PDF fonts do not.
const font = (file: string) => path.join(process.cwd(), "node_modules/@expo-google-fonts/inter", file);

Font.register({
  family: "Inter",
  fonts: [
    { src: font("400Regular/Inter_400Regular.ttf") },
    { src: font("700Bold/Inter_700Bold.ttf"), fontWeight: 700 },
  ],
});
// Never split words: the default hyphenation rules are English only.
Font.registerHyphenationCallback((word) => [word]);

const accent = "#047857";

const s = StyleSheet.create({
  page: { fontFamily: "Inter", fontSize: 9.2, lineHeight: 1.4, color: "#1f2937", paddingVertical: 30, paddingHorizontal: 42 },
  name: { fontSize: 24, fontWeight: 700, lineHeight: 1.2, color: "#111827" },
  role: { fontSize: 12, fontWeight: 700, color: accent, marginTop: 2 },
  muted: { color: "#4b5563" },
  location: { color: "#4b5563", marginTop: 3 },
  contacts: { flexDirection: "row", flexWrap: "wrap", marginTop: 6 },
  contact: { marginRight: 14 },
  link: { color: accent, textDecoration: "none" },
  heading: { fontSize: 11, fontWeight: 700, color: accent, textTransform: "uppercase", borderBottomWidth: 1, borderBottomColor: "#d1d5db", paddingBottom: 2, marginTop: 9, marginBottom: 5 },
  item: { marginBottom: 6 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  title: { fontWeight: 700, color: "#111827", flexShrink: 1 },
  period: { color: "#4b5563", marginLeft: 10 },
  bullet: { flexDirection: "row", marginTop: 1.5 },
  dot: { width: 10, color: accent },
  grow: { flex: 1 },
  skill: { flexDirection: "row", marginBottom: 1.5 },
  group: { width: 112, fontWeight: 700 },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  const [first, ...rest] = Children.toArray(children);
  return (
    <View>
      {/* The heading and the first entry never split, so a heading is not left alone at the bottom of a page. */}
      <View wrap={false}>
        <Text style={s.heading}>{title}</Text>
        {first}
      </View>
      {rest}
    </View>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <View style={s.bullet} wrap={false}>
      <Text style={s.dot}>•</Text>
      <Text style={s.grow}>{children}</Text>
    </View>
  );
}

function Job({ period, role, company, points, tech }: { period: string; role: string; company: string; points: string[]; tech?: string[] }) {
  return (
    <View style={s.item}>
      <View style={s.row} wrap={false} minPresenceAhead={30}>
        <Text style={s.title}>{role}, {company}</Text>
        <Text style={s.period}>{period}</Text>
      </View>
      {tech && <Text style={s.muted}>{tech.join(", ")}</Text>}
      {points.map((p) => <Bullet key={p}>{p}</Bullet>)}
    </View>
  );
}

export default function CvDocument({ lang }: { lang: Locale }) {
  const t = dictionaries[lang];

  return (
    <Document title={`${name} — ${t.role}`} author={name} language={lang}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{name}</Text>
        <Text style={s.role}>{t.role}</Text>
        <Text style={s.location}>{t.location}</Text>
        <View style={s.contacts}>
          {contacts.map((c) => (
            <Text key={c.id} style={s.contact}>
              {t.contactLabels[c.id]}: <Link src={c.href} style={s.link}>{c.value}</Link>
            </Text>
          ))}
        </View>

        <Section title={t.pdf.summary}><Text>{t.about}</Text></Section>

        <Section title={t.pdf.skills}>
          {skills.map((group) => (
            <View key={group.group} style={s.skill} wrap={false}>
              <Text style={s.group}>{t.skillGroups[group.group as keyof typeof t.skillGroups]}</Text>
              <Text style={s.grow}>{group.items.join(", ")}</Text>
            </View>
          ))}
        </Section>

        <Section title={t.pdf.experience}>
          {t.experience.map((e) => <Job key={e.company} {...e} />)}
        </Section>

        <Section title={t.pdf.projects}>
          {t.projects.map((p) => (
            <View key={p.title} style={s.item} wrap={false}>
              <Text style={s.title}>{p.title}</Text>
              <Text>{p.text}</Text>
              <Text style={s.muted}>{p.tech.join(", ")}</Text>
              <Text>{t.ui.demo}: <Link src={p.demo} style={s.link}>{p.demo}</Link></Text>
              <Text>{t.ui.code}: <Link src={p.code} style={s.link}>{p.code}</Link></Text>
            </View>
          ))}
        </Section>

        <Section title={t.pdf.previous}>
          {t.previous.map((e) => <Job key={e.company} {...e} />)}
        </Section>

        <Section title={t.pdf.education}>
          {t.education.map((e) => (
            <View key={e.title} style={s.item} wrap={false}>
              <View style={s.row}>
                <Text style={s.title}>{e.title}</Text>
                <Text style={s.period}>{e.period}</Text>
              </View>
              <Text>{e.place}</Text>
            </View>
          ))}
        </Section>

        <Section title={t.pdf.courses}>
          {t.courses.map((c) => (
            <Bullet key={c.title}>{c.href ? <Link src={c.href} style={s.link}>{c.title}</Link> : c.title}</Bullet>
          ))}
        </Section>

        <Section title={t.pdf.achievements}>
          {t.achievements.map((a) => <Bullet key={a}>{a}</Bullet>)}
        </Section>

        <Section title={t.pdf.languages}>
          <Text>{t.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}</Text>
        </Section>
      </Page>
    </Document>
  );
}
