"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { site } from "@/content/site";

/*
 * The form kit shared by Contact us and the COP32 pledge.
 *
 * There is no inbox yet (`site.email` is null), so a valid form shows what
 * would be sent and says plainly that nothing was. Once `site.email` is set,
 * the same submit opens the visitor's mail app with the message prefilled.
 * Nothing is ever stored.
 */

export type Row = { label: string; value: string };

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** What the submit did: opened a prefilled mail, or showed a preview because no inbox is set. */
export type Outcome = "mail" | "preview";

/** Opens a prefilled `mailto:` when the team's inbox is known; otherwise reports "preview". */
export function deliver(subject: string, rows: Row[]): Outcome {
  if (!site.email) return "preview";
  const body = rows.map((r) => (r.value.includes("\n") ? `${r.label}\n${r.value}` : `${r.label}: ${r.value}`)).join("\n\n");
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "mail";
}

/** Moves focus to the first field with an error, in DOM order. */
export function focusFirstError(form: HTMLFormElement | null) {
  const el = form?.querySelector<HTMLElement>('[aria-invalid="true"]');
  el?.focus();
}

/* Fields ---------------------------------------------------------------- */

const control =
  "block w-full rounded-[0.875rem] bg-paper px-4 text-[1.0625rem] leading-snug text-night shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--mute)_75%,white)] outline-none transition-shadow duration-200 placeholder:text-mute hover:shadow-[inset_0_0_0_1px_var(--night)] focus-visible:shadow-[inset_0_0_0_2px_var(--sky-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-deep aria-invalid:shadow-[inset_0_0_0_2px_var(--err)]";

/** The one functional colour outside the palette: errors must not read as the accent. */
export const errStyle = { "--err": "#a3261d" } as React.CSSProperties;

export function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  autoComplete,
  multiline,
  className = "",
}: {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  type?: "text" | "email";
  autoComplete: string;
  multiline?: boolean;
  className?: string;
}) {
  const errId = `${id}-error`;
  const common = {
    id,
    name: id,
    value,
    required,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
  };
  return (
    <div className={`flex flex-col gap-2 ${className}`} style={errStyle}>
      <label htmlFor={id} className="flex flex-wrap items-baseline gap-x-2 font-medium">
        {label}
        {required ? null : <span className="t-small font-normal text-mute">optional</span>}
      </label>
      {multiline ? (
        <textarea
          {...common}
          rows={5}
          data-lenis-prevent
          onChange={(e) => onChange(e.target.value)}
          className={`${control} min-h-[9.5rem] resize-y py-3.5`}
        />
      ) : (
        <input
          {...common}
          type={type}
          inputMode={type === "email" ? "email" : undefined}
          spellCheck={type === "email" ? false : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={`${control} h-[3.25rem]`}
        />
      )}
      {error ? (
        <p id={errId} className="t-small flex items-start gap-2 font-medium text-[var(--err)]">
          <span aria-hidden="true" className="mt-[0.45em] size-1.5 flex-none rounded-full bg-current" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** The submit: the site's pill with the round arrow, as a real button. */
export function Submit({ children }: { children: ReactNode }) {
  return (
    <button type="submit" className="btn btn-primary cursor-pointer self-start">
      {children}
      <span className="btn-arrow">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" />
        </svg>
      </span>
    </button>
  );
}

/* After a valid submit -------------------------------------------------- */

/**
 * The honest result. "preview": the inbox is still to be confirmed, so
 * nothing was sent; it shows what would have been. "mail": the visitor's
 * mail app was asked to open with the message.
 */
export function Sent({
  outcome,
  what,
  rows,
  onEdit,
}: {
  outcome: Outcome;
  /** "message" or "pledge". */
  what: string;
  rows: Row[];
  onEdit: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <div role="status" className="flex flex-col gap-6">
      {outcome === "preview" ? (
        <>
          <h3 ref={heading} tabIndex={-1} className="t-h3 outline-none">
            Thank you. Your {what} has not been sent yet.
          </h3>
          <p className="prose-line text-mute">
            Our team&apos;s inbox is still to be confirmed, so this form cannot deliver anything for now. Here is
            what we would receive. Nothing you typed has been stored.
          </p>
        </>
      ) : (
        <>
          <h3 ref={heading} tabIndex={-1} className="t-h3 outline-none">
            Your mail app should now open with your {what}.
          </h3>
          <p className="prose-line text-mute">
            Send it from there. If nothing opened, write to us at{" "}
            <a className="link text-sky-deep" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </>
      )}
      <dl className="grid gap-x-8 border-t border-rule sm:grid-cols-[minmax(10rem,14rem)_1fr]">
        {rows
          .filter((r) => r.value.trim())
          .map((r) => (
          <div key={r.label} className="contents">
            <dt className="t-small pt-4 text-mute sm:border-b sm:border-rule sm:pb-4">{r.label}</dt>
            <dd className="border-b border-rule pt-1 pb-4 break-words whitespace-pre-line sm:pt-4">{r.value}</dd>
          </div>
          ))}
      </dl>
      <button type="button" onClick={onEdit} className="btn btn-ghost cursor-pointer self-start">
        Edit your {what}
      </button>
    </div>
  );
}
