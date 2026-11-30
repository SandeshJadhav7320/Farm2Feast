
import { MapPin, Sprout, Factory, Truck } from 'lucide-react';

const pondImage =
  'https://images.pexels.com/photos/19224053/pexels-photo-19224053.jpeg?auto=compress&cs=tinysrgb&h=900&w=800';

const lotusImage =
  'https://images.pexels.com/photos/9743362/pexels-photo-9743362.jpeg?auto=compress&cs=tinysrgb&h=600&w=600';

const journey = [
  {
    icon: Sprout,
    title: 'Cultivated in Mithila',
    text: 'Our makhana grows in the natural ponds of Darbhanga and Madhubani — the traditional heartland of fox nut farming.',
  },
  {
    icon: Factory,
    title: 'Baked & Packed Fresh',
    text: 'Each batch is slow-baked, seasoned with natural spices, and packed at our Darbhanga facility within hours.',
  },
  {
    icon: Truck,
    title: 'Delivered Pan-India',
    text: 'From Bihar to your doorstep — we ship across India so you can enjoy authentic Mithila makhana anywhere.',
  },
];

export default function Story() {
  return (
    <section
      id="story"
      className="relative isolate overflow-hidden bg-[#030906] py-24 text-white"
    >
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 -z-10 h-96 w-96 rounded-full bg-amber-400/5 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* LEFT: Images and visual elements */}
        <div className="relative mx-auto w-full max-w-xl">

          {/* Main pond image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-emerald-500/20 shadow-2xl shadow-emerald-950/40">
            <img
              src={pondImage}
              alt="Lotus pond in Mithila, Bihar"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#030906]/90 via-[#030906]/10 to-transparent" />

            {/* Image caption */}
            <div className="absolute bottom-6 left-6 z-10 text-white">
              <div className="mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span className="text-sm font-medium text-gray-200">
                  Darbhanga, Bihar
                </span>
              </div>

              <p className="font-display text-2xl font-bold">
                The Ponds of Mithila
              </p>
            </div>
          </div>

          {/* Floating lotus image */}
          <div className="absolute -right-5 -top-6 z-20 hidden h-40 w-40 overflow-hidden rounded-3xl border-4 border-[#030906] shadow-2xl lg:block">
            <img
              src={lotusImage}
              alt="Pink lotus flower"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-5 z-20 hidden rounded-2xl border border-emerald-500/20 bg-[#0b1b11] p-5 shadow-xl shadow-black/30 lg:block">
            <p className="font-display text-3xl font-bold text-amber-400">
              100%
            </p>
            <p className="text-xs font-medium text-gray-300">
              Naturally Cultivated
            </p>
          </div>
        </div>

        {/* RIGHT: Story content */}
        <div className="relative z-10 space-y-6">

          <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Our Story
          </span>

          <h2 className="font-display text-4xl font-bold leading-tight text-white lg:text-5xl">
            From the Ponds of Mithila to Your Snack Bowl
          </h2>

          <p className="text-base leading-relaxed text-gray-300">
            ShheFood was born in Darbhanga, Bihar — a region with centuries of makhana
            cultivation heritage. We work directly with local farmers who harvest fox nuts from
            natural ponds using traditional methods passed down through generations.
          </p>

          <p className="text-base leading-relaxed text-gray-300">
            Every pack of ShheFood makhana carries the soul of Mithila. We bake instead of fry,
            use only natural seasonings, and pack everything fresh so you get the same quality
            our families have enjoyed for years.
          </p>

          {/* Journey steps */}
          <div className="space-y-6 pt-4">
            {journey.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="group flex gap-4"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/15 to-amber-400/10 text-emerald-400 transition-all duration-300 group-hover:scale-110 group-hover:border-emerald-400/40 group-hover:from-emerald-500 group-hover:to-emerald-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="mb-1 font-display text-lg font-bold text-white">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-gray-400">
                      {step.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
