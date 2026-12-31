import Image from "next/image";
import { useRef, useState } from "react";

export default function SheetPage({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  const control = "rounded-full bg-[#c49d8b] px-4 py-2 font-bold cursor-pointer disabled:opacity-50";

  return (
    <>
      <button
        className="block w-full cursor-zoom-in"
        aria-label={`Enlarge ${alt}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={src} alt={alt} width={1920} height={1080} unoptimized className="w-full h-auto" />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setZoom(1)}
        className="m-auto w-[96vw] max-w-[1920px] max-h-[96dvh] rounded-xl bg-[#f4ebe8] text-black backdrop:bg-black/75"
      >
        <div className="flex items-center gap-2 p-2">
          <button className={control} aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - 0.5)}>−</button>
          <span aria-live="polite">{zoom * 100}%</span>
          <button className={control} aria-label="Zoom in" disabled={zoom === 5} onClick={() => setZoom(zoom + 0.5)}>+</button>
          <button className={`${control} ml-auto`} onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className="max-h-[calc(96dvh-4rem)] overflow-auto overscroll-contain" tabIndex={0}>
          <Image src={src} alt={alt} width={1920} height={1080} unoptimized
            className="max-w-none h-auto" style={{ width: `${zoom * 100}%` }} />
        </div>
      </dialog>
    </>
  );
}
