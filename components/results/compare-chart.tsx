"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHART_H, CHART_W, areaPath, linePath } from "@/lib/chart";
import { formatHr, prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  before: readonly number[];
  after: readonly number[];
  beforeTotal: number;
  afterTotal: number;
  unit: string;
  /** vrh skale; ako je zadan, prikazuju se i oznake osi (kao na snimci) */
  axisMax?: number;
  axisLabels?: string[];
  size?: "lg" | "sm";
  label: string;
};

/**
 * „Prije“ i „poslije“ u istom grafu, na istoj skali.
 * „Prije“ stoji nisko pri dnu; „poslije“ se iscrtava slijeva nadesno dok se skrola.
 */
export function CompareChart({ before, after, beforeTotal, afterTotal, unit, axisMax, axisLabels, size = "lg", label }: Props) {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<SVGRectElement>(null);
  const max = axisMax ?? Math.max(...after, ...before) * 1.06;

  useEffect(() => {
    const rect = clipRef.current;
    const wrap = wrapRef.current;
    if (!rect || !wrap || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      rect,
      { attr: { width: 0 } },
      {
        attr: { width: CHART_W },
        ease: "none",
        scrollTrigger: { trigger: wrap, start: "top 82%", end: "bottom 45%", scrub: 0.6 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <figure className={`chart chart--${size}`}>
      <div ref={wrapRef} className="chart__plot" role="img" aria-label={label}>
        {axisLabels && (
          <div className="chart__axis" aria-hidden="true">
            {axisLabels.map((t, i) => (
              <span key={t} style={{ top: `${(i / (axisLabels.length - 1)) * 100}%` }}>
                {t}
              </span>
            ))}
          </div>
        )}
        <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none" className="chart__svg" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={`clip-${uid}`}>
              <rect ref={clipRef} x="0" y="-20" width={CHART_W} height={CHART_H + 40} />
            </clipPath>
            <linearGradient id={`fill-${uid}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--accent-fill-strong)" />
              <stop offset="1" stopColor="var(--accent-fill-none)" />
            </linearGradient>
          </defs>
          {(axisLabels ?? ["", "", ""]).map((_, i, a) => (
            <line
              key={i}
              x1="0"
              x2={CHART_W}
              y1={(i / (a.length - 1)) * CHART_H}
              y2={(i / (a.length - 1)) * CHART_H}
              className={i === a.length - 1 ? "chart__base" : "chart__grid"}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path d={areaPath(before, max, CHART_W, CHART_H, 0)} className="chart__area-before" />
          <path d={linePath(before, max, CHART_W, CHART_H, 0)} className="chart__line-before" vectorEffect="non-scaling-stroke" />
          <g clipPath={`url(#clip-${uid})`}>
            <path d={areaPath(after, max, CHART_W, CHART_H, 0)} fill={`url(#fill-${uid})`} />
            <path d={linePath(after, max, CHART_W, CHART_H, 0)} className="chart__line-after" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <div className="chart__x" aria-hidden="true">
          <span>1. dan</span>
          <span>30. dan</span>
        </div>
      </div>
      <figcaption className="chart__legend">
        <span className="legend legend--after">
          <i aria-hidden="true" /> Poslije <span className="num">{formatHr(afterTotal)}</span> {unit}
        </span>
        <span className="legend legend--before">
          <i aria-hidden="true" /> Prije <span className="num">{formatHr(beforeTotal)}</span> {unit}
        </span>
      </figcaption>
    </figure>
  );
}
