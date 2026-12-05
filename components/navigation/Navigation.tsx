
"use client";

type NavigationProps = {
  activeSection: string;
  onNavigateAction: (section: string) => void;
};

const sections = [
  { id: "universe", label: "our universe" },
  { id: "story", label: "our story" },
  { id: "garden", label: "lily garden" },
  { id: "message", label: "a message" },
];

export default function Navigation({
  activeSection,
  onNavigateAction,
}: NavigationProps) {
  return (
    <nav className="fixed bottom-7 left-1/2 z-40 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#101326]/80 px-3 py-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:gap-3 sm:px-5">
        {sections.map((section) => {
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              onClick={() => onNavigateAction(section.id)}
              className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[9px] uppercase tracking-[0.12em] transition-all duration-300 sm:px-4 sm:text-[10px] sm:tracking-[0.16em] ${
                isActive
                  ? "bg-[#aaa0c9]/15 text-[#eeeaf4]"
                  : "text-[#89869f] hover:text-[#eeeaf4]"
              }`}
            >
              {section.label}

              {isActive && (
                <span className="absolute -bottom-1 left-1/2 h-px w-5 -translate-x-1/2 bg-[#aaa0c9]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
