
import { useEffect, useMemo, useState } from "react";

import {
  ShoppingCart,
  Star,
  ArrowRight,
  Leaf,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Link, useNavigate } from "react-router-dom";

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

const API_URL =
  "https://farm2feast.onrender.com/api/premium-products";

// ==========================================
// RATING STARS
// ==========================================

function RatingStars({ rating }: { rating: number }) {
  const safeRating = Math.max(
    0,
    Math.min(5, Number(rating) || 0)
  );

  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-px">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-3 w-3 ${
              index < Math.round(safeRating)
                ? "fill-[#d6a53d] text-[#d6a53d]"
                : "text-[#d5d9ce]"
            }`}
          />
        ))}
      </div>

      <span className="text-[10px] font-semibold text-[#bd8b32]">
        {safeRating.toFixed(1)}
      </span>
    </div>
  );
}

// ==========================================
// COMPACT PRODUCT CARD
// ==========================================

function ProductCard({
  product,
}: {
  product: PremiumProduct;
}) {
  const image = product.imageUrl || product.image;

  return (
    <article className="group relative flex h-[360px] w-[210px] flex-col overflow-hidden rounded-2xl border border-[#dce5d3] bg-white shadow-[0_10px_28px_rgba(43,75,48,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(43,75,48,0.2)] sm:w-[230px]">

      {/* ================================== */}
      {/* PRODUCT IMAGE - 70% */}
      {/* ================================== */}

      <div className="relative h-[70%] min-h-0 shrink-0 overflow-hidden bg-[#e9efdf]">

        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Leaf className="h-10 w-10 text-[#829080]" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#183b25]/30 to-transparent" />

        {/* CATEGORY */}

        <span className="absolute right-2 top-2 max-w-[75%] truncate rounded-full border border-white/60 bg-[#f8f5e9]/90 px-2.5 py-1 text-[9px] font-bold text-[#31583a] shadow-sm backdrop-blur-md">
          {product.category}
        </span>

      </div>

      {/* ================================== */}
      {/* PRODUCT INFORMATION - 30% */}
      {/* ================================== */}

      <div className="flex h-[30%] min-h-0 flex-col justify-between px-3 py-2">

        {/* NAME AND RATING */}

        <div className="flex items-center justify-between gap-1.5">

          <h3 className="min-w-0 flex-1 truncate font-display text-sm font-bold leading-tight text-[#24452e] transition-colors group-hover:text-[#9a7027]">
            {product.name}
          </h3>

          <RatingStars rating={product.rating} />

        </div>

        {/* DESCRIPTION */}

        <p className="line-clamp-1 text-[10px] leading-4 text-[#829080]">
          {product.description}
        </p>

        {/* PRICE AND CART */}

        <div className="flex items-center justify-between gap-2 border-t border-[#edf0e7] pt-1.5">

          <div className="flex min-w-0 items-baseline gap-1.5">

            <span className="font-display text-base font-extrabold leading-none text-[#315d3c]">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>

            <span className="truncate text-[9px] font-medium text-[#849080]">
              Premium
            </span>

          </div>

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#315d3c] text-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#244b30]">
            <ShoppingCart className="h-3.5 w-3.5" />
          </span>

        </div>

      </div>

    </article>
  );
}

// ==========================================
// MAIN PRODUCTS SECTION
// ==========================================
const headingVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const headingWordVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};
export default function Products() {

  const [active, setActive] = useState("all");

  const [products, setProducts] = useState<PremiumProduct[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [paused, setPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const navigate = useNavigate();

  // ========================================
  // FETCH PRODUCTS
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
          : Array.isArray(data.content)
            ? data.content
            : Array.isArray(data.products)
              ? data.products
              : Array.isArray(data.data)
                ? data.data
                : [];

        setProducts(productList);

      } catch (err) {

        if (
          err instanceof Error &&
          err.name === "AbortError"
        ) {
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

    void fetchProducts();

    return () => controller.abort();

  }, []);

  // ========================================
  // NORMALIZE CATEGORY NAMES
  // ========================================

  const normalizeCategory = (category: string) =>
    String(category || "").trim().toLowerCase();

  // ========================================
  // GET UNIQUE CATEGORIES
  // ========================================

  const categories = useMemo(() => {

    const categoryMap = new Map<string, string>();

    products.forEach((product) => {

      const original = String(product.category || "").trim();

      const normalized = normalizeCategory(original);

      if (normalized && !categoryMap.has(normalized)) {
        categoryMap.set(normalized, original);
      }

    });

    return [
      { key: "all", label: "All" },
      ...Array.from(categoryMap.entries()).map(
        ([key, label]) => ({
          key,
          label,
        })
      ),
    ];

  }, [products]);

  // ========================================
  // FILTER PRODUCTS
  // ========================================

  const filtered = useMemo(() => {

    if (active === "all") {
      return products;
    }

    return products.filter(
      (product) =>
        normalizeCategory(product.category) === active
    );

  }, [products, active]);

  // ========================================
  // CAROUSEL SETTINGS
  // ========================================

  const total = filtered.length;

  const shouldUseCarousel = total > 3;

  const angle = total > 0 ? 360 / total : 0;

  // Reduced card dimensions

  const cardWidth = 230;
  const cardGap = 25;

  const radius =
    total > 2
      ? Math.max(
          300,
          (cardWidth + cardGap) /
            (2 * Math.sin(Math.PI / total))
        )
      : 0;

  const shouldAnimate =
    shouldUseCarousel && !reduceMotion;

  // ========================================
  // RENDER
  // ========================================

  return (

    <section
      id="products"
      className="hero-products relative isolate overflow-hidden py-20 text-[#24452e] sm:py-28"
    >

      {/* ================================== */}
      {/* BACKGROUND */}
      {/* ================================== */}

      <div className="pointer-events-none absolute inset-0 -z-30 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9]" />

      <div className="products-glow products-glow-one" />
      <div className="products-glow products-glow-two" />
      <div className="products-glow products-glow-three" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.85),transparent_65%)]" />

      {/* BOTANICAL LEAVES */}

      <div className="products-leaf products-leaf-one">
        <Leaf />
      </div>

      <div className="products-leaf products-leaf-two">
        <Leaf />
      </div>

      <div className="products-leaf products-leaf-three">
        <Leaf />
      </div>

      <div className="products-leaf products-leaf-four">
        <Leaf />
      </div>

      {/* FLOATING PARTICLES */}

      {Array.from({ length: 18 }).map((_, index) => (

        <span
          key={index}
          className="products-particle"
          style={{
            left: `${(index * 37 + 11) % 100}%`,
            top: `${(index * 29 + 13) % 100}%`,
            animationDelay: `${(index % 6) * 0.8}s`,
            animationDuration: `${6 + (index % 5)}s`,
          }}
        />

      ))}

      {/* ================================== */}
      {/* MAIN CONTENT */}
      {/* ================================== */}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">

        {/* HEADING */}

        
<motion.div
  initial={reduceMotion ? false : { opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.7 }}
  className="mx-auto mb-10 w-full min-w-0 max-w-3xl text-center sm:mb-14"
>
  <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cbdcbd] bg-white/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#52734f] shadow-sm">
    <Leaf className="h-4 w-4 text-[#bd8b32]" />
    Our Collection
  </span>

      
    <motion.h2
      variants={headingVariants}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.7 }}
      className="w-full whitespace-nowrap text-center font-display text-[clamp(14px,3.5vw,48px)] font-extrabold leading-tight"
    >
      {["Premium", "Makhana,", "Crafted", "with", "Care"].map(
        (word, index) => (
          <motion.span
            key={index}
            variants={headingWordVariants}
            className="mr-[0.22em] inline-block bg-gradient-to-r from-[#527c4d] via-[#a47b32] to-[#527c4d] bg-clip-text text-transparent last:mr-0"
          >
            {word}
          </motion.span>
        )
      )}
    </motion.h2>


  <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#71806e] sm:text-base sm:leading-8">
    From classic roasted to exciting new flavours —
    discover thoughtfully prepared snacks inspired
    by the rich makhana heritage of Mithila.
  </p>
</motion.div>


        {/* ================================== */}
        {/* LOADING */}
        {/* ================================== */}

        {loading && (

          <div className="py-20 text-center">

            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#dce5d3] border-t-[#315d3c]" />

            <p className="mt-4 text-sm text-[#71806e]">
              Loading our premium collection...
            </p>

          </div>

        )}

        {/* ================================== */}
        {/* ERROR */}
        {/* ================================== */}

        {!loading && error && (

          <div className="rounded-3xl border border-red-200 bg-white/80 px-6 py-12 text-center">

            <p className="font-semibold text-red-700">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-full bg-[#315d3c] px-6 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>

          </div>

        )}

        {/* ================================== */}
        {/* PRODUCTS */}
        {/* ================================== */}

        {!loading && !error && (

          <>

            {/* CATEGORY FILTERS */}

            <div className="mb-10 flex flex-wrap justify-center gap-2.5">

              {categories.map((category) => {

                const isActive = active === category.key;

                return (

                  <button
                    key={category.key}
                    type="button"
                    onClick={() => {
                      setActive(category.key);
                      setPaused(false);
                    }}
                    aria-pressed={isActive}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-7 ${
                      isActive
                        ? "border-[#315d3c] bg-[#315d3c] text-white shadow-lg shadow-[#315d3c]/20"
                        : "border-[#d5e0ce] bg-white/75 text-[#587052] hover:border-[#8eaa7d] hover:bg-[#e7efdf]"
                    }`}
                  >
                    {category.label}
                  </button>

                );

              })}

            </div>

            {/* ================================== */}
            {/* PRODUCT DISPLAY */}
            {/* ================================== */}

            {total > 0 ? (

              <>

                {/* ================================== */}
                {/* 1 TO 3 PRODUCTS - NORMAL GRID */}
                {/* ================================== */}

                {!shouldUseCarousel && (

                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto grid max-w-4xl grid-cols-1 justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-3"
                  >

                    {filtered.map((product) => (

                      <ProductCard
                        key={product.id}
                        product={product}
                      />

                    ))}

                  </motion.div>

                )}

                {/* ================================== */}
                {/* MORE THAN 3 - CIRCULAR CAROUSEL */}
                {/* ================================== */}

                {shouldUseCarousel && (

                  <div
                    key={active}
                    className="relative mx-auto mt-4 w-full max-w-6xl"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocusCapture={() => setPaused(true)}
                    onBlurCapture={(event) => {
                      if (
                        !event.currentTarget.contains(
                          event.relatedTarget as Node | null
                        )
                      ) {
                        setPaused(false);
                      }
                    }}
                  >

                    {/* 3D STAGE */}

                    <div className="products-stage relative flex h-[400px] items-center justify-center sm:h-[440px] lg:h-[480px]">

                      {/* CENTER DECORATION */}
    
                      <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-64 sm:w-64">

                        <img
                          src="/videos/symbol.png"
                          alt="Narayan Makhana symbol"
                          className="h-full w-full rounded-full object-cover object-center drop-shadow-[0_8px_18px_rgba(49,93,60,0.18)]"
                        />

                      </div>

                      {/* ROTATING RING */}

                      <div
                        className="products-ring absolute left-1/2 top-1/2"
                        style={{
                          transformStyle: "preserve-3d",
                          transform: "translate(-50%, -50%)",
                          animation: shouldAnimate
                            ? "productsRingRotate 40s linear infinite"
                            : "none",
                          animationPlayState: "running",
                        }}
                      >

                        {filtered.map((product, index) => {

                          const cardAngle = angle * index;

                          return (

                            <div
                              key={product.id}
                              className="products-ring-card absolute left-1/2 top-1/2"
                              style={{
                                transform: `translate(-50%, -50%) rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                                transformStyle: "preserve-3d",
                                backfaceVisibility: "hidden",
                              }}
                            >

                              <ProductCard
                                product={product}
                              />

                            </div>

                          );

                        })}

                      </div>

                    </div>

              

                  </div>

                )}

              </>

            ) : (

              <div className="rounded-3xl border border-[#dce5d3] bg-white/70 px-6 py-16 text-center">

                <Leaf className="mx-auto mb-4 h-10 w-10 text-[#78966c]" />

                <p className="text-lg font-semibold text-[#315d3c]">

                  {products.length === 0
                    ? "Our premium collection is coming soon."
                    : "No products in this category yet."}

                </p>

                <button
                  type="button"
                  onClick={() => setActive("all")}
                  className="mt-4 text-sm font-semibold text-[#9a7027] underline underline-offset-4"
                >
                  View all products
                </button>

              </div>

            )}

            {/* ================================== */}
            {/* CTA BUTTON */}
            {/* ================================== */}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-10 text-center sm:mt-14"
            >
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#315d3c] to-[#47754b] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#315d3c]/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#315d3c]/20 sm:px-9 sm:text-base"
              >
                <Star className="h-4 w-4 fill-[#f0d28c] text-[#f0d28c]" />

                Explore Our Collection

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>


          </>

        )}

      </div>

      {/* ================================== */}
      {/* BACKGROUND ANIMATIONS */}
      {/* ================================== */}

      <style>{`

        .products-stage {
          perspective: 1200px;
          perspective-origin: 50% 50%;
          transform-style: preserve-3d;
          overflow: visible;
        }

        .products-ring {
          width: 0;
          height: 0;
          transform-style: preserve-3d;
        }

        /* UPDATED SMALLER CAROUSEL CARD */

        .products-ring-card {
          width: 210px;
          height: 360px;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        @media (min-width: 640px) {
          .products-ring-card {
            width: 230px;
            height: 360px;
          }
        }

        /* CIRCULAR ROTATION */

        @keyframes productsRingRotate {
          from {
            transform: translate(-50%, -50%) rotateY(0deg);
          }

          to {
            transform: translate(-50%, -50%) rotateY(360deg);
          }
        }

        /* BACKGROUND GLOWS */

        .products-glow {
          position: absolute;
          z-index: -20;
          border-radius: 9999px;
          filter: blur(85px);
          pointer-events: none;
          animation: productsGlowMovement 12s ease-in-out infinite alternate;
        }

        .products-glow-one {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(112, 160, 77, 0.22);
        }

        .products-glow-two {
          width: 500px;
          height: 500px;
          right: -150px;
          top: 10%;
          background: rgba(232, 184, 63, 0.18);
          animation-delay: 2s;
        }

        .products-glow-three {
          width: 350px;
          height: 350px;
          bottom: -150px;
          left: 35%;
          background: rgba(60, 125, 65, 0.15);
          animation-delay: 4s;
        }

        /* BOTANICAL LEAVES */

        .products-leaf {
          position: absolute;
          z-index: -5;
          color: rgba(72, 125, 55, 0.16);
          pointer-events: none;
        }

        .products-leaf svg {
          width: 100%;
          height: 100%;
          stroke-width: 1;
        }

        .products-leaf-one {
          width: 85px;
          height: 85px;
          left: 3%;
          top: 18%;
          animation: productsLeafFloat 9s ease-in-out infinite;
        }

        .products-leaf-two {
          width: 110px;
          height: 110px;
          right: 5%;
          bottom: 16%;
          animation: productsLeafFloat 11s ease-in-out infinite reverse;
        }

        .products-leaf-three {
          width: 65px;
          height: 65px;
          right: 43%;
          top: 10%;
          animation: productsLeafFloat 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .products-leaf-four {
          width: 75px;
          height: 75px;
          left: 35%;
          bottom: 10%;
          animation: productsLeafFloat 10s ease-in-out infinite reverse;
        }

        /* PARTICLES */

        .products-particle {
          position: absolute;
          z-index: -2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D9B64C;
          box-shadow: 0 0 12px rgba(217, 182, 76, 0.45);
          opacity: 0.45;
          pointer-events: none;
          animation: productsParticleFloat 8s ease-in-out infinite;
        }

        /* KEYFRAMES */

        @keyframes productsGlowMovement {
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

        @keyframes productsLeafFloat {
          0%, 100% {
            transform: translateY(0) rotate(-12deg);
          }

          50% {
            transform: translateY(-25px) rotate(12deg);
          }
        }

        @keyframes productsParticleFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }

          50% {
            transform: translate3d(12px, -30px, 0);
            opacity: 0.85;
          }
        }

        /* MOBILE */

        @media (max-width: 640px) {

          .products-glow {
            filter: blur(65px);
          }

          .products-leaf-one {
            left: -25px;
          }

          .products-leaf-two {
            right: -20px;
          }

        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {

          .products-glow,
          .products-leaf,
          .products-particle {
            animation: none !important;
          }

          .products-ring {
            animation: none !important;
          }

        }

      `}</style>

    </section>

  );

}
