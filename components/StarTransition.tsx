
"use client";

import { useEffect } from "react";

type StarTransitionProps = {
  onCompleteAction: () => void;
};

export default function StarTransition({
  onCompleteAction,
}: StarTransitionProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onCompleteAction();
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [onCompleteAction]);

  return (
    <main className="fixed inset-0 z-[100] overflow-hidden bg-[#080b18]">
      {/* Travelling stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 55 }).map((_, index) => (
          <div
            key={index}
            className="travel-star absolute rounded-full bg-white"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 61) % 100}%`,
              width: `${index % 4 === 0 ? 3 : 2}px`,
              height: `${index % 4 === 0 ? 3 : 2}px`,
              animationDelay: `${(index % 12) * 0.08}s`,
            }}
          />
        ))}
      </div>

      {/* Central light */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="arrival-light h-3 w-3 rounded-full bg-white" />
      </div>

      {/* Soft celestial glow */}
      <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#aaa0c9]/10 blur-[100px]" />

      {/* Message */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="transition-message text-[10px] uppercase tracking-[0.6em] text-[#aaa0c9]">
          somewhere between the stars
        </p>

        <h1 className="transition-message mt-6 font-serif text-4xl font-light tracking-wide text-[#eeeaf4] sm:text-5xl">
          finding our way...
        </h1>

        <div className="mt-8 h-px w-12 bg-[#aaa0c9]/60" />
      </div>

      <style jsx>{`
        .travel-star {
          opacity: 0;
          box-shadow: 0 0 8px 2px rgba(213, 209, 223, 0.5);
          animation: travel 2.4s ease-in forwards;
        }

        .arrival-light {
          box-shadow:
            0 0 20px 8px rgba(213, 209, 223, 0.7),
            0 0 80px 35px rgba(170, 160, 201, 0.35);
          animation: expand 2.6s ease-in-out forwards;
        }

        .transition-message {
          animation: appear 1.2s ease-out both;
        }

        @keyframes travel {
          0% {
            opacity: 0;
            transform: scale(0.5) translate(0, 0);
          }
          25% {
            opacity: 0.8;
          }
          100% {
            opacity: 0;
            transform: scale(5) translate(0, 0);
          }
        }

        @keyframes expand {
          0% {
            transform: scale(0.3);
            opacity: 0.4;
          }
          70% {
            transform: scale(5);
            opacity: 1;
          }
          100% {
            transform: scale(12);
            opacity: 0;
          }
        }

        @keyframes appear {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
