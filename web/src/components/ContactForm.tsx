"use client";

import { useEffect, useId, useState } from "react";

const ROLES = [
  { label: "Carbon buyer", extra: "Volume and vintage of credits you are looking for" },
  { label: "Development partner", extra: "Program, region or theme of interest" },
  { label: "Financier", extra: "Type and size of investment you are considering" },
  { label: "Collaborator", extra: "Area of collaboration" },
];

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
      <div role="status" className="border-t-2 border-leaf pt-6">
        <p className="t-h3">Your message has not been sent</p>
        <p className="mt-3 max-w-[46ch] text-mute">
          This form is not connected to an inbox yet. Until it is, please write to the African Bamboo team
          directly. Nothing you typed has been stored.
        </p>
        <button type="button" onClick={() => setSent(false)} className="link mt-6 inline-flex min-h-11 items-center">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-8"
    >
      <fieldset>
        <legend className="t-small text-mute">I am a</legend>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
          {ROLES.map((r) => (
            <label key={r.label} className="inline-flex min-h-11 cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="role"
                value={r.label}
                checked={role === r.label}
                onChange={() => setRole(r.label)}
                className="size-4 accent-[var(--leaf)]"
              />
              <span>{r.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <label className="block">
          <span className="t-small text-mute">Full name</span>
          <input required name="name" autoComplete="name" className="field mt-1" />
        </label>
        <label className="block">
          <span className="t-small text-mute">Organization</span>
          <input required name="organization" autoComplete="organization" className="field mt-1" />
        </label>
        <label className="block sm:col-span-2">
          <span className="t-small text-mute">Email</span>
          <input required type="email" name="email" autoComplete="email" className="field mt-1" />
        </label>
        <label className="block sm:col-span-2">
          <span className="t-small text-mute" id={`${id}-extra`}>
            {current.extra}
          </span>
          <input name="detail" aria-labelledby={`${id}-extra`} className="field mt-1" />
        </label>
        <label className="block sm:col-span-2">
          <span className="t-small text-mute">Message</span>
          <textarea required name="message" rows={4} className="field mt-1" />
        </label>
      </div>

      <button type="submit" className="link inline-flex min-h-11 items-center text-[1.1rem] font-medium">
        Send message
      </button>
    </form>
  );
}
