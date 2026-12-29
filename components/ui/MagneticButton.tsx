"use client";

import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  /** Pull strength in px (default: 12) */
  strength?: number;
};

export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  strength = 12,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${(x / rect.width) * strength}px, ${
      (y / rect.height) * strength
    }px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  };

  const cls = `btn-liquid ${className}`;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={cls}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ transition: "transform 400ms cubic-bezier(0.16,1,0.3,1)" }}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      className={cls}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transition: "transform 400ms cubic-bezier(0.16,1,0.3,1)" }}
    >
      {children}
    </button>
  );
}
