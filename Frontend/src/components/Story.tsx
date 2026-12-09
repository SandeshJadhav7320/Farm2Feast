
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

const lotusImage =
  "https://images.pexels.com/photos/9743362/pexels-photo-9743362.jpeg?auto=compress&cs=tinysrgb&h=600&w=600";

const journey = [
  {
    icon: Sprout,
    title: "Cultivated in Mithila",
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
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#f8f5e9] via-[#eaf1e3] to-[#f6f3e6] py-16 sm:py-20 lg:py-24"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 25, -15, 0],
                  y: [0, -20, 15, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-10 h-[350px] w-[350px] rounded-full bg-[#b8d0a7]/35 blur-[100px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -25, 15, 0],
                  y: [0, 20, -10, 0],
                  scale: [1, 0.96, 1.06, 1],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#ead6a5]/35 blur-[100px]"
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-14">

        {/* LEFT: IMAGE COMPOSITION */}
        <motion.div
          variants={revealLeft}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Main pond image */}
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
            <motion.img
              src={pondImage}
              alt="Natural pond landscape representing Mithila, Bihar"
              loading="lazy"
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
              className="absolute bottom-5 left-5 right-5 z-10 text-white sm:bottom-7 sm:left-6"
            >
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#f0d28c]" />
                Darbhanga, Bihar
              </div>

              <p className="font-display text-2xl font-bold sm:text-3xl">
                The Ponds of Mithila
              </p>

              <p className="mt-1.5 max-w-xs text-xs leading-5 text-white/80 sm:text-sm">
                A heritage rooted in nature, tradition and generations of
                farming.
              </p>
            </motion.div>
          </motion.div>

          {/* Floating lotus image */}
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
                    y: [0, -8, 0],
                    rotate: [0, 2, 0],
                  }
            }
            className="absolute -right-2 -top-4 z-20 hidden h-28 w-28 overflow-hidden rounded-[20px] border-4 border-[#f8f5e9] shadow-xl sm:block lg:-right-5 lg:-top-5 lg:h-36 lg:w-36"
          >
            <img
              src={lotusImage}
              alt="Pink lotus flower"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Floating stat card */}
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
                  Mithila
                </p>
                <p className="text-[11px] font-medium text-[#788475]">
                  Our roots, our pride
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT: STORY CONTENT */}
        <motion.div
          variants={revealRight}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 pt-2 lg:pt-0"
        >
          {/* Label */}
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

          {/* Heading */}
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="font-display text-2xl font-extrabold leading-tight text-[#24452e] sm:text-3xl lg:text-4xl"
          >
            From the Ponds of Mithila

            <span className="mt-1 block bg-gradient-to-r from-[#527c4d] via-[#a47b32] to-[#527c4d] bg-clip-text text-transparent">
              to Your Snack Bowl
            </span>
          </motion.h2>

          {/* Paragraphs */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
          >
            <p className="mt-4 text-sm leading-7 text-[#687966]">
              ShheFood was born in Darbhanga, Bihar — a region with centuries
              of makhana cultivation heritage. We work directly with local
              farmers who harvest fox nuts from natural ponds using traditional
              methods passed down through generations.
            </p>

            <p className="mt-3 text-sm leading-7 text-[#687966]">
              Every pack of ShheFood makhana carries the soul of Mithila. We
              carefully prepare our snacks, use thoughtfully selected
              seasonings, and focus on fresh packaging so you can enjoy the
              taste and tradition of this special ingredient.
            </p>
          </motion.div>

          {/* Journey cards */}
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
                  {/* Hover glow */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#e5c77f]/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Icon */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e4efdc] to-[#f2e7c9] text-[#527c4d] transition-all duration-500 group-hover:scale-110 group-hover:from-[#e5c77f] group-hover:to-[#bd8b32] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 min-w-0 flex-1">
                    <h3 className="mb-1 font-display text-base font-bold text-[#294b32] transition-colors duration-500 group-hover:text-[#f4d58b]">
                      {step.title}
                    </h3>

                    <p className="text-xs leading-5 text-[#788475] transition-colors duration-500 group-hover:text-white/80 sm:text-sm">
                      {step.text}
                    </p>
                  </div>

                  {/* Decorative arrow */}
                  <ArrowRight className="relative z-10 mt-1 h-4 w-4 shrink-0 text-[#527c4d] opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#f4d58b] group-hover:opacity-100" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Explore products */}
          <motion.a
            href="#products"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            whileHover={reduceMotion ? {} : { x: 5 }}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#315d3c] transition-colors hover:text-[#a47b32]"
          >
            Explore our products

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
