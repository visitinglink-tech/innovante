"use client";

import Link from "next/link";
import { useRef } from "react";
import { Encode_Sans } from "next/font/google";
import {
  ArrowUpRight,
  CalendarCheck,
  Download,
  Mail,
  Maximize2,
  Phone,
} from "lucide-react";

const font = Encode_Sans({ subsets: ["latin"] });

const QR_IMAGE = "/assets/qr.jpeg";

const STORE = {
  name: "Innovante Laminates",
  address: "No. 9A, Basai Road, Near Neelkanth Chowk, Gurugram, Haryana 122001",
  phone: "+918037996355",
  phoneText: "+91 80379 96355",
  email: "info@innovante.example",
  website: "https://innovante.example",
};

const VCARD = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  `FN:${STORE.name}`,
  `ORG:${STORE.name}`,
  `TEL;TYPE=WORK:${STORE.phone}`,
  `EMAIL:${STORE.email}`,
  `ADR;TYPE=WORK:;;No. 9A\\, Basai Road;Gurugram;Haryana;122001;India`,
  `URL:${STORE.website}`,
  "END:VCARD",
].join("\r\n");

const cardClass = "rounded-3xl border border-neutral-200 bg-white shadow-sm";
const linkClass =
  "flex w-fit items-center gap-3 font-semibold text-[#162435] hover:underline";

export default function ContactPage() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const printQr = () => {
    const page = window.open("", "_blank");
    if (!page) return;

    const title = page.document.createElement("h1");
    title.textContent = STORE.name;

    const image = page.document.createElement("img");
    image.width = 360;
    image.onload = () => page.print();
    image.src = window.location.origin + QR_IMAGE;

    page.document.body.style.cssText =
      "text-align:center;font-family:sans-serif";
    page.document.body.append(title, image);
  };

  return (
    <main
      className={`${font.className} mx-auto flex w-[95%] flex-col py-10 text-sm text-neutral-600 sm:text-base md:grid md:w-[90%] md:grid-cols-[1fr_auto] xl:w-[80%]`}
    >
      <h1 className="mb-6 text-2xl font-bold text-neutral-900 md:col-start-1 md:row-start-1 md:self-center md:text-4xl">
        Contact Us
      </h1>

      <div className="grid gap-6 md:col-span-2 md:row-start-2 lg:grid-cols-[6fr_5fr]">
        <div className={`${cardClass} flex flex-col justify-center p-5 sm:p-9`}>
          <h2 className="text-xl font-bold text-neutral-900 sm:text-3xl">
            {STORE.name}
          </h2>
          <address className="mt-4 not-italic leading-relaxed sm:mt-5">
            {STORE.address}
          </address>

          <div className="mt-5 space-y-4 break-all sm:space-y-5">
            <a href={`tel:${STORE.phone}`} className={linkClass}>
              <Phone size={18} className="shrink-0" />
              {STORE.phoneText}
            </a>
            <a href={`mailto:${STORE.email}`} className={linkClass}>
              <Mail size={18} className="shrink-0" />
              {STORE.email}
            </a>
            <a
              href={STORE.website}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              <ArrowUpRight size={18} className="shrink-0" />
              Official store page
            </a>
          </div>

          <a
            href={`data:text/vcard;charset=utf-8,${encodeURIComponent(VCARD)}`}
            download="innovante.vcf"
            className="mt-6 flex w-fit items-center gap-3 rounded-xl bg-neutral-900 px-5 py-3 font-bold text-white transition-colors hover:bg-neutral-700 sm:px-6 sm:py-4"
          >
            <Download size={18} />
            Save Contact
          </a>
        </div>

        <div className={`${cardClass} p-5 text-center sm:p-9`}>
          <h2 className="text-xl font-bold text-neutral-900 sm:text-3xl">
            Scan to connect
          </h2>
          <p className="mt-3">Open the store listing on your phone.</p>

          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-label="Enlarge QR code"
            className="relative mx-auto mt-4 block h-52 w-52 sm:h-60 sm:w-60"
          >
            <img
              src={QR_IMAGE}
              alt="Website QR code"
              className="h-full w-full object-contain"
            />
            <Maximize2
              size={18}
              className="absolute -right-4 -bottom-1 text-neutral-900"
            />
          </button>

          <div className="mt-6 flex flex-wrap justify-center gap-6 border-t border-neutral-200 pt-5">
            <a
              href={QR_IMAGE}
              download="innovante-qr.jpeg"
              className={linkClass}
            >
              <Download size={18} />
              Download QR
            </a>
            <button type="button" onClick={printQr} className={linkClass}>
              Print PDF
              <Download size={18} />
            </button>
          </div>
        </div>
      </div>

      <Link
        href="/#book-appointment"
        className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#162435] px-6 py-3 font-bold text-white transition-colors hover:bg-[#162435]/90 md:col-start-2 md:row-start-1 md:mt-0 md:mb-6"
      >
        <CalendarCheck size={18} />
        Book a Consultation
      </Link>

      <dialog
        ref={dialogRef}
        onClick={() => dialogRef.current?.close()}
        aria-label="QR code"
        className="m-auto p-4 backdrop:bg-black/70"
      >
        <img
          src={QR_IMAGE}
          alt="Enlarged QR code"
          className="w-[min(80vw,420px)]"
        />
      </dialog>
    </main>
  );
}
