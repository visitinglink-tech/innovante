"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, Navigation } from "lucide-react";
import { DM_Sans } from "next/font/google";
import "leaflet/dist/leaflet.css";

const font = DM_Sans({ subsets: ["latin"] });

const STORE_NAME = "Chawla Plywood Traders";
const ADDRESS =
  "No. 9A, Basai Road, Near Neelkanth Chowk, Gurugram, Haryana 122001";
const COORDS: [number, number] = [28.4579164, 76.9866406];
const QUERY = encodeURIComponent(ADDRESS);
const MAPS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${QUERY}`;

export default function MapPage() {
  const mobileMapRef = useRef<HTMLDivElement>(null);
  const desktopMapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const container = desktopMapRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width), height: Math.round(height) });
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = mobileMapRef.current;
    if (!container) return;

    let cancelled = false;
    let map: import("leaflet").Map | undefined;
    let observer: ResizeObserver | undefined;

    import("leaflet").then((L) => {
      if (cancelled || !container) return;

      map = L.map(container, {
        center: COORDS,
        zoom: 16,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const pin = L.divIcon({
        className: "",
        iconSize: [32, 42],
        iconAnchor: [16, 42],
        popupAnchor: [0, -38],
        html: `<svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 0C7.163 0 0 7.163 0 16c0 11.2 16 26 16 26s16-14.8 16-26C32 7.163 24.837 0 16 0z" fill="#162435"/><circle cx="16" cy="15.5" r="6" fill="#fff"/></svg>`,
      });

      L.marker(COORDS, { icon: pin })
        .addTo(map)
        .bindPopup(`<strong>${STORE_NAME}</strong><br/>Basai Road, Gurugram`)
        .openPopup();

      observer = new ResizeObserver(() => {
        map?.invalidateSize();
      });
      observer.observe(container);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <main
      className={`${font.className} mx-auto w-[90%] max-w-[1650px] py-8 pt-16 text-[#162435] md:w-[80%]`}
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold lg:text-[40px]">Store Location</h1>

        <a
          href={MAPS_LINK}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-base font-semibold text-[#162435] hover:underline lg:gap-3 lg:text-lg"
        >
          <Navigation className="h-4 w-4 lg:h-5 lg:w-5" />
          Get Directions
        </a>
      </div>

      <div className="grid overflow-hidden rounded-[20px] border border-[#e5e2de] bg-white shadow-sm lg:grid-cols-[57.5%_1fr]">
        <div
          ref={mobileMapRef}
          aria-label={`${STORE_NAME} map`}
          className="relative z-0 h-[300px] w-full min-w-0 overflow-hidden bg-[#e8eef2] sm:h-[340px] lg:hidden"
        />

        <div
          ref={desktopMapRef}
          className="relative hidden w-full min-w-0 overflow-hidden lg:block lg:h-full lg:min-h-[437px]"
        >
          {size.width > 0 && (
            <iframe
              key={`${size.width}x${size.height}`}
              title={`${STORE_NAME} location`}
              src={`https://maps.google.com/maps?q=${QUERY}&z=16&output=embed`}
              width={size.width}
              height={size.height}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 block !max-h-none !max-w-none border-0"
              style={{ width: size.width, height: size.height }}
            />
          )}
        </div>

        <div className="flex flex-col items-start justify-center px-5 py-6 lg:px-11 lg:py-8">
          <h2 className="text-[22px] font-bold leading-tight lg:text-[28px]">
            {STORE_NAME}
          </h2>

          <p className="mt-4 max-w-[600px] text-base leading-7 text-[#666] lg:mt-6 lg:text-[19px] lg:leading-[30px]">
            {ADDRESS}
          </p>

          <p className="mt-4 flex items-center gap-3 text-base text-[#666] lg:mt-5 lg:text-[19px]">
            <Clock className="h-[18px] w-[18px] shrink-0 lg:h-5 lg:w-5" />
            Mon – Sat · 10:00 AM – 8:00 PM
          </p>

          <p className="mt-4 text-base text-[#666] lg:mt-6 lg:text-[19px]">
            Free on-site parking · Cash, cards & online payments
          </p>

          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex h-12 items-center gap-3 rounded-xl border border-[#162435] px-5 text-base font-semibold text-[#162435] transition-colors hover:bg-[#162435] hover:text-white lg:mt-6 lg:h-[55px] lg:px-6 lg:text-[19px]"
          >
            <Navigation className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
            Get Directions
          </a>
        </div>
      </div>
    </main>
  );
}
