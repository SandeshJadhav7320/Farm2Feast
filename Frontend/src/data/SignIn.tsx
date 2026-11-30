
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

const pondImage =
  "https://images.pexels.com/photos/19224053/pexels-photo-19224053.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000";

export default function SignIn() {
  const navigate = useNavigate();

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

      {/* Background glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-amber-400/[0.06] blur-[140px]" />

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] items-center justify-center p-4 sm:p-8 lg:p-12">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-500/15 bg-[#07130d]/80 shadow-2xl shadow-black/50 backdrop-blur-xl lg:min-h-[720px] lg:grid-cols-2">

          {/* LEFT SIDE - IMAGE & BRANDING */}
          <div className="relative hidden min-h-[720px] overflow-hidden lg:block">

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
                    PURE. NATURAL. AUTHENTIC.
                  </span>
                </div>

                <h1 className="font-display text-5xl font-bold leading-[1.1] text-white xl:text-6xl">
                  Welcome
                  <br />
                  <span className="text-emerald-300">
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
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
                    <Leaf size={17} className="text-emerald-400" />
                    <span className="text-xs font-medium text-gray-200">
                      Pure Ingredients
                    </span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
                    <ShieldCheck size={17} className="text-amber-400" />
                    <span className="text-xs font-medium text-gray-200">
                      Quality First
                    </span>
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

          {/* RIGHT SIDE - SIGN IN FORM */}
          <div className="relative flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">

            {/* Mobile background glow */}
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px] lg:hidden" />

            <div className="relative w-full max-w-md">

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

                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 text-emerald-300 shadow-lg shadow-emerald-950/30">
                  <Lock size={28} />
                </div>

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
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3"
                >
                  <p className="text-sm text-red-300">
                    {error}
                  </p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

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
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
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
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-12 pr-12 text-sm text-white outline-none transition-all placeholder:text-gray-600 hover:border-emerald-500/30 focus:border-emerald-400/60 focus:bg-emerald-500/[0.04] focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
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

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 py-4 font-semibold text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-emerald-400 hover:shadow-xl hover:shadow-emerald-900/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <span className="relative z-10">
                    {loading ? "Signing In..." : "Sign In"}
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

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
