"use client";

import { useState } from "react";
import Image from "next/image";

const SLIDES = [
  { mobile: "/assets/signature.webp", desktop: "/assets/hero-1.jpeg" },
  { mobile: "/assets/cabinet.webp", desktop: "/assets/hero-2.jpeg" },
  { mobile: "/assets/kitchen.webp", desktop: "/assets/cabinet.webp" },
];

export default function Banner() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative mx-auto w-[92%] md:w-[90%] xl:w-[80%] overflow-hidden rounded-md  md:rounded-lg">
      <style>{`@keyframes slideProgress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>

      <div
        className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.desktop}
            className="relative aspect-[5/5] w-full shrink-0 md:aspect-auto md:h-[50vh]"
          >
            <Image
              src={slide.mobile}
              alt="Innovante Laminates"
              fill
              priority={i === 0}
              sizes="90vw"
              className="object-cover md:hidden"
            />
            <Image
              src={slide.desktop}
              alt="Innovante Laminates"
              fill
              priority={i === 0}
              sizes="80vw"
              className="hidden object-cover md:block"
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.desktop}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={active === i}
            className={`h-1.5 overflow-hidden rounded-full bg-white/60 shadow transition-all ${
              active === i ? "w-10" : "w-1.5"
            }`}
          >
            {active === i && (
              <span
                className="block h-full w-full origin-left bg-[#162435]"
                style={{ animation: "slideProgress 3s linear forwards" }}
                onAnimationEnd={() =>
                  setActive((prev) => (prev + 1) % SLIDES.length)
                }
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
