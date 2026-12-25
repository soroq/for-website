import { useEffect, useRef } from "react";

const peak = (d: number) => Math.exp(-d * d);

// Project a grid from back to front. Filling each strip hides the far side
// of the ridges. This is drawn once per size, never on the animation clock.
function draw(canvas: HTMLCanvasElement) {
  const { clientWidth, clientHeight } = canvas;
  if (!clientWidth || !clientHeight) return;
  const dpr = Math.min(Math.max(window.devicePixelRatio, 1.5), 2);
  canvas.width = clientWidth * dpr;
  canvas.height = clientHeight * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.scale(canvas.width / 1600, canvas.height / 420);
  ctx.lineJoin = "round";
  ctx.fillStyle = "#090b0b";
  const { sin, cos } = Math;
  const depth = 56;
  let previous: [number, number][] = [];
  for (let row = 0; row <= depth; row++) {
    const t = row / depth;
    const points: [number, number][] = [];
    const detail = 1 - t;
    for (let col = -94; col <= 94; col++) {
      const x = 800 + col * (9 + 11 * t) - 150 * t;
      const crest =
        258 * peak((x - 1550 - t * 108) / 156) * peak((t - 0.13) / 0.47) +
        116 * peak((x - 1300 - 250 * t) / 160) +
        130 * peak((x - 905 + 178 * t) / 174) * peak((t - 0.24) / 0.46) +
        62 * peak((x - 22 + t * 140) / 198);
      const ripple =
        24 * sin(x / 89 + t * 8) +
        17 * cos(x / 51 - 6 * t) +
        detail * (5 * sin(x / 18 - t * 19) + 3 * sin(x / 11 + t * 24));
      const y =
        318 +
        215 * t * t -
        crest +
        ripple * (0.28 + Math.min(1, crest / 142)) -
        86 * peak((x - 1260 - 340 * t) / 186) * peak((t - 0.72) / 0.2);
      points.push([x, y]);
    }
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.lineTo(1800, 550);
    ctx.lineTo(-200, 550);
    ctx.fill();
    ctx.strokeStyle = `rgba(131,248,184,${0.18 + t * 0.24})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.beginPath();
    points.forEach(([x, y], i) => {
      if (previous[i]) {
        ctx.moveTo(...previous[i]);
        ctx.lineTo(x, y);
      }
    });
    ctx.strokeStyle = "rgba(132,228,184,.26)";
    ctx.stroke();
    ctx.fillStyle = "#abffd5";
    points.forEach(([x, y], i) => {
      if ((i * 73 + row * 37) % 41 < 2) ctx.fillRect(x - 1, y - 1, 2, 2);
    });
    ctx.fillStyle = "#090b0b";
    previous = points;
  }
}

export function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const observer = new ResizeObserver(() => draw(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  return <canvas className="terrain" ref={ref} aria-hidden="true" />;
}
