"use client";

import { PointerEvent, ReactNode } from "react";

// Button apni jagah rehta hai, sirf andar ka content halka khinchta hai (mouse par)
export default function Magnetic({
  children,
  strength = 0.12,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left - box.width / 2) * strength;
    const y = (e.clientY - box.top - box.height / 2) * strength;
    const child = e.currentTarget.querySelector<HTMLElement>("[data-magnet]");
    if (child) child.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = (e: PointerEvent<HTMLSpanElement>) => {
    const child = e.currentTarget.querySelector<HTMLElement>("[data-magnet]");
    if (child) child.style.transform = "";
  };

  return (
    <span
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-block ${className} [&_[data-magnet]]:inline-block [&_[data-magnet]]:transition-transform [&_[data-magnet]]:duration-200 [&_[data-magnet]]:ease-out`}
    >
      {children}
    </span>
  );
}
