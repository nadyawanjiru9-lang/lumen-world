
export default function StorySection() {
  const chapters = [
    {
      number: "01",
      title: "Somewhere, we began",
      subtitle: "The beginning of us",
      text: "Two people, two different worlds, and somehow a story that became ours. Neither of us could have known all the things that would come with finding each other.",
      symbol: "✧",
    },
    {
      number: "02",
      title: "The beautiful in-between",
      subtitle: "The moments I'll keep",
      text: "The laughter, the affection, the little things, and those moments when everything felt right. The memories that remind me why this story became so special.",
      symbol: "♡",
    },
    {
      number: "03",
      title: "Even through the difficult seasons",
      subtitle: "Our imperfect chapters",
      text: "We haven't always had the easiest journey. We've had our difficult moments, our distance, and times when things didn't quite align. But those chapters are part of our story too.",
      symbol: "☾",
    },
    {
      number: "04",
      title: "Things you taught me",
      subtitle: "A little growth, a little patience",
      text: "You taught me that love requires patience. That loving someone also means learning, understanding, growing, and making room for each other. Somewhere along the way, I became your Strawbee. A little nickname that became part of our world.",
      symbol: "✿",
    },
    {
      number: "05",
      title: "Finding our way",
      subtitle: "The hope I carry",
      text: "I hope that no matter how many difficult seasons we encounter, we never lose the willingness to find our way back to each other. I don't expect a perfect story. I hope for one where we keep choosing to grow, with love and effort from both sides.",
      symbol: "∞",
    },
  ];

  return (
    <section className="fixed inset-0 z-20 overflow-y-auto bg-[#100d28]/90 px-5 pb-32 pt-24 backdrop-blur-md md:px-12">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-[15%] h-64 w-64 rounded-full bg-violet-500/10 blur-[100px]" />
        <div className="absolute right-[5%] top-[45%] h-72 w-72 rounded-full bg-rose-400/10 blur-[110px]" />
        <div className="absolute bottom-[5%] left-[35%] h-64 w-64 rounded-full bg-blue-400/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <header className="mb-16 text-center">
          <p className="mb-5 text-[10px] uppercase tracking-[0.55em] text-[#c4a9ed]">
            a little piece of forever
          </p>

          <h1 className="text-6xl text-[#f3eafa] md:text-8xl">
            our story
          </h1>

          <div className="mx-auto my-6 h-px w-20 bg-gradient-to-r from-transparent via-[#c4a9ed] to-transparent" />

          <p className="mx-auto max-w-xl font-light leading-8 text-[#c7bddb]">
            Not a perfect fairytale. Just two people, their moments,
            their lessons, their difficult seasons, and a love story
            still finding its way.
          </p>
        </header>

        <div className="relative">
          <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-transparent via-[#a58bd2]/60 to-transparent md:left-1/2" />

          <div className="space-y-12">
            {chapters.map((chapter, index) => (
              <article
                key={chapter.number}
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-[8px] top-8 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#c5a9e9]/60 bg-[#21183c] text-xs text-[#e9d8ff] md:left-1/2 md:-translate-x-1/2">
                  ✧
                </div>

                <div
                  className={`ml-12 w-full rounded-2xl border border-white/10 bg-white/[0.045] p-6 shadow-[0_10px_60px_rgba(0,0,0,0.15)] backdrop-blur-xl transition duration-500 hover:border-[#c5a9e9]/40 hover:bg-white/[0.075] md:ml-0 md:w-[44%] md:p-8 ${
                    index % 2 === 0
                      ? "md:mr-auto"
                      : "md:ml-auto"
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.4em] text-[#a995ca]">
                      CHAPTER {chapter.number}
                    </span>
                    <span className="text-xl text-[#d7b9ed]">
                      {chapter.symbol}
                    </span>
                  </div>

                  <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#ad9fca]">
                    {chapter.subtitle}
                  </p>

                  <h2 className="mb-5 text-3xl leading-tight text-[#f0e6f7]">
                    {chapter.title}
                  </h2>

                  <p className="text-sm font-light leading-7 text-[#c6bdd4]">
                    {chapter.text}
                  </p>

                  <div className="mt-7 h-px w-full bg-gradient-to-r from-[#b99cdb]/40 to-transparent" />
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="mt-20 pb-8 text-center">
          <p className="mb-4 text-3xl text-[#e8d9f4]">
            And our story continues...
          </p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#a995ca]">
            with hope, always
          </p>
          <div className="mt-6 text-2xl text-[#d7b9ed]">✧ ♡ ✧</div>
        </footer>
      </div>
    </section>
  );
}
