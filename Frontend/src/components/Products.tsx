
import { useEffect, useRef, useState } from "react";

import {
  ShoppingCart,
  Star,
  ArrowRight,
  Leaf,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  useInView,
} from "framer-motion";

// ==========================================
// PRODUCT TYPE
// ==========================================

interface PremiumProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  category: string;
  imageUrl?: string;
  image?: string;
}

const API_URL = "https://farm2feast.onrender.com/api/premium-products";

// ==========================================
// DROP ANIMATION
// ==========================================

const dropVariants = {
  hidden: {
    opacity: 0,
    y: -220,
    rotate: 10,
    scale: 0.82,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 110,
      damping: 11,
      mass: 0.9,
    },
  },
};

const reducedDropVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.28,
      delayChildren: 0.15,
    },
  },
};

// ==========================================
// RATING STARS
// ==========================================

function RatingStars({ rating }: { rating: number }) {
  const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));
  const roundedRating = Math.round(safeRating * 2) / 2;

  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 !== 0;

  return (
    <div
      className="flex items-center gap-1.5 text-xs"
      aria-label={`${safeRating.toFixed(1)} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const isFull = index < fullStars;
          const isHalf = index === fullStars && hasHalfStar;

          return (
            <span key={index} className="relative inline-flex">
              {/* Empty star */}
              <Star
                className="h-4 w-4 text-[#d5d9ce]"
                strokeWidth={1.8}
              />

              {/* Full or half star */}
              {(isFull || isHalf) && (
                <Star
                  className="absolute inset-0 h-4 w-4 fill-[#d6a53d] text-[#d6a53d]"
                  strokeWidth={1.8}
                  style={
                    isHalf
                      ? { clipPath: "inset(0 50% 0 0)" }
                      : undefined
                  }
                />
              )}
            </span>
          );
        })}
      </div>

      <span className="font-semibold text-[#bd8b32]">
        {safeRating.toFixed(1)}
      </span>
    </div>
  );
}

// ==========================================
// PRODUCT CARD
// ==========================================

function ProductCard({
  product,
  reduceMotion,
}: {
  product: PremiumProduct;
  reduceMotion: boolean;
}) {
  const image = product.imageUrl || product.image;

  return (
    <motion.article
      variants={reduceMotion ? reducedDropVariants : dropVariants}
      whileHover={
        reduceMotion
          ? {}
          : {
              y: -8,
              rotate: 0,
              transition: { duration: 0.25 },
            }
      }
      className="group relative overflow-hidden rounded-[28px] border border-[#dce5d3] bg-white shadow-[0_12px_35px_rgba(43,75,48,0.08)] transition-shadow duration-500 hover:shadow-[0_22px_50px_rgba(43,75,48,0.15)]"
    >
      {/* PRODUCT IMAGE */}

      <div className="relative aspect-[4/3] overflow-hidden bg-[#e9efdf]">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#829080]">
            <Leaf className="h-12 w-12" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#183b25]/35 via-transparent to-transparent opacity-70" />

        {/* CATEGORY */}

        <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-[#f8f5e9]/90 px-3.5 py-1.5 text-xs font-semibold text-[#31583a] shadow-sm backdrop-blur-md">
          {product.category}
        </span>

        {/* QUICK ADD */}

        <button
          type="button"
          aria-label={`Quick add ${product.name}`}
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#315d3c] text-white opacity-0 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#244b30] group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          <ShoppingCart className="h-5 w-5" />
        </button>
      </div>

      {/* PRODUCT DETAILS */}

      <div className="p-5 sm:p-6">
        {/* ACTUAL PRODUCT RATING */}

        <div className="mb-3">
          <RatingStars rating={product.rating} />
        </div>

        {/* PRODUCT NAME */}

        <h3 className="font-display text-lg font-bold leading-snug text-[#24452e] transition-colors duration-300 group-hover:text-[#9a7027] sm:text-xl">
          {product.name}
        </h3>

        {/* DESCRIPTION */}

        <p className="mt-3 min-h-[48px] line-clamp-2 text-sm leading-6 text-[#829080]">
          {product.description}
        </p>

        {/* PRICE + ADD BUTTON */}

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#edf0e7] pt-4">
          <div>
            <p className="mb-1 text-xs font-medium text-[#849080]">
              Premium Collection
            </p>

            <span className="font-display text-2xl font-extrabold text-[#315d3c]">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#315d3c] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#315d3c]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#244b30] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b32] focus-visible:ring-offset-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN PRODUCTS SECTION
// ==========================================

export default function Products() {
  const [active, setActive] = useState("All");

  const [products, setProducts] = useState<PremiumProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reduceMotion = useReducedMotion();

  const gridRef = useRef<HTMLDivElement>(null);

  const gridInView = useInView(gridRef, {
    once: true,
    amount: 0.08,
  });

  // ========================================
  // FETCH PREMIUM PRODUCTS FROM BACKEND
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load premium products.");
        }

        const data = await response.json();

        const productList = Array.isArray(data)
          ? data
          : data.content ?? [];

        setProducts(productList);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  // ========================================
  // DYNAMIC CATEGORIES
  // ========================================

  const categories = [
    "All",
    ...Array.from(
      new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      )
    ),
  ];

  // ========================================
  // FILTER PRODUCTS
  // ========================================

  const filtered =
    active === "All"
      ? products
      : products.filter(
          (product) => product.category === active
        );

  return (
    <section
      id="products"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#f7f5e9] via-[#eef3e7] to-[#f8f5e9] py-20 text-[#24452e] sm:py-28"
    >
      {/* DECORATIVE BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#c9dcb9]/40 blur-[110px]" />

        <div className="absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-[#ead8a9]/30 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#315d3c 0.8px, transparent 0.8px)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* HEADING */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cbdcbd] bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#52734f] shadow-sm">
            <Leaf className="h-4 w-4 text-[#bd8b32]" />
            Our Collection
          </span>

          <h2 className="font-display text-3xl font-extrabold leading-tight text-[#24452e] sm:text-4xl lg:text-5xl">
            Premium Makhana,

            <span className="block bg-gradient-to-r from-[#527c4d] via-[#a47b32] to-[#527c4d] bg-clip-text text-transparent">
              Crafted with Care
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#71806e] sm:text-base sm:leading-8">
            From classic roasted to exciting new flavours —
            discover thoughtfully prepared snacks inspired
            by the rich makhana heritage of Mithila.
          </p>
        </motion.div>

        {/* LOADING */}

        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#dce5d3] border-t-[#315d3c]" />
            <p className="mt-4 text-sm text-[#71806e]">
              Loading our premium collection...
            </p>
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-white/80 px-6 py-12 text-center">
            <p className="font-semibold text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-full bg-[#315d3c] px-6 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* CATEGORY FILTERS */}

            <div className="mb-10 flex flex-wrap justify-center gap-2.5 sm:mb-12">
              {categories.map((category) => {
                const isActive = active === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-7 ${
                      isActive
                        ? "border-[#315d3c] bg-[#315d3c] text-white shadow-lg shadow-[#315d3c]/20"
                        : "border-[#d5e0ce] bg-white/75 text-[#587052] hover:border-[#8eaa7d] hover:bg-[#e7efdf]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* PRODUCT COUNT */}

            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-medium text-[#71806e]">
                Showing{" "}
                <span className="font-bold text-[#315d3c]">
                  {filtered.length}
                </span>{" "}
                products
              </p>

              <span className="hidden items-center gap-1.5 text-xs font-semibold text-[#8b773f] sm:inline-flex">
                <Leaf className="h-3.5 w-3.5 text-[#bd8b32]" />
                Made with care
              </span>
            </div>

            {/* PRODUCTS GRID */}

            {filtered.length > 0 ? (
              <motion.div
                key={active}
                ref={gridRef}
                variants={gridVariants}
                initial="hidden"
                animate={
                  gridInView || reduceMotion
                    ? "visible"
                    : "hidden"
                }
                className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
              >
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    reduceMotion={!!reduceMotion}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="rounded-3xl border border-[#dce5d3] bg-white/70 px-6 py-16 text-center">
                <p className="text-lg font-semibold text-[#315d3c]">
                  {products.length === 0
                    ? "Our premium collection is coming soon."
                    : "No products in this category yet."}
                </p>

                <button
                  type="button"
                  onClick={() => setActive("All")}
                  className="mt-4 text-sm font-semibold text-[#9a7027] underline underline-offset-4"
                >
                  View all products
                </button>
              </div>
            )}

            {/* CTA */}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-14 text-center sm:mt-16"
            >
              <a
                href="#b2b"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#315d3c] to-[#47754b] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#315d3c]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#315d3c]/20 sm:px-9 sm:text-base"
              >
                <Star className="h-4 w-4 fill-[#f0d28c] text-[#f0d28c]" />

                Explore Our Collection

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
