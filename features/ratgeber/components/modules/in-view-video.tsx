'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Ein stummer Artikel-Film, der von selbst anläuft, sobald er zur Hälfte im
 * Bild ist, und anhält, wenn er wieder hinausscrollt. Bei „weniger Bewegung“
 * bleibt das Standbild stehen, abspielen geht dann nur über die Steuerung.
 */
export default function InViewVideo({ className, poster, label, children }: { className?: string; poster: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      controls
      muted
      loop
      playsInline
      preload='metadata'
      poster={poster}
      width={1600}
      height={900}
      aria-label={label}
      className={className}>
      {children}
    </video>
  );
}
