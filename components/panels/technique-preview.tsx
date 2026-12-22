import { ImageLightbox } from "../lightbox";

type TechniquePreviewProps = {
  image: string;
  alt: string;
  left: string;
  right: string;
  height: number;
};

export function TechniquePreview({ image, alt, left, right, height }: TechniquePreviewProps) {
  const src = `/panels/techniques/${image}.webp`;
  const labels = (
    <span className="grid grid-cols-2 gap-1 text-center">
      <span>{left}</span>
      <span>{right}</span>
    </span>
  );

  return (
    <figure className="not-prose m-0 w-[clamp(8rem,27vw,13rem)]">
      <ImageLightbox src={src} alt={alt} caption={labels}>
        <img src={src} width={608} height={height} alt={alt} loading="lazy"
          decoding="async" className="block h-auto w-full rounded" />
      </ImageLightbox>
      <figcaption className="mt-1 text-xs leading-snug text-fd-muted-foreground">
        {labels}
      </figcaption>
    </figure>
  );
}
