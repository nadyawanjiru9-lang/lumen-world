 
"use client";

import { useState } from "react";

type WelcomeScreenProps = {
  onEnterAction: () => void;
};

export default function WelcomeScreen({
  onEnterAction,
}: WelcomeScreenProps) {
  const [isEntering, setIsEntering] = useState(false);

  const handleEnter = () => {
    if (isEntering) return;

    // Start music directly from the welcome button click.
    window.dispatchEvent(new Event("lumen-enter"));

    setIsEntering(true);

    setTimeout(() => {
      onEnterAction();
    }, 1000);
  };

  return (
    <main className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#080b18] text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(116,91,155,0.25),_transparent_65%)]" />

      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 65 }).map((_, i) => (
          <span
            key={i}
            className="absolute animate-pulse rounded-full bg-white"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              width: `${(i % 3) + 1}px`,
              height: `${(i % 3) + 1}px`,
              opacity: 0.2 + (i % 5) * 0.12,
              animationDelay: `${(i % 7) * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div
        className={`relative z-10 px-6 transition-all duration-1000 ${
          isEntering ? "scale-110 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <p className="mb-6 text-[10px] uppercase tracking-[0.5em] text-pink-200/70">
          a little world made for us
        </p>

        <h1 className="font-serif text-7xl font-light tracking-wide text-[#f0e9f5] md:text-9xl">
          lumen
        </h1>

        <div className="my-7 flex items-center justify-center gap-4 text-pink-200/70">
          <span className="h-px w-12 bg-pink-200/30" />
          <span>✧ ♡ ✧</span>
          <span className="h-px w-12 bg-pink-200/30" />
        </div>

        <p className="mx-auto mb-12 max-w-md font-serif text-lg italic leading-8 text-purple-100/80 md:text-xl">
          even through the darkest seasons,
          <br />
          we find our way back.
        </p>

        <button
          onClick={handleEnter}
          disabled={isEntering}
          className="rounded-full border border-pink-200/40 bg-white/[0.04] px-10 py-4 text-[10px] uppercase tracking-[0.3em] text-pink-100 backdrop-blur-xl transition duration-500 hover:border-pink-200/80 hover:bg-pink-100/10 hover:shadow-[0_0_35px_rgba(225,170,220,0.2)] disabled:cursor-wait"
        >
          {isEntering ? "entering our world..." : "enter our world ♡"}
        </button>

        <p className="mt-8 text-[9px] tracking-[0.25em] text-purple-200/40">
          JUST YOU, ME & OUR LITTLE UNIVERSE
        </p>
      </div>
    </main>
  );
}
