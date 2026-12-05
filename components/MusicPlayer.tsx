 
"use client";

import { useEffect, useRef } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;

    const startMusic = () => {
      audio.currentTime = 0;

      void audio.play().catch((error) => {
        console.error("LUMEN music failed to play:", error);
      });
    };

    window.addEventListener("lumen-enter", startMusic);

    return () => {
      window.removeEventListener("lumen-enter", startMusic);
      audio.pause();
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/music/constellations.mp3"
      preload="auto"
      loop
    />
  );
}
