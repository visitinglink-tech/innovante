"use client";

import Link from "next/link";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { Encode_Sans } from "next/font/google";

const font = Encode_Sans({ subsets: ["latin"] });

const GAP = 20;

const SERVICES = [
  {
    title: "Kitchen cabinet laminates",
    text: "Easy to wipe down and made to handle a busy kitchen.",
  },
  {
    title: "Wardrobe door laminates",
    text: "Tough finishes so your wardrobe doors stay neat, even with daily use.",
  },
  {
    title: "Wood design laminates",
    text: "Natural looking wood grain for furniture at home or in the office.",
  },
  {
    title: "High gloss laminates",
    text: "A shiny, reflective finish that gives your kitchen a modern look.",
  },
  {
    title: "Matte bedroom laminates",
    text: "No glare, just a soft finish that keeps the bedroom feeling calm.",
  },
  {
    title: "Office furniture laminates",
    text: "Hard wearing surfaces for desks, storage units and meeting tables.",
  },
];

export default function Services() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const checkEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft < 4);
    setAtEnd(track.scrollLeft + track.clientWidth > track.scrollWidth - 4);
  };

  useEffect(() => {
    checkEdges();
    window.addEventListener("resize", checkEdges);
    return () => window.removeEventListener("resize", checkEdges);
  }, []);

  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    track.scrollBy({
      left: direction * (card.offsetWidth + GAP),
      behavior: "smooth",
    });
  };

  const scrollToBooking = (e: MouseEvent) => {
    const booking = document.getElementById("book-appointment");
    if (!booking) return;
    e.preventDefault();
    booking.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const arrowClass =
    "hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:border-[#162435] hover:bg-[#162435] hover:text-white disabled:pointer-events-none disabled:opacity-30 sm:grid";

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={`${font.className} mx-auto w-[92%] py-12 md:w-[90%] xl:w-[80%]`}
    >
      <div className="mb-8 text-center">
        <h2
          id="services-title"
          className="text-2xl md:text-3xl font-semibold md:font-bold uppercase text-neutral-600"
        >
          Our services
        </h2>
        <p className="md:mt-2 text-neutral-500">Finishing materials supplier</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => slide(-1)}
          disabled={atStart}
          aria-label="Previous services"
          className={arrowClass}
        >
          <Chevron path="M15 5l-7 7 7 7" />
        </button>

        <ul
          ref={trackRef}
          onScroll={checkEdges}
          className="flex min-w-0 flex-1 snap-x snap-mandatory gap-5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SERVICES.map((service) => (
            <li
              key={service.title}
              className="group flex min-h-[220px] shrink-0 basis-full snap-start flex-col rounded-md bg-[#f3f6f7] p-7 transition-colors duration-300 hover:bg-[#162435] md:basis-[calc((100%-20px)/2)] xl:basis-[calc((100%-40px)/3)]"
            >
              <h3 className="text-xl font-bold text-neutral-800 group-hover:text-white">
                {service.title}
              </h3>
              <span
                className="mt-3 h-1 w-10 bg-[#162435] group-hover:bg-white"
                aria-hidden
              />
              <p className="mb-6 mt-4 leading-relaxed text-neutral-600 group-hover:text-white/85">
                {service.text}
              </p>
              <Link
                href="#book-appointment"
                onClick={scrollToBooking}
                aria-label={`Enquire about ${service.title}`}
                className="mt-auto self-start font-bold text-[#162435] underline-offset-4 hover:underline group-hover:text-white"
              >
                Enquire now →
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => slide(1)}
          disabled={atEnd}
          aria-label="Next services"
          className={arrowClass}
        >
          <Chevron path="M9 5l7 7-7 7" />
        </button>
      </div>
    </section>
  );
}

function Chevron({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}
