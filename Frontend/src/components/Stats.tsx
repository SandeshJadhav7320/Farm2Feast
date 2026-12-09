
import { useEffect, useRef, useState } from "react";

import {
  Users,
  Package,
  Leaf,
  Award,
  Sparkles,
} from "lucide-react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

// ==========================================
// TYPEWRITER COMPONENT
// ==========================================

function TypewriterText({
  text,
  speed = 35,
  delay = 0,
  className = "",
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const shouldReduceMotion = useReducedMotion();

  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplayText(text);
      return;
    }

    let index = 0;
    let typingInterval: ReturnType<typeof setInterval>;
    let delayTimeout: ReturnType<typeof setTimeout>;

    delayTimeout = setTimeout(() => {
      typingInterval = setInterval(() => {
        index++;

        setDisplayText(text.slice(0, index));

        if (index >= text.length) {
          clearInterval(typingInterval);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(delayTimeout);
      clearInterval(typingInterval);
    };
  }, [isInView, text, speed, delay, shouldReduceMotion]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={text}
    >
      <span aria-hidden="true">{displayText}</span>

      {isInView &&
        !shouldReduceMotion &&
        displayText.length < text.length && (
          <span className="typing-cursor" aria-hidden="true">
            |
          </span>
        )}
    </span>
  );
}

// ==========================================
// STATISTICS DATA
// ==========================================

const stats = [
  {
    icon: Users,
    value: 100000,
    suffix: "+",
    label: "Happy Customers",
    description: "Growing family of makhana lovers",
  },
  {
    icon: Package,
    value: 31,
    suffix: "+",
    label: "Products",
    description: "Delicious varieties to explore",
  },
  {
    icon: Leaf,
    value: 100,
    suffix: "%",
    label: "Natural",
    description: "Goodness in every bite",
  },
  {
    icon: Award,
    value: 15,
    suffix: "+",
    label: "Years of Trust",
    description: "Quality and tradition together",
  },
];

// ==========================================
// STAT CARD
// ==========================================

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  description,
  delay,
}: {
  icon: typeof Users;
  value: number;
  suffix: string;
  label: string;
  description: string;
  delay: number;
}) {
  const [count, setCount] = useState(0);

  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const shouldReduceMotion = useReducedMotion();

  // EXISTING NUMBER COUNTER ANIMATION

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setCount(value);
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;

    const duration = 1800;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(
        Math.floor(value * easedProgress)
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [isInView, value, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 35,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.65,
        delay,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.25 },
      }}
      className="group relative"
    >
      {/* CARD */}

      <div className="relative h-full overflow-hidden rounded-2xl border border-white/80 bg-white/65 p-5 text-center shadow-[0_8px_30px_rgba(23,77,43,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-[#8BB36C]/60 hover:bg-white/90 hover:shadow-[0_15px_35px_rgba(23,77,43,0.12)] sm:p-7">

        {/* Hover background */}

        <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#B8D69A]/20 blur-3xl transition-all duration-500 group-hover:bg-[#8CB967]/30" />

        {/* ICON */}

        <motion.div
          whileHover={{
            rotate: 10,
            scale: 1.12,
          }}
          className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7FA75D]/20 bg-gradient-to-br from-[#E8F2DC] to-[#F9F1D8] text-[#377344] shadow-[0_5px_15px_rgba(23,77,43,0.07)] sm:h-16 sm:w-16"
        >
          <Icon className="h-7 w-7" />

          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-[#D6AC3C]" />
        </motion.div>

        {/* NUMBER */}

        <div className="relative flex items-baseline justify-center gap-1">
          <p className="font-serif text-3xl font-bold tracking-tight text-[#174D2B] sm:text-4xl lg:text-[42px]">
            {count.toLocaleString("en-IN")}
          </p>

          <span className="font-serif text-2xl font-bold text-[#B58B30] sm:text-3xl">
            {suffix}
          </span>
        </div>

        {/* LABEL WITH TYPEWRITER */}

        <h3 className="mt-3 text-sm font-bold text-[#315C39] sm:text-base">
          <TypewriterText
            text={label}
            speed={65}
            delay={delay * 1000}
          />
        </h3>

        {/* DESCRIPTION WITH TYPEWRITER */}

        <p className="mt-2 text-[11px] leading-5 text-[#7A8878] sm:text-xs">
          <TypewriterText
            text={description}
            speed={28}
            delay={delay * 1000 + 500}
          />
        </p>

        {/* BOTTOM ACCENT */}

        <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-gradient-to-r from-[#6B9F45] to-[#E8B83F] transition-all duration-300 group-hover:w-20" />

      </div>
    </motion.div>
  );
}

// ==========================================
// MAIN STATS SECTION
// ==========================================

export default function Stats() {
  return (
    <section className="relative z-20 -mt-5 overflow-hidden bg-gradient-to-b from-[#E5EED9] via-[#F5F5E9] to-[#FFFDF5] px-5 pb-16 pt-12 sm:px-8">

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#8FB875]/15 blur-[90px]" />

      <div className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-[#E8B83F]/10 blur-[100px]" />

      {/* FLOATING DECORATIVE DOTS */}

      <div className="stats-decoration absolute left-[12%] top-16 h-2 w-2 rounded-full bg-[#D6AC3C]" />

      <div className="stats-decoration absolute right-[18%] top-28 h-3 w-3 rounded-full bg-[#75A85A]" />

      <div className="stats-decoration absolute bottom-12 left-[45%] h-2 w-2 rounded-full bg-[#D6AC3C]" />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION INTRO */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#6B9F45]/20 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#568A3D]">

            <Sparkles className="h-3.5 w-3.5 text-[#D6AC3C]" />

            <TypewriterText
              text="Our Journey"
              speed={90}
            />

          </div>

          <h2 className="font-serif text-2xl font-bold text-[#174D2B] sm:text-3xl">
            <TypewriterText
              text="Goodness That Speaks for Itself"
              speed={55}
              delay={250}
            />
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#718071]">
            <TypewriterText
              text="A journey built on natural goodness, quality and the trust of our customers."
              speed={25}
              delay={900}
            />
          </p>
        </motion.div>

        {/* STATISTICS PANEL */}

        <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-br from-[#EAF2DF]/95 via-[#F9F8EC]/95 to-[#E4EFDB]/95 p-5 shadow-[0_20px_60px_rgba(23,77,43,0.09)] backdrop-blur-xl sm:p-8 lg:p-10">

          {/* ANIMATED LIGHT */}

          <motion.div
            animate={{
              x: ["-20%", "100%", "-20%"],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute -top-24 h-40 w-1/2 rounded-full bg-white/50 blur-[65px]"
          />

          {/* TOP DECORATIVE LINE */}

          <div className="absolute left-[15%] right-[15%] top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D6AC3C] to-transparent" />

          {/* STATS GRID */}

          <div className="relative grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">

            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                {...stat}
                delay={index * 0.13}
              />
            ))}

          </div>

          {/* BOTTOM MESSAGE */}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="relative mt-7 flex items-center justify-center gap-2 text-center"
          >
            <Leaf className="h-4 w-4 text-[#6B9F45]" />

            <p className="text-xs font-semibold tracking-wide text-[#668067] sm:text-sm">
              <TypewriterText
                text="Rooted in tradition. Crafted with care. Loved everywhere."
                speed={35}
                delay={300}
              />
            </p>

            <Leaf className="h-4 w-4 -scale-x-100 text-[#6B9F45]" />
          </motion.div>

        </div>
      </div>

      {/* TYPEWRITER CURSOR + EXISTING DECORATION ANIMATION */}

      <style>{`
        .typing-cursor {
          display: inline-block;
          margin-left: 2px;
          color: #6B9F45;
          font-weight: 700;
          animation: typingBlink 0.7s infinite;
        }

        @keyframes typingBlink {
          0%, 100% {
            opacity: 1;
          }

          50% {
            opacity: 0;
          }
        }

        .stats-decoration {
          animation: statsFloat 5s ease-in-out infinite;
        }

        @keyframes statsFloat {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }

          50% {
            transform: translateY(-15px);
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .stats-decoration,
          .typing-cursor {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
}
