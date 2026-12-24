"use client";

import { useRef, useState } from "react";
import { contact } from "@/content/contact";
import { Field, Sent, Submit, deliver, focusFirstError, isEmail, type Outcome, type Row } from "./form";

type Values = { name: string; organization: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", organization: "", email: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  if (!v.email.trim()) e.email = "Please enter your work email.";
  else if (!isEmail(v.email)) e.email = "That email address looks incomplete. Please check it, for example name@organization.org.";
  if (!v.message.trim()) e.message = "Please tell us how we can work together.";
  return e;
}

/**
 * Who is writing, then the message. The role is a real radio group drawn
 * as one segmented control; each role reveals its own question (the
 * mockup's conditional field), and each keeps its own answer.
 */
export function ContactForm() {
  const f = contact.fields;
  const [role, setRole] = useState(0);
  const [extras, setExtras] = useState(["", "", ""]);
  const [values, setValues] = useState<Values>(empty);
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
    const r = contact.roles[role];
    const rows: Row[] = [
      { label: contact.roleLegend, value: r.label },
      { label: f.name, value: values.name.trim() },
      { label: f.organization, value: values.organization.trim() },
      { label: f.email, value: values.email.trim() },
      { label: r.extra, value: extras[role].trim() },
      { label: f.message, value: values.message.trim() },
    ];
    const org = values.organization.trim();
    const outcome = deliver(`${r.label}${org ? `, ${org}` : ""}: ${values.name.trim()}`, rows);
    setDone({ outcome, rows });
  };

  if (done) {
    return <Sent outcome={done.outcome} what="message" rows={done.rows} onEdit={() => setDone(null)} />;
  }

  const extraId = "contact-extra";
  return (
    <form ref={form} noValidate onSubmit={onSubmit} aria-label="Contact African Bamboo" className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-4">
        <legend className="t-h3 mb-4">{contact.roleLegend}</legend>
        <div className="grid gap-1 rounded-[1.6rem] bg-paper p-1.5 shadow-[0_0_0_1px_var(--rule)] sm:grid-cols-[auto_auto_auto] sm:justify-start sm:rounded-full">
          {contact.roles.map((r, i) => (
            <label key={r.label} className="relative cursor-pointer">
              <input
                type="radio"
                name="role"
                value={r.label}
                checked={role === i}
                onChange={() => setRole(i)}
                className="peer sr-only"
              />
              <span className="flex min-h-12 items-center justify-center rounded-full px-5 text-center font-medium text-night transition-colors duration-300 peer-checked:bg-night peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky-deep hover:bg-mist peer-checked:hover:bg-night">
                {r.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>


      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
        <Field id="contact-name" label={f.name} value={values.name} onChange={set("name")} error={errors.name} required autoComplete="name" />
        <Field
          id="contact-organization"
          label={f.organization}
          value={values.organization}
          onChange={set("organization")}
          autoComplete="organization"
        />
      </div>
      <Field
        id="contact-email"
        type="email"
        label={f.email}
        value={values.email}
        onChange={set("email")}
        error={errors.email}
        required
        autoComplete="work email"
      />
      <Field
        id={extraId}
        label={contact.roles[role].extra}
        value={extras[role]}
        onChange={(v) => setExtras((xs) => xs.map((x, i) => (i === role ? v : x)))}
        autoComplete="off"
      />
      <Field
        id="contact-message"
        label={f.message}
        value={values.message}
        onChange={set("message")}
        error={errors.message}
        required
        multiline
        autoComplete="off"
      />
      <Submit>{contact.submit}</Submit>
    </form>
  );
}
