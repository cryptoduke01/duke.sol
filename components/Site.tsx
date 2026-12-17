import type { ReactNode } from "react";
import {
  buildDate,
  monthLabel,
  profile,
  projectUrl,
  quote,
} from "@/content/site";
import { ThemeSwitch } from "./Theme";
import CopyEmail from "./CopyEmail";
import css from "./Site.module.css";

export function SkipLink() {
  return (
    <a className={css.skip} href="#content">
      Skip to content
    </a>
  );
}
function SiteHeader({ path }: { path: string }) {
  return (
    <header className={css.header}>
      <a href="/" aria-current={path === "/" ? "page" : undefined}>
        {profile.name}
      </a>
      <nav aria-label="Main">
        {["Writing", "Archive", "CV"].map((name) => {
          const href = "/" + name.toLowerCase();
          return (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {name}
            </a>
          );
        })}
      </nav>
      <ThemeSwitch />
    </header>
  );
}
function SiteFooter() {
  return (
    <footer className={css.footer}>
      <p>
        <a href={`mailto:${profile.email}`} className={css.contact}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="20" height="14" rx="3" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          {profile.email}
        </a>
        <CopyEmail />
      </p>
      <p className={css.social}>
        {profile.links.map(({ label, url }) => (
          <span key={label}>
            <a
              href={url}
              aria-label={`${label} profile on ${new URL(url).hostname}`}
            >
              <i
                aria-hidden="true"
                style={{ maskImage: `url(/marks/${label.toLowerCase()}.svg)` }}
              />
              {label}
            </a>
          </span>
        ))}
      </p>
      <p className={css.meta}>
        © {buildDate.getUTCFullYear()} {profile.name} ·{" "}
        <span>Updated {monthLabel(buildDate)}</span>
      </p>
    </footer>
  );
}
export function Site({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  return (
    <div className={css.column}>
      <SiteHeader path={path} />
      <main id="content">{children}</main>
      <SiteFooter />
    </div>
  );
}
export function Intro({
  heading,
  intro,
  isIntro,
}: {
  heading: string;
  intro: string;
  isIntro?: boolean;
}) {
  return (
    <>
      <h1 className={isIntro ? css.lead : undefined}>{heading}</h1>
      <p className={css.intro}>{intro}</p>
    </>
  );
}
export function NowLine() {
  return (
    <p className={css.now}>
      <span aria-hidden="true" />
      <strong>Now:</strong> {profile.now}
    </p>
  );
}
export function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className={css.label}>{children}</h2>;
}
export function RecordLine() {
  return <p className={css.record}>{profile.record.join(" · ")}</p>;
}
export function QuoteBlock() {
  const url = projectUrl("percolator-audit");
  return (
    <figure className={css.quote}>
      <blockquote cite={url}>{quote.text}</blockquote>
      <figcaption>
        <a href={url} aria-label={quote.caption + " on X"}>
          {quote.caption} <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}
