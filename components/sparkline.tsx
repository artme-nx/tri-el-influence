import { areaPath, linePath } from "@/lib/chart";

type Props = {
  after: readonly number[];
  before?: readonly number[];
  className?: string;
};

/** Mali graf za popis klijenata. „Prije“ i „poslije“ na istoj skali. */
export function Sparkline({ after, before, className }: Props) {
  const max = Math.max(...after, ...(before ?? [])) * 1.04;
  const W = 200;
  const H = 64;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      <path d={areaPath(after, max, W, H, 2)} className="spark__area" />
      {before && <path d={linePath(before, max, W, H, 2)} className="spark__before" vectorEffect="non-scaling-stroke" />}
      <path d={linePath(after, max, W, H, 2)} className="spark__after" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
