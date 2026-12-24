import { LeafShadow } from "@/components/LeafShadow";

/** The opening of an inner page: its title and one paragraph that says what it covers. */
export function PageIntro({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-clip">
      <LeafShadow className="-top-16 -right-24 h-[175%]" flip tilt={8} strength={0.06} />
      <div className="wrap pt-[clamp(3.5rem,8vw,7rem)] pb-[clamp(3rem,6vw,5rem)]">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
        <h1 className="serif t-page lg:col-span-8">{title}</h1>
        {lede && <p className="t-lede text-mute lg:col-span-4">{lede}</p>}
      </div>
      {children}
      </div>
    </section>
  );
}
