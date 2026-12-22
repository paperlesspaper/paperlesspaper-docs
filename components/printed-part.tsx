import { ImageLightbox } from "./lightbox";
import Image from "next/image";
import type { ReactNode } from "react";

type PrintedPartProps = {
  name: string;
  image: string;
  alt: string;
  children: ReactNode;
};

export function PrintedPart({ name, image, alt, children }: PrintedPartProps) {
  const caption = (
    <>
      <strong className="block text-base">{name}</strong>
      {children}
    </>
  );

  return (
    <figure className="not-prose m-0">
      <ImageLightbox src={image} alt={alt} caption={caption}>
        <Image src={image} alt={alt} width={800} height={800}
          sizes="(max-width: 640px) 100vw, 350px"
          className="aspect-square w-full rounded-lg bg-white object-contain" />
      </ImageLightbox>
      <figcaption className="mt-2 text-sm leading-relaxed">{caption}</figcaption>
    </figure>
  );
}
