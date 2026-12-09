
import { Sparkles } from "lucide-react";

const items = [
  "Baked, Not Fried",
  "High in Protein",
  "Gluten-Free",
  "100% Natural",
  "No Artificial Colours",
  "Sourced from Mithila",
  "Perfect for Vrat",
  "No Preservatives",
  "Vegan Friendly",
  "Rich in Calcium",
];

export default function Marquee() {
  return (
    <section className="relative isolate overflow-hidden border-y border-[#c9d8b9] bg-gradient-to-r from-[#e3edda] via-[#f8f3df] to-[#e3edda] py-5 sm:py-6">
      {/* Soft background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 top-1/2 h-40 w-64 -translate-y-1/2 rounded-full bg-[#a8c797]/30 blur-[70px]" />
        <div className="absolute -right-20 top-1/2 h-40 w-64 -translate-y-1/2 rounded-full bg-[#e8c878]/25 blur-[70px]" />
      </div>

      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#e3edda] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#e3edda] to-transparent sm:w-28" />

      {/* Seamless marquee */}
      <div className="marquee-track flex w-max">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item, index) => (
              <div
                key={`${group}-${index}`}
                className="mx-5 flex shrink-0 items-center gap-3 text-sm font-semibold tracking-wide text-[#244b32] sm:mx-8 sm:text-base"
              >
                <Sparkles className="h-4 w-4 text-[#bd8b32]" />
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bd8b32] shadow-[0_0_10px_rgba(189,139,50,0.45)]" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .marquee-track {
          animation: narayan-marquee 38s linear infinite;
          will-change: transform;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes narayan-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
          }

          .marquee-track > div[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
