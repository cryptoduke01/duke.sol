import { Fragment, type ReactNode } from "react";
import { ThemeSwitch } from "@/components/Theme";
import { SectionLabel } from "@/components/Site";
import {
  origin,
  profile,
  cv,
  cvProjects,
  projectUrl,
  cvProofUrls,
  cvSecurityUrls,
} from "@/content/site";
import { pageMeta } from "../metadata";
import css from "./cv.module.css";

export const metadata = pageMeta("/cv");
function Section({ title, lines }: { title: string; lines: ReactNode[] }) {
  return (
    <section>
      <SectionLabel>{title}</SectionLabel>
      <ul>
        {lines.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </section>
  );
}
function Source({ url, text }: { url: string; text: string }) {
  return (
    <a href={url} aria-label={text + " on " + new URL(url).hostname}>
      {text}
    </a>
  );
}
export default function Cv() {
  const contacts = [
    origin,
    ...profile.links
      .filter((link) => ["X", "GitHub", "LinkedIn"].includes(link.label))
      .map((link) => link.url),
  ];

  return (
    <div className={css.cv}>
      <nav className={css.bar}>
        <a href="/">← Back to site</a>
        <ThemeSwitch />
        <a download href="/resume.pdf">
          Download PDF
        </a>
      </nav>
      <main id="content">
        <header>
          <h1>{profile.legalName}</h1>
          <p>{cv.roleLine}</p>
          <p data-contact-line="">
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            {contacts.map((url) => (
              <Fragment key={url}>
                {" "}
                · <a href={url}>{url.replace(/^https:\/\/(www\.)?/, "")}</a>
              </Fragment>
            ))}
          </p>
        </header>
        <Section
          title="Proof"
          lines={cv.proof.map((text, i) => (
            <Source key={text} text={text} url={cvProofUrls[i]} />
          ))}
        />
        <section>
          <SectionLabel>Experience</SectionLabel>
          {cv.roles.map((role) => (
            <div className={css.role} key={role.org}>
              <h3>
                <span>
                  {role.title} · {role.org}
                </span>
                <span>
                  {role.dateLabel ??
                    `${role.start} to ${role.end ?? "present"}`}
                </span>
              </h3>
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <Section
          title="Security work"
          lines={cv.securityWork.map((text, i) => (
            <Source key={text} text={text} url={cvSecurityUrls[i]} />
          ))}
        />
        <Section
          title="Selected projects"
          lines={cvProjects.map(({ slug, text }) => {
            const url = projectUrl(slug);
            return (
              <Fragment key={slug}>
                {text} <a href={url}>{new URL(url).hostname}</a>
              </Fragment>
            );
          })}
        />
        <Section title="Writing and recognition" lines={cv.recognition} />
        <Section
          title="Skills"
          lines={cv.skills.map(
            ({ label, items }) => label + ": " + items.join(", "),
          )}
        />
        <Section
          title="Languages and education"
          lines={[cv.spokenLanguages, ...cv.education]}
        />
      </main>
    </div>
  );
}
