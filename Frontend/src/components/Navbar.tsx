
import { useState, useEffect } from "react";
import type { MouseEvent } from "react";

import {
  Menu,
  X,
  Phone,
  ShoppingBag,
  ChevronRight,
  LogOut,
  UserRound,
  Package,
  Leaf,
  ArrowRight,
  Building2,
  Sparkles,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "/shop" },
  { label: "Why Us", href: "#features" },
  { label: "Our Story", href: "#story" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Wholesale", href: "#b2b" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!sessionStorage.getItem("token"));
    };

    checkLogin();
    window.addEventListener("auth-change", checkLogin);

    return () => {
      window.removeEventListener("auth-change", checkLogin);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const hash = location.hash;

    if (!hash) {
      setActiveLink("#home");
      return;
    }

    setActiveLink(hash);

    const frame = window.requestAnimationFrame(() => {
      const element = document.getElementById(hash.slice(1));

      if (element) {
        const top =
          element.getBoundingClientRect().top +
          window.scrollY -
          100;

        window.scrollTo({
          top,
          behavior: "smooth",
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);

    if (href === "/shop") {
      navigate("/shop");
      return;
    }

    setActiveLink(href);

    navigate({
      pathname: "/",
      hash: href,
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setIsLoggedIn(false);
    setOpen(false);

    window.dispatchEvent(new Event("auth-change"));

    navigate("/");
  };

  const getLinkActive = (href: string) => {
    if (href === "/shop") {
      return location.pathname.startsWith("/shop");
    }

    return location.pathname === "/" && activeLink === href;
  };

  return (
    <>
      {/* BOTANICAL ANNOUNCEMENT BAR */}

      <div className="relative z-[60] hidden overflow-hidden border-b border-[#174D2B]/10 bg-gradient-to-r from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9] text-[#174D2B] lg:block">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.75),transparent_70%)]" />

        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide">
            <Leaf className="h-3.5 w-3.5 text-[#B58A2B]" />
            <span>Straight from the ponds of Mithila, Bihar</span>
          </div>

          <div className="flex items-center gap-7 text-xs">
            <a
              href="tel:+917479656531"
              className="group flex items-center gap-2 transition-colors hover:text-[#6B9F45]"
            >
              <Phone className="h-3.5 w-3.5 text-[#B58A2B]" />
              +91 7479 656531
            </a>

            <span className="h-4 w-px bg-[#174D2B]/15" />

            <a
              href="#b2b"
              onClick={(e) => handleSectionClick(e, "#b2b")}
              className="flex items-center gap-2 transition-colors hover:text-[#6B9F45]"
            >
              <Building2 className="h-3.5 w-3.5 text-[#B58A2B]" />
              Bulk / B2B Orders
            </a>

            <span className="h-4 w-px bg-[#174D2B]/15" />

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 transition-colors hover:text-red-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            ) : (
              <Link
                to="/signin"
                className="flex items-center gap-2 transition-colors hover:text-[#6B9F45]"
              >
                <UserRound className="h-3.5 w-3.5" />
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}

      <motion.header
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.65,
          ease: "easeOut",
        }}
        className={`sticky top-0 z-50 w-full overflow-visible border-b transition-all duration-500 ${
          scrolled
            ? "border-[#174D2B]/15 bg-[#E8F1DB]/90 shadow-[0_8px_30px_rgba(23,77,43,0.10)] backdrop-blur-2xl"
            : "border-[#174D2B]/10 bg-gradient-to-r from-[#F5F6E8]/95 via-[#E8F1DB]/95 to-[#D7E9C9]/95 backdrop-blur-xl"
        }`}
      >
        {/* Soft Hero-style light glow */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-28 h-64 w-64 rounded-full bg-[#8DBB6B]/20 blur-[75px]" />
          <div className="absolute right-[15%] -top-32 h-64 w-64 rounded-full bg-[#E8B83F]/15 blur-[80px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.65),transparent_75%)]" />
        </div>

        <nav className="relative mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-[86px]">
          {/* LOGO */}

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="group flex shrink-0 items-center gap-3"
          >
            <motion.div
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#D5AC43]/70 bg-gradient-to-br from-[#F8E9B9] to-white shadow-[0_5px_15px_rgba(23,77,43,0.12)] sm:h-12 sm:w-12"
            >
              <span className="font-serif text-base font-extrabold text-[#174D2B] sm:text-lg">
                F2F
              </span>

              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#6B9F45]">
                <Leaf className="h-2.5 w-2.5 text-white" />
              </span>
            </motion.div>

            <div className="leading-tight">
              <span className="block font-serif text-lg font-bold tracking-tight text-[#174D2B] transition-colors group-hover:text-[#6B9F45] sm:text-xl">
                Narayan Makhana
              </span>

              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.23em] text-[#A17B27] sm:text-[9px]">
                Premium Mithila Makhana
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden items-center lg:flex">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = getLinkActive(link.href);

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) =>
                        handleSectionClick(e, link.href)
                      }
                      className={`relative flex items-center rounded-full px-3.5 py-3 text-[13px] font-semibold transition-all duration-300 xl:px-4 ${
                        active
                          ? "text-[#174D2B]"
                          : "text-[#59675A] hover:bg-white/40 hover:text-[#174D2B]"
                      }`}
                    >
                      {link.label}

                      {active && (
                        <motion.span
                          layoutId="navbar-active"
                          className="absolute bottom-1.5 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-[#D6AD3F]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT ACTIONS */}

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/cart"
              aria-label="View cart"
              className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[#174D2B]/10 bg-white/65 text-[#174D2B] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#6B9F45] hover:bg-white"
            >
              <ShoppingBag className="h-[19px] w-[19px] transition-transform group-hover:scale-110" />
            </Link>

            {isLoggedIn && (
              <Link
                to="/my-orders"
                className="flex items-center gap-2 rounded-full border border-[#174D2B]/10 bg-white/45 px-4 py-2.5 text-sm font-semibold text-[#174D2B] transition-all hover:border-[#6B9F45] hover:bg-white/80"
              >
                <Package className="h-4 w-4" />
                My Orders
              </Link>
            )}

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-full border border-red-200/70 bg-red-50/80 px-5 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-100"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            ) : (
              <Link
                to="/shop"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-[#174D2B] px-5 py-3 text-sm font-bold text-white shadow-[0_5px_15px_rgba(23,77,43,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#27643A] hover:shadow-[0_8px_20px_rgba(23,77,43,0.22)]"
              >
                <ShoppingBag className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Shop Now</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </div>

          {/* MOBILE CART + MENU */}

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/cart"
              aria-label="View cart"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#174D2B]/10 bg-white/70 text-[#174D2B] shadow-sm backdrop-blur-md"
            >
              <ShoppingBag className="h-5 w-5" />
            </Link>

            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174D2B] text-white shadow-md transition-transform active:scale-95"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.35,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden border-t border-[#174D2B]/10 bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9] lg:hidden"
            >
              <div className="mx-auto max-w-7xl px-5 pb-6 pt-4 sm:px-6">
                {/* MOBILE BRAND MESSAGE */}

                <div className="mb-4 flex items-center gap-2 rounded-xl border border-white/70 bg-white/50 p-3 shadow-sm backdrop-blur-md">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#6B9F45] shadow-sm">
                    <Sparkles className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#174D2B]">
                      Taste the goodness of Mithila
                    </p>

                    <p className="text-[11px] text-[#687568]">
                      Naturally delicious. Baked, not fried.
                    </p>
                  </div>
                </div>

                {/* MOBILE LINKS */}

                <div className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) =>
                        handleSectionClick(e, link.href)
                      }
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.045,
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all ${
                        getLinkActive(link.href)
                          ? "bg-white/75 text-[#174D2B] shadow-sm"
                          : "text-[#59675A] hover:bg-white/45 hover:text-[#174D2B]"
                      }`}
                    >
                      {link.label}
                      <ChevronRight className="h-4 w-4 text-[#6B9F45]" />
                    </motion.a>
                  ))}
                </div>

                {/* MOBILE ORDERS */}

                {isLoggedIn && (
                  <Link
                    to="/my-orders"
                    onClick={() => setOpen(false)}
                    className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#174D2B] hover:bg-white/50"
                  >
                    <Package className="h-4 w-4" />
                    My Orders
                  </Link>
                )}

                {/* MOBILE LOGIN / LOGOUT */}

                {isLoggedIn ? (
                  <button
                    onClick={handleLogout}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50/80 px-5 py-3.5 text-sm font-bold text-red-600"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/signin"
                    onClick={() => setOpen(false)}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#174D2B]/20 bg-white/65 px-5 py-3.5 text-sm font-bold text-[#174D2B]"
                  >
                    <UserRound className="h-4 w-4" />
                    Login / Sign Up
                  </Link>
                )}

                {/* MOBILE SHOP BUTTON */}

                <Link
                  to="/shop"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#174D2B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#27643A]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {/* MOBILE CONTACT */}

                <a
                  href="tel:+917479656531"
                  className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-[#687568]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#6B9F45]" />
                  +91 7479 656531
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
