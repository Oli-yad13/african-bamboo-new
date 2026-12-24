import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { logoFor, type Img } from "@/content/media";
import type { Figure } from "@/content/site";
import { Count } from "@/components/fx/Count";

/* Buttons: a pill with a round arrow; one primary per view. ------------- */

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" />
  </svg>
);

export function Btn({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "sky" | "ghost";
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const cls = `btn btn-${variant} ${className}`;
  const inner =
    variant === "ghost" ? (
      children
    ) : (
      <>
        {children}
        <span className="btn-arrow">
          <Arrow />
        </span>
      </>
    );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** A text link with a small arrow, for "Explore", "Read more" and the like. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-2 font-medium ${className}`}>
      <span className="link">{children}</span>
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        <Arrow />
      </span>
    </Link>
  );
}

/* What the team left open. Never a made-up value. ----------------------- */
export function ToConfirm({ children = "to confirm" }: { children?: ReactNode }) {
  return <span className="to-confirm">{children}</span>;
}

/** A quiet section label. (The culm node is kept for real sequences only.) */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`kicker ${className}`}>{children}</p>;
}

/* A photograph that fills its frame. ------------------------------------ */
export function Pic({
  img,
  sizes,
  className = "",
  priority,
  alt,
}: {
  img: Img;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Override (e.g. "" when a caption already describes it). */
  alt?: string;
}) {
  return (
    <Image
      src={img.src}
      alt={alt ?? img.alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      className={`object-cover ${className}`}
      style={img.pos ? { objectPosition: img.pos } : undefined}
    />
  );
}

/* A figure: counts up when confirmed, otherwise says so. ---------------- */
export function FigureValue({ f, className = "" }: { f: Figure; className?: string }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <dd className="t-figure order-1">
        {f.value ? (
          <>
            <Count value={f.value} />
            {f.unit ? <span className="ml-1 text-[0.45em] tracking-normal">{f.unit}</span> : null}
          </>
        ) : (
          <span className="inline-flex text-[0.5em] tracking-normal">
            <ToConfirm />
          </span>
        )}
      </dd>
      <dt className="t-small order-2 mt-3 max-w-[16rem] text-mute">
        {!f.value && f.unit ? `${f.unit} ` : ""}
        {f.label}
      </dt>
    </div>
  );
}

/** True when the team has given none of these figures yet. */
export const allOpen = (figs: Figure[]) => figs.every((f) => !f.value);

/**
 * A group whose figures are all still to confirm: one quiet line naming what
 * will be measured, instead of a grid of empty cells.
 */
export function OpenFigures({ figs, className = "" }: { figs: Figure[]; className?: string }) {
  return (
    <p className={`t-small flex flex-wrap items-center gap-x-2 gap-y-1 text-mute ${className}`}>
      <ToConfirm>figures to confirm</ToConfirm>
      <span>{figs.map((f) => (f.unit ? `${f.label} (${f.unit})` : f.label)).join(" · ")}</span>
    </p>
  );
}

/* Partners named in the copy: their logo where the team supplied one. -- */
export function PartnerChips({ names, className = "" }: { names: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {names.map((n) => {
        const logo = logoFor(n);
        return (
          <li key={n} className="chip h-11 bg-paper text-night">
            {logo ? (
              <Image src={logo.src} alt={n} width={logo.w} height={logo.h} sizes="8rem" className="h-6 w-auto max-w-[7.5rem] object-contain" />
            ) : (
              n
            )}
          </li>
        );
      })}
    </ul>
  );
}
