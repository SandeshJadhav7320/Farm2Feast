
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

const pondImage =
  "https://images.pexels.com/photos/19224053/pexels-photo-19224053.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000";

export default function SignUp() {
  const navigate = useNavigate();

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

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError("");

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Frontend validation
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

    // Only backend fields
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

      // Account created → go to sign in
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
    <main className="relative min-h-screen overflow-hidden bg-[#030906] text-white">

      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-amber-400/[0.06] blur-[140px]" />

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] items-center justify-center p-4 sm:p-8 lg:p-12">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-500/15 bg-[#07130d]/80 shadow-2xl shadow-black/50 backdrop-blur-xl lg:grid-cols-2">

          {/* LEFT SIDE - IMAGE & BRANDING */}
          <div className="relative hidden min-h-[850px] overflow-hidden lg:block">

            {/* Background image */}
            <img
              src={pondImage}
              alt="Beautiful natural pond in Mithila"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark image overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030906]/80 via-[#030906]/45 to-[#030906]/95" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 to-transparent" />

            {/* Image content */}
            <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">

              {/* Brand */}
              <Link to="/" className="group inline-flex w-fit items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400/10 text-emerald-300 backdrop-blur-xl transition group-hover:bg-emerald-400/20">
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

              {/* Main message */}
              <div className="max-w-lg">

                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-950/40 px-4 py-2 backdrop-blur-md">
                  <Sparkles size={14} className="text-amber-400" />
                  <span className="text-xs font-medium tracking-wider text-emerald-100">
                    JOIN THE FARM2FEAST FAMILY
                  </span>
                </div>

                <h1 className="font-display text-5xl font-bold leading-[1.1] text-white xl:text-6xl">
                  A Healthier
                  <br />
                  <span className="text-emerald-300">
                    You Starts
                  </span>
                  <br />
                  Here.
                </h1>

                <p className="mt-6 max-w-sm text-lg leading-relaxed text-gray-200/80">
                  Good Food. Good Mood.
                  <br />
                  Create your account and discover the goodness of authentic Mithila makhana.
                </p>

                {/* Brand values */}
                <div className="mt-10 space-y-5">

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
                      <Leaf size={21} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        100% Natural Goodness
                      </p>
                      <p className="text-sm text-gray-300/70">
                        Pure ingredients from the heart of Mithila
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-400/10 text-amber-300">
                      <ShieldCheck size={21} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        Quality You Can Trust
                      </p>
                      <p className="text-sm text-gray-300/70">
                        Carefully baked and freshly packed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
                      <Sparkles size={21} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        Better Everyday Snacking
                      </p>
                      <p className="text-sm text-gray-300/70">
                        Make every snack a healthier choice
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom text */}
              <div className="flex items-center justify-between border-t border-white/15 pt-6">
                <p className="text-xs tracking-wide text-gray-300">
                  A taste of Mithila in every bite.
                </p>

                <div className="flex items-center gap-2 text-xs text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  Naturally Good
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE - SIGNUP FORM */}
          <div className="relative flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-14">

            {/* Mobile background glow */}
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px] lg:hidden" />

            <div className="relative w-full max-w-md">

              {/* Back to Home */}
              <Link
                to="/"
                className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-300"
              >
                <ArrowLeft size={17} />
                Back to Home
              </Link>

              {/* Mobile brand */}
              <div className="mb-8 flex items-center gap-3 lg:hidden">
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
              <div className="mb-7 text-center">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 text-emerald-300 shadow-lg shadow-emerald-950/30">
                  <User size={26} />
                </div>

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                  Become a Member
                </span>

                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Create Account
                </h2>

                <p className="mt-3 text-sm text-gray-400">
                  Join Farm2Feast and discover premium Makhana
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3"
                >
                  <p className="text-sm text-red-300">
                    {error}
                  </p>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Full Name
                  </label>

                  <div className="group relative">
                    <User
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-emerald-400"
                    />

                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      disabled={loading}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />
                  </div>
                </div>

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
                      name="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      disabled={loading}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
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
                      name="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      disabled={loading}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-12 text-sm text-white outline-none transition-all placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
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

                  <p className="mt-2 text-xs text-gray-600">
                    Use at least 6 characters.
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Confirm Password
                  </label>

                  <div className="group relative">
                    <Lock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-emerald-400"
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
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-12 text-sm text-white outline-none transition-all placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      disabled={loading}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-emerald-400 disabled:opacity-50"
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>

                  {/* Live password match indicator */}
                  {form.confirmPassword && (
                    <p
                      className={`mt-2 flex items-center gap-1.5 text-xs ${
                        passwordsMatch
                          ? "text-emerald-400"
                          : "text-red-400"
                      }`}
                    >
                      {passwordsMatch ? (
                        <>
                          <CheckCircle2 size={14} />
                          Passwords match
                        </>
                      ) : (
                        "Passwords do not match"
                      )}
                    </p>
                  )}
                </div>

                {/* Terms */}
                <label className="flex cursor-pointer items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      setError("");
                    }}
                    disabled={loading}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-white/20 bg-white/5 accent-emerald-500 focus:ring-emerald-500"
                  />

                  <span className="text-xs leading-relaxed text-gray-400">
                    I agree to the{" "}
                    <span className="font-medium text-emerald-400">
                      Terms & Conditions
                    </span>{" "}
                    and{" "}
                    <span className="font-medium text-emerald-400">
                      Privacy Policy
                    </span>
                    .
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative mt-3 flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 py-4 font-semibold text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-emerald-400 hover:shadow-xl hover:shadow-emerald-900/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <span>
                    {loading ? "Creating Account..." : "Create Account"}
                  </span>

                  {!loading && (
                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs uppercase tracking-widest text-gray-600">
                  Welcome to the Family
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Sign In */}
              <div className="text-center">
                <p className="text-sm text-gray-400">
                  Already have an account?{" "}
                  <Link
                    to="/signin"
                    className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                  >
                    Sign In
                  </Link>
                </p>
              </div>

              {/* Security note */}
              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-600">
                <ShieldCheck size={15} className="text-emerald-500" />
                Your information is protected.
              </div>

              {/* Copyright */}
              <p className="mt-6 text-center text-xs text-gray-700">
                © {new Date().getFullYear()} Farm2Feast. All rights reserved.
              </p>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
