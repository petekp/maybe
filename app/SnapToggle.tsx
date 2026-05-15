"use client";

import { useEffect } from "react";

// Mandatory snap on the parable gives the iOS-carousel commit/snap-back
// feel. But origins below the closing is editorial prose — mandatory
// would pull the viewport back to closing whenever the user pauses to
// read. And you can't escape that pull with a raw scroll-position check:
// mandatory snap absorbs the very scroll gesture you'd need to cross
// the threshold.
//
// Approach: latch state. The closing becoming dominant in view marks us
// as "past the beats" and snap stays off — including deep in origins
// where neither closing nor the last beat is in view at all. The last
// beat becoming dominant going back up unlatches it, and mandatory then
// cleanly pulls the viewport onto that beat.
//
// A scroll-position safety net force-resets the latch whenever the
// viewport is clearly inside beat territory (well above the closing).
// That handles programmatic scrolls, anchor jumps, and reloads at any
// scroll position — cases where the observer can't see a transition.
export default function SnapToggle() {
  useEffect(() => {
    const closing = document.querySelector<HTMLElement>(".closing");
    const beats = document.querySelectorAll<HTMLElement>(".beat");
    const lastBeat = beats[beats.length - 1];
    if (!closing || !lastBeat) return;

    const html = document.documentElement;
    let pastBeats = window.scrollY >= closing.offsetTop;
    let raf = 0;

    const apply = () => {
      if (
        window.scrollY <
        closing.offsetTop - window.innerHeight * 0.6
      ) {
        pastBeats = false;
      }
      html.style.scrollSnapType = pastBeats ? "none" : "y mandatory";
    };

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const dominant = entry.intersectionRatio > 0.9;
          if (entry.target === closing && dominant) pastBeats = true;
          else if (entry.target === lastBeat && dominant) pastBeats = false;
        }
        apply();
      },
      { threshold: [0, 0.25, 0.5, 0.75, 0.9, 1] }
    );

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };

    apply();
    obs.observe(closing);
    obs.observe(lastBeat);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
