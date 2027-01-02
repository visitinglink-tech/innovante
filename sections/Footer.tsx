"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Encode_Sans } from "next/font/google";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { TfiWorld } from "react-icons/tfi";

const font = Encode_Sans({ subsets: ["latin"] });

const CATEGORIES = [
  "Finishing Materials Supplier",
  "Plywood Supplier",
  "Building Material Supplier",
  "Door Supplier",
  "Wood And Laminate Flooring Supplier",
];

const TAGS = [
  "laminate dealers near me",
  "laminate sheets shop near me",
  "sunmica dealers near me",
  "laminate suppliers near me",
  "laminate showroom near me",
  "laminate dealers in Gurugram",
  "laminate dealers in Haryana",
  "Innovante laminates",
];

const CITIES = [
  "Ambala",
  "Bahadurgarh",
  "Faridabad",
  "Gurugram",
  "Hisar",
  "Jhajjar",
  "Jind",
  "Kaithal",
  "Karnal",
  "Panchkula",
  "Rewari",
  "Rohtak",
  "Sirsa",
  "Yamuna Nagar",
];

// "#" ki jagah apne page ke links daalo
const SOCIALS = [
  { name: "Facebook", href: "#", icon: <FaFacebookF /> },
  { name: "X", href: "#", icon: <FaXTwitter /> },
  { name: "LinkedIn", href: "#", icon: <FaLinkedinIn /> },
  { name: "Instagram", href: "#", icon: <FaInstagram /> },
  {
    name: "Google",
    href: "#",
    icon: <span className="font-[Georgia,serif] text-3xl leading-none">g</span>,
  },
  { name: "Website", href: "#", icon: <TfiWorld /> },
];

const headingClass = "mb-2 text-sm font-bold uppercase text-neutral-600";
const listClass = "flex flex-wrap gap-y-1.5 text-[13px] text-neutral-600";
const itemClass = "mr-4 border-r border-neutral-400 pr-4 last:border-r-0";

const toSlug = (city: string) => city.toLowerCase().replace(/\s+/g, "-");

function TextList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-b border-neutral-400 py-4">
      <h2 className={headingClass}>{title}</h2>
      <ul className={listClass}>
        {items.map((item) => (
          <li key={item} className={itemClass}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopButton(window.scrollY > 400);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className={font.className}>
      <div className="bg-[#f3f6f7] pb-6 pt-2">
        <div className="mx-auto w-[92%] md:w-[90%] xl:w-[80%]">
          <TextList title="Categories" items={CATEGORIES} />
          <TextList title="Tags" items={TAGS} />

          <div className="pt-4">
            <h2 className={headingClass}>
              Innovante dealers in popular cities
            </h2>
            <ul className={listClass}>
              {CITIES.map((city) => (
                <li key={city} className={itemClass}>
                  <Link
                    href={`/dealers/${toSlug(city)}`}
                    className="hover:text-[#162435]"
                  >
                    Dealers in {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ul className="flex flex-wrap justify-center gap-5 py-7">
        {SOCIALS.map(({ name, href, icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className="grid h-8 w-8 place-items-center text-xl text-neutral-600 transition-colors hover:text-[#162435]"
            >
              <span aria-hidden>{icon}</span>
            </a>
          </li>
        ))}
      </ul>

      {showTopButton && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] md:bottom-6 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#162435] text-white shadow-lg hover:bg-[#162435]/90"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </footer>
  );
}
