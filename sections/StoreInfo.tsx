"use client";

import Link from "next/link";
import QRCode from "qrcode";
import { useEffect, useRef, useState } from "react";
import { DM_Sans } from "next/font/google";
import {
  ArrowUpRight,
  CalendarCheck,
  Download,
  Mail,
  Maximize2,
  Phone,
  Printer,
  Star,
} from "lucide-react";
import Magnetic from "../components/Magnetic";

const font = DM_Sans({ subsets: ["latin"] });

const STORE_NAME = "Chawla Plywood Traders";
const ADDRESS =
  "No. 9A, Basai Road, Near Neelkanth Chowk, Gurugram, Haryana 122001";
const PHONE = "+91 80379 96355";
const EMAIL = "info@chawlaplywood.com";
const RATING = 5;
const SITE_URL = "https://innovante.example";
const REVIEW_URL = "https://innovante.example/review";
const BOOKING_URL = "https://innovante.example/book";

const DEALERS = [
  { city: "Haryana", href: "#dealers-haryana" },
  { city: "Gurugram", href: "#dealers-gurugram" },
];

const solidButton =
  "inline-flex h-11 items-center gap-2 rounded-lg bg-[#162435] px-5 text-sm font-bold text-white transition-opacity hover:opacity-90";
const textLink =
  "inline-flex items-center gap-2 font-semibold text-[#162435] hover:underline";

const cardClass =
  "rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm";

export default function StoreInfo() {
  const [qrImage, setQrImage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    QRCode.toDataURL(SITE_URL, { width: 800, margin: 0 })
      .then(setQrImage)
      .catch(() => setQrImage(""));
  }, []);

  const openQr = () => dialogRef.current?.showModal();
  const closeQr = () => dialogRef.current?.close();

  const saveContact = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:;${STORE_NAME};;;`,
      `FN:${STORE_NAME}`,
      `ORG:${STORE_NAME}`,
      `TEL;TYPE=WORK:${PHONE.replace(/\s/g, "")}`,
      `EMAIL:${EMAIL}`,
      "ADR;TYPE=WORK:;;No. 9A\\, Basai Road\\, Near Neelkanth Chowk;Gurugram;Haryana;122001;India",
      `URL:${SITE_URL}`,
      "END:VCARD",
    ].join("\r\n");

    const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "chawla-plywood-traders.vcf";
    link.click();
    URL.revokeObjectURL(url);
  };

  const printQr = () => {
    const page = window.open("", "_blank");
    if (!page) return;

    const image = page.document.createElement("img");
    image.style.cssText = "display:block;width:320px;margin:80px auto";
    image.onload = () => page.print();
    image.src = qrImage;

    page.document.title = `${STORE_NAME} QR`;
    page.document.body.appendChild(image);
  };

  return (
    <section
      aria-label="Store information"
      className={`${font.className} mx-auto w-[94%] py-10 text-sm text-neutral-600 lg:w-4/5`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#162435] lg:text-3xl">
          Contact Us
        </h1>

        <Magnetic>
          <a href={BOOKING_URL} className={solidButton}>
            <span data-magnet>
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <CalendarCheck size={18} className="shrink-0" />
                Book a Consultation
              </span>
            </span>
          </a>
        </Magnetic>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className={cardClass}>
          <h2 className="text-xl font-bold text-[#162435]">{STORE_NAME}</h2>
          <p className="mt-2">{ADDRESS}</p>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={textLink}>
              <Phone size={16} />
              {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className={textLink}>
              <Mail size={16} />
              {EMAIL}
            </a>
            <a
              href={SITE_URL}
              target="_blank"
              rel="noreferrer"
              className={textLink}
            >
              <ArrowUpRight size={16} />
              Official store page
            </a>
          </div>

          <dl className="mt-5 grid grid-cols-[90px_1fr] gap-y-2.5 border-t border-neutral-200 pt-5">
            <dt className="font-semibold text-[#162435]">Hours</dt>
            <dd>Mon – Sat, 10 AM – 8 PM · Sunday closed</dd>

            <dt className="font-semibold text-[#162435]">Rating</dt>
            <dd className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1">
                <Star size={16} className="fill-[#ff8a00] text-[#ff8a00]" />
                {RATING} / 5
              </span>
              <a
                href={REVIEW_URL}
                target="_blank"
                rel="noreferrer"
                className={textLink}
              >
                Write a review
              </a>
            </dd>

            <dt className="font-semibold text-[#162435]">Payments</dt>
            <dd>Cash, cards and online</dd>

            <dt className="font-semibold text-[#162435]">Parking</dt>
            <dd>Free at the store</dd>

            <dt className="font-semibold text-[#162435]">Dealers</dt>
            <dd className="flex gap-4">
              {DEALERS.map(({ city, href }) => (
                <Link key={city} href={href} className={textLink}>
                  {city}
                </Link>
              ))}
            </dd>
          </dl>

          <button
            type="button"
            onClick={saveContact}
            className={`${solidButton} mt-5`}
          >
            <Download size={18} />
            Save Contact
          </button>
        </div>

        <div
          className={`${cardClass} flex flex-col items-center justify-center text-center`}
        >
          <h2 className="text-xl font-bold text-[#162435]">Scan to connect</h2>
          <p className="mt-1">Open the store listing on your phone.</p>

          <button
            type="button"
            onClick={openQr}
            disabled={!qrImage}
            aria-label="Enlarge QR code"
            className="relative mt-4 block h-44 w-44 cursor-zoom-in"
          >
            {qrImage && (
              <img
                src={qrImage}
                alt="QR code for the store page"
                className="h-full w-full"
              />
            )}
            <Maximize2
              size={16}
              className="absolute -bottom-3 -right-4 text-[#162435]"
            />
          </button>

          <div className="mt-5 flex w-full justify-center gap-6 border-t border-neutral-200 pt-4">
            {qrImage && (
              <>
                <a
                  href={qrImage}
                  download="chawla-plywood-qr.png"
                  className={textLink}
                >
                  <Download size={16} />
                  Download QR
                </a>
                <button type="button" onClick={printQr} className={textLink}>
                  Print PDF
                  <Printer size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === e.currentTarget && closeQr()}
        aria-label="QR code"
        className="m-auto rounded-2xl p-0 backdrop:bg-black/70"
      >
        <div className="p-7 text-center">
          {qrImage && (
            <img
              src={qrImage}
              alt="Enlarged QR code"
              className="mb-6 aspect-square w-[min(75vw,60vh,420px)]"
            />
          )}
          <button type="button" onClick={closeQr} className={solidButton}>
            Close
          </button>
        </div>
      </dialog>
    </section>
  );
}