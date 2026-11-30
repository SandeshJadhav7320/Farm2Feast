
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
  PENDING_PAYMENT:
    "bg-amber-400/10 text-amber-300 border-amber-400/20",
  PLACED:
    "bg-sky-400/10 text-sky-300 border-sky-400/20",
  CONFIRMED:
    "bg-indigo-400/10 text-indigo-300 border-indigo-400/20",
  PROCESSING:
    "bg-purple-400/10 text-purple-300 border-purple-400/20",
  SHIPPED:
    "bg-orange-400/10 text-orange-300 border-orange-400/20",
  DELIVERED:
    "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  CANCELLED:
    "bg-red-400/10 text-red-300 border-red-400/20",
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
    <main className="orders-page relative min-h-screen overflow-hidden bg-[#030906] px-4 py-10 text-white sm:px-6 lg:px-8">

      <style>{`
        @keyframes orderFadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes orderFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes orderGlow {
          0%, 100% {
            opacity: .35;
            transform: scale(1);
          }
          50% {
            opacity: .65;
            transform: scale(1.08);
          }
        }

        @keyframes orderShimmer {
          from {
            background-position: 200% 0;
          }
          to {
            background-position: -200% 0;
          }
        }

        .order-enter {
          animation: orderFadeUp .65s cubic-bezier(.16, 1, .3, 1) both;
        }

        .order-card-enter {
          animation: orderFadeUp .55s cubic-bezier(.16, 1, .3, 1) both;
        }

        .order-details-enter {
          animation: orderFadeIn .35s ease-out both;
        }

        .order-glow {
          animation: orderGlow 7s ease-in-out infinite;
        }

        .order-shimmer {
          background: linear-gradient(
            100deg,
            rgba(255,255,255,.025) 20%,
            rgba(255,255,255,.08) 40%,
            rgba(255,255,255,.025) 60%
          );
          background-size: 200% 100%;
          animation: orderShimmer 2s linear infinite;
        }

        .order-card {
          transition:
            border-color .3s ease,
            background .3s ease,
            box-shadow .3s ease,
            transform .3s ease;
        }

        .order-card:hover {
          border-color: rgba(52, 211, 153, .32);
          background-color: rgba(10, 30, 19, .96);
          box-shadow: 0 18px 45px rgba(0, 0, 0, .22);
          transform: translateY(-3px);
        }

        .order-product-image {
          transition: transform .45s cubic-bezier(.16, 1, .3, 1);
        }

        .order-product:hover .order-product-image {
          transform: scale(1.09);
        }

        .order-button {
          transition: all .25s ease;
        }

        .order-button:hover {
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .orders-page *,
          .orders-page *::before,
          .orders-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="order-glow absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute -left-40 top-[45%] h-[420px] w-[420px] rounded-full bg-amber-500/[0.06] blur-[120px]" />

        {/* Subtle architectural grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-5xl">

        {/* Header */}
        <header className="order-enter mb-10">

          <div className="mb-8 flex items-center justify-between gap-4">
            <a
              href="/"
              className="group inline-flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 transition group-hover:bg-emerald-400/20">
                <Leaf className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-bold tracking-wide text-white">
                  Farm2Feast
                </p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-emerald-400">
                  Makhana
                </p>
              </div>
            </a>

            <button
              onClick={() => void fetchOrders()}
              disabled={loading}
              className="order-button inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-gray-300 backdrop-blur-md hover:border-emerald-400/30 hover:bg-emerald-400/10 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh orders
            </button>
          </div>

          <div className="grid gap-6 border-b border-white/10 pb-8 sm:grid-cols-[1fr_auto] sm:items-end">

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                  Your Farm2Feast journey
                </span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                My <span className="text-emerald-400">Orders.</span>
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-gray-400 sm:text-base">
                Every order has a story. Keep track of your favourite
                makhana, from our kitchen to your doorstep.
              </p>
            </div>

            <div className="hidden text-right sm:block">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                Your collection
              </p>
              <p className="mt-1 font-display text-4xl font-bold text-amber-300">
                {orders.length.toString().padStart(2, "0")}
              </p>
              <p className="text-xs text-gray-500">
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
                className="order-shimmer rounded-2xl border border-white/10 bg-[#0a160f] p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-white/10" />
                  <div className="flex-1 space-y-3">
                    <div className="h-3 w-28 rounded bg-white/10" />
                    <div className="h-3 w-40 rounded bg-white/[0.06]" />
                  </div>
                  <div className="h-6 w-20 rounded-full bg-white/10" />
                </div>
              </div>
            ))}

            <p className="animate-pulse py-3 text-center text-sm text-gray-500">
              Preparing your order details...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="order-enter rounded-3xl border border-red-400/20 bg-red-400/[0.06] p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-400/10 text-red-300">
              <Package className="h-7 w-7" />
            </div>

            <h2 className="text-lg font-bold text-white">
              We couldn't load your orders
            </h2>

            <p className="mt-2 text-sm text-red-200/80">
              {error}
            </p>

            <button
              onClick={() => void fetchOrders()}
              className="order-button mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-[#031008] hover:bg-emerald-400"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && orders.length === 0 && (
          <div className="order-enter relative overflow-hidden rounded-3xl border border-white/10 bg-[#09170f] px-6 py-16 text-center">

            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-500/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-amber-400/[0.06] blur-[80px]" />

            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300">
              <ShoppingBag className="h-9 w-9" />
            </div>

            <h2 className="relative mt-6 font-display text-2xl font-bold text-white">
              Your journey starts here
            </h2>

            <p className="relative mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-400">
              Your orders will appear here after your first purchase.
              Discover delicious, naturally grown Mithila makhana.
            </p>

            <a
              href="/shop"
              className="order-button relative mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-[#031008] shadow-lg shadow-emerald-950/30 hover:bg-emerald-400"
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
                <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-gray-300">
                  Order history
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Select an order to see its details
                </p>
              </div>

              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-gray-400">
                {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </span>
            </div>

            {orders.map((order, index) => {
              const expanded = expandedOrders.includes(order.id);

              return (
                <article
                  key={order.id}
                  className="order-card order-card-enter overflow-hidden rounded-2xl border border-white/10 bg-[#09170f]/90 shadow-lg shadow-black/10 backdrop-blur-xl"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  {/* Order summary */}
                  <button
                    type="button"
                    onClick={() => toggleOrder(order.id)}
                    aria-expanded={expanded}
                    className="flex w-full items-center gap-3 p-4 text-left sm:gap-5 sm:p-5"
                  >
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300 sm:h-14 sm:w-14">
                      <Package className="h-6 w-6" />

                      <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#09170f] bg-amber-300" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-white sm:text-base">
                          Order #{order.id}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold sm:text-xs ${
                            statusStyles[order.status] ??
                            "border-white/10 bg-white/5 text-gray-300"
                          }`}
                        >
                          <StatusIcon status={order.status} />
                          {formatStatus(order.status)}
                        </span>
                      </div>

                      <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500 sm:text-sm">
                        <CalendarDays className="h-3.5 w-3.5 text-emerald-400/70" />
                        {formatDate(order.createdAt)}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {order.items.length}{" "}
                        {order.items.length === 1 ? "item" : "items"}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:text-[10px]">
                        Order total
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-amber-300 sm:text-lg">
                        {formatPrice(order.totalAmount)}
                      </p>

                      <div className="mt-2 flex justify-end text-gray-500">
                        {expanded ? (
                          <ChevronUp className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <ChevronDown className="h-4 w-4 transition-transform" />
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Expanded details */}
                  {expanded && (
                    <div className="order-details-enter border-t border-white/10 bg-[#050d08]/70 p-4 sm:p-6">

                      {/* Products */}
                      <div className="mb-6">
                        <div className="mb-3 flex items-center gap-2">
                          <div className="h-5 w-1 rounded-full bg-emerald-400" />
                          <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-300">
                            Products in this order
                          </h4>
                        </div>

                        <div className="space-y-3">
                          {order.items.map((item, itemIndex) => (
                            <div
                              key={`${order.id}-${item.productId}-${itemIndex}`}
                              className="order-product flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 transition hover:border-emerald-400/20 hover:bg-white/[0.04]"
                            >
                              {item.imageUrl ? (
                                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0b1b11]">
                                  <img
                                    src={item.imageUrl}
                                    alt={item.productName}
                                    loading="lazy"
                                    className="order-product-image h-full w-full object-cover"
                                  />
                                </div>
                              ) : (
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/[0.07] text-emerald-300">
                                  <Package className="h-6 w-6" />
                                </div>
                              )}

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-white">
                                  {item.productName}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                  {item.quantity} × {formatPrice(item.unitPrice)}
                                </p>
                              </div>

                              <p className="shrink-0 text-sm font-bold text-emerald-300">
                                {formatPrice(item.subtotal)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Address and payment */}
                      <div className="grid gap-3 sm:grid-cols-2">

                        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                          <div className="mb-3 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-emerald-400" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300">
                              Delivery address
                            </h4>
                          </div>

                          <p className="break-words text-xs leading-6 text-gray-400">
                            {order.deliveryAddress}
                          </p>
                        </div>

                        <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                          <div className="mb-3 flex items-center gap-2">
                            <CreditCard className="h-4 w-4 text-emerald-400" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300">
                              Payment details
                            </h4>
                          </div>

                          <p className="text-xs leading-6 text-gray-400">
                            {order.paymentMethod}
                          </p>

                          <p className="mt-1 text-xs font-semibold text-emerald-300">
                            {formatStatus(order.paymentStatus)}
                          </p>
                        </div>
                      </div>

                      {/* Shipping and tracking */}
                      {(order.deliveryCompany || order.trackingNumber) && (
                        <div className="mt-3 rounded-xl border border-sky-400/15 bg-sky-400/[0.04] p-4">

                          <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4 text-sky-300" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-200">
                              Shipping & tracking
                            </h4>
                          </div>

                          <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                                Delivery company
                              </p>

                              <p className="mt-1 break-words text-xs font-semibold text-white">
                                {order.deliveryCompany || "Not assigned yet"}
                              </p>
                            </div>

                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                                Tracking number
                              </p>

                              <p className="mt-1 break-all text-xs font-semibold text-white">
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
                                  className="order-button inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-xs font-bold text-[#041019] hover:bg-sky-300"
                                >
                                  <Truck className="h-4 w-4" />
                                  Track product
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <p className="text-xs leading-5 text-gray-400">
                                  Online tracking is not configured for this
                                  delivery company.
                                </p>
                              )}

                              <p className="mt-2 text-[10px] leading-4 text-gray-500">
                                The courier website may ask you to enter the
                                tracking number above.
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Order total */}
                      <div className="mt-4 flex items-center justify-between rounded-xl border border-amber-300/15 bg-amber-300/[0.05] px-4 py-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                          Order total
                        </span>

                        <span className="font-display text-lg font-bold text-amber-300">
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
          <div className="order-enter mt-8 flex items-center justify-center gap-2 text-center">
            <Leaf className="h-3.5 w-3.5 text-emerald-500" />
            <p className="text-xs text-gray-500">
              Select any order card to view its full details.
            </p>
          </div>
        )}

        <footer className="mt-14 border-t border-white/[0.07] pt-6 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-gray-600">
            Fresh from Mithila · Made with care
          </p>
        </footer>
      </div>
    </main>
  );
}
