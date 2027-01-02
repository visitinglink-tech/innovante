"use client";

import { useEffect, useState } from "react";
import { Encode_Sans } from "next/font/google";

const font = Encode_Sans({ subsets: ["latin"] });

type Dealer = {
  id: string;
  displayName: { text: string };
  shortFormattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri: string;
};

export default function NearbyDealers() {
  const [dealers, setDealers] = useState<Dealer[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/dealers")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setDealers(d.dealers))
      .catch(() => setError(true));
  }, []);

  return (
    <section
      id="dealers"
      aria-labelledby="dealers-title"
      className={`${font.className} mx-auto w-[92%] py-12 text-center text-neutral-600 md:w-[90%] xl:w-[80%]`}
    >
      <h2 id="dealers-title" className="mb-8 text-3xl font-extrabold uppercase">
        Nearby Innovante Laminates dealers
      </h2>

      {error && (
        <p role="alert">Dealers could not load. Please refresh the page.</p>
      )}
      {dealers?.length === 0 && <p>No dealers found nearby.</p>}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {!dealers &&
          !error &&
          [1, 2, 3].map((i) => (
            <li
              key={i}
              aria-hidden
              className="h-64 animate-pulse rounded-md bg-[#f3f6f7]"
            />
          ))}
        {dealers?.map((d) => (
          <li key={d.id}>
            <a
              href={d.googleMapsUri}
              target="_blank"
              rel="noreferrer"
              className="flex h-full flex-col rounded-md border border-transparent bg-white p-6 shadow-[0_2px_14px_rgba(0,0,0,0.07)] transition-colors hover:border-[#162435]"
            >
              <h3 className="min-h-[4.5rem] text-base uppercase leading-relaxed">
                {d.displayName.text}
              </h3>

              {d.rating ? (
                <p
                  className="mt-3 border-b border-neutral-400 pb-4"
                  aria-label={`Rated ${d.rating} out of 5`}
                >
                  <span
                    aria-hidden
                    className="relative inline-block whitespace-nowrap text-2xl leading-none text-neutral-300"
                  >
                    ★★★★★
                    <span
                      className="absolute inset-y-0 left-0 overflow-hidden text-[#ff8a00]"
                      style={{ width: `${d.rating * 20}%` }}
                    >
                      ★★★★★
                    </span>
                  </span>
                  <span className="mt-1 block text-xs">
                    {d.rating.toFixed(1)} ({d.userRatingCount} reviews)
                  </span>
                </p>
              ) : (
                <p className="mt-3 border-b border-neutral-400 pb-4 text-sm">
                  No ratings yet
                </p>
              )}

              <p className="mt-4 text-sm">{d.shortFormattedAddress}</p>
            </a>
          </li>
        ))}
      </ul>

      {/* Google ka data dikhate waqt attribution zaroori hai */}
      {!!dealers?.length && (
        <p translate="no" className="mt-4 text-right text-xs text-[#5e5e5e]">
          Google Maps
        </p>
      )}
    </section>
  );
}
