
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MessageSquareText,
  Send,
  User,
  Package,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Leaf,
} from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = "https://farm2feast.onrender.com/api/feedback";

export default function UserFeedback() {
  const [userName, setUserName] = useState("");
  const [productName, setProductName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);

    const feedbackData = {
      userName: userName.trim(),
      productName: productName.trim(),
      message: message.trim(),
      rating,
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(feedbackData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || "Unable to submit feedback. Please try again."
        );
      }

      setSuccess("Thank you! Your feedback has been submitted.");
      setUserName("");
      setProductName("");
      setMessage("");
      setRating(5);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="feedback-hero relative isolate min-h-[calc(100svh-76px)] overflow-hidden px-4 py-5 text-[#174D2B] sm:py-7">

      {/* HERO BACKGROUND */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9]" />

      {/* BACKGROUND GLOWS */}
      <div className="feedback-glow feedback-glow-one" />
      <div className="feedback-glow feedback-glow-two" />
      <div className="feedback-glow feedback-glow-three" />

      {/* SOFT LIGHT */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.85),transparent_65%)]" />

      {/* FLOATING LEAVES */}
      <div className="feedback-leaf feedback-leaf-one"><Leaf /></div>
      <div className="feedback-leaf feedback-leaf-two"><Leaf /></div>
      <div className="feedback-leaf feedback-leaf-three"><Leaf /></div>
      <div className="feedback-leaf feedback-leaf-four"><Leaf /></div>

      {/* FLOATING PARTICLES */}
      {Array.from({ length: 16 }).map((_, index) => (
        <span
          key={index}
          className="feedback-particle"
          style={{
            left: `${(index * 37 + 11) % 100}%`,
            top: `${(index * 29 + 13) % 100}%`,
            animationDelay: `${(index % 6) * 0.8}s`,
            animationDuration: `${6 + (index % 5)}s`,
          }}
        />
      ))}

      {/* COMPACT FORM CONTAINER */}
      <div className="relative z-10 mx-auto max-w-md">

        {/* FEEDBACK CARD */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="overflow-hidden rounded-[22px] border border-white/80 bg-white/90 shadow-[0_18px_55px_rgba(23,77,43,0.14)] backdrop-blur-xl"
        >

          {/* SMALL HEADER */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#174D2B] via-[#28613A] to-[#568A3D] px-5 py-4 text-center text-white">

            <div className="absolute -right-8 -top-12 h-28 w-28 rounded-full border border-white/15" />
            <div className="absolute -bottom-16 -left-8 h-32 w-32 rounded-full border border-white/15" />

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 shadow-lg"
            >
              <MessageSquareText size={21} />
            </motion.div>

            <h1 className="relative text-xl font-extrabold tracking-tight sm:text-2xl">
              Share Your Feedback<span className="text-[#E8B83F]">.</span>
            </h1>

            <p className="relative mt-1.5 text-[11px] leading-5 text-white/80 sm:text-xs">
              We value your experience. Tell us what you think!
            </p>
          </div>

          {/* COMPACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-3.5 px-4 py-4 sm:px-6"
          >

            {/* NAME */}
            <div>
              <label
                htmlFor="userName"
                className="mb-1 block text-xs font-bold text-[#263B2B]"
              >
                Your Name
              </label>

              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B9F45]"
                />
                <input
                  id="userName"
                  type="text"
                  required
                  maxLength={80}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-[#DCE7DC] bg-[#FBFDF9] py-2.5 pl-9 pr-3 text-xs text-[#174D2B] outline-none transition placeholder:text-[#91A18F] focus:border-[#6B9F45] focus:ring-2 focus:ring-[#6B9F45]/10"
                />
              </div>
            </div>

            {/* PRODUCT NAME */}
            <div>
              <label
                htmlFor="productName"
                className="mb-1 block text-xs font-bold text-[#263B2B]"
              >
                Product Name
              </label>

              <div className="relative">
                <Package
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B9F45]"
                />
                <input
                  id="productName"
                  type="text"
                  required
                  maxLength={120}
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-[#DCE7DC] bg-[#FBFDF9] py-2.5 pl-9 pr-3 text-xs text-[#174D2B] outline-none transition placeholder:text-[#91A18F] focus:border-[#6B9F45] focus:ring-2 focus:ring-[#6B9F45]/10"
                />
              </div>
            </div>

            {/* RATING */}
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#263B2B]">
                Rate Your Experience
              </label>

              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <motion.button
                    key={value}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    aria-pressed={rating === value}
                    className="rounded-md p-0.5 focus:outline-none focus:ring-2 focus:ring-[#6B9F45]/40"
                  >
                    <Star
                      size={22}
                      className={
                        value <= rating
                          ? "fill-[#E8B83F] text-[#E8B83F]"
                          : "fill-transparent text-gray-300"
                      }
                    />
                  </motion.button>
                ))}

                <span className="ml-2 text-[11px] font-bold text-[#6B806D]">
                  {rating}/5
                </span>
              </div>
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-xs font-bold text-[#263B2B]"
              >
                Your Feedback
              </label>

              <textarea
                id="message"
                required
                minLength={5}
                maxLength={1000}
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your experience with us..."
                className="w-full resize-none rounded-lg border border-[#DCE7DC] bg-[#FBFDF9] px-3 py-2.5 text-xs leading-5 text-[#174D2B] outline-none transition placeholder:text-[#91A18F] focus:border-[#6B9F45] focus:ring-2 focus:ring-[#6B9F45]/10"
              />

              <p className="mt-0.5 text-right text-[10px] text-[#91A18F]">
                {message.length}/1000
              </p>
            </div>

            {/* SUCCESS */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-2.5 text-xs text-green-800"
              >
                <CheckCircle2 size={16} className="shrink-0" />
                {success}
              </motion.div>
            )}

            {/* ERROR */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700"
              >
                <AlertCircle size={16} className="shrink-0" />
                {error}
              </motion.div>
            )}

            {/* SUBMIT BUTTON */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? {} : { y: -2 }}
              whileTap={loading ? {} : { scale: 0.98 }}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#174D2B] to-[#47754B] px-4 py-3 text-xs font-bold text-white shadow-[0_7px_18px_rgba(23,77,43,0.20)] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(23,77,43,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Feedback
                  <Send
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </motion.button>

            <p className="text-center text-[10px] text-[#819181]">
              Thank you for supporting Narayan Makhana!
            </p>
          </form>
        </motion.div>
      </div>

      {/* HERO BACKGROUND ANIMATIONS */}
      <style>{`
        .feedback-glow {
          position: absolute;
          z-index: -20;
          border-radius: 9999px;
          filter: blur(85px);
          pointer-events: none;
          animation: feedbackGlow 12s ease-in-out infinite alternate;
        }

        .feedback-glow-one {
          width: 400px;
          height: 400px;
          top: -100px;
          left: -100px;
          background: rgba(112,160,77,0.22);
        }

        .feedback-glow-two {
          width: 450px;
          height: 450px;
          right: -150px;
          top: 10%;
          background: rgba(232,184,63,0.18);
          animation-delay: 2s;
        }

        .feedback-glow-three {
          width: 350px;
          height: 350px;
          bottom: -150px;
          left: 35%;
          background: rgba(60,125,65,0.15);
          animation-delay: 4s;
        }

        .feedback-leaf {
          position: absolute;
          z-index: -5;
          color: rgba(72,125,55,0.16);
          pointer-events: none;
        }

        .feedback-leaf svg {
          width: 100%;
          height: 100%;
          stroke-width: 1;
        }

        .feedback-leaf-one {
          width: 85px;
          height: 85px;
          left: 5%;
          top: 18%;
          animation: feedbackLeaf 9s ease-in-out infinite;
        }

        .feedback-leaf-two {
          width: 110px;
          height: 110px;
          right: 5%;
          bottom: 16%;
          animation: feedbackLeaf 11s ease-in-out infinite reverse;
        }

        .feedback-leaf-three {
          width: 65px;
          height: 65px;
          right: 20%;
          top: 12%;
          animation: feedbackLeaf 8s ease-in-out infinite;
        }

        .feedback-leaf-four {
          width: 75px;
          height: 75px;
          left: 20%;
          bottom: 10%;
          animation: feedbackLeaf 10s ease-in-out infinite reverse;
        }

        .feedback-particle {
          position: absolute;
          z-index: -2;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D9B64C;
          box-shadow: 0 0 12px rgba(217,182,76,0.45);
          opacity: 0.45;
          pointer-events: none;
          animation: feedbackParticle 8s ease-in-out infinite;
        }

        @keyframes feedbackGlow {
          0% { transform: translate(0,0) scale(1); }
          50% { transform: translate(35px,25px) scale(1.12); }
          100% { transform: translate(-25px,-20px) scale(0.95); }
        }

        @keyframes feedbackLeaf {
          0%,100% { transform: translateY(0) rotate(-12deg); }
          50% { transform: translateY(-25px) rotate(12deg); }
        }

        @keyframes feedbackParticle {
          0%,100% {
            transform: translate3d(0,0,0);
            opacity: 0.25;
          }
          50% {
            transform: translate3d(12px,-30px,0);
            opacity: 0.85;
          }
        }

        @media(max-width:640px) {
          .feedback-leaf-one { left:-25px; }
          .feedback-leaf-two { right:-20px; }
          .feedback-glow { filter:blur(65px); }
        }

        @media(prefers-reduced-motion:reduce) {
          .feedback-glow,
          .feedback-leaf,
          .feedback-particle {
            animation:none !important;
          }
        }
      `}</style>
    </section>
  );
}
