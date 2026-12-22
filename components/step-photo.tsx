import Image from "next/image";
import { Expand, X } from "lucide-react";
import lightbox from "./lightbox.module.css";
import styles from "./illustrated-step.module.css";

export type StepImage = { image: string; alt: string; incorrect?: boolean };

type StepPhotoProps = StepImage & {
  enlarged: boolean;
  onClick: () => void;
  tabIndex: number;
  sizes?: string;
};

export function StepPhoto({ image, alt, incorrect, enlarged, onClick, tabIndex, sizes }: StepPhotoProps) {
  const description = incorrect ? `Incorrect example: ${alt}` : alt;
  return (
    <button
      type="button"
      className={`${styles.photo} ${lightbox.trigger}`}
      tabIndex={tabIndex}
      onClick={onClick}
      aria-haspopup={enlarged ? undefined : "dialog"}
      aria-label={`${enlarged ? "Close" : "Enlarge"} image: ${description}`}
    >
      <Image
        src={image}
        alt={description}
        width={800}
        height={800}
        unoptimized={enlarged}
        sizes={sizes ?? "(max-width: 600px) 100vw, 360px"}
      />
      {!enlarged && <Expand className={lightbox.expand} aria-hidden="true" />}
      {incorrect && <X className={styles.incorrectMark} strokeWidth={4} aria-hidden="true" />}
    </button>
  );
}
