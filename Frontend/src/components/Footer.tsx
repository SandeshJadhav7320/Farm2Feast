
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  Shop: ["All Products", "Makhana", "Cookies", "Combo Packs", "Best Sellers"],
  Company: ["Our Story", "About Mithila", "Quality Promise", "Blog", "Careers"],
  Support: ["Track Order", "Shipping Policy", "Returns & Refunds", "FAQs", "Contact Us"],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#020704] text-gray-400">

      {/* Background glow */}
      <div className="absolute left-1/4 top-0 h-72 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-96 rounded-full bg-green-900/20 blur-[120px]" />

      {/* Newsletter strip */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 lg:flex-row">

          <div>
            <h3 className="mb-1 font-display text-2xl font-bold text-white">
              Join the Makhana Movement
            </h3>

            <p className="text-sm text-gray-400">
              Get exclusive offers, new product alerts and healthy snack tips.
            </p>
          </div>

          <div className="flex w-full max-w-md gap-3 lg:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-emerald-400 focus:outline-none"
            />

            <button className="group inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:from-emerald-500 hover:to-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20">
              Subscribe
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-5">

        {/* Brand */}
        <div className="space-y-5 lg:col-span-2">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 shadow-lg shadow-emerald-500/20">
              <span className="font-display text-lg font-bold text-white">
                F2F
              </span>
            </div>

            <div className="leading-none">
              <span className="block font-display text-2xl font-bold text-white">
                Narayan Makhana
              </span>

              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400">
                Makhana
              </span>
            </div>
          </div>

          <p className="max-w-sm text-sm leading-relaxed">
            Bihar’s finest roasted makhana — baked, not fried. Sourced from the ponds of
            Mithila and packed fresh in Darbhanga. 100% natural, protein-rich and gluten-free.
          </p>

          <div className="space-y-3 text-sm">
            <a
              href="tel:+917479656531"
              className="flex items-center gap-2 transition-colors hover:text-emerald-300"
            >
              <Phone className="h-4 w-4 text-emerald-400" />
              +91 7479 656531
            </a>

            <a
              href="mailto:care@shhefood.com"
              className="flex items-center gap-2 transition-colors hover:text-emerald-300"
            >
              <Mail className="h-4 w-4 text-emerald-400" />
              care@shhefood.com
            </a>

            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-400" />
              Darbhanga, Bihar 846001, India
            </p>
          </div>

          {/* Social icons */}
          <div className="flex gap-3 pt-2">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label={["Instagram", "Facebook", "YouTube"][i]}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-gray-300 transition-all duration-300 hover:scale-110 hover:border-emerald-500 hover:bg-emerald-600 hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer link columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="mb-5 font-display text-lg font-semibold text-white">
              {title}
            </h4>

            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm transition-colors hover:text-emerald-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* 3D Powered By */}
        <div className="powered-section relative flex flex-col items-center justify-center pt-10 lg:col-span-5 lg:pt-4">


          <div className="powered-3d-wrap">
            <p className="powered-caption -mt-6">
              Powered by
            </p><br></br>

            <h2 className="powered-3d -mt-10">
              Word Lane Group
            </h2>

            <div className="powered-reflection" />
          </div>

          <div className="mt-8 h-px w-32 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 py-5 text-xs text-gray-500">

          <p className="text-center">
            © 2027 Makhana. All Rights Reserved.
          </p>

          <p className="text-center">
            Designed & Developed by{" "}
            <a
              href="https://wordlanetech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
            >
              Word Lane Tech
            </a>
          </p>
        </div>
      </div>

      {/* 3D typography styles */}
      <style>{`
        .powered-section {
          perspective: 1000px;
        }

        .powered-3d-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(.2,.8,.2,1);
        }

        .powered-3d-wrap:hover {
          transform: rotateX(8deg) rotateY(-5deg) translateY(-5px);
        }

        .powered-caption {
          margin-bottom: 12px;
          color: #9ca3af;
          font-size: clamp(14px, 2vw, 19px);
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }

        .powered-3d {
          position: relative;
          font-family: Georgia, 'Times New Roman', serif;
          font-size: clamp(2.3rem, 6vw, 5rem);
          font-weight: 900;
          line-height: 1.15;
          letter-spacing: -0.045em;
          text-align: center;
          color: #f9d77b;
          background: linear-gradient(
            180deg,
            #fff9d9 0%,
            #ffe9a3 16%,
            #e8b94f 38%,
            #fff0b3 52%,
            #bd8127 76%,
            #f9d77b 100%
          );
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          filter: drop-shadow(0 2px 0 #b77c24)
                  drop-shadow(0 4px 0 #95621d)
                  drop-shadow(0 6px 0 #704714)
                  drop-shadow(0 9px 0 #4c3010)
                  drop-shadow(0 15px 12px rgba(0,0,0,0.65));

          transform: translateZ(35px);
          transition: filter 0.5s ease;
          animation: goldShimmer 5s ease-in-out infinite;
        }

        .powered-3d-wrap:hover .powered-3d {
          filter: drop-shadow(0 2px 0 #bd842a)
                  drop-shadow(0 5px 0 #95621d)
                  drop-shadow(0 8px 0 #704714)
                  drop-shadow(0 12px 0 #4c3010)
                  drop-shadow(0 22px 18px rgba(0,0,0,0.7));
        }

        .powered-reflection {
          width: 65%;
          height: 12px;
          margin-top: 20px;
          border-radius: 50%;
          background: #eab94f;
          opacity: 0.35;
          filter: blur(18px);
          transform: rotateX(65deg);
          animation: reflectionPulse 4s ease-in-out infinite;
        }

        @keyframes goldShimmer {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes reflectionPulse {
          0%, 100% {
            opacity: 0.2;
            transform: scaleX(0.8) rotateX(65deg);
          }
          50% {
            opacity: 0.45;
            transform: scaleX(1.1) rotateX(65deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .powered-3d,
          .powered-reflection {
            animation: none !important;
          }

          .powered-3d-wrap {
            transition: none !important;
          }
        }
      `}</style>
    </footer>
  );
}
