import type { ImgHTMLAttributes } from "react";
import { ImageLightbox } from "./lightbox";

type DocImageProps = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export function DocImage({ src, alt, ...props }: DocImageProps) {
  return (
    <ImageLightbox src={src} alt={alt}>
      <img src={src} alt={alt} {...props} />
    </ImageLightbox>
  );
}
