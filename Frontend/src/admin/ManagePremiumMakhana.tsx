
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ImageOff,
  LoaderCircle,
  Package,
  Plus,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";

interface PremiumProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  category: string;
  imageUrl: string;
}

const API_BASE_URL = "https://farm2feast.onrender.com";

export default function ManagePremiumMakhana() {
  const [products, setProducts] = useState<PremiumProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/premium-products`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to load premium products.");
      }

      const data = await response.json();
      setProducts(Array.isArray(data) ? data : data.content ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (product: PremiumProduct) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    setDeletingId(product.id);
    setError("");
    setSuccess("");

    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/admin/premium-products/${product.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete this product.");
      }

      setProducts((current) =>
        current.filter((item) => item.id !== product.id)
      );
      setSuccess(`${product.name} was deleted successfully.`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8f2] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
                to="/admin/dashboard"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e9df] text-gray-600 transition hover:bg-[#f4f7ef]"
                aria-label="Back to admin dashboard"
              >
                <ArrowLeft size={19} />
            </Link>
            <h1 className="text-2xl font-bold text-[#263d2b] sm:text-3xl">
              Manage Premium Makhana
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View and manage all your premium makhana products.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={fetchProducts}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#dce4d5] bg-white px-4 py-3 text-sm font-semibold text-[#405c40] hover:bg-[#f0f5ec] disabled:opacity-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <Link
              to="/admin/premium-products/new"
              className="inline-flex items-center gap-2 rounded-xl bg-[#385b3b] px-4 py-3 text-sm font-semibold text-white hover:bg-[#29472d]"
            >
              <Plus size={18} />
              Add Product
            </Link>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            {success}
          </div>
        )}

        {/* Product count */}
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-[#e6eadf] bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-[#edf3e9] p-3 text-[#456747]">
            <Package size={23} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Premium Products</p>
            <p className="text-2xl font-bold text-[#263d2b]">
              {products.length}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="overflow-hidden rounded-2xl border border-[#e6eadf] bg-white shadow-sm">
          <div className="border-b border-[#edf0e9] px-5 py-4">
            <h2 className="font-semibold text-[#263d2b]">
              Premium Product List
            </h2>
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-[#557454]">
              <LoaderCircle className="animate-spin" size={32} />
              <p className="text-sm">Loading premium products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <ImageOff size={42} className="mb-3 text-gray-300" />
              <h3 className="font-semibold text-gray-700">
                No premium products found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Add your first premium makhana product to see it here.
              </p>
              <Link
                to="/admin/premium-products/new"
                className="mt-5 rounded-xl bg-[#385b3b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#29472d]"
              >
                Add Premium Product
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="bg-[#f7f8f2] text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-4">Product</th>
                      <th className="px-5 py-4">Category</th>
                      <th className="px-5 py-4">Price</th>
                      <th className="px-5 py-4">Rating</th>
                      <th className="px-5 py-4 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#edf0e9]">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-[#fafbf8]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-4">
                            {product.imageUrl ? (
                              <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="h-16 w-16 rounded-xl border border-gray-100 object-cover"
                              />
                            ) : (
                              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                <ImageOff size={22} />
                              </div>
                            )}

                            <div className="max-w-xs">
                              <p className="font-semibold text-[#263d2b]">
                                {product.name}
                              </p>
                              <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                                {product.description}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {product.category}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-[#263d2b]">
                          ₹{Number(product.price).toFixed(2)}
                        </td>

                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                            <Star
                              size={15}
                              className="fill-amber-400 text-amber-400"
                            />
                            {product.rating}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => handleDelete(product)}
                            disabled={deletingId === product.id}
                            className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === product.id ? (
                              <LoaderCircle size={16} className="animate-spin" />
                            ) : (
                              <Trash2 size={16} />
                            )}
                            {deletingId === product.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile product cards */}
              <div className="grid gap-4 p-4 md:hidden">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-xl border border-[#e6eadf] p-4"
                  >
                    <div className="flex gap-3">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-20 w-20 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                          <ImageOff size={22} />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-[#263d2b]">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {product.category}
                        </p>
                        <p className="mt-1 font-semibold text-[#385b3b]">
                          ₹{Number(product.price).toFixed(2)}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                          <Star
                            size={14}
                            className="fill-amber-400 text-amber-400"
                          />
                          {product.rating}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-gray-500">
                      {product.description}
                    </p>

                    <button
                      onClick={() => handleDelete(product)}
                      disabled={deletingId === product.id}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      {deletingId === product.id ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                      {deletingId === product.id ? "Deleting..." : "Delete Product"}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
