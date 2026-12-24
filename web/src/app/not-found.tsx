import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap grid gap-10 pt-[clamp(4rem,10vw,9rem)] pb-[clamp(5rem,12vw,10rem)] lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
      <h1 className="serif t-page max-w-[16ch]">This page is not on the map</h1>
      <p className="t-lede mt-6 max-w-[44ch] text-mute">
        The address may have changed when the site was rebuilt. The value chain starts on the home page.
      </p>
      <p className="mt-8">
        <Link href="/" className="link inline-flex min-h-11 items-center">
          Go to the home page
        </Link>
      </p>
      </div>
      <Image
        src="/sketches/bamboo-hero.webp"
        alt=""
        width={1800}
        height={2200}
        sizes="30vw"
        className="hidden h-auto w-full max-w-[26rem] justify-self-end lg:col-span-5 lg:block"
      />
    </section>
  );
}
