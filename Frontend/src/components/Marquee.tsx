
const items = [
  'Baked, Not Fried',
  'High in Protein',
  'Gluten-Free',
  '100% Natural',
  'No Artificial Colours',
  'Sourced from Mithila',
  'Perfect for Vrat',
  'No Preservatives',
  'Vegan Friendly',
  'Rich in Calcium',
];

export default function Marquee() {
  return (
    <section
      className="relative isolate w-full overflow-hidden border-y border-emerald-500/20 bg-[#07130d] py-5"
      style={{ backgroundColor: '#07130d' }}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-r from-emerald-950/50 via-transparent to-emerald-950/50" />

      {/* Left fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[#07130d] to-transparent sm:w-24" />

      {/* Right fade */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[#07130d] to-transparent sm:w-24" />

      {/* Marquee track */}
      <div className="relative z-10 flex w-max animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {[...items, ...items, ...items].map((item, index) => (
          <div
            key={index}
            className="mx-5 flex shrink-0 items-center gap-4 text-sm font-semibold tracking-wide text-gray-200 sm:mx-7 sm:text-base"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)]" />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </section>
  );
}
