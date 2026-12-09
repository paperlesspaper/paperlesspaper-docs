import { StepPhoto, type StepImage } from "./step-photo";
import type { ReactNode } from "react";
import { StepGallery, type StepSlide } from "./step-gallery";
import styles from "./illustrated-step.module.css";

type IllustratedStepProps = {
  number: number;
  title: string;
  children: ReactNode;
} & (
  | (StepImage & { slides?: never })
  | { slides: [StepSlide, StepSlide, ...StepSlide[]]; image?: never; alt?: never; incorrect?: never }
);

export function IllustratedStep({ number, title, image, alt, incorrect, slides, children }: IllustratedStepProps) {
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
          <StepPhoto image={image} alt={alt} incorrect={incorrect} />
        )}
        <div className={styles.instructions}>{children}</div>
      </div>
    </section>
  );
}
