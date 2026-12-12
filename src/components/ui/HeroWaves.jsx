import React from "react";

/* ------------------------------------------------------------------
   Layered ocean waves for the hero (custom SVG, animated by GSAP in
   hero.jsx). Each layer is a seamless, repeating wave that is twice as
   wide as the screen; GSAP slides it by exactly ONE wave period, so the
   loop never jumps.

   data-wave-layer  -> wrapper that rises into view (yPercent)
   data-wave-track  -> the SVG that drifts sideways (xPercent)
   data-shift       -> the xPercent that equals one period (seamless loop)
   data-dir / data-dur -> drift direction (1 = right, -1 = left) / seconds
------------------------------------------------------------------- */
const W = 2880; // viewBox width (two screens of wave)
const H = 120; // viewBox height

// Smooth repeating wave: alternating quadratic arcs (Q then T)
const buildWave = (period, amp, base, phase = 0) => {
  const half = period / 2;
  const x0 = -period + phase;
  const steps = Math.ceil((W + 2 * period) / half);
  let line = `M${x0} ${base} Q${x0 + period / 4} ${base - 2 * amp} ${x0 + half} ${base}`;
  for (let i = 2; i <= steps; i++) line += ` T${x0 + i * half} ${base}`;
  const xEnd = x0 + steps * half;
  const fill = `${line} L${xEnd} ${H} L${x0} ${H} Z`;
  return { line, fill };
};

// back -> front
const LAYERS = [
  {
    id: "deep",
    color: "rgba(14,107,103,0.55)", // deep teal
    period: 960,
    amp: 14,
    base: 46,
    phase: 0,
    dir: -1,
    dur: 24,
    height: "100%",
  },
  {
    id: "mid",
    color: "rgba(0,191,165,0.40)", // turquoise
    period: 720,
    amp: 17,
    base: 50,
    phase: -220,
    dir: 1,
    dur: 17,
    height: "80%",
    highlight: true,
  },
  {
    id: "front",
    color: "rgba(13,34,63,0.60)", // translucent navy
    period: 1200,
    amp: 12,
    base: 54,
    phase: -420,
    dir: -1,
    dur: 30,
    height: "58%",
  },
].map((l) => ({ ...l, ...buildWave(l.period, l.amp, l.base, l.phase), shift: (l.period / W) * 100 }));

const HeroWaves = ({ className = "" }) => (
  <div
    aria-hidden="true"
    data-hero-waves
    className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}
  >
    {LAYERS.map((l) => (
      <div
        key={l.id}
        data-wave-layer
        className="absolute inset-x-0 bottom-0"
        style={{ height: l.height }}
      >
        <svg
          data-wave-track
          data-shift={l.shift}
          data-dir={l.dir}
          data-dur={l.dur}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="block h-full max-w-none"
          style={{ width: "200%" }}
        >
          <path d={l.fill} fill={l.color} />
          {l.highlight && (
            <path
              d={l.line}
              fill="none"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      </div>
    ))}
  </div>
);

export default HeroWaves;