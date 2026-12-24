"use client";

import { useState } from "react";

const TIERS = ["Supporter", "Partner", "Champion"];

/** Pledge interest. Not connected yet, and it says so on sending. */
export function PledgeForm() {
  const [tier, setTier] = useState("Partner");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="border-t-2 border-leaf pt-6">
        <p className="t-h3">Your pledge has not been sent</p>
        <p className="mt-3 max-w-[46ch] text-mute">
          Pledges are not connected to an inbox yet, and nothing you typed has been stored. Please contact the
          African Bamboo team directly about a {tier} pledge.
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
        <legend className="t-small text-mute">Pledge level</legend>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
          {TIERS.map((t) => (
            <label key={t} className="inline-flex min-h-11 cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="tier"
                value={t}
                checked={tier === t}
                onChange={() => setTier(t)}
                className="size-4 accent-[var(--leaf)]"
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
        <p className="t-small mt-2 text-mute">
          Amounts for each level: <span className="pending">to confirm</span>
        </p>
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
      </div>
      <button type="submit" className="link inline-flex min-h-11 items-center text-[1.1rem] font-medium">
        Send my pledge
      </button>
    </form>
  );
}
