 
type LoveNoteProps = {
  number: string;
  category: string;
  title: string;
  message: string;
};

export default function LoveNote({
  number,
  category,
  title,
  message,
}: LoveNoteProps) {
  return (
    <article className="rounded-3xl border border-pink-100/20 bg-white/10 p-7 shadow-xl backdrop-blur-xl">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-xs tracking-widest text-pink-200">
          {number}
        </span>
        <span className="h-px flex-1 bg-pink-100/20" />
        <span className="text-[10px] uppercase tracking-wider text-purple-200">
          {category}
        </span>
      </div>

      <h2 className="mb-5 font-serif text-3xl italic text-pink-50">
        {title}
      </h2>

      <p className="text-sm font-light leading-8 text-purple-50">
        {message}
      </p>

      <div className="mt-8 font-serif text-lg italic text-pink-200">
        with love ♡
      </div>
    </article>
  );
}
