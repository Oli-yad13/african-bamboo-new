import Image from "next/image";

/**
 * A dark chapter: a navy sheet inset from the page edges, with
 * a grove drawn in pale ink standing at its foot. One per page, for the
 * chapter that carries the most weight.
 */
export function Panel({
  grove = true,
  className = "",
  children,
  ...rest
}: {
  grove?: boolean;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      {...rest}
      className={`on-night bg-night relative isolate mx-[clamp(0.75rem,1.5vw,1.5rem)] overflow-hidden rounded-[clamp(1.25rem,2.5vw,2.25rem)] text-paper ${className}`}
    >
      {grove && (
        <Image
          src="/sketches/footer-stand-4-back.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="pointer-events-none -z-10 object-cover object-bottom opacity-40"
        />
      )}
      {children}
    </section>
  );
}
