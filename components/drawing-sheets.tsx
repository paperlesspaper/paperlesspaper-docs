import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { Download } from "lucide-react";

type DrawingSheetsProps = {
  file: string;
  title: string;
  rear: string;
};

export function DrawingSheets({ file, title, rear }: DrawingSheetsProps) {
  const base = `/manufacturing/drawings/${file}-en`;
  const sheets = [
    { view: "front", caption: "Front and side views" },
    { view: "back", caption: rear },
  ];

  return (
    <div className="not-prose my-5 grid grid-cols-2 gap-3 sm:gap-5">
      {sheets.map(({ view, caption }) => {
        const src = `${base}-${view}.png`;
        const alt = `${title} — ${caption}`;
        return (
          <figure key={view} className="min-w-0">
            <ImageZoom
              src={src}
              alt={alt}
              width={1786}
              height={2526}
              sizes="(max-width: 720px) 46vw, 360px"
              className="block h-auto w-full rounded-md border border-fd-border bg-white"
            />
            <figcaption className="mt-2 text-sm text-fd-muted-foreground">
              {caption} ·{" "}
              <a className="underline underline-offset-2" href={src} download aria-label={`Download ${alt} (PNG)`}>
                PNG
              </a>
            </figcaption>
          </figure>
        );
      })}
      <a
        className="col-span-2 inline-flex w-fit items-center gap-2 rounded-md border border-fd-border px-3 py-2 text-sm font-medium hover:bg-fd-accent"
        href={`${base}.pdf`}
        download
        aria-label={`Download both sheets for ${title} as PDF`}
      >
        <Download size={16} aria-hidden="true" />
        Download both sheets (PDF)
      </a>
    </div>
  );
}
