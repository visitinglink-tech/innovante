"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent, TouchEvent, useEffect, useRef, useState } from "react";
import { Encode_Sans } from "next/font/google";

const font = Encode_Sans({ subsets: ["latin"] });

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Social timeline", href: "/social-timeline" },
  { label: "Gallery", href: "/gallery" },
  { label: "Map", href: "/map" },
  { label: "Contact us", href: "/contact" },
  { label: "FAQ", href: "/faqs" },
  { label: "Nearby dealers", href: "/" },
];

const SWIPE_LIMIT = 70;

const BARS = [
  { closed: "-translate-y-[7px]", open: "rotate-45" },
  { closed: "", open: "scale-x-0 opacity-0" },
  { closed: "translate-y-[7px]", open: "-rotate-45" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => desktop.matches && setMenuOpen(false);

    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const handleTouchStart = (e: TouchEvent) => {
    start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: TouchEvent) => {
    const dx = e.touches[0].clientX - start.current.x;
    const dy = e.touches[0].clientY - start.current.y;
    setDrag(dx > Math.abs(dy) ? dx : 0);
  };

  const handleTouchEnd = () => {
    if (drag > SWIPE_LIMIT) setMenuOpen(false);
    setDrag(0);
  };

  const handleClick = (e: MouseEvent, href: string) => {
    setMenuOpen(false);
    if (href === pathname) {
      e.preventDefault();
      document.body.style.overflow = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (href === "/") {
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
    }
  };

  return (
    <header
      className={`${font.className} sticky top-0 z-50 bg-[#f3f6f7] shadow-sm`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex w-[95%] items-center justify-between md:w-[90%] xl:w-[80%]"
      >
        <Link
          href="/"
          scroll={false}
          onClick={(e) => handleClick(e, "/")}
          className="py-4"
        >
          <Image
            src="/logo.png"
            alt="Innovante"
            width={160}
            height={40}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label="Menu"
          className="relative h-10 w-10 text-neutral-700 lg:hidden"
        >
          {BARS.map(({ closed, open }, index) => (
            <span
              key={index}
              aria-hidden
              className={`absolute left-2 top-[19px] h-0.5 w-6 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                menuOpen ? open : closed
              }`}
            />
          ))}
        </button>

        <div
          className={`absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-hidden lg:contents ${
            menuOpen ? "" : "pointer-events-none lg:pointer-events-auto"
          }`}
        >
          <ul
            id="nav-links"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            style={
              drag
                ? { transform: `translateX(${drag}px)`, transition: "none" }
                : undefined
            }
            className={`flex h-full touch-pan-y flex-col overflow-y-auto bg-[#f3f6f7] px-[6%] pb-28 pt-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:visible lg:h-auto lg:translate-x-0 lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:bg-transparent lg:p-0 xl:gap-10 ${
              menuOpen ? "visible translate-x-0" : "invisible translate-x-full"
            }`}
          >
            {LINKS.map(({ label, href }, index) => {
              const active = pathname === href;
              const isLast = index === LINKS.length - 1;

              return (
                <li
                  key={label}
                  style={{
                    transitionDelay: menuOpen ? `${120 + index * 60}ms` : "0ms",
                  }}
                  className={`border-b border-neutral-200 transition-all duration-500 ease-out motion-reduce:transition-none lg:translate-x-0 lg:border-0 lg:opacity-100 lg:transition-none ${
                    menuOpen
                      ? "translate-x-0 opacity-100"
                      : "translate-x-10 opacity-0"
                  } ${isLast ? "lg:ml-6 xl:ml-12" : ""}`}
                >
                  <Link
                    href={href}
                    scroll={href !== "/"}
                    onClick={(e) => handleClick(e, href)}
                    aria-current={active ? "page" : undefined}
                    className={`group relative inline-block py-4 text-sm font-bold uppercase transition duration-300 ease-out hover:-translate-y-0.5 hover:text-[#162435] focus-visible:text-[#162435] motion-reduce:transform-none lg:py-6 ${
                      active ? "text-[#162435]" : "text-neutral-600"
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-2 h-0.5 origin-center scale-x-0 rounded-full bg-[#162435] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none lg:bottom-4"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
