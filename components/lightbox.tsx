"use client";

import { Expand, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEventHandler, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./lightbox.module.css";

type LightboxProps = {
  title: string;
  className?: string;
  onOpen?: () => void;
  onClose: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  children: (close: () => void) => ReactNode;
};

export function Lightbox({ title, className = "", onOpen, onClose, onKeyDown, children }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (element && !element.open) {
      element.showModal();
      onOpen?.();
    }
  }, [onOpen]);

  function close() {
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      className={`${styles.dialog} ${className}`}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={({ target, currentTarget }) => {
        if (target === currentTarget || (target instanceof Element && target.closest("a"))) close();
      }}
    >
      <button type="button" className={styles.close} aria-label="Close lightbox" onClick={close}>
        <X size={22} aria-hidden="true" />
      </button>
      {children(close)}
    </dialog>
  );
}

type ImageLightboxProps = {
  src: string;
  alt: string;
  caption?: ReactNode;
  children: ReactNode;
  textLink?: boolean;
};

export function ImageLightbox({ src, alt, caption, children, textLink }: ImageLightboxProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href={src}
        className={textLink ? undefined : styles.trigger}
        aria-label={textLink ? undefined : `Enlarge image: ${alt}`}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
        {!textLink && <Expand className={styles.expand} aria-hidden="true" />}
      </a>
      {open && createPortal(
        <Lightbox title={alt} onClose={() => setOpen(false)}>
          {(close) => (
            <figure className={styles.figure}>
              <button type="button" aria-label="Close image" onClick={close}>
                <img src={src} alt={alt} />
              </button>
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          )}
        </Lightbox>,
        document.body,
      )}
    </>
  );
}
