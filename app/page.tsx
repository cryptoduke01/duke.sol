import { origin, profile, projectUrl, selected } from "@/content/site";
import {
  Site,
  Intro,
  NowLine,
  SectionLabel,
  QuoteBlock,
  RecordLine,
} from "@/components/Site";
import { Ledger, ProjectRow } from "@/components/Rows";
import { pageMeta } from "./metadata";
export const metadata = pageMeta("/");
export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.legalName,
    alternateName: profile.name,
    jobTitle: "Founder",
    worksFor: {
      "@type": "Organization",
      name: "Gloam Labs, Inc.",
      url: projectUrl("gloam"),
    },
    url: origin,
    sameAs: profile.links
      .filter((link) => link.label !== "Telegram")
      .map((link) => link.url),
  };
  return (
    <Site path="/">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Intro isIntro heading={profile.intro} intro={profile.introMuted} />
      <NowLine />
      <section>
        <SectionLabel>Selected</SectionLabel>
        {selected.map((item) => (
          <ProjectRow item={item} key={item.slug} />
        ))}
      </section>
      <section>
        <SectionLabel>Ledger</SectionLabel>
        <Ledger />
      </section>
      <RecordLine />
      <QuoteBlock />
    </Site>
  );
}
