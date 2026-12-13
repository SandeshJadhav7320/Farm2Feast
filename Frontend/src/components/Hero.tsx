
import {
  Flame,
  Wheat,
  Leaf,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Search,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import { FormEvent, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function Hero() {
 const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const search = searchTerm.trim();

    if (!search) return;

    navigate(`/shop?search=${encodeURIComponent(search)}`);
  };

  return (
    <section
      id="home"
      className="hero-fresh relative isolate min-h-[calc(100svh-76px)] overflow-hidden text-[#183D27]"
    >
      {/* BACKGROUND BASE */}

      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9]" />

      {/* LARGE ANIMATED BACKGROUND GLOWS */}

      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-glow hero-glow-three" />

      {/* SOFT LIGHT EFFECT */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.85),transparent_65%)]" />

      {/* DECORATIVE BOTANICAL SHAPES */}

      <div className="hero-leaf hero-leaf-one">
        <Leaf />
      </div>

      <div className="hero-leaf hero-leaf-two">
        <Leaf />
      </div>

      <div className="hero-leaf hero-leaf-three">
        <Leaf />
      </div>

      <div className="hero-leaf hero-leaf-four">
        <Leaf />
      </div>

      {/* FLOATING PARTICLES */}

      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="hero-particle"
          style={{
            left: `${(index * 37 + 11) % 100}%`,
            top: `${(index * 29 + 13) % 100}%`,
            animationDelay: `${(index % 6) * 0.8}s`,
            animationDuration: `${6 + (index % 5)}s`,
          }}
        />
      ))}

      {/* TOP SEARCH BAR */}

      <div className="relative z-30 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-10 lg:pt-6">
        <form
          onSubmit={handleSearch}
          className="mx-auto flex w-full max-w-2xl items-center gap-2 rounded-full border border-[#6B9F45]/30 bg-white/85 p-1.5 shadow-[0_8px_30px_rgba(23,77,43,0.10)] backdrop-blur-xl transition-all focus-within:border-[#6B9F45] focus-within:shadow-[0_8px_35px_rgba(23,77,43,0.16)]"
        >
          <Search className="ml-3 h-5 w-5 shrink-0 text-[#6B9F45]" />

          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Makhana, flavours, products..."
            className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-[#174D2B] outline-none placeholder:text-[#91A18F] sm:text-base"
          />

          <button
            type="submit"
            disabled={!searchTerm.trim()}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#174D2B] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-[#27643A] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:px-7 sm:text-sm"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>

        <p className="mt-2 text-center text-[10px] font-medium text-[#71816F] sm:text-xs">
          Search your favourite Makhana flavours and products
        </p>
      </div>

      {/* MAIN CONTENT */}

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-8 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-2 lg:gap-2 lg:px-10 lg:pt-6">

        {/* LEFT CONTENT */}

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative z-20 space-y-7 text-center lg:text-left"
        >

          {/* BRAND BADGE */}

          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[#6B9F45]/30 bg-white/65 px-5 py-2.5 text-sm font-semibold text-[#28613A] shadow-[0_5px_20px_rgba(45,90,40,0.07)] backdrop-blur-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6B9F45] opacity-50" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#6B9F45]" />
            </span>

            <Leaf className="h-4 w-4 text-[#6B9F45]" />

            Straight from Mithila, Bihar
          </motion.div>

          {/* MAIN HEADING */}

          <motion.div variants={fadeUp}>
            <h1 className="font-serif text-[43px] font-bold leading-[1.08] tracking-tight text-[#174D2B] sm:text-6xl lg:text-[68px] xl:text-[76px]">
              Bihar's Finest

              <span className="hero-gold-text block">
                Roasted
              </span>

              <span className="relative inline-block text-[#174D2B]">
                Makhana
                <span className="hero-heading-dot">.</span>

                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.1, duration: 0.8 }}
                  className="absolute -bottom-2 left-0 h-1.5 w-full origin-left rounded-full bg-gradient-to-r from-[#6B9F45] via-[#E8B83F] to-transparent"
                />
              </span>
            </h1>
          </motion.div>

          {/* DESCRIPTION */}

          <motion.p
            variants={fadeUp}
            className="mx-auto max-w-xl text-[15px] leading-8 text-[#617365] sm:text-lg lg:mx-0"
          >
            Discover the authentic taste of premium Mithila fox nuts.

            <strong className="font-bold text-[#28613A]">
              {" "}Baked, not fried.
            </strong>

            Naturally delicious, protein-rich and carefully packed fresh
            from Darbhanga.
          </motion.p>

          {/* CTA BUTTONS */}

          <motion.div
            variants={fadeUp}
            className="flex w-full flex-nowrap items-center justify-center gap-2 sm:gap-3 lg:justify-start"
          >
            <motion.a
              href="#products"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#174D2B] px-3 py-2 text-[10px] font-bold text-white shadow-md transition-all hover:bg-[#27643A] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs lg:px-5 lg:text-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>Shop Makhana</span>
              <ArrowRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-1 sm:h-3.5 sm:w-3.5" />
            </motion.a>

            <motion.a
              href="#b2b"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#174D2B]/25 bg-white/60 px-3 py-2 text-[10px] font-bold text-[#174D2B] shadow-sm backdrop-blur-lg transition-all hover:border-[#6B9F45] hover:bg-white sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs lg:px-5 lg:text-sm"
            >
              <Wheat className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>Bulk / B2B Orders</span>
            </motion.a>

            <motion.a
              href="#b2c"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#174D2B]/25 bg-white/60 px-3 py-2 text-[10px] font-bold text-[#174D2B] shadow-sm backdrop-blur-lg transition-all hover:border-[#6B9F45] hover:bg-white sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs lg:px-5 lg:text-sm"
            >
              <Wheat className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>Bulk / B2C Orders</span>
            </motion.a>
          </motion.div>

          {/* QUALITY BADGES */}

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-x-6 gap-y-4 border-t border-[#174D2B]/10 pt-7 lg:justify-start"
          >
            {[
              { icon: Flame, label: "Baked, not fried" },
              { icon: Wheat, label: "High protein" },
              { icon: Leaf, label: "Gluten free" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#568A3D] shadow-[0_4px_15px_rgba(23,77,43,0.08)]">
                    <Icon size={19} />
                  </span>

                  <span className="text-xs font-semibold text-[#536957] sm:text-sm">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE PRODUCT VISUAL */}

        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="relative flex min-h-[390px] items-center justify-center sm:min-h-[540px] lg:min-h-[650px]"
        >

          {/* DECORATIVE GREEN CIRCLE */}

          <div className="absolute h-[290px] w-[290px] rounded-full bg-[#6B9F45]/15 blur-[65px] sm:h-[470px] sm:w-[470px]" />

          {/* LARGE BACKGROUND CIRCLE */}

          <div className="absolute h-[290px] w-[290px] rounded-full border border-white/70 bg-gradient-to-br from-[#FFFFFF]/80 via-[#DDEACD]/50 to-[#A9C68C]/35 shadow-[inset_0_0_50px_rgba(255,255,255,0.6),0_25px_70px_rgba(57,104,48,0.12)] sm:h-[450px] sm:w-[450px] lg:h-[500px] lg:w-[500px]" />

          {/* ROTATING ORBIT */}

          <div className="hero-orbit absolute h-[340px] w-[340px] rounded-full border border-dashed border-[#6B9F45]/40 sm:h-[520px] sm:w-[520px] lg:h-[570px] lg:w-[570px]">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#E8B83F] shadow-[0_0_18px_5px_rgba(232,184,63,0.4)]" />
          </div>

          {/* SECOND ORBIT */}

          <div className="hero-orbit-reverse absolute h-[310px] w-[310px] rounded-full border border-[#FFFFFF]/80 sm:h-[480px] sm:w-[480px] lg:h-[530px] lg:w-[530px]" />

          {/* VIDEO CONTAINER */}

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 h-[275px] w-[275px] overflow-hidden rounded-full border-[7px] border-white/90 bg-[#174D2B] shadow-[0_25px_70px_rgba(23,77,43,0.24)] sm:h-[405px] sm:w-[405px] sm:border-[10px] lg:h-[440px] lg:w-[440px]"
          >
            <video
              className="h-full w-full object-cover"
              src="/videos/hero-makhana.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Premium Mithila Makhana product video"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#174D2B]/25 via-transparent to-[#F7E9B6]/20" />

            <div className="pointer-events-none absolute inset-0 rounded-full border border-white/40" />
          </motion.div>

          {/* PRICE CARD */}

          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 1, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-[8%] z-20 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_15px_40px_rgba(23,77,43,0.14)] backdrop-blur-xl sm:right-[-8px] sm:p-5"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#849083]">
              Starting from
            </p>

            <p className="font-serif text-3xl font-bold text-[#174D2B] sm:text-4xl">
              ₹249
            </p>

            <p className="text-xs text-gray-400 line-through">
              ₹379
            </p>

            <span className="mt-1 inline-block rounded-full bg-[#EAF3DF] px-2 py-1 text-[9px] font-bold text-[#4C8337]">
              Premium Quality
            </span>
          </motion.div>

          {/* SMALL DECORATIVE BADGE */}

          <motion.div
            animate={{ rotate: [0, 10, -10, 0], y: [0, -7, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
            }}
            className="absolute bottom-[23%] right-[2%] z-20 hidden h-16 w-16 items-center justify-center rounded-full border border-white bg-[#F8E9B9] text-[#8A681D] shadow-lg sm:flex"
          >
            <Sparkles size={25} />
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM TRUST STRIP */}

      
{/* BOTTOM TRUST STRIP - ONE BY ONE SCROLL REVEAL + UNIQUE HOVER COLORS */}
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.35 }}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  }}
  className="relative z-20 border-y border-[#174D2B]/10 bg-transparent py-6"
>
  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-7 px-6 sm:gap-8 lg:gap-10">

    {[
      {
        icon: Leaf,
        label: "100% Natural",
        color: "text-[#6B9F45]",
        hoverBg: "hover:bg-[#6B9F45]",
        hoverBorder: "hover:border-[#6B9F45]",
        hoverShadow: "hover:shadow-[0_10px_25px_rgba(107,159,69,0.35)]",
      },
      {
        icon: Flame,
        label: "Baked, Not Fried",
        color: "text-[#D89B35]",
        hoverBg: "hover:bg-[#D89B35]",
        hoverBorder: "hover:border-[#D89B35]",
        hoverShadow: "hover:shadow-[0_10px_25px_rgba(216,155,53,0.35)]",
      },
      {
        icon: Wheat,
        label: "High in Protein",
        color: "text-[#3B82A0]",
        hoverBg: "hover:bg-[#3B82A0]",
        hoverBorder: "hover:border-[#3B82A0]",
        hoverShadow: "hover:shadow-[0_10px_25px_rgba(59,130,160,0.35)]",
      },
      {
        icon: ShieldCheck,
        label: "Quality Assured",
        color: "text-[#9B6BC5]",
        hoverBg: "hover:bg-[#9B6BC5]",
        hoverBorder: "hover:border-[#9B6BC5]",
        hoverShadow: "hover:shadow-[0_10px_25px_rgba(155,107,197,0.35)]",
      },
    ].map((item) => {
      const Icon = item.icon;

      return (
        <motion.div
          key={item.label}
          variants={{
            hidden: {
              opacity: 0,
              y: 35,
              scale: 0.9,
            },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                duration: 0.6,
                ease: "easeOut",
              },
            },
          }}
          whileHover={{
            y: -5,
            scale: 1.05,
          }}
          whileTap={{ scale: 0.96 }}
          className={`
            group inline-flex cursor-pointer items-center justify-center
            gap-2.5 rounded-full border border-[#174D2B]/20
            bg-white/85 px-5 py-3 text-xs font-bold text-[#174D2B]
            shadow-[0_5px_18px_rgba(23,77,43,0.08)]
            backdrop-blur-lg
            transition-all duration-300
            hover:text-white
            ${item.hoverBg}
            ${item.hoverBorder}
            ${item.hoverShadow}
            sm:px-6 sm:py-3.5 sm:text-sm
          `}
        >
          <Icon
            size={19}
            className={`${item.color} transition-colors duration-300 group-hover:text-white`}
          />

          <span className="whitespace-nowrap">
            {item.label}
          </span>
        </motion.div>
      );
    })}

  </div>
</motion.div>


      {/* SCROLL INDICATOR */}

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[85px] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <div className="h-8 w-5 rounded-full border border-[#174D2B]/30 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-[#568A3D]" />
        </div>

        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#71866F]">
          Explore More
        </span>
      </motion.div>

      {/* ANIMATION CSS */}

      <style>{`
        .hero-glow {
          position: absolute;
          z-index: -20;
          border-radius: 9999px;
          filter: blur(85px);
          pointer-events: none;
          animation: glowMovement 12s ease-in-out infinite alternate;
        }

        .hero-glow-one {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(112, 160, 77, 0.22);
        }

        .hero-glow-two {
          width: 500px;
          height: 500px;
          right: -150px;
          top: 10%;
          background: rgba(232, 184, 63, 0.18);
          animation-delay: 2s;
        }

        .hero-glow-three {
          width: 350px;
          height: 350px;
          bottom: -150px;
          left: 35%;
          background: rgba(60, 125, 65, 0.15);
          animation-delay: 4s;
        }

        .hero-leaf {
          position: absolute;
          z-index: -5;
          color: rgba(72, 125, 55, 0.16);
          pointer-events: none;
        }

        .hero-leaf svg {
          width: 100%;
          height: 100%;
          stroke-width: 1;
        }

        .hero-leaf-one {
          width: 85px;
          height: 85px;
          left: 3%;
          top: 18%;
          animation: leafFloat 9s ease-in-out infinite;
        }

        .hero-leaf-two {
          width: 110px;
          height: 110px;
          right: 5%;
          bottom: 16%;
          animation: leafFloat 11s ease-in-out infinite reverse;
        }

        .hero-leaf-three {
          width: 65px;
          height: 65px;
          right: 43%;
          top: 10%;
          animation: leafFloat 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .hero-leaf-four {
          width: 75px;
          height: 75px;
          left: 35%;
          bottom: 10%;
          animation: leafFloat 10s ease-in-out infinite reverse;
        }

        .hero-particle {
          position: absolute;
          z-index: -2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D9B64C;
          box-shadow: 0 0 12px rgba(217,182,76,0.45);
          opacity: 0.45;
          pointer-events: none;
          animation: particleFloat 8s ease-in-out infinite;
        }

        .hero-gold-text {
          background: linear-gradient(
            110deg,
            #9A7022 0%,
            #D6A13B 25%,
            #F1D68A 48%,
            #B8862B 70%,
            #E3BB5D 100%
          );
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: goldShimmer 7s linear infinite;
        }

        .hero-heading-dot {
          color: #D6A13B;
        }

        .hero-orbit {
          animation: orbitSpin 35s linear infinite;
        }

        .hero-orbit-reverse {
          animation: orbitSpin 45s linear infinite reverse;
        }

        @keyframes glowMovement {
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

        @keyframes leafFloat {
          0%, 100% {
            transform: translateY(0) rotate(-12deg);
          }
          50% {
            transform: translateY(-25px) rotate(12deg);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }
          50% {
            transform: translate3d(12px, -30px, 0);
            opacity: 0.85;
          }
        }

        @keyframes goldShimmer {
          to {
            background-position: 250% center;
          }
        }

        @keyframes orbitSpin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 640px) {
          .hero-leaf-one {
            left: -25px;
          }

          .hero-leaf-two {
            right: -20px;
          }

          .hero-glow {
            filter: blur(65px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-glow,
          .hero-leaf,
          .hero-particle,
          .hero-gold-text,
          .hero-orbit,
          .hero-orbit-reverse {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
