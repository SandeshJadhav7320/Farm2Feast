
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Phone,
  ShoppingBag,
  ChevronDown,
  LogOut,
  User,
  Package,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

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

  const location = useLocation();
  const navigate = useNavigate();

  // Check login status
  useEffect(() => {
    const checkLogin = () => {
      const token = sessionStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkLogin();

    window.addEventListener("auth-change", checkLogin);

    return () => {
      window.removeEventListener("auth-change", checkLogin);
    };
  }, []);

  // Scroll detection
  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 40);
    };

    handler();

    window.addEventListener("scroll", handler, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handler);
    };
  }, []);

  // Section navigation
  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);

    if (href === "/shop") {
      navigate("/shop");
      return;
    }

    if (location.pathname === "/") {
      const element = document.querySelector(href);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return;
    }

    navigate(`/${href}`);
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setIsLoggedIn(false);
    setOpen(false);

    window.dispatchEvent(new Event("auth-change"));

    navigate("/");
  };

  return (
    <>
      {/* TOP INFORMATION BAR */}
      <div className="relative z-[60] hidden border-b border-white/5 bg-[#030906] py-2 text-xs text-gray-400 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">

          <p className="font-light tracking-wider">
            ✦ Straight from the ponds of Mithila, Bihar
          </p>

          <div className="flex items-center gap-6">

            <a
              href="tel:+917479656531"
              className="flex items-center gap-2 transition-colors hover:text-yellow-400"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              +91 7479 656531
            </a>

            <a
              href="#b2b"
              onClick={(e) => handleSectionClick(e, "#b2b")}
              className="transition-colors hover:text-yellow-400"
            >
              Bulk / B2B Orders
            </a>

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 transition-colors hover:text-red-400"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            ) : (
              <Link
                to="/signin"
                className="transition-colors hover:text-yellow-400"
              >
                Login
              </Link>
            )}

          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header
          className={`sticky top-0 z-50 border-b transition-all duration-300 ${
            scrolled
              ? "border-emerald-400/10 bg-[#030906]/95 shadow-lg"
              : "border-transparent bg-[#030906]"
          }`}
        >

        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          {/* LOGO */}
          <Link
            to="/"
            className="group flex items-center gap-3"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-yellow-400/30 bg-gradient-to-br from-emerald-700 to-[#071b0e] shadow-[0_0_25px_rgba(16,185,129,0.15)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(214,161,59,0.25)]">

              <span className="font-display text-lg font-bold text-yellow-300">
                F2F
              </span>

              <div className="absolute inset-0 rounded-full border border-yellow-400/20 animate-pulse" />
            </div>

            <div className="leading-none">
              <span className="block font-display text-xl font-bold tracking-wide text-white transition-colors group-hover:text-yellow-300 sm:text-2xl">
                Narayan Makhana
              </span>

              <span className="mt-1 block text-[9px] uppercase tracking-[0.35em] text-emerald-400">
                Premium Mithila Makhana
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <ul className="hidden items-center gap-1 lg:flex">

            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) =>
                    handleSectionClick(e, link.href)
                  }
                  className="group relative rounded-full px-4 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:text-yellow-300"
                >
                  {link.label}

                  <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-400 to-yellow-400 transition-all duration-300 group-hover:w-1/2" />
                </a>
              </li>
            ))}

          </ul>

          {/* RIGHT ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">

            {/* CART */}
            <Link
              to="/cart"
              aria-label="View cart"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-emerald-300"
            >
              <ShoppingBag className="h-5 w-5" />
            </Link>

            {/* MY ORDERS */}
            {isLoggedIn && (
              <Link
                to="/my-orders"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-gray-300 transition-all hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <Package className="h-4 w-4" />
                My Orders
              </Link>
            )}

            {/* LOGIN / LOGOUT */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-6 py-3 text-sm font-semibold text-red-300 transition-all hover:bg-red-500/20"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            ) : (
              <Link
                to="/shop"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#b8862b] via-[#f4d37e] to-[#c18a28] px-6 py-3 text-sm font-bold text-[#101008] shadow-[0_0_25px_rgba(214,161,59,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(214,161,59,0.35)]"
              >
                <ShoppingBag className="relative z-10 h-4 w-4" />

                <span className="relative z-10">
                  Shop Now
                </span>
              </Link>
            )}

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white transition-colors hover:border-emerald-400/40 hover:text-emerald-300 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

        </nav>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden transition-all duration-500 lg:hidden ${
            open
              ? "max-h-[650px] border-t border-white/10 opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >

          <div className="space-y-1 border-b border-white/10 bg-[#06110b]/95 px-6 py-5 backdrop-blur-2xl">

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) =>
                  handleSectionClick(e, link.href)
                }
                className="flex items-center justify-between rounded-xl px-4 py-3 font-medium text-gray-300 transition-all hover:bg-emerald-500/10 hover:text-yellow-300"
              >
                {link.label}

                <ChevronDown className="h-4 w-4 -rotate-90 text-emerald-400" />
              </a>
            ))}

            {/* MOBILE ORDERS */}
            {isLoggedIn && (
              <Link
                to="/my-orders"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 transition-colors hover:bg-emerald-500/10 hover:text-emerald-300"
              >
                <Package className="h-5 w-5" />
                My Orders
              </Link>
            )}

            {/* MOBILE LOGIN / LOGOUT */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-6 py-3 font-semibold text-red-300"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            ) : (
              <Link
                to="/signin"
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-6 py-3 font-semibold text-emerald-300"
              >
                <User className="h-4 w-4" />
                Login
              </Link>
            )}

            {/* MOBILE SHOP */}
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b8862b] via-[#f4d37e] to-[#c18a28] px-6 py-3 font-bold text-[#101008]"
            >
              <ShoppingBag className="h-4 w-4" />
              Shop Now
            </Link>

          </div>
        </div>

      </header>
    </>
  );
}
