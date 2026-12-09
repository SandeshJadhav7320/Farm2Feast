
import { useState } from "react";
import { motion } from "framer-motion";

const API_URL =
  import.meta.env.VITE_API_BASE_URL || "https://farm2feast.onrender.com";

export default function Feedback() {
  const [formData, setFormData] = useState({
    userName: "",
    productName: "",
    message: "",
    rating: 5,
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRating = (rating: number) => {
    setFormData({ ...formData, rating });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch(`${API_URL}/api/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || "Unable to submit feedback. Please try again."
        );
      }

      setStatus({
        type: "success",
        message: "Thank you! Your feedback has been submitted successfully.",
      });

      setFormData({
        userName: "",
        productName: "",
        message: "",
        rating: 5,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="feedback"
      className="relative isolate overflow-hidden bg-[#f0f8ed] px-4 py-20 sm:px-6 lg:py-28"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 50, -20, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-28 -top-28 h-96 w-96 rounded-full bg-[#b8dfad]/50 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -45, 30, 0],
            y: [0, 35, -25, 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-28 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#f6dca6]/50 blur-3xl"
        />

        <motion.div
          animate={{ y: [0, -25, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#c5e9d9]/60 blur-3xl"
        />

        <div className="absolute inset-0 bg-[radial-gradient(#477b4a12_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-green-800/10 bg-white/70 px-4 py-2 text-sm font-semibold text-[#477b4a] shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#75a96c]" />
            YOUR VOICE MATTERS
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-[#193e2b] sm:text-5xl lg:text-6xl">
            Share Your
            <span className="mt-1 block font-serif italic text-[#76a66a]">
              Experience.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#617666] sm:text-lg">
            Every little review makes us better. Tell us what you think about
            our makhana, your favourite flavours and your experience with us.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <div className="rounded-2xl border border-white/80 bg-white/60 px-5 py-4 shadow-sm backdrop-blur">
              <p className="text-2xl">🌱</p>
              <p className="mt-2 text-sm font-semibold text-[#31583d]">
                Fresh & Natural
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/60 px-5 py-4 shadow-sm backdrop-blur">
              <p className="text-2xl">💚</p>
              <p className="mt-2 text-sm font-semibold text-[#31583d]">
                Made with Care
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/60 px-5 py-4 shadow-sm backdrop-blur">
              <p className="text-2xl">⭐</p>
              <p className="mt-2 text-sm font-semibold text-[#31583d]">
                Your Feedback
              </p>
            </div>
          </div>
        </motion.div>

        {/* Feedback form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-[#a8cf9c] via-[#f3dba9] to-[#b4dfd0] opacity-70 blur-lg" />

          <div className="relative rounded-[1.8rem] border border-white/80 bg-white/85 p-6 shadow-2xl shadow-[#31583d]/10 backdrop-blur-xl sm:p-9">
            <div className="mb-7">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#78a36e]">
                Customer Feedback
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#193e2b] sm:text-3xl">
                We'd love to hear from you!
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Share your honest experience with us.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#31583d]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  maxLength={100}
                  required
                  className="w-full rounded-xl border border-[#dce8d8] bg-[#f8fbf6] px-4 py-3.5 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#78a36e] focus:ring-4 focus:ring-[#78a36e]/10"
                />
              </div>

              {/* Product */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#31583d]">
                  Product Name
                </label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="Which product did you try?"
                  maxLength={150}
                  required
                  className="w-full rounded-xl border border-[#dce8d8] bg-[#f8fbf6] px-4 py-3.5 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#78a36e] focus:ring-4 focus:ring-[#78a36e]/10"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-[#31583d]">
                  How was your experience?
                </label>

                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      type="button"
                      whileHover={{ scale: 1.2, rotate: 8 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={() => handleRating(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={formData.rating === star}
                      className={`text-3xl transition-colors ${
                        star <= formData.rating
                          ? "text-[#e6ad3e]"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </motion.button>
                  ))}

                  <span className="ml-2 text-sm font-semibold text-[#78906f]">
                    {formData.rating}/5
                  </span>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#31583d]">
                  Your Feedback
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you loved about our makhana..."
                  rows={4}
                  maxLength={2000}
                  required
                  className="w-full resize-none rounded-xl border border-[#dce8d8] bg-[#f8fbf6] px-4 py-3.5 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-[#78a36e] focus:ring-4 focus:ring-[#78a36e]/10"
                />
                <p className="mt-1 text-right text-xs text-gray-400">
                  {formData.message.length}/2000
                </p>
              </div>

              {/* Status message */}
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-4 text-sm font-medium ${
                    status.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {status.message}
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.97 } : {}}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#315f3e] to-[#548b59] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-green-900/20 transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Your Feedback
                    <span className="text-lg">→</span>
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-gray-400">
                Thank you for helping us grow. Made with 💚
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
