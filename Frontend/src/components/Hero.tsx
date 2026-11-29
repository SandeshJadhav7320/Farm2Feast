
import { motion } from 'motion/react';
import { Flame, Wheat, Leaf, ArrowDown } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-black"
    >
      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="/videos/hero-makhana.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 z-[1] bg-black/45 pointer-events-none" />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

      {/* HERO CONTENT */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-36 pb-28 text-center flex flex-col items-center"
      >
        {/* LOCATION BADGE */}
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-5 py-2.5 text-white text-sm font-medium mb-8"
        >
          <motion.span
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="w-2 h-2 rounded-full bg-green-400"
          />

          Straight from the ponds of Mithila, Bihar
        </motion.div>

        {/* MAIN HEADING */}
        <motion.h1
          variants={fadeUp}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight"
        >
          Bihar’s Finest
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200">
            Roasted Makhana
          </span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          variants={fadeUp}
          className="mt-8 max-w-2xl text-base sm:text-lg md:text-xl text-white/85 leading-relaxed"
        >
          Premium fox nuts,{' '}
          <strong className="text-white">
            baked not fried
          </strong>{' '}
          and packed fresh in Darbhanga. Protein-rich,
          gluten-free and 100% natural — the superfood
          snack from the heart of Mithila.
        </motion.p>

        {/* CTA BUTTONS */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10 w-full"
        >
          <motion.a
            href="#products"
            whileHover={{
              scale: 1.07,
              y: -5,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 rounded-full bg-primary-500 hover:bg-primary-600 text-white font-semibold px-9 py-4 shadow-xl shadow-primary-500/30 transition-colors duration-300"
          >
            <Flame className="w-5 h-5 relative z-10" />
            <span className="relative z-10">
              Shop Makhana
            </span>
          </motion.a>

          <motion.a
            href="#b2b"
            whileHover={{
              scale: 1.07,
              y: -5,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="inline-flex items-center justify-center rounded-full border border-white/60 bg-white/10 backdrop-blur-md text-white font-semibold px-9 py-4 hover:bg-white hover:text-black transition-all duration-300"
          >
            Bulk / B2B Orders
          </motion.a>
        </motion.div>

        {/* PRODUCT FEATURES */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-12"
        >
          {[
            {
              icon: Flame,
              label: 'Baked, not fried',
            },
            {
              icon: Wheat,
              label: 'High protein',
            },
            {
              icon: Leaf,
              label: 'Gluten free',
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{
                y: -5,
                scale: 1.05,
              }}
              className="flex items-center gap-2 text-white/90 text-sm sm:text-base"
            >
              <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center">
                <item.icon className="w-4 h-4 text-amber-300" />
              </span>
              {item.label}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.a
        href="#products"
        initial={{
          opacity: 0,
          y: -10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.5,
          duration: 0.8,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/80"
      >
        <span className="text-xs tracking-[0.25em] uppercase">
          Scroll to explore
        </span>

        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
