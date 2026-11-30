
import { Flame, Wheat, Leaf, ArrowRight, ShoppingBag } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#030906] text-white"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(13,100,55,0.28),transparent_55%)]" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#06120b] via-[#030906] to-black" />

      {/* Background glow */}
      <div className="absolute top-20 left-[-150px] h-[400px] w-[400px] rounded-full bg-emerald-600/10 blur-[120px]" />
      <div className="absolute bottom-0 right-[-100px] h-[450px] w-[450px] rounded-full bg-yellow-600/10 blur-[130px]" />

      {/* Small background particles */}
      <div className="hero-particle hero-particle-one" />
      <div className="hero-particle hero-particle-two" />
      <div className="hero-particle hero-particle-three" />
      <div className="hero-particle hero-particle-four" />
      <div className="hero-particle hero-particle-five" />

      {/* Main content */}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-8 px-6 pb-20 pt-28 lg:grid-cols-2 lg:gap-4">

        {/* LEFT CONTENT */}
        <div className="relative z-20 space-y-8 text-center lg:text-left">

          {/* Label */}
          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-950/60 px-5 py-3 text-sm text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.08)] backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Straight from Mithila, Bihar
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-white">
              Bihar's Finest
            </span>

            <span className="hero-gold-text block">
              Roasted
            </span>

            <span className="hero-gold-text block">
              Makhana.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto max-w-xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0">
            Discover the taste of premium Mithila fox nuts.
            <strong className="text-emerald-300"> Baked, not fried.</strong>
            Naturally delicious, protein-rich and carefully packed
            fresh from Darbhanga.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">

            <a
              href="#products"
              className="hero-primary-button group inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold text-black transition-all duration-300"
            >
              <ShoppingBag size={19} />
              Shop Makhana
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#b2b"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-lg transition-all duration-300 hover:border-emerald-400/60 hover:bg-emerald-500/10"
            >
              Bulk / B2B Orders
            </a>

          </div>

          {/* Quality badges */}
          <div className="flex flex-wrap justify-center gap-6 pt-5 lg:justify-start">

            {[
              { icon: Flame, label: "Baked, not fried" },
              { icon: Wheat, label: "High protein" },
              { icon: Leaf, label: "Gluten free" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                    <Icon size={18} />
                  </span>

                  {item.label}
                </div>
              );
            })}

          </div>
        </div>

        {/* RIGHT SIDE - CIRCULAR VIDEO */}
        <div className="relative flex min-h-[440px] items-center justify-center lg:min-h-[650px]">

          {/* Outer glow */}
          <div className="absolute h-[320px] w-[320px] rounded-full bg-emerald-500/20 blur-[100px] sm:h-[480px] sm:w-[480px]" />

          {/* Rotating outer ring */}
          <div className="hero-orbit absolute h-[390px] w-[390px] rounded-full border border-emerald-400/20 sm:h-[550px] sm:w-[550px]" />

          {/* Second decorative ring */}
          <div className="hero-orbit-reverse absolute h-[340px] w-[340px] rounded-full border border-dashed border-yellow-500/20 sm:h-[490px] sm:w-[490px]" />

          {/* Small orbiting light */}
          <div className="hero-orbit absolute h-[390px] w-[390px] sm:h-[550px] sm:w-[550px]">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-yellow-300 shadow-[0_0_20px_5px_rgba(250,204,21,0.5)]" />
          </div>

          {/* Circular video container */}
          <div className="hero-video-float relative z-10 h-[310px] w-[310px] overflow-hidden rounded-full border border-emerald-300/30 bg-[#07140c] shadow-[0_0_70px_rgba(16,185,129,0.22),0_0_150px_rgba(16,185,129,0.10)] sm:h-[440px] sm:w-[440px] lg:h-[480px] lg:w-[480px]">

            <video
              className="h-full w-full rounded-full object-cover"
              src="/videos/hero-makhana.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Cinematic Makhana product video"
            />

            {/* Circular inner glow */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-950/30 via-transparent to-yellow-100/10" />

            {/* Video edge highlight */}
            <div className="pointer-events-none absolute inset-0 rounded-full border border-white/10" />
          </div>

          {/* Floating price card */}
          <div className="hero-card-float absolute right-0 top-[12%] z-20 rounded-2xl border border-yellow-400/20 bg-[#101b13]/85 p-4 shadow-2xl backdrop-blur-xl sm:right-[-10px]">

            <p className="text-xs text-gray-400">
              Starting from
            </p>

            <p className="text-3xl font-bold text-yellow-400">
              ₹249
            </p>

            <p className="text-xs text-gray-500 line-through">
              ₹379
            </p>

          </div>

          {/* Floating quality card */}
          <div className="hero-card-float-reverse absolute bottom-[12%] left-0 z-20 rounded-2xl border border-emerald-400/20 bg-[#101b13]/85 px-5 py-4 shadow-2xl backdrop-blur-xl sm:left-[-10px]">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <Leaf size={21} />
              </div>

              <div>
                <p className="font-semibold text-white">
                  100% Natural
                </p>

                <p className="text-xs text-gray-400">
                  Premium Mithila Makhana
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-center">
        <div className="mx-auto mb-2 h-9 w-6 rounded-full border border-emerald-400/40 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-emerald-300 animate-bounce" />
        </div>

        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
          Scroll to explore
        </p>
      </div>

      {/* Animation styles */}
      <style>{`
        .hero-gold-text {
          background: linear-gradient(
            110deg,
            #b8862b,
            #ffe6a0,
            #d6a13b,
            #fff0bb,
            #b8862b
          );
          background-size: 250% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: goldShimmer 6s linear infinite;
        }

        .hero-primary-button {
          background: linear-gradient(110deg, #d6a13b, #ffe6a0, #c18a28);
          box-shadow: 0 0 35px rgba(214,161,59,0.2);
        }

        .hero-primary-button:hover {
          box-shadow: 0 0 45px rgba(214,161,59,0.4);
          transform: translateY(-4px);
        }

        .hero-orbit {
          animation: orbitSpin 24s linear infinite;
        }

        .hero-orbit-reverse {
          animation: orbitSpin 32s linear infinite reverse;
        }

        .hero-video-float {
          animation: videoFloat 6s ease-in-out infinite;
        }

        .hero-card-float {
          animation: cardFloat 5s ease-in-out infinite;
        }

        .hero-card-float-reverse {
          animation: cardFloat 6s ease-in-out infinite reverse;
        }

        .hero-particle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #d6a13b;
          box-shadow: 0 0 15px 3px rgba(214,161,59,0.4);
          animation: particleMove 8s ease-in-out infinite;
        }

        .hero-particle-one {
          top: 22%;
          left: 48%;
        }

        .hero-particle-two {
          top: 65%;
          left: 8%;
          animation-delay: 2s;
        }

        .hero-particle-three {
          top: 18%;
          right: 12%;
          animation-delay: 3s;
        }

        .hero-particle-four {
          bottom: 15%;
          right: 35%;
          animation-delay: 1s;
        }

        .hero-particle-five {
          top: 45%;
          left: 55%;
          animation-delay: 4s;
        }

        @keyframes goldShimmer {
          to { background-position: 250% center; }
        }

        @keyframes orbitSpin {
          to { transform: rotate(360deg); }
        }

        @keyframes videoFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.015); }
        }

        @keyframes cardFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-13px); }
        }

        @keyframes particleMove {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.35;
          }
          50% {
            transform: translate3d(15px, -35px, 0);
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-gold-text,
          .hero-orbit,
          .hero-orbit-reverse,
          .hero-video-float,
          .hero-card-float,
          .hero-card-float-reverse,
          .hero-particle {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
