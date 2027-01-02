"use client";

import Link from "next/link";
import { useState } from "react";
import { Encode_Sans } from "next/font/google";

const font = Encode_Sans({ subsets: ["latin"] });

const FAQS = [
  {
    question: "What kind of laminates do you have?",
    answer:
      "We have wood design, high gloss and matte laminates for kitchens, wardrobes, bedrooms and office furniture.",
  },
  {
    question: "Which finish is better, gloss or matte?",
    answer:
      "Gloss reflects light and looks bright, but fingerprints show more easily. Matte has very little glare and hides small marks better. It mostly comes down to the look you like.",
  },
  {
    question: "What should I check before choosing a kitchen laminate?",
    answer:
      "Look at how easy it is to clean, how it handles heat, moisture and scratches, and check a real sample in your kitchen's lighting.",
  },
  {
    question: "How do I clean laminate surfaces?",
    answer:
      "Wipe with a soft damp cloth and a mild soap, then dry it. Avoid steel wool and harsh chemicals.",
  },
  {
    question: "Can I keep hot vessels directly on laminate?",
    answer:
      "It's best not to. Very hot vessels can leave marks or damage the surface, so use a trivet or mat.",
  },
  {
    question: "Where is the store?",
    answer:
      "No 9A, Basai Road, near Neelkanth Chowk, Gurugram, Haryana - 122001.",
  },
  {
    question: "What are your timings?",
    answer: "Monday to Saturday, 10 AM to 8 PM. We're closed on Sundays.",
  },
  {
    question: "Is parking available?",
    answer: "Yes, there is free parking at the store.",
  },
  {
    question: "How can I pay?",
    answer: "You can pay by cash, credit card, debit card or online.",
  },
  {
    question: "How do I get a price quote?",
    answer:
      "Fill the appointment form and choose Price quote as the reason. Keeping your measurements handy will help.",
  },
];

export default function FaqPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    FAQS[0].question,
  );

  const toggle = (question: string) => {
    setOpenQuestion((current) => (current === question ? null : question));
  };

  return (
    <main className={`${font.className} mx-auto w-[95%] py-12 md:w-[90%] xl:w-[80%]`}>
      <div className="text-center">
        <h1 className=" text-2xl md:text-3xl font-bold uppercase text-neutral-600">
          Frequently asked questions
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Quick answers about our laminates and store.
        </p>
      </div>

      <ul className="mt-8 space-y-3">
        {FAQS.map((faq) => {
          const isOpen = openQuestion === faq.question;
          const answerId = `answer-${FAQS.indexOf(faq)}`;

          return (
            <li
              key={faq.question}
              className={`rounded-md border transition-colors duration-300 ${
                isOpen
                  ? "border-[#162435] bg-white"
                  : "border-transparent bg-[#f3f6f7]"
              }`}
            >
              <h2>
                <button
                  type="button"
                  onClick={() => toggle(faq.question)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-neutral-700"
                >
                  {faq.question}
                  <span
                    aria-hidden
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xl font-normal leading-none transition-all duration-300 motion-reduce:transition-none ${
                      isOpen
                        ? "rotate-45 bg-[#162435] text-white"
                        : "bg-white text-[#162435]"
                    }`}
                  >
                    +
                  </span>
                </button>
              </h2>

              <div
                id={answerId}
                className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                  isOpen
                    ? "visible grid-rows-[1fr] opacity-100"
                    : "invisible grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 rounded-md bg-[#162435] p-6 text-center text-white">
        <p className="text-lg font-bold">Still have a question?</p>
        <Link
          href="/#book-appointment"
          className="mt-3 inline-block rounded-full bg-white px-6 py-2 text-sm font-bold text-[#162435] transition-colors hover:bg-neutral-100"
        >
          Book a free consultation
        </Link>
      </div>
    </main>
  );
}
