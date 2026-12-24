"use client";

import { useEffect, useId, useState } from "react";

const ROLES = [
  { label: "Carbon buyer", extra: "Volume and vintage of credits you are looking for" },
  { label: "Development partner", extra: "Program, region or theme of interest" },
  { label: "Financier", extra: "Type and size of investment you are considering" },
  { label: "Collaborator", extra: "Area of collaboration" },
];

/** A radio drawn as a ruled chip; the native input stays in place for keyboard and screen readers. */
export function ChoiceChip({
  name,
  value,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-paper px-4 text-[0.95rem] transition-colors duration-150 select-none hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {value}
    </label>
  );
}

/** A labelled field: the label above, in the text's own ink. */
export function FieldLabel({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <span id={id} className="t-small block pb-2 font-medium text-ink">
      {children}
    </span>
  );
}

/**
 * The inquiry form. It has no backend yet, so sending it says so plainly
 * instead of pretending the message went anywhere.
 */
export function ContactForm() {
  const [role, setRole] = useState(ROLES[0].label);
  const [sent, setSent] = useState(false);
  const id = useId();

  // ?role=Financier from the "Work with us" links. Read on the client so the page stays static.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("role");
    const match = ROLES.find((r) => r.label.toLowerCase() === param?.toLowerCase());
    if (match) setRole(match.label);
  }, []);

  const current = ROLES.find((r) => r.label === role) ?? ROLES[0];

  if (sent) {
    return (
      <div role="status" className="flex min-h-[24rem] flex-col justify-center">
        <p className="serif t-h2 max-w-[16ch]">Your message has not been sent</p>
        <p className="mt-4 max-w-[46ch] text-mute">
          This form is not connected to an inbox yet. Until it is, please write to the African Bamboo team
          directly. Nothing you typed has been stored.
        </p>
        <p className="mt-8">
          <button type="button" onClick={() => setSent(false)} className="link inline-flex min-h-11 cursor-pointer items-center">
            Back to the form
          </button>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-7"
    >
      <fieldset>
        <legend className="t-small pb-3 font-medium text-ink">I am a</legend>
        <div className="flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <ChoiceChip key={r.label} name="role" value={r.label} checked={role === r.label} onChange={() => setRole(r.label)} />
          ))}
        </div>
      </fieldset>

      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <label className="block">
          <FieldLabel>Full name</FieldLabel>
          <input required name="name" autoComplete="name" className="field" />
        </label>
        <label className="block">
          <FieldLabel>Organization</FieldLabel>
          <input required name="organization" autoComplete="organization" className="field" />
        </label>
        <label className="block sm:col-span-2">
          <FieldLabel>Email</FieldLabel>
          <input required type="email" name="email" autoComplete="email" className="field" />
        </label>
        <label className="block sm:col-span-2">
          <FieldLabel id={`${id}-extra`}>{current.extra}</FieldLabel>
          <input name="detail" aria-labelledby={`${id}-extra`} className="field" />
        </label>
        <label className="block sm:col-span-2">
          <FieldLabel>Message</FieldLabel>
          <textarea required name="message" rows={4} className="field" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <button type="submit" className="pill cursor-pointer">
          Send message
        </button>
        <p className="t-small text-mute">All fields except the detail line are required.</p>
      </div>
    </form>
  );
}
