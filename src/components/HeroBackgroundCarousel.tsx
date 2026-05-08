"use client";

import { useEffect, useRef, useState } from "react";

const VIDEOS = [
  "/banner/video1.mp4",
  "/banner/video2.mp4",
  "/banner/video3.mp4",
  "/banner/video4.mp4",
];

const SLIDE_MS = 2800; // 2.8s por vídeo

export default function HeroBackgroundCarousel() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  // Advance index a cada SLIDE_MS
  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % VIDEOS.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  // Quando o ativo muda, reinicia o vídeo ativo do começo e pausa os outros
  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        try {
          v.currentTime = 0;
          v.play().catch(() => {});
        } catch {
          /* ignore */
        }
      } else {
        v.pause();
      }
    });
  }, [active]);

  return (
    <div className="absolute inset-0 -z-30 overflow-hidden">
      {VIDEOS.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            refs.current[i] = el;
          }}
          src={src}
          muted
          playsInline
          loop
          preload="auto"
          aria-hidden
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Darken + tonalização navy/gold para legibilidade do texto */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,9,31,0.78) 0%, rgba(11,15,44,0.72) 50%, rgba(20,26,64,0.85) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 18% 30%, rgba(229,181,60,0.18), transparent 60%)",
        }}
      />
    </div>
  );
}
