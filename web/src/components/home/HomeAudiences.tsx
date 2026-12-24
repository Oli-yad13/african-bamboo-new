import Image from "next/image";
import Link from "next/link";
import { photos, type Photo } from "@/content/site";
import { audiences } from "@/content/format";

/* Who each door is for, and the photograph that stands behind it. */
const art: Record<string, { photo: Photo; pos: string }> = {
  "Carbon buyer": { photo: photos.sidama, pos: "50% 45%" },
  "Development partner": { photo: photos.harvest, pos: "40% 45%" },
  Financier: { photo: photos.splitting, pos: "50% 55%" },
};

/**
 * The three ways in, as tall prints washed in the logo's navy. Hovering or
 * focusing one lets its colour come back.
 */
export function HomeAudiences() {
  return (
    <ul className="grid gap-[clamp(0.75rem,1.2vw,1.25rem)] md:grid-cols-3">
      {audiences.map((a) => {
        const { photo, pos } = art[a.role];
        return (
          <li key={a.role}>
            <Link
              href={`/contact-us?role=${encodeURIComponent(a.role)}`}
              className="group on-night relative flex min-h-[25rem] flex-col justify-end overflow-hidden rounded-frame bg-night p-[clamp(1.25rem,2vw,1.75rem)] text-paper md:aspect-[4/5] md:min-h-0"
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 768px) 32vw, 100vw"
                className="object-cover grayscale transition-[filter,scale] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                style={{ objectPosition: pos }}
              />
              {/* The navy wash, lifted on hover. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#1b3f86] mix-blend-color transition-opacity duration-700 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_26_62/0.92)_0%,rgb(10_26_62/0.55)_42%,rgb(10_26_62/0)_72%)]"
              />
              <span className="relative">
                <span className="serif block text-[clamp(1.85rem,2.6vw,2.6rem)] leading-[1.02] tracking-[-0.03em]">
                  {a.title}
                </span>
                <span className="mt-3 block max-w-[36ch] text-paper/85">{a.line}</span>
                <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium underline decoration-lime decoration-2 underline-offset-[0.3em]">
                  Get in touch
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
