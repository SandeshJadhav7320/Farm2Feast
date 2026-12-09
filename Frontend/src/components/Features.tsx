
import {
  Flame,
  Wheat,
  Leaf,
  ShieldCheck,
  Sparkles,
  HeartPulse,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

const features = [
  {
    icon: Flame,
    title: "Baked, Not Fried",
    description:
      "Carefully baked for a delicious crunch. Enjoy a satisfying snack without the need for deep frying.",
    color: "from-[#e5a04b] to-[#c87836]",
    glow: "rgba(229,160,75,0.35)",
  },
  {
    icon: Wheat,
    title: "Naturally Nutritious",
    description:
      "Makhana naturally contains protein and minerals, making it a great addition to a balanced diet.",
    color: "from-[#d9b65f] to-[#ad8437]",
    glow: "rgba(217,182,95,0.35)",
  },
  {
    icon: Leaf,
    title: "Gluten-Free Goodness",
    description:
      "A naturally gluten-free snack that fits beautifully into a variety of eating preferences.",
    color: "from-[#82a978] to-[#477b50]",
    glow: "rgba(130,169,120,0.35)",
  },
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    description:
      "We focus on careful sourcing, quality checks and thoughtful packaging in every batch.",
    color: "from-[#6ca99a] to-[#39796a]",
    glow: "rgba(108,169,154,0.35)",
  },
  {
    icon: Sparkles,
    title: "From the Land of Mithila",
    description:
      "Inspired by Mithila's makhana-growing heritage and the people behind this special ingredient.",
    color: "from-[#d8ad58] to-[#bd8138]",
    glow: "rgba(216,173,88,0.35)",
  },
  {
    icon: HeartPulse,
    title: "Made for Everyday Snacking",
    description:
      "A light and versatile snack option for work breaks, family time and everyday cravings.",
    color: "from-[#c88d86] to-[#a96765]",
    glow: "rgba(200,141,134,0.35)",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 65,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 90,
      damping: 16,
    },
  },
};

export default function Features() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#eaf1e3] via-[#f8f5e9] to-[#edf2e6] py-20 sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 45, -20, 0],
                  y: [0, -25, 25, 0],
                  scale: [1, 1.12, 0.95, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#b8d0a7]/40 blur-[110px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -45, 25, 0],
                  y: [0, 30, -20, 0],
                }
          }
          transition={{
            duration: 21,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-[430px] w-[430px] rounded-full bg-[#ead6a5]/35 blur-[120px]"
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#315d3c 0.8px, transparent 0.8px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">

        {/* Section heading */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cbdcbd] bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#52734f] shadow-sm">
            <Sparkles className="h-4 w-4 text-[#bd8b32]" />
            Why Choose Narayan Makhana
          </span>

          <h2 className="font-display text-3xl font-extrabold leading-tight text-[#24452e] sm:text-4xl lg:text-5xl">
            Goodness That
            <span className="block bg-gradient-to-r from-[#527c4d] via-[#a47b32] to-[#527c4d] bg-clip-text text-transparent">
              Makes You Smile.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#71806e] sm:text-base sm:leading-8">
            Discover the goodness of Mithila makhana, thoughtfully sourced
            and made for delicious everyday moments.
          </p>
        </motion.div>

        {/* Animated feature cards */}
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                variants={shouldReduceMotion ? {} : cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -12,
                        scale: 1.025,
                        transition: {
                          type: "spring",
                          stiffness: 280,
                          damping: 18,
                        },
                      }
                }
                className="group relative isolate min-h-[270px] cursor-pointer overflow-hidden rounded-[28px] border border-[#dce5d3] bg-white/85 p-7 shadow-[0_12px_35px_rgba(43,75,48,0.07)] backdrop-blur-sm transition-all duration-500 hover:border-[#315d3c] hover:bg-gradient-to-br hover:from-[#315d3c] hover:via-[#244b32] hover:to-[#183b29] hover:shadow-[0_25px_55px_rgba(36,75,50,0.28)] sm:p-8"
              >
                {/* Animated hover glow */}
                <motion.div
                  initial={false}
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-0 blur-3xl transition-all duration-700 group-hover:opacity-100"
                  style={{
                    background: feature.glow,
                  }}
                />

                {/* Decorative number */}
                <span className="absolute right-6 top-5 text-5xl font-black text-[#315d3c]/[0.055] transition-colors duration-500 group-hover:text-white/[0.10]">
                  0{index + 1}
                </span>

                <div className="relative z-10">

                  {/* Icon */}
                  <motion.div
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            rotate: 12,
                            scale: 1.15,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 12,
                    }}
                    className={`mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg shadow-black/10 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-white/10`}
                  >
                    <Icon
                      className="h-8 w-8 text-[#fffaf0]"
                      strokeWidth={1.8}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3 className="mb-3 text-xl font-bold text-[#294b32] transition-colors duration-500 group-hover:text-[#f4d58b]">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-7 text-[#788475] transition-colors duration-500 group-hover:text-white/80">
                    {feature.description}
                  </p>

                  {/* Bottom link */}
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64805a] transition-all duration-500 group-hover:gap-3 group-hover:text-[#f4d58b]">
                    Discover the goodness

                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>

                {/* Bottom animated accent */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${feature.color} transition-all duration-700 group-hover:w-full`}
                />

                {/* Hover border highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/0 transition-all duration-500 group-hover:border-white/15" />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
