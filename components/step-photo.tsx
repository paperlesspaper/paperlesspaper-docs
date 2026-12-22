import Image from "next/image";
import { X } from "lucide-react";
import { useId } from "react";
import styles from "./illustrated-step.module.css";

export type StepImage = { image: string; alt: string; incorrect?: boolean };

export function StepPhoto({ image, alt, incorrect, tabIndex, sizes }: StepImage & { tabIndex?: number; sizes?: string }) {
  const zoomId = useId();
  const picture = (
    <Image src={image} alt={alt} width={800} height={800} sizes={sizes ?? "(max-width: 600px) 100vw, 360px"} />
  );

  if (!incorrect) {
    return (
      <a className={styles.photo} href={image} tabIndex={tabIndex} aria-label={`Enlarge illustration: ${alt}`}>
        {picture}
      </a>
    );
  }

  const marker = <X className={styles.incorrectMark} strokeWidth={4} aria-hidden="true" />;
  return (
    <>
      <button type="button" className={styles.photo} tabIndex={tabIndex} popoverTarget={zoomId}
        aria-label={`Enlarge incorrect example: ${alt}`}>
        {picture}
        {marker}
      </button>
      <div id={zoomId} popover="auto" className={styles.enlargedPhoto} role="dialog" aria-label="Incorrect example">
        <button type="button" popoverTarget={zoomId} popoverTargetAction="hide" aria-label={`Close enlarged incorrect example: ${alt}`}>
          <Image src={image} alt={alt} width={800} height={800} sizes="(max-width: 800px) 95vw, 800px" />
          {marker}
        </button>
      </div>
    </>
  );
}
