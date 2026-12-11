
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://farm2feast.onrender.com";

interface FeedbackItem {
  id: number;
  userName: string;
  productName: string;
  message: string;
  rating: number;
  createdAt: string;
  showToUsers: boolean;
}

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 const getToken = () => sessionStorage.getItem("token");

  const fetchFeedback = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/feedback`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) {
        throw new Error(
          response.status === 401 || response.status === 403
            ? "Admin authentication failed. Please log in again."
            : "Unable to load feedback."
        );
      }

      const data: FeedbackItem[] = await response.json();
      setFeedbacks(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to permanently delete this feedback?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/feedback/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete feedback.");
      }

      setFeedbacks((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  const handleVisibility = async (item: FeedbackItem) => {
    const nextVisibility = !item.showToUsers;

    try {
      const response = await fetch(
        `${API_URL}/api/feedback/${item.id}/visibility?showToUsers=${nextVisibility}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update feedback visibility.");
      }

      const updated: FeedbackItem = await response.json();

      setFeedbacks((previous) =>
        previous.map((feedback) =>
          feedback.id === item.id ? updated : feedback
        )
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const approvedCount = feedbacks.filter(
    (item) => item.showToUsers
  ).length;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f0f8ed] px-4 py-12 sm:px-8 lg:px-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#b8dfad]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#f6dca6]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
              to="/admin/dashboard"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e9df] text-gray-600 transition hover:bg-[#f4f7ef]"
              aria-label="Back to admin dashboard"
            >
              <ArrowLeft size={19} />
            </Link>

          <h1 className="mt-5 text-3xl font-bold text-[#193e2b] sm:text-4xl">
            Customer Feedback
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#617666] sm:text-base">
            Manage customer reviews. Choose which feedback should be
            displayed on your public website.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur">
            <p className="text-sm text-gray-500">Total Feedback</p>
            <p className="mt-2 text-3xl font-bold text-[#193e2b]">
              {feedbacks.length}
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur">
            <p className="text-sm text-gray-500">Shown to Users</p>
            <p className="mt-2 text-3xl font-bold text-green-700">
              {approvedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur">
            <p className="text-sm text-gray-500">Waiting for Approval</p>
            <p className="mt-2 text-3xl font-bold text-amber-600">
              {feedbacks.length - approvedCount}
            </p>
          </div>
        </div>

        {/* Feedback list */}
        {loading ? (
          <div className="rounded-2xl bg-white/80 p-12 text-center text-[#548b59]">
            Loading customer feedback...
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600">
            {error}
            <button
              onClick={fetchFeedback}
              className="ml-3 font-bold underline"
            >
              Retry
            </button>
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="rounded-2xl bg-white/80 p-12 text-center text-gray-500">
            No customer feedback has been submitted yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <AnimatePresence>
              {feedbacks.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-2xl border border-white bg-white/90 p-6 shadow-lg shadow-[#31583d]/5 backdrop-blur"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#193e2b]">
                        {item.userName}
                      </h3>
                      <p className="mt-1 text-sm text-[#78906f]">
                        Product: {item.productName}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        item.showToUsers
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.showToUsers ? "Visible to users" : "Pending approval"}
                    </span>
                  </div>

                  <div className="mt-4 text-xl tracking-widest text-[#e6ad3e]">
                    {"★".repeat(Math.max(0, Math.min(5, item.rating)))}
                    {"☆".repeat(5 - Math.max(0, Math.min(5, item.rating)))}
                </div>

                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-600">
                    "{item.message}"
                  </p>

                  <p className="mt-4 text-xs text-gray-400">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : ""}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                    <button
                      onClick={() => handleVisibility(item)}
                      className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition ${
                        item.showToUsers
                          ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                          : "bg-[#315f3e] text-white hover:bg-[#244b30]"
                      }`}
                    >
                      {item.showToUsers
                        ? "Hide from Users"
                        : "Show to Users"}
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="rounded-xl bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
