
import React, { useEffect, useState } from "react";
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Leaf,
  Sparkles,
  ShieldCheck,
  PackageCheck,
  Heart,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

interface CartItem {
  cartItemId: number;
  productId: number;
  productName: string;
  description: string;
  price: number;
  imageUrl: string;
  quantity: number;
  totalPrice: number;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.94,
    rotateX: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 90,
      damping: 14,
    },
  },
  exit: {
    opacity: 0,
    x: -45,
    scale: 0.92,
    transition: { duration: 0.25 },
  },
};

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        setError("");

        const token = sessionStorage.getItem("token");

        if (!token) {
          navigate("/signin");
          return;
        }

        const response = await fetch(
          "https://farm2feast.onrender.com/api/cart",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401) {
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("user");
          navigate("/signin");
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Failed to fetch cart. Status: ${response.status}`
          );
        }

        const data: CartItem[] = await response.json();
        setCartItems(data);
      } catch (err) {
        console.error("Cart fetch error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load your cart."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [navigate]);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.totalPrice,
    0
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const checkoutItems = cartItems.map((item) => ({
      productId: item.productId,
      productName: item.productName,
      unitPrice: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl,
    }));

    sessionStorage.setItem(
      "checkoutItems",
      JSON.stringify(checkoutItems)
    );

    navigate("/checkout");
  };

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <main className="cart-page relative min-h-screen w-full overflow-hidden px-4 py-10 text-[#183c29] sm:px-6 lg:px-8 lg:py-14">

      {/* Animated background */}
      <div className="cart-pattern pointer-events-none absolute inset-0" />

      <motion.div
        className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#b9dfad]/50 blur-[100px]"
        animate={
          shouldReduceMotion
            ? {}
            : { x: [0, -35, 0], y: [0, 30, 0], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute -left-40 top-[35%] h-[450px] w-[450px] rounded-full bg-[#f5dca8]/40 blur-[110px]"
        animate={
          shouldReduceMotion
            ? {}
            : { x: [0, 40, 0], y: [0, -30, 0] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute bottom-0 right-[25%] h-80 w-80 rounded-full bg-[#d0e8bd]/50 blur-[100px]"
        animate={shouldReduceMotion ? {} : { scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Decorative floating elements */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute left-[8%] top-[24%] text-[#78a76b]/30"
            animate={{ y: [0, -18, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <Leaf size={32} />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute right-[8%] top-[55%] text-[#d6ad59]/40"
            animate={{ y: [0, 20, 0], rotate: [0, -18, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
          >
            <Sparkles size={28} />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute bottom-[12%] left-[45%] text-[#78a76b]/25"
            animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            <Leaf size={24} />
          </motion.div>
        </>
      )}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <Link
            to="/shop"
            className="group mb-7 inline-flex items-center gap-2 rounded-full border border-[#c9dfbf] bg-white/80 px-5 py-2.5 text-sm font-bold text-[#47794b] shadow-sm backdrop-blur transition-all duration-300 hover:-translate-x-1 hover:border-[#83ae76] hover:bg-white hover:shadow-md"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            Continue Shopping
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-6">

            <div>
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c8dfbc] bg-[#e7f3df] px-4 py-2"
              >
                <Leaf size={15} className="text-[#5d9857]" />
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#527d4c]">
                  Your Shopping Bag
                </span>
              </motion.div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#193d2a] sm:text-5xl lg:text-6xl">
                Your favourite
                <span className="block text-[#70a85f] sm:inline">
                  {" "}products.
                </span>
              </h1>

              {!loading && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-3 text-sm font-medium text-[#78907a]"
                >
                  {cartCount} {cartCount === 1 ? "item" : "items"} waiting for you
                </motion.p>
              )}
            </div>

            {/* Animated shopping bag */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 10 }}
              whileHover={shouldReduceMotion ? {} : { rotate: 8, scale: 1.06 }}
              className="relative hidden sm:block"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-[#c9dfbf] bg-white/80 text-[#65985c] shadow-xl shadow-[#8cae7d]/20 backdrop-blur">
                <ShoppingBag size={40} strokeWidth={1.5} />
              </div>

              <motion.span
                key={cartCount}
                initial={shouldReduceMotion ? false : { scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#e5b84e] text-xs font-extrabold text-[#28432a] shadow-lg"
              >
                {cartCount}
              </motion.span>
            </motion.div>
          </div>
        </motion.div>

        {/* LOADING */}
        {loading && (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-5">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="flex animate-pulse gap-5 rounded-[2rem] border border-[#dce9d5] bg-white/80 p-5 shadow-sm"
                >
                  <div className="h-28 w-28 shrink-0 rounded-2xl bg-[#e5efdf]" />
                  <div className="flex-1 space-y-4 py-2">
                    <div className="h-5 w-1/2 rounded-full bg-[#e5efdf]" />
                    <div className="h-4 w-3/4 rounded-full bg-[#e5efdf]" />
                    <div className="h-5 w-1/4 rounded-full bg-[#e5efdf]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-72 animate-pulse rounded-[2rem] bg-white/80" />
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[2rem] border border-red-200 bg-white/90 p-10 text-center shadow-xl"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <ShoppingBag size={30} />
            </div>

            <h2 className="text-2xl font-bold text-red-600">
              Unable to load cart
            </h2>

            <p className="mt-3 text-sm text-gray-500">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-[#5d9655] px-7 py-3 font-bold text-white transition hover:bg-[#477e43]"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* EMPTY CART */}
        {!loading && !error && cartItems.length === 0 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-[#d7e7ce] bg-white/80 px-6 py-20 text-center shadow-xl shadow-[#789b6b]/10 backdrop-blur"
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#d9ebd0] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#f7e9c8] blur-3xl" />

            <div className="relative">
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, -12, 0], rotate: [0, 4, -4, 0] }
                }
                transition={{ duration: 4, repeat: Infinity }}
                className="mx-auto mb-7 flex h-28 w-28 items-center justify-center rounded-[2.5rem] border border-[#cce0c1] bg-[#eaf4e5] text-[#65985c] shadow-inner"
              >
                <ShoppingBag size={48} strokeWidth={1.3} />
              </motion.div>

              <div className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#c59a3e]">
                <Sparkles size={15} />
                A little something is missing
              </div>

              <h2 className="font-display text-3xl font-extrabold text-[#193d2a] sm:text-4xl">
                Your cart is feeling lonely!
              </h2>

              <p className="mx-auto mt-4 max-w-md leading-relaxed text-[#78907a]">
                You haven't added any products yet. Explore our collection and find your favourite snacks.
              </p>

              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#65985c] px-8 py-4 font-bold text-white shadow-lg shadow-[#65985c]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#4e8148] hover:shadow-xl"
              >
                Start Shopping
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        )}

        {/* CART CONTENT */}
        {!loading && !error && cartItems.length > 0 && (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_370px]">

            {/* CART ITEMS */}
            <div className="space-y-5">

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between px-1"
              >
                <h2 className="text-lg font-extrabold text-[#234b32]">
                  Cart Items
                </h2>

                <span className="rounded-full border border-[#d2e5c9] bg-[#eaf4e5] px-3 py-1 text-xs font-extrabold text-[#58834e]">
                  {cartItems.length} Products
                </span>
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-5"
              >
                <AnimatePresence mode="popLayout">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.cartItemId}
                      layout
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { y: -5, scale: 1.005 }
                      }
                      className="cart-item group relative overflow-hidden rounded-[2rem] border border-[#dce9d5] bg-white/90 p-4 shadow-lg shadow-[#759b69]/10 backdrop-blur-sm transition-shadow duration-300 hover:border-[#a9c99b] hover:shadow-xl hover:shadow-[#759b69]/15 sm:p-5"
                    >
                      {/* Top accent */}
                      <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-[#70a85f] to-[#e6b64c] transition-all duration-500 group-hover:w-full" />

                      <div className="flex flex-col gap-5 sm:flex-row">

                        {/* Product Image */}
                        <motion.div
                          whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
                          className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl border border-[#e0eadb] bg-[#edf4e9] sm:h-32 sm:w-32"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.productName}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#24452b]/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        </motion.div>

                        {/* Product Details */}
                        <div className="min-w-0 flex-1">

                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="mb-1 inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#70a85f]">
                                Farm2Feast Selection
                              </span>

                              <h3 className="font-display text-lg font-extrabold text-[#23452e] transition-colors group-hover:text-[#679b58] sm:text-xl">
                                {item.productName}
                              </h3>

                              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#829181]">
                                {item.description}
                              </p>
                            </div>

                            <button
                              type="button"
                              className="shrink-0 rounded-xl border border-red-100 bg-red-50 p-2.5 text-red-400 transition-all duration-300 hover:rotate-6 hover:bg-red-100 hover:text-red-600"
                              aria-label={`Remove ${item.productName}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>

                          {/* Price and Quantity */}
                          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">

                            <div>
                              <p className="text-xs font-semibold text-[#9aaa96]">
                                Unit Price
                              </p>
                              <p className="mt-1 text-lg font-extrabold text-[#36543b]">
                                {formatPrice(item.price)}
                              </p>
                            </div>

                            {/* Quantity */}
                            <div>
                              <p className="mb-2 text-center text-xs font-semibold text-[#9aaa96]">
                                Quantity
                              </p>

                              <div className="flex items-center gap-3 rounded-full border border-[#d8e7d0] bg-[#f4f8f1] px-2 py-1.5">
                                <button
                                  type="button"
                                  className="rounded-full p-1.5 text-[#65985c] transition hover:bg-[#e2efdb] hover:text-[#315d35]"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus size={15} />
                                </button>

                                <span className="min-w-5 text-center text-sm font-extrabold text-[#315238]">
                                  {item.quantity}
                                </span>

                                <button
                                  type="button"
                                  className="rounded-full p-1.5 text-[#65985c] transition hover:bg-[#e2efdb] hover:text-[#315d35]"
                                  aria-label="Increase quantity"
                                >
                                  <Plus size={15} />
                                </button>
                              </div>
                            </div>

                            {/* Item Total */}
                            <div className="text-right">
                              <p className="text-xs font-semibold text-[#9aaa96]">
                                Item Total
                              </p>
                              <motion.p
                                key={item.totalPrice}
                                initial={shouldReduceMotion ? false : { scale: 1.15 }}
                                animate={{ scale: 1 }}
                                className="mt-1 text-xl font-extrabold text-[#c39432]"
                              >
                                {formatPrice(item.totalPrice)}
                              </motion.p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Bottom shopping link */}
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-[#65985c] transition-colors hover:text-[#c39432]"
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Add more delicious snacks
              </Link>
            </div>

            {/* ORDER SUMMARY */}
            <motion.aside
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: 55, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.25,
                type: "spring",
                stiffness: 75,
              }}
              className="summary-card relative overflow-hidden rounded-[2rem] border border-[#d4e5ca] bg-white/90 p-6 shadow-2xl shadow-[#759b69]/15 backdrop-blur-sm lg:sticky lg:top-8"
            >
              {/* Summary decoration */}
              <motion.div
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#d9ebd0] blur-3xl"
                animate={shouldReduceMotion ? {} : { scale: [1, 1.2, 1] }}
                transition={{ duration: 7, repeat: Infinity }}
              />

              <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-[#f7e9c8] blur-3xl" />

              <div className="relative">

                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5e7cd] bg-[#eaf4e5] text-[#65985c]">
                    <ShoppingBag size={21} />
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-[#23452e]">
                      Order Summary
                    </h2>
                    <p className="text-xs font-medium text-[#92a18e]">
                      Your order at a glance
                    </p>
                  </div>
                </div>

                {/* Trust mini banner */}
                <div className="mb-6 flex items-center gap-3 rounded-2xl border border-[#dcebd5] bg-[#f3f8ef] p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#65985c] shadow-sm">
                    <PackageCheck size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#416a42]">
                      Freshness in every bite
                    </p>
                    <p className="text-[11px] text-[#829781]">
                      Carefully selected for you
                    </p>
                  </div>
                  <Heart size={17} className="ml-auto text-[#d7a34a]" />
                </div>

                {/* Items and subtotal */}
                <div className="space-y-5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-[#829181]">
                      Total Items
                    </span>
                    <span className="font-extrabold text-[#36543b]">
                      {cartCount}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-[#829181]">
                      Subtotal
                    </span>
                    <span className="font-extrabold text-[#36543b]">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="font-medium text-[#829181]">
                      Shipping
                    </span>
                    <span className="text-right font-bold text-[#65985c]">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                <div className="my-6 border-t border-dashed border-[#d4e5ca]" />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-extrabold text-[#23452e]">
                      Total Amount
                    </p>
                    <p className="mt-1 text-xs text-[#9aaa96]">
                      Before shipping and taxes
                    </p>
                  </div>

                  <motion.span
                    key={cartTotal}
                    initial={shouldReduceMotion ? false : { scale: 1.12 }}
                    animate={{ scale: 1 }}
                    className="font-display text-3xl font-extrabold text-[#c39432]"
                  >
                    {formatPrice(cartTotal)}
                  </motion.span>
                </div>

                {/* Checkout */}
                <motion.button
                  type="button"
                  onClick={handleCheckout}
                  disabled={cartItems.length === 0}
                  whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.015 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                  className="checkout-button group relative mt-8 flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#65985c] to-[#477e48] py-4 font-extrabold text-white shadow-lg shadow-[#65985c]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#65985c]/30 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="relative z-10">
                    Proceed to Checkout
                  </span>

                  <ArrowRight
                    size={19}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>

                {/* Secure checkout */}
                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#dcebd5] bg-[#f4f8f1] px-3 py-3">
                  <ShieldCheck size={18} className="text-[#65985c]" />
                  <span className="text-xs font-bold text-[#789078]">
                    Secure checkout experience
                  </span>
                </div>

                <p className="mt-4 text-center text-xs leading-relaxed text-[#9aaa96]">
                  Taxes and shipping calculated at checkout.
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </div>

      {/* Additional animations and styling */}
      <style>{`
        .cart-page {
          isolation: isolate;
          background:
            linear-gradient(135deg, #f8fbf3 0%, #f0f7e9 45%, #fffaf0 100%);
        }

        .cart-pattern {
          opacity: 0.45;
          background-image:
            radial-gradient(circle at 15% 20%, rgba(105, 157, 88, 0.10) 0, transparent 25%),
            radial-gradient(circle at 85% 75%, rgba(218, 178, 91, 0.12) 0, transparent 25%),
            radial-gradient(rgba(104, 150, 87, 0.12) 0.8px, transparent 0.8px);
          background-size: auto, auto, 28px 28px;
        }

        .cart-item {
          transform-origin: center;
          will-change: transform, opacity;
        }

        .checkout-button::after {
          content: "";
          position: absolute;
          top: -50%;
          left: -80%;
          width: 45%;
          height: 200%;
          transform: rotate(25deg);
          background: rgba(255,255,255,0.22);
          transition: left 0.7s ease;
        }

        .checkout-button:hover::after {
          left: 140%;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
};

export default Cart;
