"use client";

import { useEffect, useRef } from "react";

/** Karakter yang dipakai hujan kode. */
const CHARACTERS = "ND01NETDQM{}[]<>/;";
/** Sesekali tampil sebagai rangkaian huruf di kolom hujan yang sudah ada. */
const BRAND_STREAMS = ["NICEDREAM", "ND", "NETDQM"] as const;
/** Tinggi huruf (px) — sekaligus jarak antar baris. */
const FONT_SIZE = 16;
/** Jarak antar kolom dalam satuan lebar huruf. Makin kecil, makin rapat. */
const COLUMN_DENSITY = 1.06;
/** Kecepatan jatuh dalam baris per detik, bukan per frame. */
const FALL_SPEED = 7.5;
/** Panjang jejak tiap tetesan dalam baris. */
const TRAIL_ROWS = 14;
/** Opasitas huruf pada ekor tetesan. */
const OPACITY = 0.18;
/** Batas frame agar layar 120/144 Hz tidak memakan GPU untuk dekorasi. */
const TARGET_FPS = 30;

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvasRef.current;
    if (!element) return;

    const context2d = element.getContext("2d");
    if (!context2d) return;

    // Disimpan sebagai const bertipe pasti supaya tetap non-null di dalam closure.
    const canvas: HTMLCanvasElement = element;
    const context: CanvasRenderingContext2D = context2d;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const columnStep = FONT_SIZE / COLUMN_DENSITY;
    const frameInterval = 1000 / TARGET_FPS;

    let width = 0;
    let height = 0;
    let rowCount = 0;
    let drops: number[] = [];
    let primary = "#82ece4";
    let secondary = "#0fa3a8";
    let frame = 0;
    let lastDraw = 0;

    /** Tidak perlu menggambar saat mode terang, tab tidak terlihat, atau
     *  pengunjung meminta animasi dikurangi. */
    function isPaused() {
      return (
        reducedMotion.matches ||
        document.hidden ||
        document.documentElement.dataset.theme === "light"
      );
    }

    function readColors() {
      const styles = getComputedStyle(document.documentElement);
      primary =
        styles.getPropertyValue("--color-matrix-primary").trim() || "#82ece4";
      secondary =
        styles.getPropertyValue("--color-matrix-secondary").trim() || "#0fa3a8";
    }

    function draw(delta: number) {
      const paused = isPaused();

      context.clearRect(0, 0, width, height);
      context.font = `${FONT_SIZE}px ui-monospace, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const x = i * columnStep;
        const head = drops[i];

        for (let tail = 0; tail < TRAIL_ROWS; tail++) {
          const row = Math.floor(head) - tail;
          const y = row * FONT_SIZE;
          if (y < 0 || y > height) continue;

          // Kepala tetesan lebih terang, ekornya memudar.
          const fade = 1 - tail / TRAIL_ROWS;
          const alpha = OPACITY * (tail === 0 ? 1.8 : fade);
          context.globalAlpha = Math.min(1, alpha);
          context.fillStyle =
            tail === 0 || i % 5 === 0 ? primary : secondary;

          const phraseIndex = i % 13 === 0 ? Math.floor(i / 13) : -1;
          if (phraseIndex >= 0) {
            const phrase = BRAND_STREAMS[phraseIndex % BRAND_STREAMS.length];
            const phrasePosition =
              ((row % phrase.length) + phrase.length) % phrase.length;
            context.fillText(phrase[phrasePosition], x, y);
          } else {
            const index =
              ((row + i * 7) % CHARACTERS.length + CHARACTERS.length) %
              CHARACTERS.length;
            context.fillText(CHARACTERS[index], x, y);
          }
        }

        // Posisi disimpan sebagai pecahan baris supaya kecepatan mulus.
        drops[i] = head + (paused ? 0 : FALL_SPEED * delta);

        // Sudah lewat bawah layar: lahir lagi di atas, jangan menunggu.
        if ((drops[i] - TRAIL_ROWS) * FONT_SIZE > height) {
          drops[i] = -Math.random() * TRAIL_ROWS;
        }
      }

      context.globalAlpha = 1;
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      readColors();
      rowCount = Math.ceil(height / FONT_SIZE);
      drops = Array.from({ length: Math.ceil(width / columnStep) }, () =>
        Math.random() * rowCount,
      );
      draw(0);
    }

    function loop(time: number) {
      frame = window.requestAnimationFrame(loop);
      if (isPaused()) return;

      // Lewati frame yang terlalu rapat supaya animasi tetap 30 fps.
      const elapsed = time - lastDraw;
      if (elapsed < frameInterval) return;

      lastDraw = time;
      draw(Math.min(elapsed / 1000, 0.1));
    }

    function startLoop() {
      window.cancelAnimationFrame(frame);
      lastDraw = performance.now();
      frame = window.requestAnimationFrame(loop);
    }

    function onMotionChange() {
      window.cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(0);
      } else {
        startLoop();
      }
    }

    function onVisibilityChange() {
      // Hindari lompatan besar saat tab kembali aktif.
      lastDraw = performance.now();
    }

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (isPaused()) draw(0);
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);

    resize();
    if (!reducedMotion.matches) startLoop();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="matrix-canvas absolute inset-0 h-full w-full"
      />
      <div className="cloud-layer absolute inset-0" />
    </div>
  );
}
