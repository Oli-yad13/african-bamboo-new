import { isPending } from "@/content/site";

/** A project figure. "x hectares" has no number yet, so it is shown as pending. */
export function Figure({ text }: { text: string }) {
  if (!isPending(text)) return <span>{text}</span>;
  const label = text.replace(/^x\s*/i, "");
  return (
    <span>
      <span className="pending" title="Figure to be confirmed by African Bamboo">
        to confirm
      </span>{" "}
      {label}
    </span>
  );
}
