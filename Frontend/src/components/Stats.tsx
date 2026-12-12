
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
    <span ref={ref} className={className} aria-label={text}>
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
    value: 1000,
    suffix: "+",
    label: "Happy Customers",
    description: "Growing family of makhana lovers",
  },
  {
    icon: Package,
    value: 50,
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
    value: 2,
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

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(value * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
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

        {/* HOVER GLOW */}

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

        {/* LABEL */}

        <h3 className="mt-3 text-sm font-bold text-[#315C39] sm:text-base">
          <TypewriterText
            text={label}
            speed={65}
            delay={delay * 1000}
          />
        </h3>

        {/* DESCRIPTION */}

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
  const shouldReduceMotion = useReducedMotion();

  const particles = Array.from({ length: 18 }, (_, index) => ({
    left: `${(index * 37 + 11) % 100}%`,
    top: `${(index * 29 + 13) % 100}%`,
    delay: `${(index % 6) * 0.8}s`,
    duration: `${6 + (index % 5)}s`,
  }));

  return (
    <section className="stats-fresh relative z-20 -mt-5 isolate overflow-hidden px-5 pb-16 pt-12 text-[#183D27] sm:px-8">

      {/* ================================== */}
      {/* ANIMATED BACKGROUND BASE */}
      {/* ================================== */}

      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9]" />

      {/* ANIMATED GLOWS */}

      <div className="stats-glow stats-glow-one" />
      <div className="stats-glow stats-glow-two" />
      <div className="stats-glow stats-glow-three" />

      {/* SOFT LIGHT EFFECT */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.85),transparent_65%)]" />

      {/* ================================== */}
      {/* FLOATING BOTANICAL LEAVES */}
      {/* ================================== */}

      <div className="stats-leaf stats-leaf-one">
        <Leaf />
      </div>

      <div className="stats-leaf stats-leaf-two">
        <Leaf />
      </div>

      <div className="stats-leaf stats-leaf-three">
        <Leaf />
      </div>

      <div className="stats-leaf stats-leaf-four">
        <Leaf />
      </div>

      {/* ================================== */}
      {/* FLOATING GOLDEN PARTICLES */}
      {/* ================================== */}

      {!shouldReduceMotion &&
        particles.map((particle, index) => (
          <span
            key={index}
            className="stats-particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}

      {/* ================================== */}
      {/* ROTATING DECORATIVE ORBITS */}
      {/* ================================== */}

      <div className="stats-orbit-one" />

      <div className="stats-orbit-two" />

      {/* ================================== */}
      {/* MAIN CONTENT */}
      {/* ================================== */}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION INTRO */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mb-8 text-center"
        >

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#6B9F45]/30 bg-white/65 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#568A3D] shadow-[0_5px_20px_rgba(45,90,40,0.07)] backdrop-blur-xl">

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

        {/* ================================== */}
        {/* STATISTICS PANEL */}
        {/* ================================== */}

        <div className="stats-panel relative overflow-hidden rounded-[28px] border border-white/80 bg-white/30 p-5 shadow-[0_20px_60px_rgba(23,77,43,0.09)] backdrop-blur-xl sm:p-8 lg:p-10">

          {/* PANEL GLOW */}

          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#8FB875]/20 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#E8B83F]/15 blur-[90px]" />

          {/* ANIMATED LIGHT */}

          {!shouldReduceMotion && (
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
          )}

          {/* TOP GOLDEN LINE */}

          <div className="absolute left-[15%] right-[15%] top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D6AC3C] to-transparent" />

          {/* STATISTICS GRID */}

          <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">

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
            className="relative z-10 mt-7 flex items-center justify-center gap-2 text-center"
          >

            <Leaf className="h-4 w-4 shrink-0 text-[#6B9F45]" />

            <p className="text-xs font-semibold tracking-wide text-[#668067] sm:text-sm">
              <TypewriterText
                text="Rooted in tradition. Crafted with care. Loved everywhere."
                speed={35}
                delay={300}
              />
            </p>

            <Leaf className="h-4 w-4 shrink-0 -scale-x-100 text-[#6B9F45]" />

          </motion.div>

        </div>
      </div>

      {/* ================================== */}
      {/* ANIMATION CSS */}
      {/* ================================== */}

      <style>{`

        /* BACKGROUND GLOWS */

        .stats-glow {
          position: absolute;
          z-index: -20;
          border-radius: 9999px;
          filter: blur(85px);
          pointer-events: none;
          animation: statsGlowMovement 12s ease-in-out infinite alternate;
        }

        .stats-glow-one {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(112, 160, 77, 0.22);
        }

        .stats-glow-two {
          width: 500px;
          height: 500px;
          right: -150px;
          top: 10%;
          background: rgba(232, 184, 63, 0.18);
          animation-delay: 2s;
        }

        .stats-glow-three {
          width: 350px;
          height: 350px;
          bottom: -150px;
          left: 35%;
          background: rgba(60, 125, 65, 0.15);
          animation-delay: 4s;
        }

        @keyframes statsGlowMovement {
          0% {
            transform: translate(0, 0) scale(1);
          }

          50% {
            transform: translate(35px, 25px) scale(1.12);
          }

          100% {
            transform: translate(-25px, -20px) scale(0.95);
          }
        }

        /* FLOATING LEAVES */

        .stats-leaf {
          position: absolute;
          z-index: -5;
          color: rgba(72, 125, 55, 0.16);
          pointer-events: none;
        }

        .stats-leaf svg {
          width: 100%;
          height: 100%;
          stroke-width: 1;
        }

        .stats-leaf-one {
          width: 85px;
          height: 85px;
          left: 3%;
          top: 18%;
          animation: statsLeafFloat 9s ease-in-out infinite;
        }

        .stats-leaf-two {
          width: 110px;
          height: 110px;
          right: 5%;
          bottom: 16%;
          animation: statsLeafFloat 11s ease-in-out infinite reverse;
        }

        .stats-leaf-three {
          width: 65px;
          height: 65px;
          right: 43%;
          top: 10%;
          animation: statsLeafFloat 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .stats-leaf-four {
          width: 75px;
          height: 75px;
          left: 35%;
          bottom: 10%;
          animation: statsLeafFloat 10s ease-in-out infinite reverse;
        }

        @keyframes statsLeafFloat {
          0%, 100% {
            transform: translateY(0) rotate(-12deg);
          }

          50% {
            transform: translateY(-25px) rotate(12deg);
          }
        }

        /* GOLDEN PARTICLES */

        .stats-particle {
          position: absolute;
          z-index: -2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D9B64C;
          box-shadow: 0 0 12px rgba(217,182,76,0.45);
          opacity: 0.45;
          pointer-events: none;
          animation: statsParticleFloat 8s ease-in-out infinite;
        }

        @keyframes statsParticleFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }

          50% {
            transform: translate3d(12px, -30px, 0);
            opacity: 0.85;
          }
        }

        /* ROTATING ORBITS */

        .stats-orbit-one {
          position: absolute;
          width: 390px;
          height: 390px;
          right: -150px;
          top: 5%;
          border-radius: 50%;
          border: 1px dashed rgba(107, 159, 69, 0.17);
          pointer-events: none;
          animation: statsOrbitSpin 35s linear infinite;
        }

        .stats-orbit-two {
          position: absolute;
          width: 500px;
          height: 500px;
          left: -250px;
          bottom: -15%;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.5);
          pointer-events: none;
          animation: statsOrbitSpin 45s linear infinite reverse;
        }

        @keyframes statsOrbitSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* TYPEWRITER CURSOR */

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

        /* RESPONSIVE */

        @media (max-width: 640px) {
          .stats-glow {
            filter: blur(65px);
          }

          .stats-leaf-one {
            left: -25px;
          }

          .stats-leaf-two {
            right: -20px;
          }

          .stats-orbit-one {
            width: 250px;
            height: 250px;
          }

          .stats-orbit-two {
            width: 300px;
            height: 300px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .stats-glow,
          .stats-leaf,
          .stats-particle,
          .stats-orbit-one,
          .stats-orbit-two,
          .typing-cursor {
            animation: none !important;
          }
        }

      `}</style>

    </section>
  );
}
