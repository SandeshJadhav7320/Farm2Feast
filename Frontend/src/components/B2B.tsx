
import {
  Building2,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const benefits = [
  'Competitive wholesale pricing',
  'Bulk orders from 50kg+',
  'Custom packaging available',
  'Pan-India logistics support',
  'GST invoice provided',
  'Dedicated account manager',
];

export default function B2B() {
  return (
    <section
      id="b2b"
      className="relative overflow-hidden bg-[#030906] py-24 text-white"
    >
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-green-800/20 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Main container */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-emerald-500/20 bg-gradient-to-br from-[#0b1b11] via-[#07130d] to-[#030906] p-8 shadow-[0_0_70px_rgba(16,185,129,0.08)] lg:p-14">

          {/* Decorative lights */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-yellow-500/10 blur-[100px]" />

          <div className="absolute left-1/4 right-1/4 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">

            {/* LEFT SIDE */}
            <div className="space-y-6">

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
                <Building2 className="h-4 w-4" />
                Bulk / B2B Orders
              </div>

              <h2 className="font-display text-4xl font-bold leading-tight text-white lg:text-5xl">
                Looking to Stock
                <br />
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
                  Narayan Makhana Makhana?
                </span>
              </h2>

              <p className="max-w-md leading-relaxed text-gray-300">
                We partner with retailers, distributors, HoReCa businesses and corporates across
                India. Get premium makhana at wholesale prices with reliable supply.
              </p>

              {/* Benefits */}
              <ul className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    {benefit}
                  </li>
                ))}
              </ul>

            </div>

            {/* RIGHT SIDE - CONTACT CARD */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 shadow-2xl backdrop-blur-xl sm:p-8">

              <h3 className="mb-6 font-display text-2xl font-bold text-white">
                Get a Wholesale Quote
              </h3>

              <div className="space-y-5">

                {/* Business name */}
                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-300">
                    Business Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your company / store name"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-emerald-400 focus:bg-white/[0.06]"
                  />
                </div>

                {/* Phone and quantity */}
                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-xs font-medium text-gray-300">
                      Phone
                    </label>

                    <input
                      type="tel"
                      placeholder="+91 ..."
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-emerald-400 focus:bg-white/[0.06]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-gray-300">
                      Quantity (kg)
                    </label>

                    <input
                      type="number"
                      placeholder="50+"
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-emerald-400 focus:bg-white/[0.06]"
                    />
                  </div>

                </div>

                {/* Button */}
                <button
                  type="button"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 py-3.5 font-semibold text-white transition-all duration-300 hover:from-emerald-500 hover:to-emerald-400 hover:shadow-lg hover:shadow-emerald-500/30"
                >
                  Request Quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                {/* Contact details */}
                <div className="flex flex-col gap-4 border-t border-white/10 pt-5">

                  <a
                    href="tel:+917479656531"
                    className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-emerald-300"
                  >
                    <Phone className="h-4 w-4 text-emerald-400" />
                    +91 7479 656531
                  </a>

                  <a
                    href="mailto:care@shhefood.com"
                    className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-emerald-300"
                  >
                    <Mail className="h-4 w-4 text-emerald-400" />
                    care@shhefood.com
                  </a>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
