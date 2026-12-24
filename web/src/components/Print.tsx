import Image from "next/image";
import { Photo } from "@/components/Photo";
import { type Photo as PhotoT, SKETCH_H, SKETCH_W } from "@/content/site";

type Sketch = { src: string; alt: string; w?: number; h?: number };

/**
 * A photograph from the field with the matching ink drawing pinned to
 * its corner, the way the work is documented: what it looks like, and how
 * it works.
 */
export function Print({
  photo,
  sketch,
  className = "",
  sizes = "(min-width: 1024px) 42vw, 100vw",
  aspect = "aspect-[4/5]",
  position,
  priority,
}: {
  photo: PhotoT;
  sketch?: Sketch;
  className?: string;
  sizes?: string;
  aspect?: string;
  position?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`relative ${sketch ? "mb-10" : ""} ${className}`}>
      <Photo photo={photo} sizes={sizes} aspect={aspect} position={position} priority={priority} frame />
      {sketch && (
        <div className="absolute right-3 -bottom-10 w-[48%] rotate-[1.5deg] rounded-photo bg-paper p-2 shadow-[0_14px_34px_-14px_rgb(10_26_62/0.45)] sm:-right-5">
          <Image src={sketch.src} alt={sketch.alt} width={sketch.w ?? SKETCH_W} height={sketch.h ?? SKETCH_H} sizes="22vw" className="h-auto w-full" />
        </div>
      )}
    </figure>
  );
}
