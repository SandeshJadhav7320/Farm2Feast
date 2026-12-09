
import { useState, useEffect, useCallback } from "react";

import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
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

  const rating = Math.max(
    0,
    Math.min(5, Number(activeTestimonial?.rating) || 0)
  );

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#edf2e6] via-[#f8f5e9] to-[#eaf1e3] py-20 sm:py-28"
    >
      {/* Animated background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 40, -20, 0],
                  y: [0, -25, 20, 0],
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-36 top-0 h-96 w-96 rounded-full bg-[#bfd4b0]/35 blur-[110px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -35, 20, 0],
                  y: [0, 25, -20, 0],
                  scale: [1, 0.95, 1.1, 1],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-36 bottom-0 h-96 w-96 rounded-full bg-[#ead7a9]/35 blur-[110px]"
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

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6">

        {/* Section heading */}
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

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#788475] sm:text-base">
            Real experiences and kind words from people who enjoy the
            goodness of Narayan Makhana.
          </p>
        </motion.div>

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
            {/* Testimonial card */}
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
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b8d0a7]/25 opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-100" />

              {/* Decorative quote */}
              <Quote className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-[#dce8d3] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:text-[#c7d8bb] sm:right-10 sm:top-8 sm:h-24 sm:w-24" />

              <div className="relative z-10">

                {/* Animated stars */}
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

                {/* Review transition */}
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
                    {/* Review text */}
                    <p className="mb-9 max-w-3xl font-display text-lg font-medium leading-8 text-[#35513a] sm:text-xl sm:leading-9 lg:text-2xl">
                      “{activeTestimonial.text}”
                    </p>

                    {/* Customer details */}
                    <div className="flex flex-wrap items-center gap-4 border-t border-[#e6ecdf] pt-6">

                      {/* Avatar */}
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

            {/* Navigation buttons */}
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

            {/* Pagination dots */}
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
    </section>
  );
}
