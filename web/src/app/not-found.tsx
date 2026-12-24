import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mist-still">
      <div className="wrap flex min-h-[80svh] flex-col justify-end pt-40 pb-[var(--band)]">
        <p className="t-small text-mute">Page not found</p>
        <h1 className="display t-page mt-4 max-w-[16ch]">This path doesn’t lead anywhere yet.</h1>
        <p className="t-lede mt-6 max-w-[44ch] text-mute">The page may have moved when the site was rebuilt.</p>
        <Btn href="/" className="mt-10 self-start">
          Back to the home page
        </Btn>
      </div>
    </section>
  );
}
