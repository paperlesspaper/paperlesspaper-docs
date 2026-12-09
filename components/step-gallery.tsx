"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState } from "react";
import styles from "./illustrated-step.module.css";

export type StepSlide = { image: string; alt: string; caption: string };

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
        {slides.map(({ image, alt }, index) => (
          <a key={image} className={styles.photo} href={image} tabIndex={active === index ? 0 : -1}
            aria-label={`Enlarge illustration: ${alt}`}>
            <Image src={image} alt={alt} width={800} height={800} sizes="(max-width: 600px) 100vw, 360px" />
          </a>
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
