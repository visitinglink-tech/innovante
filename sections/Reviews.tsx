import { Encode_Sans } from "next/font/google";

const font = Encode_Sans({ subsets: ["latin"] });

type Review = { name: string; rating: number; text: string; link?: string };

const REVIEWS: Review[] = [];

const SAMPLE_REVIEWS: Review[] = [
  {
    name: "Sample customer 1",
    rating: 5,
    text: "Went in a bit confused about shades, but the staff showed us full sheets and we could decide easily.",
  },
  {
    name: "Sample customer 2",
    rating: 4,
    text: "Good range of wood finishes. Had to wait a little on a busy evening, otherwise a smooth visit.",
  },
  {
    name: "Sample customer 3",
    rating: 5,
    text: "Kitchen ke liye laminate lena tha. Unhone budget ke hisaab se achhe options dikhaye.",
  },
];

const cardClass =
  "flex h-full flex-col rounded-md border border-neutral-200 p-5 text-sm text-neutral-600";

export default function Reviews() {
  const isSample =
    REVIEWS.length === 0 && process.env.NODE_ENV === "development";
  const reviews = isSample ? SAMPLE_REVIEWS : REVIEWS;

  if (reviews.length === 0) return null;

  return (
    <section
      id="reviews"
      className={`${font.className} mx-auto w-[92%] py-12 md:w-[90%] xl:w-[80%]`}
    >
      <h2 className="mb-8 text-center text-2xl md:text-3xl font-semibold font-extrabold uppercase text-neutral-600">
        Nearby Innovante Laminates dealers
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => {
          const content = (
            <>
              <span
                role="img"
                aria-label={`Rated ${r.rating} out of 5`}
                className="text-xl text-[#ff8a00]"
              >
                {"★".repeat(r.rating)}
                <span className="text-neutral-300">
                  {"★".repeat(5 - r.rating)}
                </span>
              </span>
              <p className="mt-3 line-clamp-4 leading-relaxed">{r.text}</p>
              <p className="mt-auto pt-4 font-bold">{r.name}</p>
              <p className="mt-1 text-xs text-[#162435]">
                {r.link ? "View on Google" : "Sample review"}
              </p>
            </>
          );

          return (
            <li key={r.name + r.text}>
              {r.link ? (
                <a
                  href={r.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`${cardClass} transition-colors hover:border-[#162435]`}
                >
                  {content}
                </a>
              ) : (
                <div className={cardClass}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
