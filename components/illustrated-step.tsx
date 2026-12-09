import Image from "next/image";
import type { ReactNode } from "react";
import { StepGallery, type StepSlide } from "./step-gallery";
import styles from "./illustrated-step.module.css";

type IllustratedStepProps = {
  number: number;
  title: string;
  children: ReactNode;
} & (
  | { image: string; alt: string; slides?: never }
  | { slides: [StepSlide, StepSlide, ...StepSlide[]]; image?: never; alt?: never }
);

export function IllustratedStep({ number, title, image, alt, slides, children }: IllustratedStepProps) {
  return (
    <section className={styles.step}>
      <div className={styles.layout}>
        <h3 className={styles.heading}>
          <span className={styles.number}>Step {number}</span>
          {title}
        </h3>
        {slides ? (
          <StepGallery slides={slides} title={title} />
        ) : (
          <a className={styles.photo} href={image} aria-label={`Enlarge illustration: ${alt}`}>
            <Image src={image} alt={alt} width={800} height={800} sizes="(max-width: 600px) 100vw, 360px" />
          </a>
        )}
        <div className={styles.instructions}>{children}</div>
      </div>
    </section>
  );
}
