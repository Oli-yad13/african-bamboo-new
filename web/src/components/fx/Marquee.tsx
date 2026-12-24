import Image from "next/image";
import { partnerLogos } from "@/content/media";

/**
 * The partners, drifting slowly in two opposite rows. Logos keep their own
 * colours (they are recognised before they are read). Pauses on hover and
 * focus; still for reduced motion. The list is also given once to readers.
 */
export function Marquee({ className = "" }: { className?: string }) {
  const half = Math.ceil(partnerLogos.length / 2);
  const rows = [partnerLogos.slice(0, half), partnerLogos.slice(half)];
  return (
    <div className={`marquee relative ${className}`}>
      <ul className="sr-only">
        {partnerLogos.map((p) => (
          <li key={p.name}>{p.name}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="flex flex-col gap-[clamp(1rem,2vw,1.5rem)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      >
        {rows.map((row, r) => (
          <div
            key={r}
            className="marquee-track flex w-max gap-[clamp(0.75rem,1.4vw,1.25rem)]"
            style={{ "--marquee-s": `${60 + r * 14}s`, animationDirection: r ? "reverse" : "normal" } as React.CSSProperties}
          >
            {[...row, ...row].map((p, i) => (
              <div
                key={i}
                className="card grid h-[clamp(5.5rem,7.5vw,7rem)] w-[clamp(11.5rem,16vw,15rem)] shrink-0 place-items-center px-5"
              >
                <Image
                  src={p.src}
                  alt=""
                  width={p.w}
                  height={p.h}
                  className="h-auto max-h-[clamp(2.5rem,3.4vw,3.25rem)] w-auto max-w-full object-contain"
                  sizes="15rem"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
