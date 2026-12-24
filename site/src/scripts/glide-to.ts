interface Stage {
  top: number;
  seconds: number;
}

const INTERRUPTIONS = ["wheel", "touchstart", "keydown", "pointerdown"];

let stopCurrentGlide = () => {};

/** Fait défiler la page d'étape en étape, départ et arrivée en douceur. Tout geste du visiteur reprend la main. */
export function glideTo(stages: Stage[], onEnd: () => void): void {
  stopCurrentGlide();
  const isMotionReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const remaining = [...stages];
  let start = scrollY;
  let startedAt = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    for (const event of INTERRUPTIONS) removeEventListener(event, stop);
    stopCurrentGlide = () => {};
    onEnd();
  };
  const advance = (now: number) => {
    const stage = remaining[0];
    if (!stage) return stop();
    const progress = isMotionReduced ? 1 : Math.min(1, Math.max(0, now - startedAt) / 1000 / stage.seconds);
    scrollTo({ top: start + ((stage.top - start) * (1 - Math.cos(Math.PI * progress))) / 2, behavior: "instant" });
    if (progress === 1) {
      remaining.shift();
      start = stage.top;
      startedAt = now;
    }
    frame = requestAnimationFrame(advance);
  };

  stopCurrentGlide = stop;
  for (const event of INTERRUPTIONS) addEventListener(event, stop, { passive: true });
  frame = requestAnimationFrame(advance);
}
