import { LeafShadow } from "@/components/LeafShadow";

/**
 * The opening of an inner page: a large, light headline set in the open air
 * of the sky-to-sage wash, one paragraph that says what the page covers, and
 * a fine ink contour of the highlands behind it.
 *
 * `align="start"` sets it flush left for pages that open on a wide figure;
 * `action` takes the page's one primary action; `children` (a figure, a
 * strip of facts) follow underneath at full width.
 */
export function PageIntro({
  title,
  lede,
  children,
  align = "center",
  action,
}: {
  title: string;
  lede?: string;
  children?: React.ReactNode;
  align?: "center" | "start";
  action?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <section className="wash relative isolate overflow-clip">
      {/* The contour fades out before the section ends, so it never stops on a hard edge. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_45%,transparent_96%)]">
        <LeafShadow
          variant="contour"
          className={center ? "-top-[10%] left-1/2 h-[150%] -translate-x-[6%]" : "-top-[20%] -right-[12%] h-[150%]"}
          tilt={center ? -4 : 6}
          strength={0.05}
          seed={center ? 1 : 0}
        />
      </div>
      <div className="wrap pt-[clamp(3.75rem,9vw,8.5rem)] pb-[clamp(3rem,6.5vw,6rem)]">
        <div className={center ? "mx-auto max-w-[62rem] text-center" : "grid gap-x-10 gap-y-7 lg:grid-cols-12 lg:items-end"}>
          <h1 className={`serif t-page ${center ? "mx-auto max-w-[17ch]" : "max-w-[16ch] lg:col-span-8"}`}>{title}</h1>
          {(lede || action) && (
            <div className={center ? "mx-auto mt-7 max-w-[50ch]" : "lg:col-span-4"}>
              {lede && <p className="t-lede text-mute">{lede}</p>}
              {action && <div className={`mt-8 flex ${center ? "justify-center" : ""}`}>{action}</div>}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
