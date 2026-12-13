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

import { motion, useReducedMotion } from "framer-motion";

const VIDEO_PATH = "/videos/signin.mp4";

const panelVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.99,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut" as const,
    },
  },
};

const floatingItems = [
  { left: "8%", top: "15%", delay: 0, size: 9 },
  { left: "20%", top: "78%", delay: 1, size: 7 },
  { left: "40%", top: "12%", delay: 2, size: 8 },
  { left: "65%", top: "85%", delay: 0.5, size: 10 },
  { left: "85%", top: "20%", delay: 1.5, size: 7 },
  { left: "92%", top: "65%", delay: 2.5, size: 9 },
];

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
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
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

      sessionStorage.setItem("token", data.token);

      const user = {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
      };

      sessionStorage.setItem("user", JSON.stringify(user));

      const role = String(data.role).toUpperCase();

      if (role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (role === "USER") {
        navigate("/");
      } else {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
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
    <main className="relative min-h-screen overflow-hidden bg-[#f7f5eb] text-[#24382b]">

      {/* ANIMATED BACKGROUND */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fffdf5] via-[#f1f5e9] to-[#e9efdc]" />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 70, -30, 0],
                  y: [0, 40, -30, 0],
                  scale: [1, 1.15, 0.9, 1],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-emerald-400/15 blur-[120px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -70, 30, 0],
                  y: [0, -40, 30, 0],
                  scale: [1, 1.15, 0.85, 1],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-amber-300/20 blur-[130px]"
        />

        {floatingItems.map((item, index) => (
          <motion.div
            key={index}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -25, 0],
                    opacity: [0.2, 0.7, 0.2],
                    rotate: [0, 180, 360],
                  }
            }
            transition={{
              duration: 8 + index,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: item.left,
              top: item.top,
              width: item.size,
              height: item.size,
            }}
            className="absolute rounded-full bg-amber-500/40 shadow-[0_0_15px_rgba(217,160,50,0.3)]"
          />
        ))}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#385b35 1px, transparent 1px)",
            backgroundSize: "25px 25px",
          }}
        />
      </div>

      {/* MAIN CONTENT */}

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] items-center justify-center p-3 sm:p-5 lg:p-7">

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={panelVariants}
          className="grid w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/75 shadow-[0_25px_80px_rgba(43,69,39,0.16)] backdrop-blur-2xl lg:min-h-[590px] lg:grid-cols-[1.1fr_0.9fr]"
        >

          {/* LEFT SIDE - VIDEO */}

          <div className="relative flex min-h-[230px] overflow-hidden sm:min-h-[280px] lg:min-h-[590px]">

            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src={VIDEO_PATH} type="video/mp4" />
              Your browser does not support video playback.
            </video>

            <div className="absolute inset-0 bg-gradient-to-b from-[#102c1c]/65 via-[#183c25]/30 to-[#102719]/90" />

            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 to-transparent" />

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      opacity: [0.1, 0.3, 0.1],
                    }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 via-transparent to-amber-300/20"
            />

            <div className="relative z-10 flex min-h-full w-full flex-col justify-between p-5 sm:p-7 lg:p-8 xl:p-10">

              {/* BRAND */}

              <motion.div variants={itemVariants}>
                <Link to="/" className="group inline-flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-emerald-200 backdrop-blur-xl transition-all duration-300 group-hover:rotate-6 group-hover:bg-white/25">
                    <Leaf size={25} />
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                      Farm<span className="text-amber-400">2</span>Feast
                    </h2>

                    <p className="text-[10px] uppercase tracking-[0.3em] text-emerald-100/80">
                      From Mithila, With Love
                    </p>
                  </div>
                </Link>
              </motion.div>

              {/* MAIN MESSAGE */}

              <motion.div variants={itemVariants} className="my-5 max-w-lg">

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-950/35 px-3 py-1.5 backdrop-blur-md">
                  <Sparkles size={14} className="text-amber-400" />

                  <span className="text-[11px] font-semibold tracking-wider text-emerald-50">
                    PURE. NATURAL. AUTHENTIC.
                  </span>
                </div>

                <h1 className="font-display text-3xl font-bold leading-[1.12] text-white sm:text-4xl xl:text-5xl">
                  Nature's Goodness,
                  <br />
                  <span className="bg-gradient-to-r from-emerald-200 via-lime-300 to-amber-300 bg-clip-text text-transparent">
                    In Every Bite.
                  </span>
                </h1>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85 sm:text-base">
                  Experience the crunch of premium makhana and the goodness
                  of nature's finest dry fruits. Healthy snacking starts here.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 backdrop-blur-md">
                    <Leaf size={16} className="text-lime-300" />
                    <span className="text-xs font-medium text-white">
                      100% Natural
                    </span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 backdrop-blur-md">
                    <ShieldCheck size={16} className="text-amber-300" />
                    <span className="text-xs font-medium text-white">
                      Premium Quality
                    </span>
                  </div>

                </div>
              </motion.div>

              {/* BOTTOM */}

              <motion.div
                variants={itemVariants}
                className="flex items-center justify-between border-t border-white/20 pt-4"
              >
                <p className="text-xs tracking-wide text-white/80">
                  A taste of Mithila in every bite.
                </p>

                <div className="flex items-center gap-2 text-xs text-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.8)]" />
                  Naturally Good
                </div>
              </motion.div>

            </div>
          </div>

          {/* RIGHT SIDE - SIGN IN FORM */}

          <div className="relative flex items-center justify-center px-5 py-6 sm:px-8 sm:py-8 lg:px-9 lg:py-6">

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-amber-300/15 blur-[100px]" />

            <motion.div
              variants={itemVariants}
              className="relative w-full max-w-sm"
            >

              {/* BACK TO HOME */}

              <Link
                to="/"
                className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#788675] transition-colors hover:text-emerald-700"
              >
                <ArrowLeft size={16} />
                Back to Home
              </Link>

              {/* MOBILE BRAND */}

              <div className="mb-5 flex items-center gap-3 lg:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Leaf size={22} />
                </div>

                <div>
                  <h2 className="font-display text-xl font-bold text-[#24452e]">
                    Farm<span className="text-amber-600">2</span>Feast
                  </h2>

                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#87947e]">
                    From Mithila, With Love
                  </p>
                </div>
              </div>

              {/* HEADER */}

              <div className="mb-5 text-center">

                <motion.div
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          rotate: 8,
                          scale: 1.08,
                        }
                  }
                  className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-100 to-lime-50 text-emerald-700 shadow-lg shadow-emerald-900/10"
                >
                  <Lock size={24} />
                </motion.div>

                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-700">
                  Your Account
                </span>

                <h2 className="mt-1 font-display text-3xl font-bold text-[#253d2c]">
                  Welcome Back
                </h2>

                <p className="mt-2 text-sm text-[#899487]">
                  Sign in to your Farm2Feast account
                </p>

              </div>

              {/* ERROR */}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5"
                >
                  <p className="text-sm text-red-600">{error}</p>
                </motion.div>
              )}

              {/* LOGIN FORM */}

              <form onSubmit={handleSubmit} className="space-y-3.5">

                {/* EMAIL */}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-semibold text-[#465647]"
                  >
                    Email Address
                  </label>

                  <div className="group relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors group-focus-within:text-emerald-600"
                    />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      autoComplete="email"
                      disabled={loading}
                      required
                      className="w-full rounded-xl border border-[#dfe7d9] bg-white/80 py-3 pl-11 pr-4 text-sm text-[#304333] outline-none transition-all duration-300 placeholder:text-[#a6b0a2] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* PASSWORD */}

                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-sm font-semibold text-[#465647]"
                  >
                    Password
                  </label>

                  <div className="group relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors group-focus-within:text-emerald-600"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={loading}
                      required
                      className="w-full rounded-xl border border-[#dfe7d9] bg-white/80 py-3 pl-11 pr-12 text-sm text-[#304333] outline-none transition-all duration-300 placeholder:text-[#a6b0a2] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors hover:text-emerald-700 disabled:opacity-50"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* FORGOT PASSWORD */}

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* SUBMIT BUTTON */}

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
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#247443] via-[#26834b] to-[#348b4d] py-3 font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-900/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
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
                    className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  <span className="relative z-10">
                    {loading ? "Signing In..." : "Sign In"}
                  </span>

                  {!loading && (
                    <ArrowRight
                      size={18}
                      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </motion.button>
              </form>

              {/* DIVIDER */}

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#e0e7dc]" />

                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a0aa9b]">
                  Secure Access
                </span>

                <div className="h-px flex-1 bg-[#e0e7dc]" />
              </div>

              {/* SIGN UP */}

              <div className="text-center">
                <p className="text-sm text-[#859182]">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="font-bold text-emerald-700 transition-colors hover:text-emerald-900"
                  >
                    Create Account
                  </Link>
                </p>
              </div>

              {/* SECURITY NOTE */}

              <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-[#9aa596]">
                <ShieldCheck size={15} className="text-emerald-600" />
                Your account is protected with secure sign-in.
              </div>

            </motion.div>
          </div>

        </motion.div>
      </div>
    </main>
  );
}