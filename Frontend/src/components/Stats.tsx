
import { useEffect, useState } from 'react';
import { Users, Package, Leaf, Award } from 'lucide-react';

const stats = [
  { icon: Users, value: 100000, suffix: '+', label: 'Happy Customers' },
  { icon: Package, value: 31, suffix: '+', label: 'Products' },
  { icon: Leaf, value: 100, suffix: '%', label: 'Natural' },
  { icon: Award, value: 15, suffix: '+', label: 'Years of Trust' },
];

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  delay,
}: {
  icon: typeof Users;
  value: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId: number;
    let startTime: number | null = null;
    const duration = 1800;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(value * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const timeoutId = window.setTimeout(() => {
      frameId = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [value, delay]);

  return (
    <div className="group relative z-10 text-center">

      {/* Icon */}
      <div
        className="
          mx-auto mb-4 flex h-14 w-14 items-center justify-center
          rounded-2xl
          border border-emerald-400/20
          bg-gradient-to-br from-emerald-500/20 to-amber-500/10
          text-emerald-300
          transition-all duration-300
          group-hover:scale-110
          group-hover:rotate-6
          group-hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]
        "
      >
        <Icon className="h-6 w-6" />
      </div>

      {/* Number */}
      <p className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
        {count.toLocaleString('en-IN')}
        <span className="text-amber-400">{suffix}</span>
      </p>

      {/* Label */}
      <p className="mt-2 text-sm font-medium text-gray-400 transition-colors group-hover:text-emerald-200">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative z-10 -mt-8 w-full bg-transparent py-12">

      <div className="mx-auto w-full max-w-7xl px-6">

        <div
          className="
            relative overflow-hidden rounded-3xl
            border border-emerald-500/20
            bg-[#07130d]/95
            p-8
            shadow-[0_0_60px_rgba(16,185,129,0.08)]
            backdrop-blur-xl
            lg:p-12
          "
        >

          {/* Emerald background glow */}
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-emerald-700/10 blur-[90px]" />

          {/* Gold accent */}
          <div className="absolute left-1/4 right-1/4 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

          {/* Stats grid */}
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">

            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                {...stat}
                delay={index * 0.15}
              />
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
