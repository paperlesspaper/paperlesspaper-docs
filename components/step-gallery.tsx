"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { Lightbox } from "./lightbox";
import { StepPhoto, type StepImage } from "./step-photo";
import styles from "./illustrated-step.module.css";

export type StepSlide = StepImage & { caption: string };

type StepGalleryProps = {
  slides: (StepImage & { caption?: string })[];
  title: string;
  children: ReactNode;
  sizes?: string;
};

function show(track: HTMLDivElement | null, index: number) {
  if (track) track.scrollLeft = index * track.clientWidth;
}

export function StepGallery({ slides, title, children, sizes }: StepGalleryProps) {
  const inlineTrack = useRef<HTMLDivElement>(null);
  const expandedTrack = useRef<HTMLDivElement>(null);
  const id = useId();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  function openSlide(index: number) {
    setActive(index);
    setExpanded(true);
  }

  function restoreSlide() {
    setExpanded(false);
    const track = inlineTrack.current;
    show(track, active);
    track?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({ preventScroll: true });
  }

  function renderGallery(close?: () => void) {
    const enlarged = !!close;
    const track = enlarged ? expandedTrack : inlineTrack;
    const trackId = enlarged ? `${id}-expanded` : id;
    return (
      <div className={styles.gallery} role="group" aria-label={title}>
        <div
          id={trackId}
          ref={track}
          className={styles.track}
          onScroll={({ currentTarget }) => {
            const { scrollLeft, clientWidth } = currentTarget;
            if (enlarged === expanded && clientWidth) {
              setActive(Math.max(0, Math.min(slides.length - 1, Math.round(scrollLeft / clientWidth))));
            }
          }}
        >
          {slides.map((slide, index) => (
            <StepPhoto
              key={slide.image}
              {...slide}
              enlarged={enlarged}
              sizes={sizes}
              tabIndex={active === index ? 0 : -1}
              onClick={close ?? (() => openSlide(index))}
            />
          ))}
        </div>
        {slides.length > 1 && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous image" aria-controls={trackId} disabled={active === 0} onClick={() => show(track.current, active - 1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span aria-live="polite" aria-atomic="true">{slides[active].caption}</span>
            <button type="button" aria-label="Next image" aria-controls={trackId} disabled={active === slides.length - 1} onClick={() => show(track.current, active + 1)}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {renderGallery()}
      {expanded && (
        <Lightbox
          className={styles.dialog}
          title={title}
          onOpen={() => show(expandedTrack.current, active)}
          onClose={restoreSlide}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              show(expandedTrack.current, active + (event.key === "ArrowLeft" ? -1 : 1));
            }
          }}
        >
          {(close) => (
            <div className={styles.panel}>
              {renderGallery(close)}
              <div className={styles.details}>{children}</div>
            </div>
          )}
        </Lightbox>
      )}
    </>
  );
}
