import { useEffect, useRef } from "react";

interface Props {
  items: string[];
  speed?: number;
  className?: string;
}

export default function InfiniteMenu({
  items,
  speed = 40,
  className = "",
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let x = 0;
    let raf = 0;
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      const dt = (now - last) / 1000;
      last = now;
      x -= speed * dt;
      const w = el.scrollWidth / 2;
      if (-x >= w) x += w;
      el.style.transform = `translateX(${x}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden w-full ${className}`}>
      <div ref={trackRef} className="flex whitespace-nowrap will-change-transform">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 px-8 text-6xl md:text-8xl font-serif italic tracking-tight"
          >
            {item}
            <span className="text-primary/40 text-4xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
