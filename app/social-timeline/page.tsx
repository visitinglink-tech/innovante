"use client";

import { useState } from "react";
import { Encode_Sans } from "next/font/google";
import { ReelCard, shimmerCss, useReels } from "@/sections/SocialTimeline";
import { DUMMY_REELS } from "@/sections/dummyReels";

const font = Encode_Sans({ subsets: ["latin"] });

const PER_PAGE = 6;

export default function SocialTimelinePage() {
  const [page, setPage] = useState(1);
  const loaded = useReels();

  const reels =
    loaded === DUMMY_REELS
      ? Array.from({ length: 18 }, (_, i) => ({
          ...DUMMY_REELS[i % DUMMY_REELS.length],
          id: `dummy-${i}`,
        }))
      : loaded;

  const totalPages = reels ? Math.ceil(reels.length / PER_PAGE) : 0;
  const visibleReels = reels
    ? reels.slice((page - 1) * PER_PAGE, page * PER_PAGE)
    : Array.from({ length: PER_PAGE }, () => undefined);

  const goToPage = (next: number) => {
    setPage(next);
    document.getElementById("reels")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main
      id="reels"
      className={`${font.className} mx-auto w-[95%] py-10 md:w-[90%] xl:w-[80%]`}
    >
      <style>{shimmerCss}</style>

      <h1 className="mb-8 text-center text-2xl md:text-3xl font-bold uppercase text-neutral-600">
        Social timeline
      </h1>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleReels.map((reel, index) => (
          <ReelCard
            key={reel?.id ?? index}
            reel={reel}
            index={index}
            className="border border-neutral-200"
          />
        ))}
      </ul>

      <nav aria-label="Reels pages" className="mt-8 flex justify-center gap-2">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToPage(index + 1)}
            aria-current={page === index + 1 ? "page" : undefined}
            className={`h-10 w-10 rounded-full border text-sm font-bold transition-colors ${
              page === index + 1
                ? "border-[#162435] bg-[#162435] text-white"
                : "border-neutral-300 text-neutral-600 hover:border-[#162435]"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </nav>
    </main>
  );
}
