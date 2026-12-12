import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Plus,
  Minus,
  Package,
  Truck,
  ShieldCheck,
  Leaf,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  Heart,
  ChevronRight,
  Sprout,
  Boxes,
} from "lucide-react";

const API_URL = "https://farm2feast.onrender.com";

interface ApiProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  subCategory?: string | null;
  subCategoryId?: number | null;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  subCategory?: string;
  image: string;
  createdAt?: string;
}

interface CheckoutItem {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  imageUrl: string;
}

const formatPrice = (price: number) =>
  `₹${Number(price || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const mapProduct = (item: ApiProduct): Product => ({
  id: item.id,
  name: item.name,
  description: item.description || "",
  price: Number(item.price) || 0,
  stock: Number(item.quantity) || 0,
  category: item.category || "Other",
  subCategory: item.subCategory || undefined,
  image: item.imageUrl || "",
  createdAt: item.createdAt,
});

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [message, setMessage] = useState("");
  const [cartError, setCartError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("Please sign in to view product details.");
          return;
        }

        const response = await fetch(`${API_URL}/api/user/products`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          signal: controller.signal,
        });

        if (response.status === 401) {
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("user");
          setError("Your session has expired. Please sign in again.");
          return;
        }

        if (!response.ok) {
          throw new Error(`Unable to load products (${response.status}).`);
        }

        const data = await response.json();
        const productList: ApiProduct[] = Array.isArray(data)
          ? data
          : Array.isArray(data.content)
            ? data.content
            : [];

        const foundProduct = productList.find(
          (item) => String(item.id) === id
        );

        if (!foundProduct) {
          setError("This product could not be found.");
          return;
        }

        const currentProduct = mapProduct(foundProduct);
        setProduct(currentProduct);
        setQuantity(1);

        const related = productList
          .filter(
            (item) =>
              item.id !== currentProduct.id &&
              item.category?.toLowerCase() ===
                currentProduct.category.toLowerCase()
          )
          .slice(0, 4)
          .map(mapProduct);

        setRelatedProducts(related);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        console.error("Product details error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load product details."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void fetchProduct();
    return () => controller.abort();
  }, [id]);

  const outOfStock = !product || product.stock <= 0;
  const subtotal = useMemo(
    () => (product ? product.price * quantity : 0),
    [product, quantity]
  );

  const increaseQuantity = () => {
    if (!product) return;
    setQuantity((current) => Math.min(current + 1, product.stock));
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const addToCart = async () => {
    if (!product || product.stock <= 0) return;

    const token = sessionStorage.getItem("token");
    if (!token) {
      setCartError("Please sign in to add products to your cart.");
      return;
    }

    try {
      setAddingToCart(true);
      setCartError("");
      setMessage("");

      const response = await fetch(`${API_URL}/api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.id,
          quantity,
        }),
      });

      const responseText = await response.text();

      if (response.status === 401) {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        setCartError("Your session has expired. Please sign in again.");
        return;
      }

      if (!response.ok) {
        throw new Error(responseText || "Unable to add product to cart.");
      }

      setMessage(`${product.name} added to your cart!`);
    } catch (err) {
      console.error("Add to cart error:", err);
      setCartError(
        err instanceof Error ? err.message : "Unable to add product to cart."
      );
    } finally {
      setAddingToCart(false);
    }
  };

  const buyNow = () => {
    if (!product || product.stock <= 0) return;

    const checkoutItems: CheckoutItem[] = [
      {
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity,
        imageUrl: product.image,
      },
    ];

    sessionStorage.setItem("checkoutItems", JSON.stringify(checkoutItems));
    navigate("/checkout");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f9f5]">
        <div className="text-center">
          <RefreshCw size={36} className="mx-auto animate-spin text-[#718b52]" />
          <p className="mt-4 text-sm font-semibold text-[#526247]">
            Preparing product details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f9f5] px-5">
        <div className="w-full max-w-lg rounded-3xl border border-[#e5e9df] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertCircle size={30} />
          </div>
          <h2 className="mt-5 text-2xl font-extrabold text-[#24301f]">
            Product unavailable
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#7b8178]">
            {error || "We couldn't find this product."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="rounded-full bg-[#718b52] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5f7844]"
            >
              Back to shop
            </button>
            {!sessionStorage.getItem("token") && (
              <button
                type="button"
                onClick={() => navigate("/signin")}
                className="rounded-full border border-[#dce4d2] px-6 py-3 text-sm font-bold text-[#657d4d] hover:bg-[#f2f6ed]"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const stockLabel =
    product.stock <= 0
      ? "Currently unavailable"
      : product.stock <= 5
        ? `Only ${product.stock} left`
        : `${product.stock} available`;

  return (
    <main className="min-h-screen bg-[#f8f9f5] text-[#263321]">
      {/* Page heading and breadcrumb */}
      <div className="border-b border-[#e9ece4] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate("/shop")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#657d4d] transition hover:text-[#354b2a]"
          >
            <ArrowLeft size={17} />
            Back to shop
          </button>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#92998b]">
            <button onClick={() => navigate("/shop")} className="hover:text-[#657d4d]">
              Shop
            </button>
            <ChevronRight size={13} />
            <span>{product.category}</span>
            {product.subCategory && (
              <>
                <ChevronRight size={13} />
                <span>{product.subCategory}</span>
              </>
            )}
            <ChevronRight size={13} />
            <span className="max-w-[220px] truncate font-semibold text-[#526247]">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        {/* Main product section */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,.92fr)] lg:gap-12">
          {/* Image */}
          <section>
            <div className="relative overflow-hidden rounded-[28px] border border-[#e7eadf] bg-white p-3 shadow-sm">
              <div className="relative aspect-square overflow-hidden rounded-[21px] bg-[#f0f2eb]">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain p-3 sm:p-6"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-[#9a9f94]">
                    <Package size={64} />
                    <span className="text-sm">No product image available</span>
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/95 px-4 py-2 text-xs font-bold text-[#5f7844] shadow-sm">
                  {product.category}
                </span>
                {product.stock <= 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#24301f]/45">
                    <span className="rounded-full bg-white px-5 py-3 text-sm font-extrabold text-red-600">
                      Out of stock
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Trust and service highlights */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#e7eadf] bg-white p-3 text-center sm:p-4">
                <Leaf className="mx-auto text-[#718b52]" size={22} />
                <p className="mt-2 text-[11px] font-bold text-[#526247] sm:text-xs">
                  Farm2Feast selection
                </p>
              </div>
              <div className="rounded-2xl border border-[#e7eadf] bg-white p-3 text-center sm:p-4">
                <ShieldCheck className="mx-auto text-[#718b52]" size={22} />
                <p className="mt-2 text-[11px] font-bold text-[#526247] sm:text-xs">
                  Secure checkout
                </p>
              </div>
              <div className="rounded-2xl border border-[#e7eadf] bg-white p-3 text-center sm:p-4">
                <Truck className="mx-auto text-[#718b52]" size={22} />
                <p className="mt-2 text-[11px] font-bold text-[#526247] sm:text-xs">
                  Order updates
                </p>
              </div>
            </div>
          </section>

          {/* Product information and purchase panel */}
          <section className="lg:sticky lg:top-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#edf3e7] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#657d4d]">
                {product.category}
              </span>
              {product.subCategory && (
                <span className="rounded-full bg-[#f3f0e5] px-3 py-1.5 text-[11px] font-bold text-[#887442]">
                  {product.subCategory}
                </span>
              )}
              <span
                className={`ml-auto inline-flex items-center gap-1.5 text-xs font-bold ${
                  product.stock > 0 ? "text-[#668348]" : "text-red-600"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    product.stock > 0 ? "bg-[#7e9b5e]" : "bg-red-500"
                  }`}
                />
                {product.stock > 0 ? "In stock" : "Out of stock"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#263321] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-7 text-[#7a8274]">
              Explore the product information below, check availability and
              choose the quantity that works for you.
            </p>

            <div className="mt-6 border-y border-[#e5e9df] py-5">
              <p className="text-xs font-bold uppercase tracking-[.13em] text-[#92998b]">
                Price
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="text-4xl font-black tracking-tight text-[#354b2a]">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs text-[#92998b]">
                  Listed product price
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                {product.stock > 0 ? (
                  <>
                    <CheckCircle2 size={17} className="text-[#718b52]" />
                    <span className="font-semibold text-[#657d4d]">
                      {stockLabel}
                    </span>
                  </>
                ) : (
                  <span className="font-semibold text-red-600">
                    {stockLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Purchase card */}
            <div className="mt-6 rounded-3xl border border-[#e4e9dc] bg-white p-5 shadow-[0_12px_35px_rgba(44,62,34,.06)] sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-[#35452b]">
                    Choose quantity
                  </p>
                  <p className="mt-1 text-xs text-[#92998b]">
                    {product.stock > 0
                      ? `Up to ${product.stock} units available`
                      : "This item is currently unavailable"}
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-[#e3e9dc] bg-[#f8faf5] p-1.5">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1 || outOfStock}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#526b3d] shadow-sm transition hover:bg-[#edf3e7] disabled:opacity-40"
                  >
                    <Minus size={17} />
                  </button>
                  <span className="min-w-5 text-center text-base font-extrabold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={quantity >= product.stock || outOfStock}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#526b3d] shadow-sm transition hover:bg-[#edf3e7] disabled:opacity-40"
                  >
                    <Plus size={17} />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#f2f6ed] px-4 py-4">
                <div>
                  <p className="text-xs font-semibold text-[#78836e]">
                    Subtotal
                  </p>
                  <p className="mt-1 text-xs text-[#92998b]">
                    {formatPrice(product.price)} × {quantity}
                  </p>
                </div>
                <p className="text-2xl font-black text-[#354b2a]">
                  {formatPrice(subtotal)}
                </p>
              </div>

              {message && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-800"
                >
                  <CheckCircle2 size={18} />
                  {message}
                </div>
              )}
              {cartError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  {cartError}
                </div>
              )}

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void addToCart()}
                  disabled={outOfStock || addingToCart}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#718b52] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#5f7844] disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  {addingToCart ? (
                    <>
                      <RefreshCw size={18} className="animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      Add to cart
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={buyNow}
                  disabled={outOfStock || addingToCart}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#718b52] bg-white px-5 py-3 text-sm font-extrabold text-[#5f7844] transition hover:bg-[#f3f7ee] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Buy now
                  <ArrowRight size={17} />
                </button>
              </div>
              <p className="mt-4 text-center text-[11px] leading-5 text-[#92998b]">
                Shipping charges and final order total are confirmed at checkout.
              </p>
            </div>
          </section>
        </div>

        {/* More product information */}
        <section className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-3xl border border-[#e7eadf] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3e7] text-[#718b52]">
                <Sprout size={21} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#829078]">
                  Get to know it
                </p>
                <h2 className="mt-1 text-xl font-black text-[#263321]">
                  About this product
                </h2>
              </div>
            </div>
            <p className="mt-5 whitespace-pre-line text-sm leading-8 text-[#70796b]">
              {product.description.trim() ||
                "A detailed description has not been added for this product yet. Please check back later for more information."}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#e7eadf] bg-white">
            <div className="flex items-center gap-3 border-b border-[#edf0e8] px-6 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f0e5] text-[#927c46]">
                <Boxes size={21} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#929078]">
                  At a glance
                </p>
                <h2 className="mt-1 text-lg font-black text-[#263321]">
                  Product information
                </h2>
              </div>
            </div>
            <dl className="divide-y divide-[#edf0e8]">
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <dt className="text-sm text-[#828a7c]">Product ID</dt>
                <dd className="text-sm font-bold text-[#354b2a]">#{product.id}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <dt className="text-sm text-[#828a7c]">Category</dt>
                <dd className="text-right text-sm font-bold text-[#354b2a]">
                  {product.category}
                </dd>
              </div>
              {product.subCategory && (
                <div className="flex items-center justify-between gap-4 px-6 py-4">
                  <dt className="text-sm text-[#828a7c]">Subcategory</dt>
                  <dd className="text-right text-sm font-bold text-[#354b2a]">
                    {product.subCategory}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <dt className="text-sm text-[#828a7c]">Availability</dt>
                <dd
                  className={`text-right text-sm font-bold ${
                    product.stock > 0 ? "text-[#668348]" : "text-red-600"
                  }`}
                >
                  {product.stock > 0 ? "In stock" : "Out of stock"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <dt className="text-sm text-[#828a7c]">Available quantity</dt>
                <dd className="text-right text-sm font-bold text-[#354b2a]">
                  {product.stock}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Related products from the same category */}
        {relatedProducts.length > 0 && (
          <section className="mt-12 border-t border-[#e5e9df] pt-10 sm:mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#829078]">
                  Keep exploring
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#263321] sm:text-3xl">
                  More from {product.category}
                </h2>
                <p className="mt-2 text-sm text-[#858d7e]">
                  Discover other products in this category.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#657d4d] hover:text-[#354b2a]"
              >
                View all products <ArrowRight size={16} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="group overflow-hidden rounded-2xl border border-[#e7eadf] bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-square overflow-hidden bg-[#f0f2eb]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#a0a797]">
                        <Package size={36} />
                      </div>
                    )}
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="line-clamp-2 min-h-10 text-sm font-bold text-[#35452b]">
                      {item.name}
                    </p>
                    <p className="mt-2 text-base font-black text-[#354b2a]">
                      {formatPrice(item.price)}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-[#829078]">
                      {item.stock > 0 ? "Available" : "Out of stock"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      <footer className="border-t border-[#e7eadf] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-center text-xs text-[#92998b] sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
          <span>Farm2Feast · Thoughtful shopping, made simple.</span>
          <span>Product availability and final charges are confirmed at checkout.</span>
        </div>
      </footer>
    </main>
  );
};

export default ProductDetails;
