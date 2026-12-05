
"use client";

import { useState } from "react";

type MemoryCardProps = {
  number: string;
  image: string;
  category: string;
  title: string;
  message: string;
};

export default function MemoryCard({
  number,
  image,
  category,
  title,
  message,
}: MemoryCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <article className="group relative">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-full text-left focus:outline-none"
          aria-label={`Open memory: ${title}`}
        >
          <div className="relative rounded-[1.4rem] border border-white/20 bg-white/[0.07] p-3 shadow-[0_15px_55px_rgba(0,0,0,0.3)] backdrop-blur-xl transition duration-500 group-hover:-translate-y-2 group-hover:border-pink-200/50 group-hover:shadow-[0_15px_65px_rgba(190,150,255,0.18)]">
            <div className="relative overflow-hidden rounded-[1rem] bg-indigo-950">
              <img
                src={image}
                alt={`Memory ${number}`}
                className="h-[290px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#090b1c]/65 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 font-serif text-sm italic tracking-wide text-white/90">
                a little piece of us ♡
              </span>

              <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/20 px-3 py-1 text-[10px] tracking-[0.2em] text-white backdrop-blur-md">
                {number}
              </span>
            </div>

            <div className="px-3 pb-3 pt-5">
              <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-pink-200/70">
                {category}
              </p>

              <h3 className="font-serif text-2xl italic text-[#f0e9f5]">
                {title}
              </h3>

              <p className="mt-3 line-clamp-2 text-sm font-light leading-7 text-purple-100/70">
                {message}
              </p>

              <p className="mt-5 text-[10px] tracking-[0.2em] text-pink-200/70">
                OPEN THIS MEMORY ✧
              </p>
            </div>
          </div>
        </button>

        <span className="pointer-events-none absolute -right-3 -top-3 text-xl text-pink-200/70">
          ✧
        </span>
        <span className="pointer-events-none absolute -bottom-3 -left-3 text-lg text-purple-200/60">
          ♡
        </span>
      </article>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#050713]/90 p-5 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative my-auto w-full max-w-3xl rounded-3xl border border-pink-100/20 bg-[#17162c] p-5 shadow-2xl md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-5 top-4 z-10 text-2xl text-white/70 transition hover:text-pink-200"
              aria-label="Close memory"
            >
              ×
            </button>

            <div className="mb-5 text-center">
              <p className="text-[10px] uppercase tracking-[0.35em] text-pink-200/70">
                {category}
              </p>
              <h2 className="mt-2 font-serif text-3xl italic text-white md:text-4xl">
                {title}
              </h2>
            </div>

            <img
              src={image}
              alt={`Memory ${number}`}
              className="max-h-[55vh] w-full rounded-2xl object-contain"
            />

            <p className="mx-auto mt-6 max-w-xl text-center text-sm font-light leading-8 text-purple-100/90">
              {message}
            </p>

            <p className="mt-6 text-center font-serif text-lg italic text-pink-200">
              with love, your Strawbee ♡
            </p>
          </div>
        </div>
      )}
    </>
  );
}
