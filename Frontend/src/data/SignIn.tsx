
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { useState, type FormEvent } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

const pondImage =
  "https://images.pexels.com/photos/19224053/pexels-photo-19224053.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000";

const particles = [
  { left: "8%", top: "15%", delay: 0, duration: 8 },
  { left: "18%", top: "75%", delay: 1, duration: 10 },
  { left: "35%", top: "30%", delay: 2, duration: 9 },
  { left: "52%", top: "85%", delay: 0.5, duration: 11 },
  { left: "68%", top: "18%", delay: 1.5, duration: 8 },
  { left: "82%", top: "60%", delay: 2.5, duration: 10 },
  { left: "93%", top: "35%", delay: 1, duration: 9 },
  { left: "42%", top: "55%", delay: 3, duration: 12 },
];

const panelVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function SignIn() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://farm2feast.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      console.log("Login response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password."
        );
      }

      if (!data.token) {
        throw new Error(
          "Login successful, but no JWT token was returned by the server."
        );
      }

      if (!data.role) {
        throw new Error(
          "Login successful, but no user role was returned by the server."
        );
      }

      // Store JWT token
      sessionStorage.setItem("token", data.token);

      // Store user information
      const user = {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
      };

      sessionStorage.setItem("user", JSON.stringify(user));

      console.log("JWT stored successfully.");
      console.log("Logged in role:", data.role);

      // Role-based redirect
      const role = String(data.role).toUpperCase();

      if (role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (role === "USER") {
        navigate("/");
      } else {
        setError("Unknown user role.");
      }
    } catch (err) {
      console.error("Login error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030906] text-white">

      {/* ==========================================
          ANIMATED BACKGROUND
      ========================================== */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#06170e] via-[#030906] to-[#101509]" />

        {/* Emerald floating glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 100, -40, 0],
                  y: [0, 70, -50, 0],
                  scale: [1, 1.2, 0.9, 1],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-emerald-500/15 blur-[130px]"
        />

        {/* Golden floating glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -90, 40, 0],
                  y: [0, -60, 50, 0],
                  scale: [1, 0.85, 1.15, 1],
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-48 -right-32 h-[600px] w-[600px] rounded-full bg-amber-400/10 blur-[140px]"
        />

        {/* Center green glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  opacity: [0.15, 0.35, 0.15],
                  scale: [1, 1.25, 1],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/10 blur-[120px]"
        />

        {/* Floating particles */}
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -35, 0],
                    opacity: [0.15, 0.7, 0.15],
                    scale: [0.7, 1.2, 0.7],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: particle.left,
              top: particle.top,
            }}
            className="absolute h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_15px_rgba(110,231,183,0.8)]"
          />
        ))}

        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* Moving light line */}
        {!shouldReduceMotion && (
          <motion.div
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-0 top-[25%] h-px w-1/2 bg-gradient-to-r from-transparent via-emerald-300/20 to-transparent"
          />
        )}
      </div>

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] items-center justify-center p-4 sm:p-8 lg:p-12">

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={panelVariants}
          className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-[#07130d]/80 shadow-[0_30px_100px_rgba(0,0,0,0.65)] backdrop-blur-2xl lg:min-h-[720px] lg:grid-cols-2"
        >

          {/* ==========================================
              LEFT SIDE - IMAGE & BRANDING
          ========================================== */}

          <div className="relative hidden min-h-[720px] overflow-hidden lg:block">

            {/* Background image */}
            <motion.img
              initial={shouldReduceMotion ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 2,
                ease: "easeOut",
              }}
              src={pondImage}
              alt="Beautiful natural pond in Mithila"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Image overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030906]/75 via-[#030906]/40 to-[#030906]/95" />

            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 to-transparent" />

            {/* Animated image glow */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      opacity: [0.15, 0.4, 0.15],
                    }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-transparent to-amber-300/10"
            />

            {/* Image content */}
            <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">

              {/* Brand */}
              <motion.div variants={itemVariants}>
                <Link
                  to="/"
                  className="group inline-flex w-fit items-center gap-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300 backdrop-blur-xl transition-all duration-300 group-hover:rotate-6 group-hover:bg-emerald-400/20">
                    <Leaf size={27} />
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                      Farm<span className="text-amber-400">2</span>Feast
                    </h2>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-200/70">
                      From Mithila, With Love
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* Main message */}
              <motion.div
                variants={itemVariants}
                className="max-w-lg"
              >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-950/40 px-4 py-2 backdrop-blur-md">
                  <Sparkles size={14} className="text-amber-400" />

                  <span className="text-xs font-medium tracking-wider text-emerald-100">
                    PURE. NATURAL. AUTHENTIC.
                  </span>
                </div>

                <h1 className="font-display text-5xl font-bold leading-[1.1] text-white xl:text-6xl">
                  Welcome
                  <br />
                  <span className="bg-gradient-to-r from-emerald-200 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
                    Back!
                  </span>
                </h1>

                <p className="mt-6 max-w-sm text-lg leading-relaxed text-gray-200/80">
                  Good Food. Good Mood.
                  <br />
                  Sign in to continue your healthy snacking journey.
                </p>

                {/* Brand values */}
                <div className="mt-10 flex flex-wrap gap-3">

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:border-emerald-300/40 hover:bg-emerald-500/10">
                    <Leaf size={17} className="text-emerald-400" />

                    <span className="text-xs font-medium text-gray-200">
                      Pure Ingredients
                    </span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:border-amber-300/40 hover:bg-amber-500/10">
                    <ShieldCheck size={17} className="text-amber-400" />

                    <span className="text-xs font-medium text-gray-200">
                      Quality First
                    </span>
                  </div>

                </div>
              </motion.div>

              {/* Bottom text */}
              <motion.div
                variants={itemVariants}
                className="flex items-center justify-between border-t border-white/15 pt-6"
              >
                <p className="text-xs tracking-wide text-gray-300">
                  A taste of Mithila in every bite.
                </p>

                <div className="flex items-center gap-2 text-xs text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  Naturally Good
                </div>
              </motion.div>

            </div>
          </div>

          {/* ==========================================
              RIGHT SIDE - SIGN IN FORM
          ========================================== */}

          <div className="relative flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">

            {/* Mobile background glow */}
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px] lg:hidden" />

            <motion.div
              variants={itemVariants}
              className="relative w-full max-w-md"
            >

              {/* Back to Home */}
              <Link
                to="/"
                className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-300"
              >
                <ArrowLeft size={17} />
                Back to Home
              </Link>

              {/* Mobile brand */}
              <div className="mb-9 flex items-center gap-3 lg:hidden">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Leaf size={24} />
                </div>

                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Farm<span className="text-amber-400">2</span>Feast
                  </h2>

                  <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                    From Mithila, With Love
                  </p>
                </div>
              </div>

              {/* Header */}
              <div className="mb-8 text-center">

                <motion.div
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          rotate: 8,
                          scale: 1.08,
                        }
                  }
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 text-emerald-300 shadow-lg shadow-emerald-950/30"
                >
                  <Lock size={28} />
                </motion.div>

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                  Your Account
                </span>

                <h2 className="mt-2 font-display text-4xl font-bold text-white">
                  Welcome Back
                </h2>

                <p className="mt-3 text-sm text-gray-400">
                  Sign in to your Farm2Feast account
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3"
                >
                  <p className="text-sm text-red-300">
                    {error}
                  </p>
                </motion.div>
              )}

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Email Address
                  </label>

                  <div className="group relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-emerald-400"
                    />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      autoComplete="email"
                      disabled={loading}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Password
                  </label>

                  <div className="group relative">
                    <Lock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-emerald-400"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={loading}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-12 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-emerald-400 disabled:opacity-50"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={
                    shouldReduceMotion || loading
                      ? {}
                      : {
                          scale: 1.015,
                          y: -2,
                        }
                  }
                  whileTap={
                    shouldReduceMotion || loading
                      ? {}
                      : {
                          scale: 0.98,
                        }
                  }
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 py-4 font-semibold text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:from-emerald-500 hover:to-emerald-400 hover:shadow-xl hover:shadow-emerald-900/40 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {/* Button shine */}
                  <motion.span
                    animate={
                      shouldReduceMotion
                        ? {}
                        : {
                            x: ["-150%", "250%"],
                          }
                    }
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />

                  <span className="relative z-10">
                    {loading ? "Signing In..." : "Sign In"}
                  </span>

                  {!loading && (
                    <ArrowRight
                      size={19}
                      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </motion.button>
              </form>

              {/* Divider */}
              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs uppercase tracking-widest text-gray-600">
                  Secure Access
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Sign Up */}
              <div className="text-center">
                <p className="text-sm text-gray-400">
                  Don't have an account?{" "}

                  <Link
                    to="/signup"
                    className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    Create Account
                  </Link>
                </p>
              </div>

              {/* Security note */}
              <div className="mt-10 flex items-center justify-center gap-2 text-xs text-gray-600">
                <ShieldCheck size={15} className="text-emerald-500" />

                Your account is protected with secure sign-in.
              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
