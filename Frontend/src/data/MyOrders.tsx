
import { useEffect, useState } from "react";
import {
  Package,
  RefreshCw,
  MapPin,
  CreditCard,
  Truck,
  ExternalLink,
  ShoppingBag,
  Leaf,
  ChevronDown,
  ChevronUp,
  CalendarDays,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const API_URL = "https://farm2feast.onrender.com";

type OrderItem = {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  imageUrl?: string | null;
};

type Order = {
  id: number;
  deliveryAddress: string;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  deliveryCompany?: string | null;
  trackingNumber?: string | null;
  items: OrderItem[];
};

const statusStyles: Record<string, string> = {
  PENDING_PAYMENT: "bg-amber-100 text-amber-800 border-amber-200",
  PLACED: "bg-sky-100 text-sky-800 border-sky-200",
  CONFIRMED: "bg-indigo-100 text-indigo-800 border-indigo-200",
  PROCESSING: "bg-purple-100 text-purple-800 border-purple-200",
  SHIPPED: "bg-orange-100 text-orange-800 border-orange-200",
  DELIVERED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
};

function formatStatus(status: string) {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getTrackingUrl(company?: string | null): string | null {
  if (!company) return null;

  const courier = company.trim().toLowerCase();

  if (courier.includes("delhivery")) {
    return "https://www.delhivery.com/track/package/";
  }

  if (courier.includes("blue dart") || courier.includes("bluedart")) {
    return "https://www.bluedart.com/tracking";
  }

  if (courier.includes("dtdc")) {
    return "https://www.dtdc.in/tracking.asp";
  }

  if (courier.includes("india post") || courier.includes("indiapost")) {
    return "https://www.indiapost.gov.in/";
  }

  if (courier.includes("ecom express")) {
    return "https://ecomexpress.in/";
  }

  if (courier.includes("xpressbees")) {
    return "https://www.xpressbees.com/";
  }

  return null;
}

function StatusIcon({ status }: { status: string }) {
  if (status === "DELIVERED") {
    return <CheckCircle2 className="h-3.5 w-3.5" />;
  }

  if (status === "SHIPPED") {
    return <Truck className="h-3.5 w-3.5" />;
  }

  return <Clock className="h-3.5 w-3.5" />;
}

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedOrders, setExpandedOrders] = useState<number[]>([]);

  async function fetchOrders() {
    const token = sessionStorage.getItem("token");

    if (!token) {
      setError("Please sign in to view your orders.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/user/orders`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error(
          "Your session may have expired. Please sign in again."
        );
      }

      if (!response.ok) {
        throw new Error("Unable to load your orders. Please try again.");
      }

      const data: Order[] = await response.json();
      setOrders(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchOrders();
  }, []);

  function toggleOrder(orderId: number) {
    setExpandedOrders((previous) =>
      previous.includes(orderId)
        ? previous.filter((id) => id !== orderId)
        : [...previous, orderId]
    );
  }

  return (
    <main className="orders-page relative min-h-screen overflow-hidden bg-[#f7f8ef] px-4 py-8 text-[#193b29] sm:px-6 sm:py-10 lg:px-8">

      <style>{`
        @keyframes pageReveal {
          from {
            opacity: 0;
            transform: translateY(35px);
            filter: blur(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes cardReveal {
          0% {
            opacity: 0;
            transform: translateY(45px) scale(.96);
          }
          70% {
            opacity: 1;
            transform: translateY(-5px) scale(1.01);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(18px, -24px, 0);
          }
        }

        @keyframes floatReverse {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-20px, 22px, 0);
          }
        }

        @keyframes softPulse {
          0%, 100% {
            opacity: .35;
            transform: scale(1);
          }
          50% {
            opacity: .65;
            transform: scale(1.12);
          }
        }

        @keyframes shimmer {
          from { background-position: 200% 0; }
          to { background-position: -200% 0; }
        }

        @keyframes leafDrift {
          0%, 100% {
            transform: rotate(-12deg) translateY(0);
          }
          50% {
            transform: rotate(12deg) translateY(-13px);
          }
        }

        @keyframes lineGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        .page-reveal {
          animation: pageReveal .8s cubic-bezier(.16, 1, .3, 1) both;
        }

        .card-reveal {
          opacity: 0;
          animation: cardReveal .75s cubic-bezier(.16, 1, .3, 1) both;
        }

        .float-slow {
          animation: floatSlow 9s ease-in-out infinite;
        }

        .float-reverse {
          animation: floatReverse 11s ease-in-out infinite;
        }

        .soft-pulse {
          animation: softPulse 7s ease-in-out infinite;
        }

        .leaf-drift {
          animation: leafDrift 6s ease-in-out infinite;
        }

        .shimmer {
          background: linear-gradient(
            100deg,
            rgba(255,255,255,.45) 20%,
            rgba(255,255,255,.9) 40%,
            rgba(255,255,255,.45) 60%
          );
          background-size: 200% 100%;
          animation: shimmer 1.8s linear infinite;
        }

        .order-card {
          transition:
            transform .4s cubic-bezier(.16, 1, .3, 1),
            box-shadow .4s ease,
            border-color .3s ease,
            background .3s ease;
        }

        .order-card:hover {
          transform: translateY(-5px);
          border-color: rgba(22, 101, 52, .24);
          box-shadow: 0 22px 45px rgba(35, 75, 43, .11);
          background: rgba(255, 255, 255, .98);
        }

        .order-icon {
          transition: transform .4s cubic-bezier(.16, 1, .3, 1);
        }

        .order-card:hover .order-icon {
          transform: rotate(-8deg) scale(1.08);
        }

        .order-button {
          transition:
            transform .25s ease,
            box-shadow .25s ease,
            background .25s ease;
        }

        .order-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(22, 101, 52, .16);
        }

        .product-image {
          transition: transform .5s cubic-bezier(.16, 1, .3, 1);
        }

        .order-product:hover .product-image {
          transform: scale(1.1);
        }

        .detail-panel {
          animation: pageReveal .4s cubic-bezier(.16, 1, .3, 1) both;
        }

        .heading-line {
          transform-origin: left;
          animation: lineGrow .9s .3s cubic-bezier(.16, 1, .3, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .orders-page *,
          .orders-page *::before,
          .orders-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* Fresh animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="soft-pulse absolute -right-40 -top-40 h-[540px] w-[540px] rounded-full bg-emerald-300/30 blur-[110px]" />

        <div className="float-slow absolute -left-40 top-[35%] h-[430px] w-[430px] rounded-full bg-lime-200/40 blur-[100px]" />

        <div className="float-reverse absolute -bottom-40 right-[12%] h-[430px] w-[430px] rounded-full bg-amber-200/35 blur-[110px]" />

        <div className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(22,101,52,.22) .8px, transparent .8px)",
            backgroundSize: "24px 24px",
          }}
        />

        <Leaf className="leaf-drift absolute right-[12%] top-[24%] h-12 w-12 rotate-12 text-emerald-700/[0.06]" />
        <Leaf className="leaf-drift absolute bottom-[20%] left-[8%] h-16 w-16 -rotate-12 text-emerald-700/[0.06]" />

        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-emerald-600/30 to-transparent" />
      </div>

      <div className="page-reveal relative mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-10">

          <div className="mb-9 flex items-center justify-between gap-4">

            <a href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-700/10 bg-white/80 text-emerald-700 shadow-sm transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-md">
                <Leaf className="h-5 w-5" />
              </div>

              <div>
                <p className="text-base font-extrabold tracking-wide text-[#193b29]">
                  Farm2Feast
                </p>
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-emerald-700">
                  Makhana
                </p>
              </div>
            </a>

            <button
              onClick={() => void fetchOrders()}
              disabled={loading}
              className="order-button inline-flex items-center gap-2 rounded-xl border border-emerald-900/10 bg-white/80 px-4 py-2.5 text-xs font-bold text-[#31513b] shadow-sm backdrop-blur-md hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh orders
            </button>
          </div>

          <div className="relative grid gap-7 overflow-hidden rounded-[2rem] border border-emerald-900/[0.07] bg-white/65 p-6 shadow-[0_18px_55px_rgba(45,75,42,0.07)] backdrop-blur-xl sm:grid-cols-[1fr_auto] sm:items-end sm:p-9">

            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-[70px]" />

            <div className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50 px-3.5 py-2">
                <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-800">
                  Your Farm2Feast journey
                </span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#193b29] sm:text-5xl lg:text-6xl">
                My <span className="text-emerald-700">Orders.</span>
              </h1>

              <div className="heading-line mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-emerald-600 to-amber-400" />

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#647466] sm:text-base">
                Every order has a story. Keep track of your favourite
                makhana, from our kitchen to your doorstep.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-emerald-800/75">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" />
                  Secure ordering
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Leaf className="h-4 w-4" />
                  Naturally delicious
                </span>
              </div>
            </div>

            <div className="relative hidden min-w-[125px] rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50 to-white p-5 text-center shadow-sm sm:block">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-800/70">
                Your collection
              </p>

              <p className="mt-2 font-display text-4xl font-extrabold text-amber-600">
                {orders.length.toString().padStart(2, "0")}
              </p>

              <p className="mt-1 text-xs font-medium text-[#718071]">
                {orders.length === 1 ? "Order placed" : "Orders placed"}
              </p>
            </div>
          </div>
        </header>

        {/* Loading */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="shimmer rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-emerald-100" />
                  <div className="flex-1 space-y-3">
                    <div className="h-3 w-28 rounded bg-emerald-100" />
                    <div className="h-3 w-40 rounded bg-emerald-50" />
                  </div>
                  <div className="h-6 w-20 rounded-full bg-emerald-100" />
                </div>
              </div>
            ))}

            <p className="animate-pulse py-3 text-center text-sm font-medium text-emerald-800/60">
              Preparing your order details...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="page-reveal rounded-3xl border border-red-200 bg-white/90 p-8 text-center shadow-lg shadow-red-900/5">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-600">
              <Package className="h-7 w-7" />
            </div>

            <h2 className="text-lg font-extrabold text-[#193b29]">
              We couldn't load your orders
            </h2>

            <p className="mt-2 text-sm text-red-600/80">
              {error}
            </p>

            <button
              onClick={() => void fetchOrders()}
              className="order-button mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && orders.length === 0 && (
          <div className="page-reveal relative overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white/75 px-6 py-16 text-center shadow-[0_18px_55px_rgba(45,75,42,0.07)] backdrop-blur-xl">

            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-200/50 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-amber-200/50 blur-[80px]" />

            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-sm transition duration-500 hover:rotate-6 hover:scale-110">
              <ShoppingBag className="h-9 w-9" />
            </div>

            <h2 className="relative mt-6 font-display text-2xl font-extrabold text-[#193b29]">
              Your journey starts here
            </h2>

            <p className="relative mx-auto mt-3 max-w-sm text-sm leading-7 text-[#718071]">
              Your orders will appear here after your first purchase.
              Discover delicious, naturally grown Mithila makhana.
            </p>

            <a
              href="/shop"
              className="order-button relative mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 hover:bg-emerald-600"
            >
              <ShoppingBag className="h-4 w-4" />
              Explore products
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}

        {/* Order cards */}
        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#31513b]">
                  Order history
                </h2>
                <p className="mt-1 text-xs text-[#849184]">
                  Select an order to see its details
                </p>
              </div>

              <span className="rounded-lg border border-emerald-900/10 bg-white/80 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm">
                {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </span>
            </div>

            {orders.map((order, index) => {
              const expanded = expandedOrders.includes(order.id);

              return (
                <article
                  key={order.id}
                  className="order-card card-reveal overflow-hidden rounded-2xl border border-emerald-950/[0.09] bg-white/85 shadow-[0_8px_25px_rgba(45,75,42,0.05)] backdrop-blur-xl"
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  {/* Order summary */}
                  <button
                    type="button"
                    onClick={() => toggleOrder(order.id)}
                    aria-expanded={expanded}
                    className="flex w-full items-center gap-3 p-4 text-left sm:gap-5 sm:p-5"
                  >
                    <div className="order-icon relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700 sm:h-14 sm:w-14">
                      <Package className="h-6 w-6" />
                      <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-amber-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-[#193b29] sm:text-base">
                          Order #{order.id}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold sm:text-xs ${
                            statusStyles[order.status] ??
                            "border-gray-200 bg-gray-100 text-gray-700"
                          }`}
                        >
                          <StatusIcon status={order.status} />
                          {formatStatus(order.status)}
                        </span>
                      </div>

                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#849184] sm:text-sm">
                        <CalendarDays className="h-3.5 w-3.5 text-emerald-700/70" />
                        {formatDate(order.createdAt)}
                      </p>

                      <p className="mt-1 text-xs text-[#9aa49a]">
                        {order.items.length}{" "}
                        {order.items.length === 1 ? "item" : "items"}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9aa49a] sm:text-[10px]">
                        Order total
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-amber-700 sm:text-lg">
                        {formatPrice(order.totalAmount)}
                      </p>

                      <div className="mt-2 flex justify-end text-[#849184]">
                        {expanded ? (
                          <ChevronUp className="h-4 w-4 text-emerald-700" />
                        ) : (
                          <ChevronDown className="h-4 w-4 transition-transform" />
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Expanded details */}
                  {expanded && (
                    <div className="detail-panel border-t border-emerald-900/10 bg-[#f8faf5] p-4 sm:p-6">

                      {/* Products */}
                      <div className="mb-6">
                        <div className="mb-3 flex items-center gap-2">
                          <div className="h-5 w-1 rounded-full bg-emerald-600" />
                          <h4 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#31513b]">
                            Products in this order
                          </h4>
                        </div>

                        <div className="space-y-3">
                          {order.items.map((item, itemIndex) => (
                            <div
                              key={`${order.id}-${item.productId}-${itemIndex}`}
                              className="order-product flex items-center gap-3 rounded-xl border border-emerald-900/[0.07] bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
                            >
                              {item.imageUrl ? (
                                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-emerald-900/10 bg-emerald-50">
                                  <img
                                    src={item.imageUrl}
                                    alt={item.productName}
                                    loading="lazy"
                                    className="product-image h-full w-full object-cover"
                                  />
                                </div>
                              ) : (
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-700">
                                  <Package className="h-6 w-6" />
                                </div>
                              )}

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-bold text-[#193b29]">
                                  {item.productName}
                                </p>

                                <p className="mt-1 text-xs text-[#849184]">
                                  {item.quantity} × {formatPrice(item.unitPrice)}
                                </p>
                              </div>

                              <p className="shrink-0 text-sm font-extrabold text-emerald-800">
                                {formatPrice(item.subtotal)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Address and payment */}
                      <div className="grid gap-3 sm:grid-cols-2">

                        <div className="rounded-xl border border-emerald-900/[0.08] bg-white p-4 shadow-sm transition duration-300 hover:shadow-md">
                          <div className="mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-emerald-700" />
                            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#31513b]">
                              Delivery address
                            </h4>
                          </div>

                          <p className="break-words text-xs leading-6 text-[#718071]">
                            {order.deliveryAddress}
                          </p>
                        </div>

                        <div className="rounded-xl border border-emerald-900/[0.08] bg-white p-4 shadow-sm transition duration-300 hover:shadow-md">
                          <div className="mb-3 flex items-center gap-2">
                            <CreditCard className="h-4 w-4 text-emerald-700" />
                            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#31513b]">
                              Payment details
                            </h4>
                          </div>

                          <p className="text-xs leading-6 text-[#718071]">
                            {order.paymentMethod}
                          </p>

                          <p className="mt-1 text-xs font-bold text-emerald-700">
                            {formatStatus(order.paymentStatus)}
                          </p>
                        </div>
                      </div>

                      {/* Shipping and tracking */}
                      {(order.deliveryCompany || order.trackingNumber) && (
                        <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/80 p-4">

                          <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4 text-sky-700" />
                            <h4 className="text-xs font-extrabold uppercase tracking-wider text-sky-900">
                              Shipping & tracking
                            </h4>
                          </div>

                          <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-700/60">
                                Delivery company
                              </p>

                              <p className="mt-1 break-words text-xs font-bold text-[#193b29]">
                                {order.deliveryCompany || "Not assigned yet"}
                              </p>
                            </div>

                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-700/60">
                                Tracking number
                              </p>

                              <p className="mt-1 break-all text-xs font-bold text-[#193b29]">
                                {order.trackingNumber || "Not available yet"}
                              </p>
                            </div>
                          </div>

                          {order.trackingNumber && (
                            <div className="mt-4">
                              {getTrackingUrl(order.deliveryCompany) ? (
                                <a
                                  href={getTrackingUrl(order.deliveryCompany)!}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(event) => event.stopPropagation()}
                                  className="order-button inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-600"
                                >
                                  <Truck className="h-4 w-4" />
                                  Track product
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <p className="text-xs leading-5 text-[#718071]">
                                  Online tracking is not configured for this
                                  delivery company.
                                </p>
                              )}

                              <p className="mt-2 text-[10px] leading-4 text-[#849184]">
                                The courier website may ask you to enter the
                                tracking number above.
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Order total */}
                      <div className="mt-4 flex items-center justify-between rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-white px-4 py-4 shadow-sm">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#647466]">
                          Order total
                        </span>

                        <span className="font-display text-lg font-extrabold text-amber-700">
                          {formatPrice(order.totalAmount)}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Footer note */}
        {!loading && !error && orders.length > 0 && (
          <div className="page-reveal mt-8 flex items-center justify-center gap-2 text-center">
            <Leaf className="h-3.5 w-3.5 text-emerald-700" />
            <p className="text-xs font-medium text-[#849184]">
              Select any order card to view its full details.
            </p>
          </div>
        )}

        <footer className="mt-14 border-t border-emerald-900/10 pt-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9aa49a]">
            Fresh from Mithila · Made with care
          </p>
        </footer>
      </div>
    </main>
  );
}
