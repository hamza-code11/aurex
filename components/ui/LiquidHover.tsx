"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Enable magnetic tilt (default: true) */
  tilt?: boolean;
  /** Max tilt in degrees (default: 6) */
  tiltStrength?: number;
  /** Enable cursor glow (default: true) */
  glow?: boolean;
  style?: CSSProperties;
};

export default function LiquidHover({
  children,
  className = "",
  tilt = true,
  tiltStrength = 6,
  glow = true,
  style,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = x / rect.width;
    const py = y / rect.height;

    // Set CSS vars for glow position
    if (glow) {
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    }

    // Magnetic tilt
    if (tilt) {
      const rotX = (py - 0.5) * -tiltStrength;
      const rotY = (px - 0.5) * tiltStrength;
      el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  };

  return (
    <div
      ref={ref}
      className={`liquid ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transformStyle: "preserve-3d",
        willChange: "transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
