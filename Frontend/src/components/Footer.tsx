
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  ArrowRight,
  Send,
  Leaf,
  Sprout,
} from "lucide-react";

const footerLinks = {
  Company: [
    "Our Story",
    "About Mithila",
    "Quality Promise",
    "Blog",
    "Careers",
  ],

  Shop: [
    "All Products",
    "Makhana",
    "Cookies",
    "Combo Packs",
    "Best Sellers",
  ],

  Support: [
    "Track Order",
    "Shipping Policy",
    "Returns & Refunds",
    "FAQs",
    "Contact Us",
  ],
};

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#edf3e9] text-[#244333]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#b9d2b4]/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#e8d8aa]/40 blur-[100px]" />

      {/* Newsletter section */}
      <div className="relative border-b border-[#244333]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row lg:px-8">

          <div className="max-w-xl text-center md:text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#789b75]/30 bg-white/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#527a52]">
              <Sprout size={14} />
              Stay Connected
            </div>

            <h3 className="font-display text-2xl font-bold tracking-tight text-[#173b2b] sm:text-3xl">
              A little goodness in your inbox.
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#64776a]">
              Discover new flavours, special offers and inspiration
              for better everyday snacking.
            </p>
          </div>

          <form
            action="mailto:care@shhefood.com"
            method="post"
            encType="text/plain"
            className="flex w-full max-w-md gap-2 rounded-full border border-[#d6e2d2] bg-white p-1.5 shadow-[0_8px_30px_rgba(36,67,51,0.07)] transition-all focus-within:border-[#789b75] focus-within:shadow-lg"
          >
            <input
              required
              type="email"
              name="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm text-[#244333] outline-none placeholder:text-[#9aa99c]"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#315b40] text-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-[#244b32]"
            >
              <Send
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </form>

        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10 lg:px-8 lg:py-16">

        {/* Brand information */}
        <div className="space-y-6 sm:col-span-2 lg:col-span-2">

          <a href="/" className="group inline-flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6d966c] to-[#28523a] shadow-lg shadow-[#315b40]/20 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
              <span className="font-display text-xl font-extrabold text-white">
                NM
              </span>
            </div>

            <div>
              <span className="block font-display text-2xl font-bold tracking-tight text-[#173b2b]">
                Narayan Makhana
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#8a7845]">
                Premium Mithila Makhana
              </span>
            </div>
          </a>

          <p className="max-w-sm text-sm leading-7 text-[#66796b]">
            Bringing the goodness of Mithila to your home.
            Carefully sourced makhana from Bihar, thoughtfully
            packed for moments worth enjoying.
          </p>

          {/* Contact information */}
          <div className="space-y-4 text-sm text-[#526b59]">

            <a
              href="tel:+8405093617"
              className="group flex items-center gap-3 transition-colors hover:text-[#244b32]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#527a52] shadow-sm transition-colors group-hover:bg-[#315b40] group-hover:text-white">
                <Phone size={16} />
              </span>
              +8405093617
            </a>

            <a
              href="mailto:info@narayanmakhana.com"
              className="group flex items-center gap-3 transition-colors hover:text-[#244b32]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#527a52] shadow-sm transition-colors group-hover:bg-[#315b40] group-hover:text-white">
                <Mail size={16} />
              </span>
              info@narayanmakhana.com
            </a>
            <a
              href="mailto:narayanmakhana@gmail.com"
              className="group flex items-center gap-3 transition-colors hover:text-[#244b32]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#527a52] shadow-sm transition-colors group-hover:bg-[#315b40] group-hover:text-white">
                <Mail size={16} />
              </span>
              narayanmakhana@gmail.com
            </a>

            <p className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#527a52] shadow-sm">
                <MapPin size={16} />
              </span>
              Purnea, Bihar, 854301, India
            </p>

          </div>

          {/* Social links */}
          <div className="flex gap-3 pt-1">
            {socialLinks.map(({ name, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5e1d1] bg-white text-[#42664a] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#315b40] hover:bg-[#315b40] hover:text-white hover:shadow-lg"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>


            {/* Company links */}
        <div>
          <h4 className="mb-6 font-display text-base font-bold text-[#173b2b]">
            Company
          </h4>

          <ul className="space-y-4">
            {footerLinks.Company.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="group flex items-center gap-2 text-sm text-[#687c6c] transition-all duration-300 hover:translate-x-1 hover:text-[#315b40]"
                >
                  <ArrowRight
                    size={13}
                    className="text-[#8a9e75] opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>


        {/* Shop links */}
        <div className="lg:pl-3">
          <h4 className="mb-6 font-display text-base font-bold text-[#173b2b]">
            Shop
          </h4>

          <ul className="space-y-4">
            {footerLinks.Shop.map((link) => (
              <li key={link}>
                <a
                  href="#products"
                  className="group flex items-center gap-2 text-sm text-[#687c6c] transition-all duration-300 hover:translate-x-1 hover:text-[#315b40]"
                >
                  <ArrowRight
                    size={13}
                    className="text-[#8a9e75] opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support links */}
        <div>
          <h4 className="mb-6 font-display text-base font-bold text-[#173b2b]">
            Support
          </h4>

          <ul className="space-y-4">
            {footerLinks.Support.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="group flex items-center gap-2 text-sm text-[#687c6c] transition-all duration-300 hover:translate-x-1 hover:text-[#315b40]"
                >
                  <ArrowRight
                    size={13}
                    className="text-[#8a9e75] opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Powered by – centered across the footer */}
        <div className="relative flex flex-col items-center justify-center border-t border-[#244333]/10 pt-10 text-center sm:col-span-2 lg:col-span-5">

          <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.35em] text-[#82927f]">
            <span className="h-px w-8 bg-[#b5c4ac]" />
            Powered by
            <span className="h-px w-8 bg-[#b5c4ac]" />
          </p>

          <a
            href="https://wordlanetech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
          >
            <h2 className="powered-3d font-display text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Word Lane Tech
            </h2>

            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#8da978] via-[#c3a65e] to-[#8da978] transition-all duration-500 group-hover:w-40" />

            <p className="mt-4 text-xs tracking-wide text-[#839184] transition-colors group-hover:text-[#315b40]">
              Building digital experiences that grow businesses.
            </p>
          </a>

          <div className="mt-9 flex items-center gap-2 text-xs text-[#82927f]">
            <Leaf size={13} />
            <span>Rooted in tradition. Made for today.</span>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-[#244333]/10 bg-[#e5eddf]/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-xs text-[#7b8b7d] sm:flex-row sm:text-left lg:px-8">

          <p>
            © {new Date().getFullYear()} Narayan Makhana. All Rights Reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <a
              href="https://wordlanetech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#315b40] transition-colors hover:text-[#9a793b]"
            >
              Word Lane Tech
            </a>
          </p>

        </div>
      </div>

      {/* Subtle heading animation */}
      <style>{`
        .powered-3d {
          background: linear-gradient(
            120deg,
            #244b32 0%,
            #527a52 35%,
            #a58a4d 55%,
            #315b40 75%,
            #244b32 100%
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          transition: background-position 0.7s ease, transform 0.5s ease;
          animation: footerShimmer 7s ease-in-out infinite;
        }

        .group:hover .powered-3d {
          transform: translateY(-3px);
          background-position: right center;
        }

        @keyframes footerShimmer {
          0%, 100% {
            background-position: 0% center;
          }
          50% {
            background-position: 100% center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .powered-3d {
            animation: none;
            transition: none;
          }
        }
      `}</style>

    </footer>
  );
}
