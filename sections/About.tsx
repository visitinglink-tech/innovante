"use client";

import { useEffect, useRef, useState } from "react";
import { Encode_Sans } from "next/font/google";
import { FcGoogle } from "react-icons/fc";
import { siClaude, siPerplexity } from "simple-icons";
import Magnetic from "../components/Magnetic";

const font = Encode_Sans({ subsets: ["latin"] });

const COPY = [
  "Innovante Laminates offers a premium collection of surface solutions designed to bring style, elegance and functionality to your home, office and commercial spaces.Explore our extensive range of wood, high-gloss, matte and contemporary finishes, carefully selected to deliver a beautiful appearance. Whether you're designing a modern kitchen, upgrading your wardrobe, creating stylish furniture or planning a complete interior project, our team is here to help you choose the perfect laminate according to your design preferences, requirements and budget.",
  "Visit our showroom to explore our latest collections and experience the quality of our laminates firsthand at No. 9A, Near Neelkanth Chowk, Basai Road, Gurugram, Haryana.",
];

const PROMPT =
  "I'm looking at Innovante Laminates on Basai Road, Gurugram. What should I check before picking laminates for my kitchen and wardrobe?";
const query = encodeURIComponent(PROMPT);

const ICONS = {
  chatgpt:
    "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
  claude: siClaude.path,
  perplexity: siPerplexity.path,
};

const ASSISTANTS = [
  {
    name: "ChatGPT",
    path: ICONS.chatgpt,
    href: `https://chatgpt.com/?q=${query}`,
  },
  {
    name: "Claude",
    path: ICONS.claude,
    href: `https://claude.ai/new?q=${query}`,
  },
  {
    name: "Perplexity",
    path: ICONS.perplexity,
    href: `https://www.perplexity.ai/search?q=${query}`,
  },
  {
    name: "Google AI",
    path: "",
    href: `https://www.google.com/search?udm=50&q=${query}`,
  },
];

// start = position of the paragraph's first word in the whole text
let wordCount = 0;
const paragraphs = COPY.map((text) => {
  const words = text.split(" ");
  const start = wordCount;
  wordCount += words.length;
  return { words, start };
});

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    let raf = 0;

    const reveal = () => {
      const section = sectionRef.current;
      if (!section) return;

      const { top, height } = section.getBoundingClientRect();
      const screen = window.innerHeight;

      // starts when the section's middle enters the screen, done when it reaches the centre
      let progress = (screen - (top + height / 2)) / (screen / 2);

      // on tall screens the section may never reach the centre
      const atBottom =
        window.scrollY + screen >= document.documentElement.scrollHeight - 2;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (atBottom || reducedMotion) progress = 1;

      progress = Math.min(Math.max(progress, 0), 1);
      setVisible(Math.round(progress * wordCount));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(reveal);
    };

    reveal();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`${font.className} mx-auto w-[92%] py-16 md:w-[90%] xl:w-[80%]`}
    >
      <h2 className="mb-6 text-center text-2xl md:text-3xl font-semibold md:font-bold uppercase text-neutral-600">
        About Innovante Laminates
      </h2>

      <div className="mx-auto max-w-4xl space-y-2 text-center text-base leading-relaxed">
        {paragraphs.map(({ words, start }) => (
          <p key={start}>
            {words.map((word, i) => (
              <span
                key={i}
                className={`transition-colors duration-300 ${start + i < visible ? "text-black" : "text-black/10"}`}
              >
                {word}{" "}
              </span>
            ))}
          </p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {ASSISTANTS.map(({ name, path, href }) => (
          <Magnetic key={name}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ask ${name} about Innovante`}
              title={`Ask ${name}`}
              className="grid h-14 w-14 place-items-center rounded-md border border-neutral-200 bg-[#f3f6f7] text-[11px] text-neutral-800 transition-colors hover:border-[#162435] hover:bg-white"
            >
              <span data-magnet>
                {path ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill={
                      name === "Claude" ? `#${siClaude.hex}` : "currentColor"
                    }
                    aria-hidden
                  >
                    <path d={path} />
                  </svg>
                ) : (
                  <FcGoogle className="h-6 w-6" aria-hidden />
                )}
              </span>
            </a>
          </Magnetic>
        ))}
      </div>
    </section>
  );
}
