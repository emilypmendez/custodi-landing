"use client";

import { useEffect, useRef } from "react";

/** Silent product tour. The source and render script are in /video. */
const HighlightsVideoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play on scroll into view. A visitor who pauses it, or prefers reduced motion, stays in control.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pausedByScroll = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (pausedByScroll && !video.ended) {
            pausedByScroll = false;
            video.play().catch(() => {}); // Autoplay refused: the poster and controls remain
          }
        } else if (!video.paused) {
          pausedByScroll = true;
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="highlights-heading" className="pb-20 pt-8">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <h2
          id="highlights-heading"
          className="mb-8 text-center text-2xl font-bold text-[color:var(--off-white)] sm:text-3xl"
        >
          See Custodi in action
        </h2>
        <video
          ref={videoRef}
          src="/videos/custodi-highlights.mp4"
          poster="/videos/custodi-highlights-poster.jpg"
          width={1920}
          height={1080}
          muted
          playsInline
          controls
          preload="none"
          aria-describedby="highlights-description"
          className="h-auto w-full rounded-2xl border border-[rgba(201,168,76,.35)] shadow-[0_0_40px_rgba(201,168,76,.15)]"
        />
        <p id="highlights-description" className="sr-only">
          A silent, captioned tour of the Custodi desktop app. A dashboard shows cash, crypto, and vault balances
          together. The Safety Agent checks a large payment to a new recipient and blocks it. Private AI answers a
          question about unusual spending after verifying the secure hardware it runs on.
        </p>
        <p className="mt-4 text-center text-sm text-[color:var(--mid)]">
          Illustrated recreation of the app, shown with demo data.
        </p>
      </div>
    </section>
  );
};

export default HighlightsVideoSection;
