import {
  ledger,
  monthLabel,
  published,
  type LedgerEntry,
  type Project,
  type Writing,
  type Talk,
} from "@/content/site";
import type { ReactNode } from "react";
import css from "./Rows.module.css";

function ProofRow({
  url,
  children,
  project = false,
  label,
}: {
  url?: string;
  children: ReactNode;
  project?: boolean;
  label?: string;
}) {
  const className = project ? css.project : css.row;
  if (!url) return <div className={className}>{children}</div>;
  return (
    <a href={url} className={className} aria-label={label}>
      {children}
      <span className={css.arrow} aria-hidden="true">
        ↗
      </span>
      <span className={css.host}> on {new URL(url).hostname}</span>
    </a>
  );
}

export function ProjectRow({ item }: { item: Project }) {
  return (
    <ProofRow url={item.url} project>
      <time dateTime={String(item.year)}>{item.year}</time>
      <strong className={css.title}>
        <span
          aria-hidden="true"
          className={css.mark}
          style={
            item.mark
              ? { backgroundImage: `url(/marks/${item.mark})` }
              : undefined
          }
          data-initial={item.mark ? undefined : item.name[0].toUpperCase()}
        />
        {item.name}
      </strong>
      <span className={css.description}>
        {item.line}
        {item.selected ? (
          <span className={css.detail}>{item.secondLine}</span>
        ) : (
          <>
            {" "}
            {item.secondLine} <span className={css.status}>{item.status}</span>
          </>
        )}
      </span>
    </ProofRow>
  );
}

export function WritingRow({ item }: { item: Writing | Talk }) {
  return (
    <ProofRow url={item.url}>
      <time dateTime={item.date}>{monthLabel(item.date)}</time>
      <span>
        <strong className={css.title}>{item.title}</strong>
        <span className={css.detail}>
          {"publisher" in item ? item.publisher : item.where}
        </span>
      </span>
    </ProofRow>
  );
}

function AuditRow({ item }: { item: LedgerEntry }) {
  return (
    <>
      <span className={css.kind}>Audit</span>{" "}
      <span className={css.title}>{item.text}</span>
      <span className={css.detail}>{item.detail}</span>
    </>
  );
}

function LedgerRow({ item }: { item: LedgerEntry }) {
  return (
    <li>
      <ProofRow url={item.url} label={item.ariaLabel}>
        <time dateTime={item.date}>{monthLabel(item.date)}</time>
        <span>
          {item.kind === "audit" ? (
            <AuditRow item={item} />
          ) : (
            <>
              {item.kind === "award" && (
                <span className={css.kind}>Award </span>
              )}
              <span className={css.title}>{item.text}</span>
            </>
          )}
        </span>
      </ProofRow>
    </li>
  );
}

export function Ledger() {
  const entries = published(ledger);
  const rows = entries.map((item) => <LedgerRow item={item} key={item.text} />);
  return (
    <>
      <ol className={css.list} reversed start={rows.length}>
        {rows.slice(0, 12)}
      </ol>
      {rows.length > 12 && (
        <details className={css.more}>
          <summary>
            <span>
              Show all entries ({rows.length}) <span aria-hidden="true">↓</span>
            </span>
            <span>Show fewer</span>
          </summary>
          <ol reversed className={css.list}>
            {rows.slice(12)}
          </ol>
        </details>
      )}
    </>
  );
}
