
import {
  Flame,
  Wheat,
  Leaf,
  ShieldCheck,
  Sparkles,
  HeartPulse,
} from 'lucide-react';

import Reveal from '@/components/Reveal';

const features = [
  {
    icon: Flame,
    title: 'Baked, Not Fried',
    description:
      'Slow-baked at controlled temperatures to preserve nutrients. Zero oil, zero guilt — just pure crunch.',
    color: 'from-emerald-400 to-emerald-600',
  },
  {
    icon: Wheat,
    title: 'High in Protein',
    description:
      'Makhana is naturally rich in protein and calcium. A superfood snack that fuels your body right.',
    color: 'from-amber-400 to-yellow-600',
  },
  {
    icon: Leaf,
    title: 'Naturally Gluten-Free',
    description:
      '100% gluten-free and vegan. Safe for everyone, perfect for fasting days and clean eating.',
    color: 'from-green-400 to-emerald-600',
  },
  {
    icon: ShieldCheck,
    title: 'No Artificial Colours',
    description:
      'No preservatives, no artificial flavours, no shortcuts. Just real ingredients from nature.',
    color: 'from-teal-400 to-emerald-700',
  },
  {
    icon: Sparkles,
    title: 'Packed Fresh in Darbhanga',
    description:
      'Sourced and packed at our facility in the heart of Mithila. From pond to pack, we control every step.',
    color: 'from-amber-400 to-emerald-500',
  },
  {
    icon: HeartPulse,
    title: 'Perfect for Healthy Living',
    description:
      'Low in calories, high in fibre. Recommended by nutritionists for weight management and heart health.',
    color: 'from-emerald-500 to-teal-400',
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  delay,
}: {
  icon: typeof Flame;
  title: string;
  description: string;
  color: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="group relative overflow-hidden rounded-3xl border border-emerald-500/15 bg-gradient-to-br from-[#0b1b11] to-[#050b07] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-emerald-400/40 hover:shadow-2xl hover:shadow-emerald-950/30">

        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.07] via-transparent to-amber-400/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative">
          {/* Icon */}
          <div
            className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg shadow-black/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
          >
            <Icon className="h-7 w-7" />
          </div>

          {/* Title */}
          <h3 className="mb-2 font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-emerald-300">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm leading-relaxed text-gray-400">
            {description}
          </p>
        </div>

        {/* Corner accent */}
        <div
          className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${color} opacity-[0.06] transition-all duration-700 group-hover:scale-150 group-hover:opacity-[0.14]`}
        />
      </div>
    </Reveal>
  );
}

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#030906] py-24 text-white"
    >
      {/* Decorative pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #10b981 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-amber-400/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-14 space-y-3 text-center">
            <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Why Choose ShheFood
            </span>

            <h2 className="font-display text-4xl font-bold text-white lg:text-5xl">
              Superfood Snacking, Done Right
            </h2>

            <p className="mx-auto max-w-xl text-gray-400">
              We don’t just sell makhana — we’re on a mission to bring the cleanest,
              healthiest snack from Mithila to the rest of India.
            </p>
          </div>
        </Reveal>

        {/* Feature cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
