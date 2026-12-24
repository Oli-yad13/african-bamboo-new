import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/content/site";

/**
 * A landscape seen whole: a full-width photograph inset from the page edges,
 * darkened toward its foot so light type can sit on it. The left of the
 * band takes a heading, the right a short ruled list or a paragraph.
 */
export function PhotoBand({
  photo,
  position = "center",
  className = "",
  tall = false,
  children,
  aside,
  ...rest
}: {
  photo: Photo;
  position?: string;
  className?: string;
  /** Taller frame for a band that opens a page or a project. */
  tall?: boolean;
  children: React.ReactNode;
  aside?: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      {...rest}
      className={`on-night relative isolate mx-[clamp(0.75rem,1.5vw,1.5rem)] overflow-hidden rounded-[clamp(1.25rem,2.5vw,2.25rem)] text-paper ${className}`}
    >
      <Image
        src={photo.src}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(10_26_62/0.94)_0%,rgb(10_26_62/0.72)_34%,rgb(10_26_62/0.28)_68%,rgb(10_26_62/0.08)_100%)]"
      />
      <div
        className={`wrap grid content-end gap-x-10 gap-y-8 pt-[clamp(10rem,24vw,18rem)] pb-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12 lg:items-end ${
          tall ? "min-h-[min(88svh,56rem)]" : "min-h-[min(72svh,44rem)]"
        }`}
      >
        <div className={aside ? "lg:col-span-6" : "lg:col-span-9"}>{children}</div>
        {aside && <div className="lg:col-span-5 lg:col-start-8">{aside}</div>}
      </div>
    </section>
  );
}

/** Thryve's thin list on a photograph: each line a hairline and a few words. */
export function BandList({
  items,
  onPaper = false,
}: {
  items: { label: React.ReactNode; href?: string; key: string }[];
  /** Ruled in ink for a light band, instead of in white over a photograph. */
  onPaper?: boolean;
}) {
  const rule = onPaper ? "border-ink/20" : "border-paper/35";
  return (
    <ul className={`border-b ${rule}`}>
      {items.map((it) => (
        <li key={it.key} className={`border-t ${rule}`}>
          {it.href ? (
            <Link href={it.href} className="group flex min-h-14 items-center justify-between gap-6 py-3 text-[clamp(1.05rem,1.4vw,1.3rem)]">
              <span>{it.label}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 fill-none stroke-current stroke-[1.6] transition-transform duration-200 group-hover:translate-x-1"
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          ) : (
            <span className="flex min-h-14 items-center py-3 text-[clamp(1.05rem,1.4vw,1.3rem)]">{it.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
