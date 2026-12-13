
import {
  MapPin,
  Sprout,
  Factory,
  Truck,
  Leaf,
  ArrowRight,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

const pondImage =
  "https://images.pexels.com/photos/19224053/pexels-photo-19224053.jpeg?auto=compress&cs=tinysrgb&h=900&w=800";

const journey = [
  {
    icon: Sprout,
    title: "Cultivated in Kosi Simanchal Purnea",
    text: "Our makhana grows in the natural ponds of Darbhanga and Madhubani — the traditional heartland of fox nut farming.",
  },
  {
    icon: Factory,
    title: "Baked & Packed Fresh",
    text: "Each batch is carefully prepared, seasoned with natural spices, and packed with attention to quality.",
  },
  {
    icon: Truck,
    title: "Delivered Pan-India",
    text: "From Bihar to your doorstep — we ship across India so you can enjoy authentic Mithila makhana anywhere.",
  },
];

const revealLeft = {
  hidden: { opacity: 0, x: -50, scale: 0.96 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const revealRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const journeyContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const journeyCard = {
  hidden: {
    opacity: 0,
    x: 35,
    y: 12,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 16,
    },
  },
};

export default function Story() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="story-section relative isolate overflow-hidden py-16 text-[#24452e] sm:py-20 lg:py-24"
    >
      {/* BASE BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9]" />

      {/* ANIMATED GLOWS */}

      <div className="story-glow story-glow-one" />
      <div className="story-glow story-glow-two" />
      <div className="story-glow story-glow-three" />

      {/* SOFT WHITE LIGHT */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.85),transparent_65%)]" />

      {/* FLOATING BOTANICAL LEAVES */}

      <div className="story-leaf story-leaf-one">
        <Leaf />
      </div>

      <div className="story-leaf story-leaf-two">
        <Leaf />
      </div>

      <div className="story-leaf story-leaf-three">
        <Leaf />
      </div>

      <div className="story-leaf story-leaf-four">
        <Leaf />
      </div>

      {/* FLOATING PARTICLES */}

      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="story-particle"
          style={{
            left: `${(index * 37 + 11) % 100}%`,
            top: `${(index * 29 + 13) % 100}%`,
            animationDelay: `${(index % 6) * 0.8}s`,
            animationDuration: `${6 + (index % 5)}s`,
          }}
        />
      ))}

      {/* MAIN CONTENT */}

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-14">

        {/* LEFT: STORY CONTENT */}

        <motion.div
          variants={revealLeft}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 order-1 pt-2 lg:pt-0"
        >
          {/* LABEL */}

          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#cbdcbd] bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#52734f] shadow-sm"
          >
            <Sprout className="h-3.5 w-3.5 text-[#bd8b32]" />
            Our Story
          </motion.span>

          {/* HEADING */}

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-2xl font-extrabold leading-tight text-[#24452e] sm:text-3xl lg:text-4xl"
          >
            From the Ponds of Kosi Simanchal Purnea               

            <span className="mt-1 block bg-gradient-to-r from-[#527c4d] via-[#a47b32] to-[#527c4d] bg-clip-text text-transparent">
              to Your Snack Bowl
            </span>
          </motion.h2>

          {/* PARAGRAPHS */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <p className="mt-4 text-sm leading-7 text-[#687966]">
              ShheFood was born in Purnea, Bihar — a region with centuries
              of makhana cultivation heritage. We work directly with local
              farmers who harvest fox nuts from natural ponds using traditional
              methods passed down through generations.
            </p>

            <p className="mt-3 text-sm leading-7 text-[#687966]">
              Every pack of ShheFood makhana carries the soul of Kosi Simanchal Purnea. We
              carefully prepare our snacks, use thoughtfully selected
              seasonings, and focus on fresh packaging so you can enjoy the
              taste and tradition of this special ingredient.
            </p>
          </motion.div>

          {/* JOURNEY CARDS */}

          <motion.div
            variants={journeyContainer}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-6 space-y-3"
          >
            {journey.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  variants={reduceMotion ? {} : journeyCard}
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          x: 6,
                          y: -3,
                          transition: {
                            type: "spring",
                            stiffness: 250,
                            damping: 18,
                          },
                        }
                  }
                  className="group relative flex cursor-pointer gap-3 overflow-hidden rounded-xl border border-[#dce5d3] bg-white/65 p-3.5 shadow-sm transition-all duration-500 hover:border-[#315d3c] hover:bg-gradient-to-br hover:from-[#315d3c] hover:to-[#24452e] hover:shadow-[0_12px_30px_rgba(43,75,48,0.18)] sm:p-4"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#e5c77f]/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e4efdc] to-[#f2e7c9] text-[#527c4d] transition-all duration-500 group-hover:scale-110 group-hover:from-[#e5c77f] group-hover:to-[#bd8b32] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="relative z-10 min-w-0 flex-1">
                    <h3 className="mb-1 font-display text-base font-bold text-[#294b32] transition-colors duration-500 group-hover:text-[#f4d58b]">
                      {step.title}
                    </h3>

                    <p className="text-xs leading-5 text-[#788475] transition-colors duration-500 group-hover:text-white/80 sm:text-sm">
                      {step.text}
                    </p>
                  </div>

                  <ArrowRight className="relative z-10 mt-1 h-4 w-4 shrink-0 text-[#527c4d] opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#f4d58b] group-hover:opacity-100" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* EXPLORE PRODUCTS */}

          <motion.a
            href="#products"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            whileHover={reduceMotion ? {} : { x: 5 }}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#315d3c] transition-colors hover:text-[#a47b32]"
          >
            Explore our products

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
          </motion.a>
        </motion.div>

        {/* RIGHT: IMAGE COMPOSITION */}

        <motion.div
          variants={revealRight}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative order-2 mx-auto w-full max-w-md"
        >

          {/* MAIN POND IMAGE */}

          <motion.div
            whileHover={
              reduceMotion
                ? {}
                : {
                    scale: 1.015,
                    transition: { duration: 0.5 },
                  }
            }
            className="group relative aspect-[4/4.5] overflow-hidden rounded-[26px] border-[5px] border-white shadow-[0_20px_55px_rgba(43,75,48,0.18)]"
          >
            <motion.video
              src="/videos/floating-makhana.mp4"
              muted
              autoPlay={!reduceMotion}
              loop={!reduceMotion}
              playsInline
              preload="metadata"
              aria-label="Animated makhana representing Mithila, Bihar"
              initial={reduceMotion ? false : { scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.4,
                ease: "easeOut",
              }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#183b25]/85 via-[#183b25]/10 to-transparent" />

                       <motion.div
                            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.7 }}
                            className="absolute bottom-[12%] left-5 right-5 z-10 text-white sm:left-6"
                          >
                            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                              <MapPin className="h-3.5 w-3.5 text-[#f0d28c]" />
                              Darbhanga, Bihar
                            </div>

                            <p className="font-display text-2xl font-bold sm:text-3xl">
                              The Ponds of Kosi Simanchal Purnea
                            </p>

                            <p className="mt-1.5 max-w-xs text-xs leading-5 text-white/80 sm:text-sm">
                              A heritage rooted in nature, tradition and generations of farming.
                            </p>
                          </motion.div>
          </motion.div>

          {/* NEW FLOATING ANIMATED MAKHANA VIDEO */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.6, rotate: -15 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.4,
              type: "spring",
              stiffness: 100,
            }}
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -9, 0],
                    rotate: [0, 2, 0],
                  }
            }
            className="absolute -right-2 -top-4 z-20 hidden h-28 w-28 overflow-hidden rounded-[20px] border-[4px] border-[#f8f5e9] bg-[#E8F1DB] shadow-[0_12px_35px_rgba(43,75,48,0.22)] sm:block lg:-right-5 lg:-top-5 lg:h-36 lg:w-36"
          >
            {/* GOLDEN VIDEO BACKGROUND */}

            <div className="absolute inset-0 bg-gradient-to-br from-[#F8EECF] via-[#E8F1DB] to-[#BFD5A7]" />

            {/* MAKHANA ANIMATION */}

            <video
              src="/videos/floating-makhana1.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Floating premium roasted Mithila makhana animation"
              className="relative z-10 h-full w-full object-cover"
            />

            {/* SUBTLE GOLDEN OVERLAY */}

            <div className="pointer-events-none absolute inset-0 z-20 border border-white/40 bg-gradient-to-tr from-[#D6AC3C]/10 via-transparent to-white/20" />

          </motion.div>

          {/* FLOATING STAT CARD */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25, x: -12 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.6,
              type: "spring",
              stiffness: 100,
            }}
            animate={reduceMotion ? {} : { y: [0, 6, 0] }}
            className="absolute -bottom-5 -left-2 z-20 rounded-xl border border-[#dce5d3] bg-white/95 p-3.5 shadow-[0_12px_30px_rgba(43,75,48,0.14)] backdrop-blur-md sm:-left-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#eaf1e3] text-[#527c4d]">
                <Leaf className="h-5 w-5" />
              </div>

              <div>
                <p className="font-display text-xl font-extrabold text-[#315d3c]">
                  Kosi Simanchal Purnea
                </p>

                <p className="text-[11px] font-medium text-[#788475]">
                  Our roots, our pride
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* BACKGROUND ANIMATIONS */}

      <style>{`
        .story-glow {
          position: absolute;
          z-index: -20;
          border-radius: 9999px;
          filter: blur(85px);
          pointer-events: none;
          animation: storyGlowMovement 12s ease-in-out infinite alternate;
        }

        .story-glow-one {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(112, 160, 77, 0.22);
        }

        .story-glow-two {
          width: 500px;
          height: 500px;
          right: -150px;
          top: 10%;
          background: rgba(232, 184, 63, 0.18);
          animation-delay: 2s;
        }

        .story-glow-three {
          width: 350px;
          height: 350px;
          bottom: -150px;
          left: 35%;
          background: rgba(60, 125, 65, 0.15);
          animation-delay: 4s;
        }

        .story-leaf {
          position: absolute;
          z-index: -5;
          color: rgba(72, 125, 55, 0.16);
          pointer-events: none;
        }

        .story-leaf svg {
          width: 100%;
          height: 100%;
          stroke-width: 1;
        }

        .story-leaf-one {
          width: 85px;
          height: 85px;
          left: 3%;
          top: 18%;
          animation: storyLeafFloat 9s ease-in-out infinite;
        }

        .story-leaf-two {
          width: 110px;
          height: 110px;
          right: 5%;
          bottom: 16%;
          animation: storyLeafFloat 11s ease-in-out infinite reverse;
        }

        .story-leaf-three {
          width: 65px;
          height: 65px;
          right: 43%;
          top: 10%;
          animation: storyLeafFloat 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .story-leaf-four {
          width: 75px;
          height: 75px;
          left: 35%;
          bottom: 10%;
          animation: storyLeafFloat 10s ease-in-out infinite reverse;
        }

        .story-particle {
          position: absolute;
          z-index: -2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D9B64C;
          box-shadow: 0 0 12px rgba(217, 182, 76, 0.45);
          opacity: 0.45;
          pointer-events: none;
          animation: storyParticleFloat 8s ease-in-out infinite;
        }

        @keyframes storyGlowMovement {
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

        @keyframes storyLeafFloat {
          0%, 100% {
            transform: translateY(0) rotate(-12deg);
          }

          50% {
            transform: translateY(-25px) rotate(12deg);
          }
        }

        @keyframes storyParticleFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }

          50% {
            transform: translate3d(12px, -30px, 0);
            opacity: 0.85;
          }
        }

        @media (max-width: 640px) {
          .story-leaf-one {
            left: -25px;
          }

          .story-leaf-two {
            right: -20px;
          }

          .story-glow {
            filter: blur(65px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .story-glow,
          .story-leaf,
          .story-particle {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
