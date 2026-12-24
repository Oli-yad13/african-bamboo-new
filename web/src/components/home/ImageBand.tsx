import { photos } from "@/content/media";
import { Pic } from "@/components/ui";
import { Uncover } from "@/components/fx/Uncover";

/**
 * Straight out of the hero: the people and the material, large and offset.
 * The wide portrait leads; the boards sit lower on the right, so the eye
 * steps down into the approach. On phones the boards overlap the portrait.
 */
export function ImageBand() {
  return (
    <section aria-label="African Bamboo in the highlands" className="pt-[clamp(1.25rem,2.5vw,2rem)]">
      <div className="wrap grid grid-cols-12 gap-[clamp(0.75rem,1.6vw,1.5rem)]">
        <Uncover className="col-span-12 aspect-[5/4] sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:h-[clamp(26rem,40vw,40rem)]">
          <Pic img={photos.womanShawl} sizes="(min-width: 1024px) 62vw, 100vw" />
        </Uncover>
        <div className="col-span-8 col-start-5 -mt-[clamp(4rem,18vw,8rem)] sm:col-span-6 sm:col-start-7 lg:col-span-4 lg:col-start-9 lg:mt-[clamp(4rem,9vw,9rem)] rounded-[calc(var(--radius-photo)+6px)] bg-paper p-1.5 lg:p-0">
          <Uncover className="aspect-[4/5]">
            <Pic img={photos.boardsHands} sizes="(min-width: 1024px) 30vw, 66vw" />
          </Uncover>
        </div>
      </div>
    </section>
  );
}
