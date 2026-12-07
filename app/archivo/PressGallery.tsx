"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type PressClipping = {
  /** Número con el que se entregó el recorte. */
  id: string;
  outlet: string;
  date: string;
  kind: string;
  titles: readonly string[];
  image: { src: string; width: number; height: number };
  large: string;
  alt: string;
  description?: string;
};

/** Debe cubrir la transición de salida declarada en `.press-viewer`. */
const CLOSE_ANIMATION_MS = 380;

export function PressGallery({ items }: { items: readonly PressClipping[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const item = current === null ? null : items[current];

  const close = useCallback(() => dialogRef.current?.close(), []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setZoomed(false);
      setCurrent((index) =>
        index === null ? index : (index + direction + items.length) % items.length,
      );
    },
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || current === null) return;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("book-dialog-open");
  }, [current]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const closeFromBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (!dialog.open) return;
      if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    // El recorte sigue montado mientras el visor se desvanece. Se escuchan
    // `close` y `toggle` porque hay motores que solo emiten uno de los dos.
    const release = () => {
      if (dialog.open) return;
      document.body.classList.remove("book-dialog-open");
      window.setTimeout(() => {
        if (dialogRef.current?.open) return;
        setCurrent(null);
        setZoomed(false);
      }, CLOSE_ANIMATION_MS);
    };

    dialog.addEventListener("click", closeFromBackdrop);
    dialog.addEventListener("close", release);
    dialog.addEventListener("toggle", release);
    document.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("click", closeFromBackdrop);
      dialog.removeEventListener("close", release);
      dialog.removeEventListener("toggle", release);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("book-dialog-open");
    };
  }, [step]);

  return (
    <>
      <ol className="press-gallery">
        {items.map((clipping, index) => (
          <li className="press-clip" key={clipping.id}>
            <button
              type="button"
              className="press-clip-sheet"
              onClick={() => setCurrent(index)}
              aria-label={`Ampliar: ${clipping.outlet}, ${clipping.titles.join(", ")}`}
            >
              <img
                src={clipping.image.src}
                width={clipping.image.width}
                height={clipping.image.height}
                alt={clipping.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="press-clip-zoom" aria-hidden="true">Ampliar</span>
            </button>
            <div className="press-piece-meta">
              <span>{clipping.kind}</span>
              <span>{clipping.date}</span>
            </div>
            <p className="eyebrow">{clipping.outlet}</p>
            <h3>
              {clipping.titles.map((title) => (
                <span key={title}>{title}</span>
              ))}
            </h3>
            {clipping.description ? (
              <p className="press-piece-description">{clipping.description}</p>
            ) : null}
          </li>
        ))}
      </ol>

      <dialog ref={dialogRef} className="press-viewer" aria-labelledby="press-viewer-title">
        {item ? (
          <div className="press-viewer-panel">
            <div className="press-viewer-bar">
              <p className="eyebrow">
                {String(current! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </p>
              <button type="button" className="book-dialog-close" onClick={close}>
                <span>Cerrar</span>
                <span className="book-dialog-close-mark" aria-hidden="true">×</span>
              </button>
            </div>

            <div
              className={`press-viewer-stage${zoomed ? " is-zoomed" : ""}`}
              role="region"
              aria-label="Recorte ampliado"
              tabIndex={0}
            >
              <button
                type="button"
                className="press-viewer-zoom"
                onClick={() => setZoomed((value) => !value)}
                aria-pressed={zoomed}
                aria-label={zoomed ? "Ajustar a la ventana" : "Ver a tamaño de lectura"}
              >
                <img key={item.large} src={item.large} alt={item.alt} />
              </button>
            </div>

            <div className="press-viewer-foot">
              <button type="button" className="press-viewer-step" onClick={() => step(-1)}>
                <span aria-hidden="true">←</span>
                <span>Anterior</span>
              </button>
              <div className="press-viewer-caption">
                <p className="eyebrow">
                  {item.outlet} · {item.date}
                </p>
                <h2 id="press-viewer-title">{item.titles.join(" · ")}</h2>
              </div>
              <button type="button" className="press-viewer-step" onClick={() => step(1)}>
                <span>Siguiente</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
