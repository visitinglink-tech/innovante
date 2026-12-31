"use client";

import QRCode from "qrcode";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  const [qrImage, setQrImage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    QRCode.toDataURL(STORE.website, { width: 800, margin: 2 })
      .then(setQrImage)
      .catch(() => setQrImage(""));
  }, []);

  const printQr = () => {
    const page = window.open("", "_blank");
    if (!page) return;

    const title = page.document.createElement("h1");
    title.textContent = STORE.name;

    const image = page.document.createElement("img");
    image.width = 360;
    image.onload = () => page.print();
    image.src = qrImage;

    page.document.body.style.cssText =
      "text-align:center;font-family:sans-serif";
    page.document.body.append(title, image);
  };

  return (
    <main
      className={`${font.className} mx-auto w-[94%] py-10 text-neutral-600 lg:w-4/5`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-neutral-900">Contact Us</h1>
        <Link
          href="/#book-appointment"
          className="flex items-center gap-2 rounded-xl bg-[#162435] px-6 py-3 font-bold text-white transition-colors hover:bg-[#162435]/90"
        >
          <CalendarCheck size={20} />
          Book a Consultation
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[6fr_5fr]">
        <div className={`${cardClass} flex flex-col justify-center p-6 sm:p-9`}>
          <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
            {STORE.name}
          </h2>
          <address className="mt-5 not-italic leading-relaxed">
            {STORE.address}
          </address>

          <div className="mt-5 space-y-5 break-all">
            <a href={`tel:${STORE.phone}`} className={linkClass}>
              <Phone size={20} className="shrink-0" />
              {STORE.phoneText}
            </a>
            <a href={`mailto:${STORE.email}`} className={linkClass}>
              <Mail size={20} className="shrink-0" />
              {STORE.email}
            </a>
            <a
              href={STORE.website}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              <ArrowUpRight size={20} className="shrink-0" />
              Official store page
            </a>
          </div>

          <a
            href={`data:text/vcard;charset=utf-8,${encodeURIComponent(VCARD)}`}
            download="innovante.vcf"
            className="mt-6 flex w-fit items-center gap-3 rounded-xl bg-neutral-900 px-6 py-4 font-bold text-white transition-colors hover:bg-neutral-700"
          >
            <Download size={20} />
            Save Contact
          </a>
        </div>

        <div className={`${cardClass} p-6 text-center sm:p-9`}>
          <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
            Scan to connect
          </h2>
          <p className="mt-3">Open the store listing on your phone.</p>

          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            disabled={!qrImage}
            aria-label="Enlarge QR code"
            className="relative mx-auto mt-4 block h-60 w-60"
          >
            {qrImage && (
              <img
                src={qrImage}
                alt="Website QR code"
                className="h-full w-full"
              />
            )}
            <Maximize2
              size={20}
              className="absolute -right-4 -bottom-1 text-neutral-900"
            />
          </button>

          <div className="mt-6 flex flex-wrap justify-center gap-6 border-t border-neutral-200 pt-5">
            <a
              href={qrImage || undefined}
              download="innovante-qr.png"
              className={linkClass}
            >
              <Download size={20} />
              Download QR
            </a>
            <button
              type="button"
              onClick={printQr}
              disabled={!qrImage}
              className={linkClass}
            >
              Print PDF
              <Download size={20} />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={() => dialogRef.current?.close()}
        aria-label="QR code"
        className="m-auto p-4 backdrop:bg-black/70"
      >
        {qrImage && (
          <img
            src={qrImage}
            alt="Enlarged QR code"
            className="w-[min(80vw,420px)]"
          />
        )}
      </dialog>
    </main>
  );
}
