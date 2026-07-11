import { useMemo, useState, type ReactNode } from "react";

interface Props {
  firstContent: ReactNode;
  secondContent: ReactNode;
  gridSize?: number;
  pixelColor?: string;
  animationStepDuration?: number;
  className?: string;
  aspectRatio?: string;
}

export default function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 10,
  pixelColor = "#3d2418",
  animationStepDuration = 0.4,
  className = "",
  aspectRatio = "100%",
}: Props) {
  const [active, setActive] = useState(false);
  const pixels = useMemo(() => {
    const arr: { row: number; col: number; delay: number }[] = [];
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        arr.push({
          row: r,
          col: c,
          delay: Math.random() * animationStepDuration,
        });
      }
    }
    return arr;
  }, [gridSize, animationStepDuration]);

  return (
    <div
      className={`relative overflow-hidden cursor-pointer ${className}`}
      style={{ paddingTop: aspectRatio }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <div className="absolute inset-0">{firstContent}</div>
      <div
        className="absolute inset-0 grid pointer-events-none"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {pixels.map((p, i) => (
          <div
            key={i}
            style={{
              background: pixelColor,
              transform: active ? "scale(1)" : "scale(0)",
              transition: `transform ${animationStepDuration}s ease`,
              transitionDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 transition-opacity z-10"
        style={{
          opacity: active ? 1 : 0,
          transitionDelay: active ? `${animationStepDuration}s` : "0s",
          transitionDuration: "0.05s",
        }}
      >
        {secondContent}
      </div>
    </div>
  );
}
