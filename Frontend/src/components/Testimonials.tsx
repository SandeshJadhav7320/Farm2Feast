
import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/data/products';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    if (testimonials.length === 0) return;
    setCurrent((p) => (p + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    if (testimonials.length === 0) return;
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;

    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  if (!testimonials || testimonials.length === 0) {
    return (
      <section
        id="testimonials"
        className="relative overflow-hidden bg-[#030906] py-24 text-white"
      >
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Customer Love
          </p>
          <h2 className="font-display text-4xl font-bold text-white lg:text-5xl">
            What Our Customers Say
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#030906] py-24 text-white"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-400/5 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6">

        {/* Section heading */}
        <div className="mb-12 space-y-3 text-center">
          <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Customer Love
          </span>

          <h2 className="font-display text-4xl font-bold text-white lg:text-5xl">
            What Our Customers Say
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">

          {/* Testimonial slides */}
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${current * 100}%)`,
              }}
            >
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="w-full flex-shrink-0 px-2 sm:px-4"
                >
                  <div className="relative min-h-[280px] rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-[#0b1b11] to-[#050b07] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">

                    {/* Quote icon */}
                    <Quote className="absolute right-6 top-6 h-14 w-14 text-emerald-400/10 sm:h-16 sm:w-16" />

                    {/* Star rating */}
                    <div className="relative z-10 mb-5 flex gap-1 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-current"
                        />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="relative z-10 mb-8 text-base font-light leading-relaxed text-gray-200 sm:text-lg lg:text-xl">
                      “{t.text}”
                    </p>

                    {/* Customer information */}
                    <div className="flex items-center gap-3 border-t border-emerald-500/15 pt-5 sm:gap-4">

                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 font-display text-lg font-bold text-white shadow-lg shadow-emerald-950/30 sm:h-12 sm:w-12">
                        {t.name.charAt(0)}
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-white">
                          {t.name}
                        </p>
                        <p className="text-sm text-gray-400">
                          {t.location}
                        </p>
                      </div>

                      <div className="ml-auto hidden text-right sm:block">
                        <p className="text-xs text-gray-500">
                          Purchased
                        </p>
                        <p className="text-sm font-medium text-emerald-400">
                          {t.product}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Previous button */}
          <button
            type="button"
            onClick={prev}
            className="absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-500/20 bg-[#0b1b11] text-white shadow-lg transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-600 sm:-left-3 sm:h-11 sm:w-11 lg:-left-6"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={next}
            className="absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-500/20 bg-[#0b1b11] text-white shadow-lg transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-600 sm:-right-3 sm:h-11 sm:w-11 lg:-right-6"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Navigation dots */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-8 bg-emerald-400'
                    : 'w-2 bg-gray-700 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
