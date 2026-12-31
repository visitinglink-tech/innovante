"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Encode_Sans } from "next/font/google";
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { shimmerCss } from "@/sections/SocialTimeline";

const font = Encode_Sans({ subsets: ["latin"] });

type MediaItem = {
  kind: "photo" | "video" | "instagram";
  image: string;
  title: string;
  description: string;
  source: string;
  embed?: string;
  listing?: string;
};

const POST_URL =
  "https://shop.merinolaminates.com/merino-insignia-chawla-plywood-traders-basai-road-finishing-materials-supplier-basai-road-gurugram-608249/TimelineDetails/";

const photo = (
  image: string,
  title: string,
  description: string,
  post: number,
): MediaItem => ({
  kind: "photo",
  image: `/assets/${image}.jpg`,
  title,
  description,
  source: POST_URL + post,
});

const video = (
  image: string,
  title: string,
  description: string,
  source: string,
  post: number,
  canEmbed = true,
): MediaItem => ({
  kind: "video",
  image: `/assets/${image}.jpg`,
  title,
  description,
  source,
  listing: POST_URL + post,
  embed: canEmbed
    ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(source)}&show_text=false&width=350`
    : undefined,
});

const fbReel = (id: string) => `https://www.facebook.com/reel/${id}/`;

const photos = [
  photo(
    "pic0",
    "Kuala Lumpur",
    "A celebration with architects, dealers and distributors.",
    1757952,
  ),
  photo(
    "pic3",
    "National Superstar Awards",
    "An evening for Merino’s outstanding partners.",
    1756959,
  ),
  photo(
    "pic5",
    "Regional Champion Awards",
    "Recognising regional partners in Kuala Lumpur.",
    1756961,
  ),
  photo(
    "pic1",
    "Vishesh Conclave",
    "Merino unveils its new collection at the annual conclave.",
    1756623,
  ),
  photo(
    "pic4",
    "Merino in Greece",
    "Architects and interior designers meet in Greece.",
    1756509,
  ),
  photo(
    "pic6",
    "Matecia design talks",
    "A panel on resin quality and standardisation.",
    1397489,
  ),
  photo(
    "pic2",
    "Always Trust Merino",
    "A campaign celebrating six decades of trust.",
    923045,
  ),
];

const videos = [
  video(
    "vid0",
    "UDAAN 3.0",
    "A preview of Merino’s designs for Ghaziabad.",
    fbReel("1024787083622400"),
    1768771,
  ),
  video(
    "vid6",
    "Christmas at Merino",
    "A festive greeting from the Merino team.",
    "https://www.facebook.com/merino.laminates/videos/-merry-christmas-from-merino-may-this-festive-season-fill-your-homes-with-warmth/1480834303645138/",
    1768773,
  ),
  video(
    "vid11",
    "The invisible work of design",
    "Supraja Rao on bringing an idea to life.",
    fbReel("2257161064867915"),
    1763950,
  ),
  video(
    "vid1",
    "Design without a signature",
    "Behind the Build explores creative freedom.",
    fbReel("3580700245435411"),
    1759819,
  ),
  video(
    "vid7",
    "Shaping experiences",
    "How architecture changes the way we feel.",
    fbReel("1452287449969194"),
    1759631,
  ),
  video(
    "vid12",
    "Beyond aesthetics",
    "The details behind extraordinary spaces.",
    fbReel("1185859413933674"),
    1757953,
  ),
  video(
    "vid8",
    "Signature style",
    "One designer, many ways to approach a room.",
    fbReel("1691881945974193"),
    1756508,
  ),
  video(
    "vid2",
    "Colour in focus",
    "A Pantone shade reimagined for interiors.",
    fbReel("1714451920128233"),
    1756507,
  ),
  video(
    "vid13",
    "Matecia highlights",
    "A look back at the exhibition.",
    fbReel("1467669865427945"),
    1492853,
  ),
  video(
    "vid3",
    "Day two at Matecia",
    "Visitors share their first impressions.",
    fbReel("2232637620868292"),
    1414064,
  ),
  video(
    "vid14",
    "Design conversations",
    "Ideas from the second day of Matecia.",
    fbReel("1378511100523981"),
    1414081,
  ),
  video(
    "vid9",
    "Meet the visitors",
    "Conversations at Merino’s Matecia stand.",
    fbReel("1033879392597110"),
    1414072,
  ),
  video(
    "vid4",
    "Inside the Merino stand",
    "New surfaces on display at Matecia.",
    fbReel("2205588206667218"),
    1397498,
  ),
  video(
    "vid10",
    "Countdown to Matecia",
    "A look at the designs ahead of the exhibition.",
    fbReel("2281477139341600"),
    1387485,
  ),
  video(
    "vid5",
    "Bengaluru Experience Center",
    "Take a look inside the new showroom.",
    fbReel("2111043023101232"),
    895924,
  ),
  video(
    "vid15",
    "Opening in Bengaluru",
    "Local architects visit Merino’s new space.",
    fbReel("1684055569495603"),
    895918,
    false,
  ),
];

const tabs = [
  { name: "Photos", icon: ImageIcon, items: photos },
  { name: "Videos", icon: Play, items: videos },
];

function Thumb({
  src,
  onReady,
}: {
  src: string;
  onReady?: () => void;
}) {
  const [failed, setFailed] = useState(false);

  // if (failed) {
  //   return (
  //     <span className="absolute inset-0 grid place-items-center p-4 text-center text-xs break-all text-neutral-300">
  //       Image nahi mili: {src}
  //     </span>
  //   );
  // }

  return (
    <>
      <Image
        src={src}
        fill
        alt=""
        sizes="(min-width:1024px) 23vw,45vw"
        className="scale-125 object-cover opacity-55 blur-lg"
      />
      <Image
        src={src}
        fill
        alt=""
        sizes="(min-width:1024px) 23vw,45vw"
        className="object-contain motion-safe:transition-transform group-hover:scale-105"
        onLoad={() => onReady?.()}
        onError={() => {
          setFailed(true);
          onReady?.();
        }}
      />
    </>
  );
}

function Modal({
  title,
  onClose,
  onStep,
  children,
}: {
  title: string;
  onClose: () => void;
  onStep: (n: number) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
      className="m-auto max-h-[95dvh] w-[94%] max-w-2xl rounded-2xl bg-white p-0 backdrop:bg-black/70"
    >
      <div className="p-4">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="mb-2 ml-auto grid size-10 place-items-center rounded-full bg-stone-100"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function GalleryCard({
  media,
  index,
  onOpen,
}: {
  media: MediaItem;
  index: number;
  onOpen: () => void;
}) {
  const isPhoto = media.kind === "photo";
  const cardRef = useRef<HTMLButtonElement>(null);
  const [waited, setWaited] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const stagger = (index % 4) * 60;
        timer = setTimeout(() => setWaited(true), 250 + stagger);
      },
      { threshold: 0.1 },
    );
    observer.observe(card);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [index]);

  const ready = waited && imgLoaded;

  return (
    <button
      ref={cardRef}
      onClick={onOpen}
      type="button"
      aria-haspopup="dialog"
      aria-busy={!ready}
      className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <span
        className={
          "relative isolate grid overflow-hidden bg-neutral-900 " +
          (isPhoto ? "aspect-[1.2]" : "aspect-[.68] sm:aspect-[.8]")
        }
      >
        <Thumb src={media.image} onReady={() => setImgLoaded(true)} />
        <span
          className={
            "absolute grid place-items-center rounded-full bg-black/55 text-white " +
            (isPhoto ? "right-2 bottom-2 size-9" : "inset-0 m-auto size-12")
          }
        >
          {isPhoto ? (
            <Maximize2 size={17} />
          ) : (
            <Play size={19} fill="currentColor" />
          )}
        </span>
      </span>
      <span className="block p-3 sm:p-4">
        <strong className="block text-[15px] leading-tight font-semibold tracking-tight sm:text-lg">
          {media.title}
        </strong>
        <span className="mt-1.5 block text-[13px] text-neutral-500 sm:text-sm">
          {media.description}
        </span>
      </span>

      {!ready && (
        <span
          aria-hidden
          className="absolute inset-0 z-10 flex flex-col bg-[#e3e7e9]"
        >
          <span
            className={
              "reel-bone block w-full " +
              (isPhoto ? "aspect-[1.2]" : "aspect-[.68] sm:aspect-[.8]")
            }
          />
          <span className="flex flex-1 flex-col justify-center gap-2 p-3 sm:p-4">
            <span className="reel-bone block h-4 w-3/4 rounded" />
            <span className="reel-bone block h-3 w-full rounded" />
          </span>
        </span>
      )}
    </button>
  );
}

function MediaGrid({ items }: { items: MediaItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const item = index === null ? undefined : items[index];
  const step = (n: number) =>
    setIndex((i) => ((i ?? 0) + n + items.length) % items.length);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((media, i) => (
          <GalleryCard
            key={media.image}
            media={media}
            index={i}
            onOpen={() => setIndex(i)}
          />
        ))}
      </div>

      {item && (
        <Modal title={item.title} onClose={() => setIndex(null)} onStep={step}>
          <div>
            <div className="overflow-hidden rounded-xl bg-neutral-100">
              {item.embed ? (
                <iframe
                  key={item.embed}
                  title={item.title}
                  className="mx-auto h-[min(65dvh,660px)] w-full max-w-[390px] border-0"
                  src={item.embed}
                  allowFullScreen
                  allow="picture-in-picture; encrypted-media"
                />
              ) : (
                <div className="relative grid h-[60dvh] place-items-center">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                  {item.kind === "video" && (
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={item.source}
                      className="absolute bottom-6 rounded-xl bg-[#162435] px-5 py-3 font-semibold text-white"
                    >
                      Watch on Facebook ↗
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="my-3 flex items-center justify-between gap-2">
              <h3 className="font-semibold">{item.title}</h3>
              <div className="flex gap-2">
                {[ChevronLeft, ChevronRight].map((Icon, n) => (
                  <button
                    type="button"
                    className="grid size-10 place-items-center rounded-full bg-stone-100"
                    key={n}
                    aria-label={n ? "Next item" : "Previous item"}
                    onClick={() => step(n ? 1 : -1)}
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                className="font-semibold text-[#162435] hover:underline"
                target="_blank"
                rel="noreferrer"
                href={item.source}
              >
                {item.kind === "photo"
                  ? "Merino post"
                  : item.kind === "instagram"
                    ? "View on Instagram"
                    : "View on Facebook"}{" "}
                ↗
              </a>
              {item.listing && (
                <a
                  className="font-semibold text-[#162435] hover:underline"
                  href={item.listing}
                  target="_blank"
                  rel="noreferrer"
                >
                  Merino post ↗
                </a>
              )}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

export default function GallerySection() {
  const [selected, setSelected] = useState(0);
  const { name, items } = tabs[selected];

  return (
    <section
      id="gallery"
      className={`${font.className} mx-auto w-[94%] py-10 lg:w-4/5`}
    >
      <style>{shimmerCss}</style>
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold text-[#162435]">
          Merino Insignia
        </p>
        <h2 className="text-2xl leading-tight font-semibold tracking-tight md:text-[32px]">
          Gallery
        </h2>
      </div>

      <div
        role="tablist"
        aria-label="Gallery media"
        className="flex gap-6 border-b border-neutral-200"
      >
        {tabs.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={"tab-" + i}
            aria-selected={i === selected}
            aria-controls="gallery-panel"
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                const n = e.key === "Home" ? 0 : e.key === "End" ? 1 : 1 - i;
                setSelected(n);
                document.getElementById("tab-" + n)?.focus();
              }
            }}
            className="flex items-center gap-2 border-b-[3px] border-transparent px-1 py-3 font-semibold text-neutral-500 aria-selected:border-[#162435] aria-selected:text-[#162435]"
          >
            <Icon size={17} />
            {name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="gallery-panel"
        aria-labelledby={"tab-" + selected}
      >
        <div className="my-5 flex items-center justify-between">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Timeline {name}
          </h3>
          <span className="text-sm text-neutral-500">
            {items.length} {name.toLowerCase()}
          </span>
        </div>
        <MediaGrid key={name} items={items} />
      </div>
    </section>
  );
}
