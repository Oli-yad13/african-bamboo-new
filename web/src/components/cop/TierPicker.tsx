"use client";

import { useEffect, useState } from "react";

const TIERS = ["Supporter", "Partner", "Champion"];

/**
 * The three pledge levels as a ruled list on the navy chapter. Choosing one
 * sets the level in the pledge form beside it (and follows the form when the
 * level is changed there), so the two never disagree.
 */
export function TierPicker({ form }: { form: string }) {
  const [tier, setTier] = useState("Partner");

  useEffect(() => {
    const root = document.getElementById(form);
    const checked = root?.querySelector<HTMLInputElement>('input[name="tier"]:checked');
    if (checked) setTier(checked.value);
    const onChange = (e: Event) => {
      const t = e.target as HTMLInputElement;
      if (t.name === "tier" && t.checked) setTier(t.value);
    };
    root?.addEventListener("change", onChange);
    return () => root?.removeEventListener("change", onChange);
  }, [form]);

  const choose = (t: string) => {
    setTier(t);
    document.getElementById(form)?.querySelector<HTMLInputElement>(`input[name="tier"][value="${t}"]`)?.click();
  };

  return (
    <ul className="border-t border-night-line" aria-label="Pledge levels">
      {TIERS.map((t) => {
        const on = tier === t;
        return (
          <li key={t} className="border-b border-night-line">
            <button
              type="button"
              aria-pressed={on}
              onClick={() => choose(t)}
              className="cop-tier group grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-4 py-[clamp(1.1rem,2vw,1.5rem)] text-left"
            >
              <span aria-hidden="true" className="cop-tier-ring" />
              <span className="t-h3 font-normal">{t}</span>
              <span className="t-small text-night-mute">
                <span className="sr-only">Amount: </span>
                <span className="pending">to confirm</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
