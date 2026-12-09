
import { useEffect, useState } from "react";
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

    const [publishedFeedback, setPublishedFeedback] = useState<
    {
        id: number;
        userName: string;
        productName: string;
        message: string;
        rating: number;
        createdAt: string;
        showToUsers: boolean;
    }[]
    >([]);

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

  useEffect(() => {
  const fetchPublishedFeedback = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/feedback/published`
      );

      if (!response.ok) {
        throw new Error("Could not load customer reviews");
      }

      const data = await response.json();
      setPublishedFeedback(data);
    } catch (error) {
      console.error("Feedback loading error:", error);
    }
  };

  fetchPublishedFeedback();
}, []);

  return (
    
<section className="relative overflow-hidden bg-[#f5f8ef] px-4 py-16 sm:px-6 lg:py-24">
  <div className="mx-auto max-w-6xl">
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-12 text-center"
    >
      <span className="rounded-full bg-[#e3efdf] px-4 py-2 text-xs font-bold tracking-widest text-[#548b59]">
        CUSTOMER LOVE
      </span>

      <h2 className="mt-5 text-3xl font-bold text-[#193e2b] sm:text-5xl">
        What Our Customers Say
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#71816f] sm:text-base">
        Real experiences shared by our happy customers.
      </p>
    </motion.div>

    {publishedFeedback.length === 0 ? (
      <p className="text-center text-sm text-gray-500">
        Our customer stories will appear here soon.
      </p>
    ) : (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {publishedFeedback.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-white bg-white/90 p-7 shadow-lg shadow-green-900/5"
          >
            <div className="flex items-center justify-between">
              <div className="text-2xl tracking-widest text-[#e6ad3e]">
                {"★".repeat(Math.max(0, Math.min(5, item.rating)))}
                {"☆".repeat(5 - Math.max(0, Math.min(5, item.rating)))}
              </div>
              <span className="text-2xl text-[#b7d2ac]">❝</span>
            </div>

            <p className="mt-5 break-words text-sm leading-7 text-[#617666]">
              "{item.message}"
            </p>

            <div className="mt-7 border-t border-[#edf2e9] pt-5">
              <h3 className="font-bold text-[#193e2b]">
                {item.userName}
              </h3>
              <p className="mt-1 text-xs text-[#78906f]">
                {item.productName}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    )}
  </div>
</section>

  );
}
