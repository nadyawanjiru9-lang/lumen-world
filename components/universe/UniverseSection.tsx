 
"use client";

import MemoryCard from "./MemoryCard";

const memories = [
  {
    number: "01",
    image: "/images/memories/memory-1.jpg",
    category: "my favourite person",
    title: "My favourite person",
    message:
      "There's something about you that makes even ordinary moments feel special. I don't think you realise how much happiness you bring into the little corners of my life. Sometimes it's simply knowing you're there. ♡",
    layout: "md:col-span-1 md:mt-12",
  },
  {
    number: "02",
    image: "/images/memories/memory-2.jpg",
    category: "my perfect bunny",
    title: "All your little things",
    message:
      "I love the little things that make you YOU. Your personality, your ways, your presence, and all those tiny details that I could never quite put into words. I hope you never underestimate how lovely you are to me.",
    layout: "md:col-span-1 md:mb-12",
  },
  {
    number: "03",
    image: "/images/memories/memory-3.jpg",
    category: "things you taught me",
    title: "Growing because of you",
    message:
      "You've taught me that love takes patience. That understanding someone means being willing to learn them, even when things aren't always easy. I'm grateful for the ways loving you has taught me to grow.",
    layout: "md:col-span-1 md:mt-8",
  },
  {
    number: "04",
    image: "/images/memories/memory-4.jpg",
    category: "our little world",
    title: "Look how far we've come",
    message:
      "We've had our beginnings, our pauses, our difficult chapters and our beautiful ones. But somewhere in all of it, there have been moments I wouldn't trade for anything. I'm grateful for the memories worth keeping.",
    layout: "md:col-span-1 md:mb-8",
  },
  {
    number: "05",
    image: "/images/memories/memory-5.jpg",
    category: "my light",
    title: "You make life softer",
    message:
      "You have this special place in my heart. You remind me that there is beauty in being silly, affectionate, vulnerable and completely yourself with someone. I hope you feel appreciated in all the little ways.",
    layout: "md:col-span-1 md:mt-12",
  },
  {
    number: "06",
    image: "/images/memories/memory-6.jpg",
    category: "still dreaming",
    title: "There's so much ahead",
    message:
      "I hope that no matter how many difficult seasons we encounter, we never lose the willingness to find our way back to each other. I hope we keep discovering new things, making memories, laughing at silly things and choosing to grow.",
    layout: "md:col-span-1 md:mb-12",
  },
];

export default function UniverseSection() {
  return (
    <section className="fixed inset-0 z-10 overflow-y-auto bg-[#080b18] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/10 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-pink-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-32 pt-24 md:px-10 md:pt-28">
        <header className="mx-auto mb-20 max-w-2xl text-center">
          <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-pink-200/70">
            somewhere among the stars
          </p>

          <h1 className="font-serif text-5xl font-light italic text-[#f0e9f5] md:text-7xl">
            Our little universe
          </h1>

          <div className="mx-auto my-7 flex items-center justify-center gap-4 text-pink-200/60">
            <span className="h-px w-14 bg-pink-200/30" />
            <span>✧ ♡ ✧</span>
            <span className="h-px w-14 bg-pink-200/30" />
          </div>

          <p className="text-sm font-light leading-8 text-purple-100/70 md:text-base">
            Six moments. A thousand things I adore about you. A little
            reminder that you are loved in all the big and tiny ways.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-x-10 gap-y-16 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
          {memories.map((memory) => (
            <div key={memory.number} className={memory.layout}>
              <MemoryCard
                number={memory.number}
                image={memory.image}
                category={memory.category}
                title={memory.title}
                message={memory.message}
              />
            </div>
          ))}
        </div>

        <footer className="mt-28 text-center">
          <div className="mb-5 text-2xl text-pink-200/70">✧ ♡ ✧</div>

          <p className="font-serif text-2xl italic text-pink-100/80">
            if I could, I'd keep every little moment.
          </p>

          <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-purple-200/50">
            made with all my love, your Strawbee ♡
          </p>
        </footer>
      </div>
    </section>
  );
}
