"use client";

import { useEffect, useRef, useState } from "react";
import { Encode_Sans } from "next/font/google";
import { DUMMY_REELS } from "./dummyReels";

const font = Encode_Sans({ subsets: ["latin"] });

const SKELETON_TIME = 250;
const REFRESH_TIME = 5 * 60 * 1000;
const FADE_MASK = "linear-gradient(135deg, transparent 38%, black 62%)";

type Reel = {
  id: string;
  username?: string;
  caption?: string;
  media_url?: string;
  thumbnail_url?: string;
  embed_url?: string;
  permalink: string;
  timestamp: string;
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export const shimmerCss = `
  .reel-bone {
    background: linear-gradient(100deg, #cfd5d9 30%, #f4f6f7 50%, #cfd5d9 70%);
    background-size: 200% 100%;
    animation: reel-shimmer 1.1s linear infinite;
  }
  @keyframes reel-shimmer {
    from { background-position: 200% 0; }
    to { background-position: -200% 0; }
  }
`;

function ReelContent({ reel }: { reel: Reel }) {
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const longCaption = (reel.caption?.length ?? 0) > 100;

  const play = () => {
    if (reel.media_url) {
      setPlaying(true);
    } else {
      window.open(reel.permalink, "_blank", "noopener");
    }
  };

  return (
    <>
      <div className="relative aspect-[9/16] overflow-hidden bg-neutral-200">
        {reel.embed_url ? (
          <button
            type="button"
            onClick={play}
            aria-label={`Play reel by @${reel.username ?? "innovante_interior_design"}`}
            className="group relative block h-full w-full overflow-hidden bg-neutral-900 text-left"
          >
            {reel.thumbnail_url && (
              <img
                src={reel.thumbnail_url}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/25"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full bg-[#162435] ring-2 ring-white/80"
              />
              @{reel.username ?? "innovante_interior_design"}
            </span>
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#162435]/90 text-white shadow-lg transition-transform group-hover:scale-110 group-active:scale-95">
              <svg
                viewBox="0 0 24 24"
                className="ml-0.5 h-7 w-7"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </span>
          </button>
        ) : playing && reel.media_url ? (
          <video
            src={reel.media_url}
            poster={reel.thumbnail_url}
            controls
            autoPlay
            playsInline
            className="h-full w-full bg-black object-contain"
          />
        ) : (
          <button
            type="button"
            onClick={play}
            aria-label="Play reel"
            className="group h-full w-full"
          >
            {reel.thumbnail_url && (
              <img
                src={reel.thumbnail_url}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            )}
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition-colors group-hover:bg-[#162435]">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      {!reel.embed_url && (
        <div className="flex flex-1 flex-col p-4 text-sm text-neutral-600">
          <p
            className={`whitespace-pre-line break-words ${expanded ? "" : "line-clamp-3"}`}
          >
            {reel.caption}
          </p>
          {longCaption && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              className="mt-1 self-start text-[#162435] hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
          <p className="mt-auto pt-4 text-xs">
            Posted on {dateFormat.format(new Date(reel.timestamp))}
          </p>
        </div>
      )}
    </>
  );
}

export function ReelCard({
  reel,
  index,
  className = "w-[78vw] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]",
}: {
  reel?: Reel;
  index: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLLIElement>(null);
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const stagger = (index % 3) * 60;
        timer = setTimeout(() => setWaited(true), SKELETON_TIME + stagger);
      },
      { threshold: 0.1 },
    );
    observer.observe(card);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [index]);

  const ready = waited && Boolean(reel);
  const [done, setDone] = useState(false);
  const maskPosition = ready ? "0% 0%" : "100% 100%";
  const boneClass = ready ? "bg-[#cfd5d9]" : "reel-bone";

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setDone(true), 1700);
    return () => clearTimeout(timer);
  }, [ready]);

  return (
    <li
      ref={cardRef}
      aria-busy={!ready}
      className={`relative flex flex-col overflow-hidden rounded-md bg-white ${className}`}
    >
      {reel ? (
        <ReelContent key={reel.id} reel={reel} />
      ) : (
        <div className="aspect-[9/16]" />
      )}

      {!done && (
        <div
          aria-hidden
          onTransitionEnd={() => ready && setDone(true)}
          className={`absolute inset-0 flex flex-col justify-between bg-[#e3e7e9] p-4 transition-all duration-[1600ms] ease-in-out motion-reduce:transition-none ${
            ready ? "pointer-events-none" : ""
          }`}
          style={{
            maskImage: FADE_MASK,
            WebkitMaskImage: FADE_MASK,
            maskSize: "300% 300%",
            WebkitMaskSize: "300% 300%",
            maskPosition,
            WebkitMaskPosition: maskPosition,
          }}
        >
          <div className="flex items-center gap-2">
            <span className={`${boneClass} h-8 w-8 shrink-0 rounded-full`} />
            <span className={`${boneClass} h-3 w-1/2 rounded`} />
          </div>
          <span className={`${boneClass} mx-auto h-14 w-14 rounded-full`} />
          <div className="space-y-2">
            <span className={`${boneClass} block h-3 w-full rounded`} />
            <span className={`${boneClass} block h-3 w-5/6 rounded`} />
            <span className={`${boneClass} block h-3 w-2/3 rounded`} />
          </div>
        </div>
      )}
    </li>
  );
}

export function useReels() {
  const [reels, setReels] = useState<Reel[] | null>(null);

  useEffect(() => {
    const loadReels = async () => {
      try {
        const response = await fetch("/api/reels");
        if (!response.ok) throw new Error("Request failed");

        const data = await response.json();
        setReels(data.reels?.length ? data.reels : DUMMY_REELS);
      } catch {
        setReels((current) => current ?? DUMMY_REELS);
      }
    };

    loadReels();
    const timer = setInterval(loadReels, REFRESH_TIME);
    return () => clearInterval(timer);
  }, []);

  return reels;
}

export default function SocialTimeline() {
  const reels = useReels();
  const cards: (Reel | undefined)[] = reels ?? [
    undefined,
    undefined,
    undefined,
  ];

  return (
    <section
      id="social"
      aria-labelledby="social-title"
      className={`${font.className} bg-[#f3f6f7] py-12`}
    >
      <style>{shimmerCss}</style>

      <div className="mx-auto w-[92%] md:w-[90%] xl:w-[80%]">
        <h2
          id="social-title"
          className="mb-8 text-center text-2xl md:text-3xl font-semibold font-bold uppercase text-neutral-600"
        >
          Social timeline
        </h2>

        <ul className="flex snap-x snap-mandatory gap-[2vw] overflow-x-auto scroll-px-[10vw] px-[10vw] sm:gap-6 sm:scroll-px-0 sm:px-0 sm:[justify-content:safe_center] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {cards.map((reel, index) => (
            <ReelCard key={index} reel={reel} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
