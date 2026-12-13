
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Leaf,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import { useState, type ChangeEvent, type FormEvent } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

const VIDEO_PATH = "/videos/signup.mp4";

const panelVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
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

export default function SignUp() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Form input handling
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setError("");

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Registration
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!form.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the Terms & Conditions to continue.");
      return;
    }

    const userData = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    };

    try {
      setLoading(true);

      const response = await fetch(
        "https://farm2feast.onrender.com/api/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to create account. Please try again."
        );
      }

      console.log("Account created successfully:", data);

      navigate("/signin");
    } catch (err) {
      console.error("Signup error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const passwordsMatch =
    form.password.length > 0 &&
    form.confirmPassword.length > 0 &&
    form.password === form.confirmPassword;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f5eb] text-[#263d2d]">

      {/* =========================================
          FRESH ANIMATED BACKGROUND
      ========================================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        {/* Main cream gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#fffdf5] via-[#f1f5e9] to-[#e9efdc]" />

        {/* Emerald animated glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 90, -30, 0],
                  y: [0, 60, -40, 0],
                  scale: [1, 1.2, 0.9, 1],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-emerald-400/15 blur-[120px]"
        />

        {/* Golden animated glow */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -80, 30, 0],
                  y: [0, -50, 40, 0],
                  scale: [1, 1.15, 0.85, 1],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -right-32 h-[550px] w-[550px] rounded-full bg-amber-300/20 blur-[130px]"
        />

        {/* Floating particles */}
        {floatingItems.map((item, index) => (
          <motion.div
            key={index}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -30, 0],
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

        {/* Subtle background texture */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#385b35 1px, transparent 1px)",
            backgroundSize: "25px 25px",
          }}
        />
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] items-center justify-center px-3 py-5 sm:px-6 lg:px-8">

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={panelVariants}
          className="grid w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 shadow-[0_30px_100px_rgba(43,69,39,0.16)] backdrop-blur-2xl lg:grid-cols-[1.2fr_0.8fr]"
        >

          {/* =====================================
              LEFT SIDE - WIDE VIDEO SECTION
          ===================================== */}

          <div className="relative flex min-h-[230px] overflow-hidden sm:min-h-[280px] lg:min-h-[680px]">

            {/* Flow AI Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source
                src={VIDEO_PATH}
                type="video/mp4"
              />

              Your browser does not support video playback.
            </video>

            {/* Video overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#102c1c]/65 via-[#183c25]/35 to-[#102719]/90" />

            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 to-transparent" />

            {/* Animated video glow */}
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

            {/* Video content */}
            <div className="relative z-10 flex min-h-full w-full flex-col justify-between p-6 sm:p-9 lg:p-10 xl:p-12">

              {/* Brand */}
              <motion.div variants={itemVariants}>
                <Link
                  to="/"
                  className="group inline-flex w-fit items-center gap-3"
                >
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

              {/* Main message */}
              <motion.div
                variants={itemVariants}
                className="my-8 max-w-lg"
              >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-950/35 px-4 py-2 backdrop-blur-md">
                  <Sparkles size={15} className="text-amber-400" />

                  <span className="text-xs font-semibold tracking-wider text-emerald-50">
                    JOIN THE FARM2FEAST FAMILY
                  </span>
                </div>

                <h1 className="font-display text-4xl font-bold leading-[1.12] text-white sm:text-5xl xl:text-6xl">
                  A Healthier
                  <br />

                  <span className="bg-gradient-to-r from-emerald-200 via-lime-300 to-amber-300 bg-clip-text text-transparent">
                    You Starts
                  </span>

                  <br />
                  Here.
                </h1>

                <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-lg">
                  Good Food. Good Mood.
                  <br />

                  Create your account and discover the goodness
                  of authentic Mithila makhana and premium dry fruits.
                </p>

                {/* Brand benefits */}
                <div className="mt-7 space-y-4">

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
                      <Leaf size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        100% Natural Goodness
                      </p>

                      <p className="text-sm text-gray-200/75">
                        Pure ingredients from the heart of Mithila
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-400/10 text-amber-300">
                      <ShieldCheck size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        Quality You Can Trust
                      </p>

                      <p className="text-sm text-gray-200/75">
                        Carefully selected and freshly packed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
                      <Sparkles size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        Better Everyday Snacking
                      </p>

                      <p className="text-sm text-gray-200/75">
                        Make every snack a healthier choice
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>

              {/* Bottom text */}
              <motion.div
                variants={itemVariants}
                className="flex items-center justify-between border-t border-white/20 pt-5"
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

          {/* =====================================
              RIGHT SIDE - COMPACT SIGNUP FORM
          ===================================== */}

          <div className="relative flex items-center justify-center px-5 py-7 sm:px-9 sm:py-9 lg:px-8 lg:py-8 xl:px-10">

            {/* Decorative glows */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-300/15 blur-[100px]" />

            <motion.div
              variants={itemVariants}
              className="relative w-full max-w-md"
            >

              {/* Back to Home */}
              <Link
                to="/"
                className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#788675] transition-colors hover:text-emerald-700"
              >
                <ArrowLeft size={16} />
                Back to Home
              </Link>

              {/* Mobile brand */}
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

              {/* Header */}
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
                  <User size={24} />
                </motion.div>

                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-700">
                  Become a Member
                </span>

                <h2 className="mt-1 font-display text-3xl font-bold text-[#253d2c]">
                  Create Account
                </h2>

                <p className="mt-1.5 text-xs text-[#899487]">
                  Join Farm2Feast and discover premium Makhana.
                </p>

              </div>

              {/* Error message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5"
                >
                  <p className="text-sm text-red-600">
                    {error}
                  </p>
                </motion.div>
              )}

              {/* Registration form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-3.5"
              >

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-semibold text-[#465647]"
                  >
                    Full Name
                  </label>

                  <div className="group relative">
                    <User
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors group-focus-within:text-emerald-600"
                    />

                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      disabled={loading}
                      className="w-full rounded-xl border border-[#dfe7d9] bg-white/80 py-3 pl-10 pr-4 text-sm text-[#304333] outline-none transition-all placeholder:text-[#a6b0a2] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold text-[#465647]"
                  >
                    Email Address
                  </label>

                  <div className="group relative">
                    <Mail
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors group-focus-within:text-emerald-600"
                    />

                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      disabled={loading}
                      className="w-full rounded-xl border border-[#dfe7d9] bg-white/80 py-3 pl-10 pr-4 text-sm text-[#304333] outline-none transition-all placeholder:text-[#a6b0a2] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 block text-xs font-semibold text-[#465647]"
                  >
                    Password
                  </label>

                  <div className="group relative">
                    <Lock
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors group-focus-within:text-emerald-600"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      disabled={loading}
                      className="w-full rounded-xl border border-[#dfe7d9] bg-white/80 py-3 pl-10 pr-11 text-sm text-[#304333] outline-none transition-all placeholder:text-[#a6b0a2] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors hover:text-emerald-700"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>

                  <p className="mt-1 text-[11px] text-[#929e8e]">
                    Use at least 6 characters.
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-1.5 block text-xs font-semibold text-[#465647]"
                  >
                    Confirm Password
                  </label>

                  <div className="group relative">
                    <Lock
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors group-focus-within:text-emerald-600"
                    />

                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      required
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      disabled={loading}
                      className="w-full rounded-xl border border-[#dfe7d9] bg-white/80 py-3 pl-10 pr-11 text-sm text-[#304333] outline-none transition-all placeholder:text-[#a6b0a2] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      disabled={loading}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9aa796] transition-colors hover:text-emerald-700"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>

                  {/* Password match indicator */}
                  {form.confirmPassword && (
                    <p
                      className={`mt-1 flex items-center gap-1.5 text-xs ${
                        passwordsMatch
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}
                    >
                      {passwordsMatch ? (
                        <>
                          <CheckCircle2 size={13} />
                          Passwords match
                        </>
                      ) : (
                        "Passwords do not match"
                      )}
                    </p>
                  )}
                </div>

                {/* Terms and Conditions */}
                <label className="flex cursor-pointer items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      setError("");
                    }}
                    disabled={loading}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#cbd8c5] accent-emerald-600 focus:ring-emerald-500"
                  />

                  <span className="text-xs leading-relaxed text-[#788675]">
                    I agree to the{" "}
                    <span className="font-semibold text-emerald-700">
                      Terms & Conditions
                    </span>{" "}
                    and{" "}
                    <span className="font-semibold text-emerald-700">
                      Privacy Policy
                    </span>
                    .
                  </span>
                </label>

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
                  className="group relative mt-2 flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#247443] via-[#26834b] to-[#348b4d] py-3.5 font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-900/30 disabled:cursor-not-allowed disabled:opacity-60"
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
                    className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  <span className="relative z-10">
                    {loading ? "Creating Account..." : "Create Account"}
                  </span>

                  {!loading && (
                    <ArrowRight
                      size={18}
                      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </motion.button>

              </form>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#e0e7dc]" />

                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#9aa596]">
                  Welcome to the Family
                </span>

                <div className="h-px flex-1 bg-[#e0e7dc]" />
              </div>

              {/* Sign In */}
              <div className="text-center">
                <p className="text-sm text-[#859182]">
                  Already have an account?{" "}

                  <Link
                    to="/signin"
                    className="font-bold text-emerald-700 transition-colors hover:text-emerald-900"
                  >
                    Sign In
                  </Link>
                </p>
              </div>

              {/* Security note */}
              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#9aa596]">
                <ShieldCheck
                  size={15}
                  className="text-emerald-600"
                />

                Your information is protected.
              </div>

              {/* Copyright */}
              <p className="mt-3 text-center text-[11px] text-[#a2ac9e]">
                © {new Date().getFullYear()} Farm2Feast. All rights reserved.
              </p>

            </motion.div>
          </div>

        </motion.div>
      </div>
    </main>
  );
}
