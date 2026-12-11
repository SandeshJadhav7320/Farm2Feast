
import { useState, useEffect, useCallback } from "react";

import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Leaf,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

// Feedback data received from backend
interface FeedbackResponse {
  id: number;
  userName: string;
  productName: string;
  message: string;
  rating: number;
  createdAt: string;
  showToUsers: boolean;
}

// Data format used by the existing testimonial UI
interface Testimonial {
  id: number;
  name: string;
  location: string;
  product: string;
  text: string;
  rating: number;
}

const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://farm2feast.onrender.com";

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 65,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const reduceMotion = useReducedMotion();

  // Fetch feedback approved by admin
  useEffect(() => {
    const controller = new AbortController();

    const fetchTestimonials = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/feedback/published`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch feedback. Status: ${response.status}`
          );
        }

        const data: FeedbackResponse[] = await response.json();

        const approvedReviews: Testimonial[] = data
          .filter((item) => item.showToUsers === true)
          .map((item) => ({
            id: item.id,
            name: item.userName,
            location: "Customer Review",
            product: item.productName,
            text: item.message,
            rating: Number(item.rating) || 0,
          }));

        setTestimonials(approvedReviews);
      } catch (error) {
        if (
          error instanceof Error &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error("Error fetching customer feedback:", error);
        setTestimonials([]);
      }
    };

    void fetchTestimonials();

    return () => {
      controller.abort();
    };
  }, []);

  const total = testimonials.length;

  const next = useCallback(() => {
    if (total === 0) return;

    setCurrent((previous) => (previous + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    if (total === 0) return;

    setCurrent((previous) => (previous - 1 + total) % total);
  }, [total]);

  // Automatic carousel
  useEffect(() => {
    if (total <= 1 || paused || reduceMotion) return;

    const timer = window.setInterval(next, 5000);

    return () => window.clearInterval(timer);
  }, [next, total, paused, reduceMotion]);

  // Reset current slide if testimonials change
  useEffect(() => {
    if (current >= total && total > 0) {
      setCurrent(0);
    }
  }, [current, total]);

  const activeTestimonial =
    total > 0 ? testimonials[current] : null;

  const rating = Math.round(
    Math.max(
      0,
      Math.min(5, Number(activeTestimonial?.rating) || 0)
    )
  );

  return (
    <section
      id="testimonials"
      className="hero-testimonials relative isolate overflow-hidden py-20 text-[#24452e] sm:py-28"
    >
      {/* SAME BASE GRADIENT AS HERO AND PRODUCTS */}

      <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9]" />

      {/* ANIMATED GREEN AND GOLD GLOWS */}

      <div className="testimonials-glow testimonials-glow-one" />
      <div className="testimonials-glow testimonials-glow-two" />
      <div className="testimonials-glow testimonials-glow-three" />

      {/* SOFT WHITE RADIAL LIGHT */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.85),transparent_65%)]" />

      {/* BOTANICAL LEAVES */}

      <div className="testimonials-leaf testimonials-leaf-one">
        <Leaf />
      </div>

      <div className="testimonials-leaf testimonials-leaf-two">
        <Leaf />
      </div>

      <div className="testimonials-leaf testimonials-leaf-three">
        <Leaf />
      </div>

      <div className="testimonials-leaf testimonials-leaf-four">
        <Leaf />
      </div>

      {/* FLOATING GOLDEN PARTICLES */}

      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="testimonials-particle"
          style={{
            left: `${(index * 37 + 11) % 100}%`,
            top: `${(index * 29 + 13) % 100}%`,
            animationDelay: `${(index % 6) * 0.8}s`,
            animationDuration: `${6 + (index % 5)}s`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6">

        {/* SECTION HEADING */}

        <motion.div
          variants={headingVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          className="mb-12 text-center sm:mb-14"
        >
          <motion.span
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.8 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 120,
            }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cbdcbd] bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#52734f] shadow-sm"
          >
            <MessageCircle className="h-4 w-4 text-[#bd8b32]" />
            Customer Love
          </motion.span>

          <h2 className="font-display text-3xl font-extrabold text-[#24452e] sm:text-4xl lg:text-5xl">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#71806e] sm:text-base">
            Real experiences and kind words from people who enjoy the
            goodness of Narayan Makhana.
          </p>
        </motion.div>

        {/* TESTIMONIAL CONTENT */}

        {activeTestimonial ? (
          <motion.div
            variants={cardVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setPaused(false);
              }
            }}
          >
            {/* TESTIMONIAL CARD */}

            <motion.div
              whileHover={
                reduceMotion
                  ? {}
                  : {
                      y: -5,
                      transition: {
                        duration: 0.3,
                      },
                    }
              }
              className="group relative overflow-hidden rounded-[32px] border border-[#dce5d3] bg-white/85 p-6 shadow-[0_20px_60px_rgba(43,75,48,0.10)] backdrop-blur-md transition-all duration-500 hover:border-[#b7cda9] hover:shadow-[0_28px_70px_rgba(43,75,48,0.17)] sm:p-10 lg:p-12"
            >
              {/* HOVER GLOW */}

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b8d0a7]/25 opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-100" />

              {/* DECORATIVE QUOTE */}

              <Quote className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-[#dce8d3] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:text-[#c7d8bb] sm:right-10 sm:top-8 sm:h-24 sm:w-24" />

              <div className="relative z-10">

                {/* ANIMATED STARS */}

                <div className="mb-7 flex items-center gap-1.5 text-[#bd8b32]">
                  {Array.from({ length: rating }).map((_, index) => (
                    <motion.div
                      key={`${current}-${index}`}
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              scale: 0.4,
                              rotate: -30,
                            }
                      }
                      animate={{
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                      }}
                      transition={{
                        delay: reduceMotion ? 0 : index * 0.09,
                        type: "spring",
                        stiffness: 250,
                        damping: 12,
                      }}
                    >
                      <Star className="h-5 w-5 fill-current" />
                    </motion.div>
                  ))}

                  <span className="ml-2 text-xs font-semibold text-[#849080]">
                    {activeTestimonial.rating}/5
                  </span>
                </div>

                {/* REVIEW TRANSITION */}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial.id}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 25,
                            filter: "blur(4px)",
                          }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    exit={
                      reduceMotion
                        ? {}
                        : {
                            opacity: 0,
                            y: -20,
                            filter: "blur(4px)",
                          }
                    }
                    transition={{
                      duration: 0.45,
                      ease: "easeInOut",
                    }}
                  >
                    {/* REVIEW TEXT */}

                    <p className="mb-9 max-w-3xl font-display text-lg font-medium leading-8 text-[#35513a] sm:text-xl sm:leading-9 lg:text-2xl">
                      “{activeTestimonial.text}”
                    </p>

                    {/* CUSTOMER DETAILS */}

                    <div className="flex flex-wrap items-center gap-4 border-t border-[#e6ecdf] pt-6">

                      {/* AVATAR */}

                      <motion.div
                        initial={
                          reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                scale: 0.5,
                              }
                        }
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 180,
                          damping: 12,
                          delay: 0.1,
                        }}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6e9b65] to-[#315d3c] font-display text-xl font-bold text-white shadow-lg shadow-[#315d3c]/15"
                      >
                        {activeTestimonial.name.charAt(0).toUpperCase()}
                      </motion.div>

                      <div className="min-w-0">
                        <p className="font-bold text-[#294b32] transition-colors duration-300 group-hover:text-[#527c4d]">
                          {activeTestimonial.name}
                        </p>

                        <p className="text-sm text-[#849080]">
                          {activeTestimonial.location}
                        </p>
                      </div>

                      <div className="ml-auto hidden max-w-[45%] text-right sm:block">
                        <p className="text-xs font-medium text-[#9aa293]">
                          Purchased
                        </p>

                        <p className="mt-1 truncate text-sm font-semibold text-[#52734f]">
                          {activeTestimonial.product}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* NAVIGATION BUTTONS */}

            {total > 1 && (
              <>
                <motion.button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          scale: 1.13,
                          x: -3,
                        }
                  }
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.9 }
                  }
                  className="absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d5e0ce] bg-white text-[#315d3c] shadow-lg transition-all duration-300 hover:bg-[#315d3c] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b32] sm:-left-5 sm:h-12 sm:w-12 lg:-left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          scale: 1.13,
                          x: 3,
                        }
                  }
                  whileTap={
                    reduceMotion
                      ? {}
                      : { scale: 0.9 }
                  }
                  className="absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d5e0ce] bg-white text-[#315d3c] shadow-lg transition-all duration-300 hover:bg-[#315d3c] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b32] sm:-right-5 sm:h-12 sm:w-12 lg:-right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>
              </>
            )}

            {/* PAGINATION DOTS */}

            {total > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2.5">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.id}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={index === current ? "true" : undefined}
                    className="flex h-5 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b32] focus-visible:ring-offset-2"
                  >
                    <motion.span
                      animate={{
                        width: index === current ? 36 : 10,
                        backgroundColor:
                          index === current ? "#315d3c" : "#b9c9ae",
                      }}
                      whileHover={
                        reduceMotion
                          ? {}
                          : { scale: 1.2 }
                      }
                      transition={{
                        duration: 0.35,
                        ease: "easeInOut",
                      }}
                      className="block h-2.5 rounded-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            className="rounded-[30px] border border-[#dce5d3] bg-white/75 px-6 py-14 text-center shadow-sm"
          >
            <MessageCircle className="mx-auto mb-4 h-10 w-10 text-[#78966c]" />

            <h3 className="font-display text-xl font-bold text-[#315d3c]">
              Customer stories coming soon
            </h3>

            <p className="mt-2 text-sm text-[#849080]">
              We look forward to sharing customer experiences here.
            </p>
          </motion.div>
        )}
      </div>

      {/* BACKGROUND ANIMATIONS */}

      <style>{`
        .testimonials-glow {
          position: absolute;
          z-index: -20;
          border-radius: 9999px;
          filter: blur(85px);
          pointer-events: none;
          animation: testimonialsGlowMovement 12s ease-in-out infinite alternate;
        }

        .testimonials-glow-one {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(112, 160, 77, 0.22);
        }

        .testimonials-glow-two {
          width: 500px;
          height: 500px;
          right: -150px;
          top: 10%;
          background: rgba(232, 184, 63, 0.18);
          animation-delay: 2s;
        }

        .testimonials-glow-three {
          width: 350px;
          height: 350px;
          bottom: -150px;
          left: 35%;
          background: rgba(60, 125, 65, 0.15);
          animation-delay: 4s;
        }

        .testimonials-leaf {
          position: absolute;
          z-index: -5;
          color: rgba(72, 125, 55, 0.16);
          pointer-events: none;
        }

        .testimonials-leaf svg {
          width: 100%;
          height: 100%;
          stroke-width: 1;
        }

        .testimonials-leaf-one {
          width: 85px;
          height: 85px;
          left: 3%;
          top: 18%;
          animation: testimonialsLeafFloat 9s ease-in-out infinite;
        }

        .testimonials-leaf-two {
          width: 110px;
          height: 110px;
          right: 5%;
          bottom: 16%;
          animation: testimonialsLeafFloat 11s ease-in-out infinite reverse;
        }

        .testimonials-leaf-three {
          width: 65px;
          height: 65px;
          right: 43%;
          top: 10%;
          animation: testimonialsLeafFloat 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .testimonials-leaf-four {
          width: 75px;
          height: 75px;
          left: 35%;
          bottom: 10%;
          animation: testimonialsLeafFloat 10s ease-in-out infinite reverse;
        }

        .testimonials-particle {
          position: absolute;
          z-index: -2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D9B64C;
          box-shadow: 0 0 12px rgba(217, 182, 76, 0.45);
          opacity: 0.45;
          pointer-events: none;
          animation: testimonialsParticleFloat 8s ease-in-out infinite;
        }

        @keyframes testimonialsGlowMovement {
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

        @keyframes testimonialsLeafFloat {
          0%, 100% {
            transform: translateY(0) rotate(-12deg);
          }

          50% {
            transform: translateY(-25px) rotate(12deg);
          }
        }

        @keyframes testimonialsParticleFloat {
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
          .testimonials-leaf-one {
            left: -25px;
          }

          .testimonials-leaf-two {
            right: -20px;
          }

          .testimonials-glow {
            filter: blur(65px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonials-glow,
          .testimonials-leaf,
          .testimonials-particle {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
