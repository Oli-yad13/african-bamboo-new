"use client";

import { useRef, useState } from "react";
import { cop } from "@/content/cop";
import { ToConfirm } from "@/components/ui";
import { Field, Sent, Submit, deliver, focusFirstError, isEmail, type Outcome, type Row } from "@/components/contact/form";

type Values = { name: string; organization: string; email: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  if (!v.organization.trim()) e.organization = "Please enter the organization making the pledge.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!isEmail(v.email)) e.email = "That email address looks incomplete. Please check it, for example name@organization.org.";
  return e;
}

const p = cop.pledge;
/** "Partner ([AMOUNT])": the amount is still to confirm, so it is said so, never filled in. */
const levelText = (i: number) => `${p.levels[i].label} (${p.levels[i].amount ?? "amount to confirm"})`;

/** The pledge: a level (a real radio group drawn as three tiles), who is pledging, and the send. */
export function PledgeForm() {
  const [level, setLevel] = useState(p.defaultLevel);
  const [values, setValues] = useState<Values>({ name: "", organization: "", email: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState<{ outcome: Outcome; rows: Row[] } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const set = (k: keyof Values) => (val: string) => {
    const next = { ...values, [k]: val };
    setValues(next);
    if (tried) setErrors(validate(next));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => focusFirstError(form.current));
      return;
    }
    const rows: Row[] = [
      { label: p.yourPledge.replace(/:$/, ""), value: levelText(level) },
      { label: p.fields.name, value: values.name.trim() },
      { label: p.fields.organization, value: values.organization.trim() },
      { label: p.fields.email, value: values.email.trim() },
    ];
    const outcome = deliver(`COP32 pledge: ${p.levels[level].label}, ${values.organization.trim()}`, rows);
    setDone({ outcome, rows });
  };

  if (done) {
    return <Sent outcome={done.outcome} what="pledge" rows={done.rows} onEdit={() => setDone(null)} />;
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} aria-label="Pledge to the Bamboo Cloud Pavilion" className="flex flex-col gap-8">
      <fieldset>
        <legend className="t-h3 mb-5">{p.levelsLegend}</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {p.levels.map((l, i) => (
            <label key={l.label} className="relative cursor-pointer">
              <input
                type="radio"
                name="level"
                value={l.label}
                checked={level === i}
                onChange={() => setLevel(i)}
                className="peer sr-only"
              />
              <span className="flex h-full min-h-[4.75rem] flex-row-reverse items-center justify-between gap-4 rounded-[var(--radius-card)] bg-paper p-5 text-night shadow-[0_0_0_1px_var(--rule)] transition-[background-color,box-shadow,color] duration-300 peer-checked:bg-night peer-checked:text-paper peer-checked:shadow-[0_0_0_1px_var(--night)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-sky-deep hover:shadow-[0_0_0_1px_var(--night)] sm:min-h-[10rem] sm:flex-col sm:items-stretch sm:gap-6">
                <span className="flex items-center justify-between gap-3">
                  {l.amount ?? <ToConfirm>amount to confirm</ToConfirm>}
                  <span
                    aria-hidden="true"
                    className={`grid size-5 flex-none place-items-center rounded-full shadow-[inset_0_0_0_1.5px_currentColor] ${level === i ? "text-sky" : "text-mute"}`}
                  >
                    {level === i ? <span className="size-2.5 rounded-full bg-sky" /> : null}
                  </span>
                </span>
                <span className="display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none tracking-[-0.03em]">{l.label}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
        <Field id="pledge-name" label={p.fields.name} value={values.name} onChange={set("name")} error={errors.name} required autoComplete="name" />
        <Field
          id="pledge-organization"
          label={p.fields.organization}
          value={values.organization}
          onChange={set("organization")}
          error={errors.organization}
          required
          autoComplete="organization"
        />
      </div>
      <Field
        id="pledge-email"
        type="email"
        label={p.fields.email}
        value={values.email}
        onChange={set("email")}
        error={errors.email}
        required
        autoComplete="email"
      />

      <div className="flex flex-col gap-6 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {p.yourPledge}{" "}
          <strong className="font-medium">{p.levels[level].label}</strong>
          {p.levels[level].amount ? <strong className="font-medium">({p.levels[level].amount})</strong> : <ToConfirm>amount to confirm</ToConfirm>}
        </p>
        <Submit>{p.submit}</Submit>
      </div>
    </form>
  );
}
