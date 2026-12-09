import Image from "next/image";
import type { ReactNode } from "react";

type PrintedPartProps = {
  name: string;
  image: string;
  alt: string;
  children: ReactNode;
};

export function PrintedPart({ name, image, alt, children }: PrintedPartProps) {
  return (
    <figure className="not-prose m-0">
      <a href={image} aria-label={`Enlarge illustration of ${name}`}>
        <Image src={image} alt={alt} width={800} height={800}
          sizes="(max-width: 640px) 100vw, 350px"
          className="aspect-square w-full rounded-lg bg-white object-contain" />
      </a>
      <figcaption className="mt-2 text-sm leading-relaxed">
        <strong className="block text-base">{name}</strong>
        {children}
      </figcaption>
    </figure>
  );
}
