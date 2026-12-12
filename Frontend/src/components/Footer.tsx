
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

const particles = [
  { left: "8%", top: "18%", delay: "0s" },
  { left: "19%", top: "72%", delay: "1.5s" },
  { left: "34%", top: "35%", delay: "3s" },
  { left: "48%", top: "82%", delay: "0.8s" },
  { left: "63%", top: "22%", delay: "2.2s" },
  { left: "76%", top: "66%", delay: "4s" },
  { left: "89%", top: "38%", delay: "1.2s" },
  { left: "95%", top: "85%", delay: "3.5s" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-[#F5F6E8] via-[#E8F1DB] to-[#D7E9C9] text-[#244333]">

      {/* Animated background */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="footer-glow absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[rgba(112,160,77,0.22)] blur-[85px]" />

        <div className="footer-glow footer-glow-delay absolute -right-40 top-[25%] h-[400px] w-[400px] rounded-full bg-[rgba(232,184,63,0.18)] blur-[85px]" />

        <div className="footer-glow footer-glow-slow absolute bottom-0 left-[35%] h-[380px] w-[380px] rounded-full bg-[rgba(60,125,65,0.15)] blur-[85px]" />

        <div className="absolute left-1/2 top-0 h-[300px] w-[650px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.85)_0%,transparent_70%)] blur-2xl" />

        <Leaf className="footer-leaf absolute left-[5%] top-[18%] h-16 w-16 rotate-[-35deg] text-[rgba(72,125,55,0.16)]" />

        <Leaf className="footer-leaf footer-leaf-delay absolute right-[8%] top-[28%] h-20 w-20 rotate-[35deg] text-[rgba(72,125,55,0.16)]" />

        <Leaf className="footer-leaf footer-leaf-slow absolute bottom-[18%] left-[45%] h-14 w-14 rotate-[65deg] text-[rgba(72,125,55,0.16)]" />

        <Sprout className="footer-leaf footer-leaf-delay absolute bottom-[30%] right-[18%] h-16 w-16 rotate-[-25deg] text-[rgba(72,125,55,0.14)]" />

        {particles.map((particle, index) => (
          <span
            key={index}
            className="footer-particle absolute h-1.5 w-1.5 rounded-full bg-[#D9B64C]"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Main footer */}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">

        {/* Brand information */}

        <div className="space-y-6 sm:col-span-2 lg:col-span-5">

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

          {/* Contact */}

          <div className="space-y-4 text-sm text-[#526b59]">

            <a
              href="tel:+8405093617"
              className="group flex items-center gap-3 transition-colors hover:text-[#244b32]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#527a52] shadow-sm transition-colors group-hover:bg-[#315b40] group-hover:text-white">
                <Phone size={16} />
              </span>
              +8405093617
            </a>

            <a
              href="mailto:info@narayanmakhana.com"
              className="group flex items-center gap-3 transition-colors hover:text-[#244b32]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#527a52] shadow-sm transition-colors group-hover:bg-[#315b40] group-hover:text-white">
                <Mail size={16} />
              </span>
              info@narayanmakhana.com
            </a>

            <a
              href="mailto:narayanmakhana@gmail.com"
              className="group flex items-center gap-3 transition-colors hover:text-[#244b32]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#527a52] shadow-sm transition-colors group-hover:bg-[#315b40] group-hover:text-white">
                <Mail size={16} />
              </span>
              narayanmakhana@gmail.com
            </a>

            <p className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#527a52] shadow-sm">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5e1d1] bg-white/80 text-[#42664a] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#315b40] hover:bg-[#315b40] hover:text-white hover:shadow-lg"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Aligned footer link columns */}

        <div className="grid grid-cols-1 gap-10 sm:col-span-2 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-3 lg:gap-8">

          {/* Company */}

          
          <div className="min-w-0">
            <h4 className="mb-6 font-display text-base font-bold text-[#173b2b]">
              Company
            </h4>

            <ul className="space-y-4">
              {footerLinks.Company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="block text-sm text-[#687c6c] transition-colors duration-300 hover:text-[#315b40]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          {/* Shop */}

          <div className="min-w-0">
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
                    
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}

          <div className="min-w-0">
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
                    
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Powered by */}

        <div className="relative flex flex-col items-center justify-center border-t border-[#244333]/10 pt-10 text-center sm:col-span-2 lg:col-span-12">

          <p className="text-black mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.35em] text-[#82927f]">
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

            
          </a>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#8da978] via-[#c3a65e] to-[#8da978] transition-all duration-500 group-hover:w-40" />
          <p className="text-black mt-4 text-xs tracking-wide text-[#839184] transition-colors group-hover:text-[#315b40]">
              Building digital experiences that grow businesses.
          </p>

          <div className="text-black mt-9 flex items-center gap-2 text-xs text-[#82927f]">
            <Leaf size={13} />
            <span>Rooted in tradition. Made for today.</span>
          </div>
        </div>

      </div>

      {/* Bottom bar */}

      <div className="relative border-t border-[#244333]/10 bg-[#e5eddf]/65 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-6 py-5 text-center text-xs text-[#7b8b7d] lg:px-8">

            <p className="text-center text-black">
              © {new Date().getFullYear()} Narayan Makhana. All Rights Reserved. Designed & Developed by{" "}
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

      {/* Animations */}

      <style>{`
        .footer-glow {
          animation: footerGlow 12s ease-in-out infinite alternate;
          will-change: transform, opacity;
        }

        .footer-glow-delay {
          animation-delay: -4s;
        }

        .footer-glow-slow {
          animation-duration: 16s;
          animation-delay: -7s;
        }

        @keyframes footerGlow {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translate3d(35px, -25px, 0) scale(1.12);
            opacity: 1;
          }
          100% {
            transform: translate3d(-20px, 30px, 0) scale(0.95);
            opacity: 0.75;
          }
        }

        .footer-leaf {
          animation: footerLeaf 9s ease-in-out infinite;
          will-change: transform;
        }

        .footer-leaf-delay {
          animation-delay: -3s;
          animation-duration: 11s;
        }

        .footer-leaf-slow {
          animation-delay: -5s;
          animation-duration: 13s;
        }

        @keyframes footerLeaf {
          0%, 100% {
            transform: translateY(0) rotate(-8deg);
          }
          50% {
            transform: translateY(-18px) rotate(8deg);
          }
        }

        .footer-particle {
          opacity: 0.35;
          animation: footerParticle 5s ease-in-out infinite;
          box-shadow: 0 0 12px rgba(217, 182, 76, 0.5);
          will-change: transform, opacity;
        }

        @keyframes footerParticle {
          0%, 100% {
            transform: translateY(0) scale(0.8);
            opacity: 0.25;
          }
          50% {
            transform: translateY(-22px) scale(1.3);
            opacity: 0.8;
          }
        }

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

        @media (max-width: 768px) {
          .footer-glow {
            filter: blur(65px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-glow,
          .footer-leaf,
          .footer-particle,
          .powered-3d {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </footer>
  );
}
