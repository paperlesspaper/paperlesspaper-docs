import { PauseIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./openpaper-advent.module.css";

const sprites = "/products/openpaper-advent-sprites.svg";
const snowflakes = [
  { x: 33, drift: 9, delay: -1, scale: 0.6 },
  { x: 109, drift: -10, delay: -7, scale: 0.55 },
  { x: 204, drift: 12, delay: -3, scale: 0.64 },
  { x: 280, drift: -8, delay: -10, scale: 0.47 },
  { x: 439, drift: 10, delay: -6, scale: 0.52 },
  { x: 571, drift: -11, delay: -2, scale: 0.7 },
];

export function OpenPaperAdventScene() {
  return (
    <div className={`group relative isolate overflow-hidden ${styles.scene}`}>
      <Image
        src="/products/openpaper-advent.jpg"
        alt="OpenPaper L displaying a Christmas tree print beside a softly lit fir. A reindeer peeks into the scene."
        width={1200}
        height={800}
        sizes="(min-width: 1280px) 280px, (min-width: 768px) 640px, 100vw"
        className="aspect-[3/2] w-full object-cover"
      />
      <svg
        viewBox="0 0 600 400"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      >
        {snowflakes.map(({ x, drift, delay, scale }) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <g
              className={styles.snow}
              style={
                {
                  "--drift": `${drift}px`,
                  animationDelay: `${delay}s`,
                } as CSSProperties
              }
            >
              <use
                href={`${sprites}#snowflake`}
                transform={`scale(${scale})`}
              />
            </g>
          </g>
        ))}
        {[styles.bottom, styles.left, styles.right].map((direction) => (
          <g key={direction} className={`${styles.deer} ${direction}`}>
            <use href={`${sprites}#body`} />
            <g className={styles.head}>
              <use href={`${sprites}#head`} />
            </g>
            <use href={`${sprites}#scarf`} />
          </g>
        ))}
      </svg>
      <label className="absolute right-2 bottom-2 grid size-7 cursor-pointer place-items-center rounded-full bg-black/65 text-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white motion-reduce:hidden [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-within:opacity-100">
        <input
          type="checkbox"
          aria-label="Pause holiday animation"
          className="peer sr-only"
        />
        <PauseIcon
          aria-hidden="true"
          className="size-3.5 peer-checked:hidden"
        />
        <PlayIcon
          aria-hidden="true"
          className="hidden size-3.5 peer-checked:block"
        />
      </label>
    </div>
  );
}
