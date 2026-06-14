import type { FigureImage } from "@/types/game";

/**
 * A visual clue pinned to the case board, styled like an evidence photo.
 * Purely a clue — the alt text never names the answer. Renders nothing when
 * the figure has no image.
 */
export default function CaseImage({ image }: { image?: FigureImage }) {
  if (!image) return null;
  return (
    <figure className="mx-auto mt-5 w-fit max-w-[15rem] -rotate-[1.2deg]">
      <span className="pushpin" style={{ left: "50%" }} aria-hidden="true" />
      <div className="rounded-sm border border-edge bg-parchment p-2 pb-5 shadow-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          className="block h-auto w-full rounded-[1px] bg-panel"
          loading="lazy"
          decoding="async"
        />
      </div>
    </figure>
  );
}
