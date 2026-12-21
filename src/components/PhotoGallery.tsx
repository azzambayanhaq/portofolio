"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { content } from "@/data/content";
import { IconChevronLeft, IconChevronRight } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";

export type PhotoGalleryImage = {
  src: string;
  alt: string;
};

type PhotoGalleryProps = {
  images: PhotoGalleryImage[];
  /** Lapisan dekoratif di atas foto (vignette, gradient) — tidak menghalangi klik. */
  overlay?: ReactNode;
  /** Jeda autoplay dalam milidetik. `0` mematikan autoplay. */
  autoPlayMs?: number;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  imageFit?: "cover" | "contain";
  /** Skema warna tombol & titik navigasi. `photo` untuk foto berlatar terang. */
  controlTone?: "theme" | "photo";
  /** Set `true` hanya jika galeri terlihat langsung saat halaman dibuka. */
  priorityFirst?: boolean;
};

/** Jarak geser minimum (px) sebelum dihitung sebagai swipe. */
const SWIPE_THRESHOLD = 44;

export function PhotoGallery({
  images,
  overlay,
  autoPlayMs = 6500,
  sizes = "(min-width: 1024px) 460px, (min-width: 640px) 420px, 92vw",
  className,
  imageClassName,
  imageFit = "cover",
  controlTone = "theme",
  priorityFirst = false,
}: PhotoGalleryProps) {
  const t = useT();
  const photoControls = controlTone === "photo";
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [manual, setManual] = useState(false);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<number | null>(null);
  const dragDistance = useRef(0);

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const step = useCallback(
    (delta: number) => {
      setManual(true);
      goTo(index + delta);
    },
    [goTo, index],
  );

  /** Autoplay berhenti sementara saat kursor/fokus berada di galeri, tab tidak
   *  terlihat, atau pengguna sudah memilih foto sendiri. */
  useEffect(() => {
    if (count < 2 || manual || autoPlayMs <= 0) return;
    if (hovered || focused || hidden) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, autoPlayMs);

    return () => window.clearInterval(id);
  }, [autoPlayMs, count, focused, hidden, hovered, manual]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (count < 2 || event.pointerType === "mouse" || !event.isPrimary) return;
    if (event.target instanceof Element && event.target.closest("button")) return;
    dragStart.current = event.clientX;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Sebagian browser menolak pointer capture — swipe tetap jalan tanpa itu.
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragDistance.current = distance;
    setDrag(distance);
  };

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = dragDistance.current;
    dragStart.current = null;
    dragDistance.current = 0;
    setDrag(0);
    if (event.type === "pointerup" && Math.abs(distance) >= SWIPE_THRESHOLD) {
      step(distance < 0 ? 1 : -1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={t(...content.gallery.label)}
      tabIndex={count > 1 ? 0 : -1}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onPointerLeave={onPointerEnd}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{ touchAction: count > 1 ? "pan-y pinch-zoom" : "auto" }}
    >
      <div
        className="flex h-full w-full motion-reduce:transition-none!"
        style={{
          transform: `translateX(calc(${-index * 100}% + ${drag}px))`,
          transition:
            drag === 0
              ? "transform 520ms cubic-bezier(0.16, 1, 0.3, 1)"
              : "none",
        }}
      >
        {images.map((image, position) => (
          <div
            key={image.src}
            className="relative h-full w-full shrink-0"
            aria-hidden={position !== index}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload={priorityFirst && position === 0}
              sizes={sizes}
              draggable={false}
              className={cn("object-center", imageClassName)}
              style={{ objectFit: imageFit }}
            />
          </div>
        ))}
      </div>

      {overlay}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t(...content.gallery.previous)}
            className={
              photoControls
                ? "absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-photo-ink/65 text-photo-fg backdrop-blur-sm transition-colors hover:border-photo-accent/50 hover:text-white"
                : "absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line/60 bg-ink/55 text-muted backdrop-blur-sm transition-colors hover:border-accent/40 hover:text-fg"
            }
          >
            <IconChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t(...content.gallery.next)}
            className={
              photoControls
                ? "absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-photo-ink/65 text-photo-fg backdrop-blur-sm transition-colors hover:border-photo-accent/50 hover:text-white"
                : "absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line/60 bg-ink/55 text-muted backdrop-blur-sm transition-colors hover:border-accent/40 hover:text-fg"
            }
          >
            <IconChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-0 bottom-3 flex justify-center">
            <div
              className={
                photoControls
                  ? "flex gap-0.5 rounded-full bg-photo-ink/45 px-1.5 py-0.5 backdrop-blur-sm"
                  : "flex gap-0.5"
              }
            >
              {images.map((image, position) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={t(...content.gallery.showPhoto(position + 1, count))}
                  aria-current={position === index}
                  onClick={() => {
                    setManual(true);
                    goTo(position);
                  }}
                  className="grid h-6 w-6 place-items-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      position === index ? "w-5" : "w-1.5",
                      photoControls
                        ? position === index
                          ? "bg-photo-accent ring-1 ring-photo-ink/30"
                          : "bg-white/60 ring-1 ring-photo-ink/30"
                        : position === index
                          ? "bg-accent"
                          : "bg-white/35",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(...content.gallery.currentPhoto(index + 1, count))}
          </p>
        </>
      )}
    </div>
  );
}
