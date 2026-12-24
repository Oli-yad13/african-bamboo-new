"use client";

import { useState } from "react";
import { ChoiceChip, FieldLabel } from "@/components/ContactForm";

const TIERS = ["Supporter", "Partner", "Champion"];

/** Pledge interest. Not connected yet, and it says so on sending. */
export function PledgeForm() {
  const [tier, setTier] = useState("Partner");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="flex min-h-[20rem] flex-col justify-center">
        <p className="serif t-h2 max-w-[16ch]">Your pledge has not been sent</p>
        <p className="mt-4 max-w-[46ch] text-mute">
          Pledges are not connected to an inbox yet, and nothing you typed has been stored. Please contact the
          African Bamboo team directly about a {tier} pledge.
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
        <legend className="t-small pb-3 font-medium text-ink">Pledge level</legend>
        <div className="flex flex-wrap gap-2">
          {TIERS.map((t) => (
            <ChoiceChip key={t} name="tier" value={t} checked={tier === t} onChange={() => setTier(t)} />
          ))}
        </div>
        <p className="t-small mt-3 text-mute">
          Amounts for each level: <span className="pending">to confirm</span>
        </p>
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
      </div>
      <button type="submit" className="pill cursor-pointer">
        Send my pledge
      </button>
    </form>
  );
}
