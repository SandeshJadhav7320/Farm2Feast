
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
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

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

const Cart: React.FC = () => {
  const navigate = useNavigate();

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

  return (
    <main className="cart-page relative min-h-screen w-full overflow-hidden bg-[#06110b] px-4 py-10 text-white sm:px-6 lg:px-8 lg:py-14">

      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 cart-pattern" />

      {/* Botanical decorative rings */}
      <div className="pointer-events-none absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full border border-emerald-400/[0.09] cart-orbit" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-emerald-400/[0.10] cart-orbit-reverse" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-[250px] w-[250px] rounded-full border border-amber-400/[0.10]" />

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-[25%] h-96 w-96 rounded-full bg-emerald-700/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-600/[0.08] blur-[130px]" />
      <div className="pointer-events-none absolute left-[45%] top-[60%] h-72 w-72 rounded-full bg-emerald-500/[0.05] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="cart-enter mb-10">

          <Link
            to="/shop"
            className="group mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-[#102219]/80 px-5 py-2.5 text-sm font-semibold text-emerald-300 shadow-lg shadow-black/10 backdrop-blur transition-all duration-300 hover:-translate-x-1 hover:border-emerald-400/50 hover:bg-[#163322]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            Continue Shopping
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-5">

            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-4 py-2">
                <Leaf size={14} className="text-emerald-400" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                  Your Shopping Bag
                </span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your favourite
                <span className="block text-emerald-400 sm:inline">
                  {" "}products.
                </span>
              </h1>

              {!loading && (
                <p className="mt-3 text-sm text-gray-400">
                  {cartCount} {cartCount === 1 ? "item" : "items"} waiting for you
                </p>
              )}
            </div>

            {/* Animated shopping icon */}
            <div className="cart-bag-icon relative hidden sm:block">
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.8rem] border border-emerald-400/20 bg-[#102219] shadow-xl shadow-emerald-950/30">
                <ShoppingBag
                  size={34}
                  strokeWidth={1.5}
                  className="text-emerald-400"
                />
              </div>

              <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-[#07130c] shadow-lg shadow-amber-500/20">
                {cartCount}
              </span>
            </div>

          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">

            <div className="space-y-5">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="flex animate-pulse gap-5 rounded-[2rem] border border-emerald-400/10 bg-[#0b1b12] p-5"
                >
                  <div className="h-28 w-28 shrink-0 rounded-2xl bg-[#193324]" />

                  <div className="flex-1 space-y-4 py-2">
                    <div className="h-5 w-1/2 rounded-full bg-[#193324]" />
                    <div className="h-4 w-3/4 rounded-full bg-[#193324]" />
                    <div className="h-5 w-1/4 rounded-full bg-[#193324]" />
                  </div>
                </div>
              ))}
            </div>

            <div className="h-72 animate-pulse rounded-[2rem] bg-[#0b1b12]" />
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="cart-enter rounded-[2rem] border border-red-500/20 bg-[#151b15] p-10 text-center shadow-lg shadow-black/20">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
              <ShoppingBag size={30} />
            </div>

            <h2 className="text-2xl font-bold text-red-400">
              Unable to load cart
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-500"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY CART */}
        {!loading && !error && cartItems.length === 0 && (
          <div className="cart-enter relative overflow-hidden rounded-[2.5rem] border border-emerald-400/15 bg-[#0b1b12] px-6 py-20 text-center shadow-2xl shadow-black/20">

            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-500/[0.08] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-amber-500/[0.06] blur-3xl" />

            <div className="relative">

              <div className="cart-float mx-auto mb-7 flex h-28 w-28 items-center justify-center rounded-[2.5rem] border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-400 shadow-inner shadow-emerald-950/30">
                <ShoppingBag size={48} strokeWidth={1.3} />
              </div>

              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                <Sparkles size={14} />
                A little something is missing
              </div>

              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Your cart is feeling lonely!
              </h2>

              <p className="mx-auto mt-4 max-w-md leading-relaxed text-gray-400">
                You haven't added any products yet. Explore our collection and find your favourite snacks.
              </p>

              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 hover:shadow-xl"
              >
                Start Shopping

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>
          </div>
        )}

        {/* CART CONTENT */}
        {!loading && !error && cartItems.length > 0 && (
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_370px]">

            {/* CART ITEMS */}
            <div className="space-y-5">

              <div className="flex items-center justify-between px-1">
                <h2 className="text-lg font-bold text-white">
                  Cart Items
                </h2>

                <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.08] px-3 py-1 text-xs font-bold text-emerald-300">
                  {cartItems.length} Products
                </span>
              </div>

              {cartItems.map((item, index) => (
                <div
                  key={item.cartItemId}
                  className="cart-item group relative overflow-hidden rounded-[2rem] border border-emerald-400/10 bg-[#0b1b12]/95 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-emerald-400/30 hover:shadow-xl hover:shadow-emerald-950/30 sm:p-5"
                  style={{
                    animationDelay: `${index * 130}ms`,
                  }}
                >

                  {/* Top accent */}
                  <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-500 group-hover:w-full" />

                  <div className="flex flex-col gap-5 sm:flex-row">

                    {/* Product Image */}
                    <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl border border-emerald-400/10 bg-[#14271a] sm:h-32 sm:w-32">

                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>

                    {/* Product Details */}
                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-3">

                        <div>
                          <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400">
                            Farm2Feast Selection
                          </span>

                          <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-emerald-300 sm:text-xl">
                            {item.productName}
                          </h3>

                          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-400">
                            {item.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="shrink-0 rounded-xl border border-red-400/10 bg-red-400/[0.07] p-2.5 text-red-300 transition-all duration-300 hover:rotate-6 hover:bg-red-500/20 hover:text-red-300"
                          aria-label={`Remove ${item.productName}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>

                      {/* Price and Quantity */}
                      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">

                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Unit Price
                          </p>

                          <p className="mt-1 text-lg font-bold text-gray-200">
                            ₹{item.price}
                          </p>
                        </div>

                        {/* Quantity */}
                        <div>
                          <p className="mb-2 text-center text-xs font-medium text-gray-500">
                            Quantity
                          </p>

                          <div className="flex items-center gap-3 rounded-full border border-emerald-400/15 bg-[#102219] px-2 py-1.5">

                            <button
                              type="button"
                              className="rounded-full p-1.5 text-emerald-300 transition hover:bg-emerald-400/10 hover:text-white"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={15} />
                            </button>

                            <span className="min-w-5 text-center text-sm font-bold text-white">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              className="rounded-full p-1.5 text-emerald-300 transition hover:bg-emerald-400/10 hover:text-white"
                              aria-label="Increase quantity"
                            >
                              <Plus size={15} />
                            </button>

                          </div>
                        </div>

                        {/* Item Total */}
                        <div className="text-right">
                          <p className="text-xs font-medium text-gray-500">
                            Item Total
                          </p>

                          <p className="mt-1 text-xl font-bold text-amber-400">
                            ₹{item.totalPrice}
                          </p>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Bottom shopping link */}
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-emerald-400 transition-colors hover:text-amber-400"
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Add more delicious snacks
              </Link>

            </div>

            {/* ORDER SUMMARY */}
            <aside className="summary-enter relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-[#0b1b12] p-6 shadow-2xl shadow-black/30 backdrop-blur-sm lg:sticky lg:top-8">

              {/* Summary decoration */}
              <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-emerald-500/[0.10] blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-amber-500/[0.07] blur-3xl" />

              <div className="relative">

                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-400">
                    <ShoppingBag size={21} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white">
                      Order Summary
                    </h2>

                    <p className="text-xs text-gray-500">
                      Your order at a glance
                    </p>
                  </div>
                </div>

                {/* Items and subtotal */}
                <div className="space-y-5">

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      Total Items
                    </span>

                    <span className="font-semibold text-gray-200">
                      {cartCount}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      Subtotal
                    </span>

                    <span className="font-semibold text-gray-200">
                      ₹{cartTotal}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      Shipping
                    </span>

                    <span className="text-right font-semibold text-emerald-400">
                      Calculated at checkout
                    </span>
                  </div>

                </div>

                {/* Divider */}
                <div className="my-6 border-t border-dashed border-emerald-400/20" />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">
                      Total Amount
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Before shipping and taxes
                    </p>
                  </div>

                  <span className="font-display text-3xl font-bold text-amber-400">
                    ₹{cartTotal}
                  </span>
                </div>

                {/* Checkout */}
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={cartItems.length === 0}
                  className="checkout-button group relative mt-8 flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-emerald-600 py-4 font-bold text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="relative z-10">
                    Proceed to Checkout
                  </span>

                  <ArrowRight
                    size={19}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

                {/* Trust message */}
                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-emerald-400/10 bg-[#102219] px-3 py-3">
                  <ShieldIcon />

                  <span className="text-xs font-medium text-gray-400">
                    Secure checkout experience
                  </span>
                </div>

                <p className="mt-4 text-center text-xs leading-relaxed text-gray-500">
                  Taxes and shipping calculated at checkout.
                </p>

              </div>
            </aside>

          </div>
        )}
      </div>

      {/* Page-specific animations and pattern */}
      <style>{`
        .cart-page {
          isolation: isolate;
          background-color: #06110b;
        }

        .cart-pattern {
          z-index: 0;
          background-image:
            radial-gradient(ellipse at 12% 18%, rgba(16,185,129,0.09), transparent 34%),
            radial-gradient(ellipse at 90% 80%, rgba(217,164,65,0.07), transparent 32%),
            repeating-linear-gradient(
              125deg,
              transparent,
              transparent 54px,
              rgba(110,170,120,0.035) 55px,
              transparent 57px
            ),
            repeating-linear-gradient(
              35deg,
              transparent,
              transparent 90px,
              rgba(110,170,120,0.025) 91px,
              transparent 93px
            );
        }

        .cart-enter {
          animation: cartEnter 0.8s cubic-bezier(.2,.8,.2,1) both;
        }

        .cart-bag-icon {
          animation:
            bagAppear 0.9s cubic-bezier(.2,.8,.2,1) both,
            bagFloat 5s ease-in-out 1s infinite;
        }

        .cart-item {
          animation: cartItemEnter 0.7s cubic-bezier(.2,.8,.2,1) both;
        }

        .summary-enter {
          animation: summaryEnter 0.9s cubic-bezier(.2,.8,.2,1) both;
        }

        .cart-float {
          animation: cartFloat 4s ease-in-out infinite;
        }

        .cart-orbit {
          animation: orbitSlow 35s linear infinite;
        }

        .cart-orbit-reverse {
          animation: orbitSlow 28s linear infinite reverse;
        }

        .checkout-button::after {
          content: "";
          position: absolute;
          top: -50%;
          left: -80%;
          width: 45%;
          height: 200%;
          transform: rotate(25deg);
          background: rgba(255,255,255,0.15);
          transition: left 0.7s ease;
        }

        .checkout-button:hover::after {
          left: 140%;
        }

        @keyframes cartEnter {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bagAppear {
          from {
            opacity: 0;
            transform: scale(.7) rotate(-12deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0);
          }
        }

        @keyframes bagFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes cartItemEnter {
          from {
            opacity: 0;
            transform: translateY(25px) scale(.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes summaryEnter {
          from {
            opacity: 0;
            transform: translateX(35px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes cartFloat {
          0%, 100% {
            transform: translateY(0) rotate(0);
          }
          50% {
            transform: translateY(-10px) rotate(2deg);
          }
        }

        @keyframes orbitSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cart-enter,
          .cart-item,
          .summary-enter,
          .cart-float,
          .cart-bag-icon,
          .cart-orbit,
          .cart-orbit-reverse {
            animation: none !important;
          }

          .cart-page *,
          .cart-page *::before,
          .cart-page *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
};

function ShieldIcon() {
  return (
    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
      <Leaf size={13} />
    </span>
  );
}

export default Cart;
