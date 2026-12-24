import { Fragment } from "react";
import { ToConfirm } from "@/components/ui";

/**
 * Copy with the team's open placeholders ("[RESPONSE TIME]", "[AMOUNT]")
 * left in, verbatim: each bracketed token renders as the quiet "to confirm"
 * chip, never as a made-up value.
 */
export function Placeholders({ text }: { text: string }) {
  // A placeholder keeps the punctuation after it on its own line.
  const parts = text.split(/(\[[^\]]+\][.,;:!?]?)/);
  return (
    <>
      {parts.map((p, i) =>
        /^\[[^\]]+\]/.test(p) ? (
          <span key={i} className="whitespace-nowrap">
            <ToConfirm />
            {p.replace(/^\[[^\]]+\]/, "")}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
