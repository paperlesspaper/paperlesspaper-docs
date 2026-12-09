"use client";

import { StepPhoto, type StepImage } from "./step-photo";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState } from "react";
import styles from "./illustrated-step.module.css";

export type StepSlide = StepImage & { caption: string };

export function StepGallery({ slides, title }: { slides: StepSlide[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const [active, setActive] = useState(0);

  function show(index: number) {
    const element = track.current;
    if (element) element.scrollTo({ left: index * element.clientWidth });
  }

  return (
    <div className={styles.gallery} role="group" aria-label={title}>
      <div
        id={id}
        ref={track}
        className={styles.track}
        onScroll={({ currentTarget }) => {
          setActive(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
        }}
      >
        {slides.map(({ image, alt, incorrect }, index) => (
          <StepPhoto key={image} image={image} alt={alt} incorrect={incorrect} tabIndex={active === index ? 0 : -1} />
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous image" aria-controls={id} disabled={active === 0} onClick={() => show(active - 1)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <span aria-live="polite" aria-atomic="true">Image {active + 1} of {slides.length}</span>
        <button type="button" aria-label="Next image" aria-controls={id} disabled={active === slides.length - 1} onClick={() => show(active + 1)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <p className={styles.caption}>{slides[active].caption}</p>
    </div>
  );
}
