import { useEffect, useRef } from "react";

interface Props {
  colors?: string[];
  className?: string;
}

// Lightweight SVG ribbons that flow with mouse & time
export default function Ribbons({
  colors = ["#c98b6b", "#e8bda3", "#8a5a3b", "#f5d4bd"],
  className = "",
}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const svg = ref.current!;
    let raf = 0;
    const paths = Array.from(svg.querySelectorAll("path"));
    const start = performance.now();

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX / window.innerWidth;
      mouse.current.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      const t = (performance.now() - start) / 1000;
      paths.forEach((p, i) => {
        const off = i * 0.9;
        const mx = mouse.current.x * 200 - 100;
        const my = mouse.current.y * 100 - 50;
        const y1 = 300 + Math.sin(t * 0.6 + off) * 120 + my * 0.4;
        const y2 = 500 + Math.cos(t * 0.5 + off) * 140 - my * 0.4;
        const cx1 = 400 + Math.sin(t * 0.4 + off) * 200 + mx * 0.3;
        const cx2 = 1100 + Math.cos(t * 0.3 + off) * 220 - mx * 0.3;
        p.setAttribute(
          "d",
          `M -100 ${y1} C ${cx1} ${y1 - 200}, ${cx2} ${y2 + 200}, 1700 ${y2}`
        );
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {colors.map((c, i) => (
        <path
          key={i}
          d="M 0 400 C 400 200, 1200 600, 1600 400"
          stroke={c}
          strokeWidth={i === 0 ? 3 : 2}
          strokeOpacity={0.55 - i * 0.1}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
