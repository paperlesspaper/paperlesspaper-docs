import type { StepImage } from "./step-photo";
import { ImageIcon } from "lucide-react";
import type { ReactNode } from "react";
import { StepGallery, type StepSlide } from "./step-gallery";
import styles from "./illustrated-step.module.css";

type IllustratedStepProps = {
  number: number;
  title: string;
  children: ReactNode;
} & (
  | (StepImage & { slides?: never })
  | { image?: never; alt?: never; slides?: never; incorrect?: never }
  | { slides: [StepSlide, StepSlide, ...StepSlide[]]; image?: never; alt?: never; incorrect?: never }
);

export function IllustratedStep({ number, title, image, alt, incorrect, slides, children }: IllustratedStepProps) {
  const photos = slides ?? (image !== undefined ? [{ image, alt, incorrect }] : []);
  const details = (
    <>
      <h3 className={styles.heading}>
        <span className={styles.number}>Step {number}</span>
        {title}
      </h3>
      <div className={styles.instructions}>{children}</div>
    </>
  );

  return (
    <section className={styles.step}>
      <div className={styles.layout}>
        {details}
        {photos.length ? (
          <StepGallery slides={photos} title={`Step ${number}: ${title}`}>
            {details}
          </StepGallery>
        ) : (
          <div className={styles.placeholder} role="img" aria-label="Step photo coming soon">
            <ImageIcon size={34} strokeWidth={1.4} aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  );
}
