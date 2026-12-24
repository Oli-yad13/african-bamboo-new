import Image from "next/image";
import type { Photo as PhotoT } from "@/content/site";

/** A client photograph. Crops come from the frame's aspect ratio, never from stretching. */
export function Photo({
  photo,
  className = "",
  sizes = "100vw",
  priority,
  caption,
  aspect,
  position = "center",
  frame = false,
}: {
  photo: PhotoT;
  className?: string;
  sizes?: string;
  /** The page's first, largest image: preloaded. */
  priority?: boolean;
  caption?: string;
  aspect?: string;
  position?: string;
  /** A large edge-to-edge frame: slightly rounder corners. */
  frame?: boolean;
}) {
  const img = (
    <div className={`relative overflow-hidden ${frame ? "rounded-frame" : "rounded-photo"} bg-raised ${aspect ?? ""}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.w}
        height={photo.h}
        sizes={sizes}
        preload={priority}
        className={aspect ? "absolute inset-0 h-full w-full object-cover" : "h-auto w-full"}
        style={{ objectPosition: position }}
      />
    </div>
  );
  if (!caption) return <div className={className}>{img}</div>;
  return (
    <figure className={className}>
      {img}
      <figcaption className="t-small mt-3 text-mute">{caption}</figcaption>
    </figure>
  );
}
