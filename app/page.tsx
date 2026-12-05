 
"use client";

import { useState } from "react";

import WelcomeScreen from "@/components/WelcomeScreen";
import StarTransition from "@/components/StarTransition";
import MusicPlayer from "@/components/MusicPlayer";

import Navigation from "@/components/navigation/Navigation";
import StorySection from "@/components/story/StorySection";
import UniverseSection from "@/components/universe/UniverseSection";
import LilyGarden from "@/components/garden/LilyGarden";

type Section = "story" | "universe" | "garden" | "message";

function MessageSection() {
  return (
    <section className="fixed inset-0 z-10 flex items-center justify-center overflow-y-auto bg-[#080b18] px-5 py-24 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(145,105,170,0.24),_transparent_70%)]" />

      <div className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-30">
        <div className="absolute left-[12%] top-[18%] text-3xl text-pink-200">✧</div>
        <div className="absolute right-[14%] top-[25%] text-2xl text-purple-200">♡</div>
        <div className="absolute bottom-[18%] left-[20%] text-2xl text-pink-100">✦</div>
        <div className="absolute bottom-[25%] right-[15%] text-3xl text-purple-200">✧</div>
      </div>

      <div className="relative mx-auto w-full max-w-2xl">
        <p className="mb-4 text-[10px] uppercase tracking-[0.45em] text-pink-200/70">
          a little something from me
        </p>

        <h1 className="mb-8 font-serif text-5xl font-light italic text-[#f0e9f5] md:text-6xl">
          A little message
        </h1>

        <div className="relative rounded-[2rem] border border-pink-100/20 bg-gradient-to-br from-[#29213d]/95 via-[#1b1a32]/95 to-[#17182d]/95 p-7 text-left shadow-[0_20px_90px_rgba(0,0,0,0.4)] backdrop-blur-2xl md:p-12">
          <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-white/[0.06]" />

          <div className="relative">
            <div className="mb-8 text-center text-xl tracking-[0.5em] text-pink-200/70">
              ✧ ❀ ♡ ❀ ✧
            </div>

            <p className="font-serif text-lg leading-9 text-purple-50/95 md:text-xl md:leading-10">
              Hi mamiiii ,,, look at us barely surviving 3 hours without
              talking to each other ,,,,ati spaceeeee ,,,space maneid ,,,
            </p>

            <p className="mt-6 font-serif text-lg leading-9 text-purple-50/95 md:text-xl md:leading-10">
              space tutapata tukilala juuu tukiwa awake akiii ,,its so
              difficult ,,but anyway i js wanted to tell you that we'll
              figure this out ,,no matter what comes ,,
            </p>

            <p className="mt-6 font-serif text-lg leading-9 text-purple-50/95 md:text-xl md:leading-10">
              its you and me against it all, hii yetu wakielewa wamechizii
              walaii
            </p>

            <div className="mt-10 flex items-end justify-between gap-4">
              <span className="text-2xl text-pink-200/70">❀</span>
              <p className="font-serif text-xl italic text-pink-200">
                from your Strawbee ♡
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 font-serif text-base italic tracking-wide text-purple-200/70">
          always finding our way ♡
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const [showTransition, setShowTransition] = useState(false);
  const [activeSection, setActiveSection] = useState<Section>("story");

  const handleEnter = () => {
    setHasEntered(true);
    setShowTransition(true);
  };

  return (
    <>
      {/* Keep the player mounted before the welcome button is clicked. */}
      <MusicPlayer />

      {!hasEntered ? (
        <WelcomeScreen onEnterAction={handleEnter} />
      ) : (
        <main className="relative min-h-screen overflow-hidden bg-[#080b18]">
          {activeSection === "story" && <StorySection />}
          {activeSection === "universe" && <UniverseSection />}
          {activeSection === "garden" && <LilyGarden />}
          {activeSection === "message" && <MessageSection />}

          <Navigation
            activeSection={activeSection}
            onNavigateAction={(section) =>
              setActiveSection(section as Section)
            }
          />

          {showTransition && (
            <StarTransition
              onCompleteAction={() => setShowTransition(false)}
            />
          )}
        </main>
      )}
    </>
  );
}
