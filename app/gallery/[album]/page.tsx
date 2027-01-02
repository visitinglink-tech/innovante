"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import { ALBUMS } from "../data";

function AlbumContent() {
  const { album: slug } = useParams<{ album: string }>();
  const [selected, setSelected] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const album = ALBUMS.find((item) => item.slug === slug);
  if (!album) notFound();

  const openPhoto = (src: string) => {
    setSelected(src);
    dialogRef.current?.showModal();
  };

  return (
    <main className="mx-auto w-[95%] py-10 md:w-[90%] xl:w-[80%]">
      <Link href="/gallery" className="text-sm font-bold text-[#162435]">
        ← Back to gallery
      </Link>
      <h1 className="mb-6 mt-3 text-center text-3xl font-extrabold uppercase text-neutral-600">
        {album.title}
      </h1>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {album.items.map((src, index) =>
          album.type === "image" ? (
            <button
              key={src}
              type="button"
              onClick={() => openPhoto(src)}
              className="aspect-[5/4] overflow-hidden rounded-md bg-neutral-100"
            >
              <img
                src={src}
                alt={`Photo ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </button>
          ) : (
            <video
              key={src}
              src={`${src}#t=0.1`}
              aria-label={`Video ${index + 1}`}
              controls
              playsInline
              preload="metadata"
              className="aspect-[5/4] w-full rounded-md bg-black object-contain"
            />
          ),
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClick={() => dialogRef.current?.close()}
        aria-label="Photo preview"
        className="m-auto bg-transparent p-0 backdrop:bg-black/80"
      >
        {selected && (
          <img src={selected} alt="" className="max-h-[85vh] max-w-[90vw]" />
        )}
      </dialog>
    </main>
  );
}

export default function AlbumPage() {
  return (
    <Suspense fallback={<main className="mx-auto w-[95%] py-10 md:w-[90%] xl:w-[80%]" />}>
      <AlbumContent />
    </Suspense>
  );
}
