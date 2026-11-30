
import { useState } from 'react';
import { ShoppingCart, Star, Plus } from 'lucide-react';
import { products, type Product } from '@/data/products';
import { useReveal } from '@/hooks/useScrollAnimations';
import { motion } from 'framer-motion';

const categories = ['All', 'Makhana', 'Cookies', 'Combo'] as const;

function ProductCard({
  product,
  delay,
}: {
  product: Product;
  delay: number;
}) {
  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
        rotateX: 10,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        delay,
      }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      style={{
        transformPerspective: 1000,
      }}
      className="group relative overflow-hidden rounded-3xl bg-[#08140d] border border-emerald-500/15 hover:border-emerald-400/40 shadow-[0_10px_35px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_45px_rgba(16,185,129,0.10)] transition-all duration-500"
    >
      {/* Product image */}
      <div className="relative aspect-square overflow-hidden bg-[#0b1b11]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#030906]/70 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Discount badge */}
        <div className="absolute top-4 left-4 bg-gradient-to-br from-amber-500 to-yellow-600 text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
          {discount}% OFF
        </div>

        {/* Category tag */}
        <div className="absolute top-4 right-4 bg-[#030906]/80 backdrop-blur-md border border-white/10 text-gray-200 text-xs font-medium px-3 py-1.5 rounded-full">
          {product.category}
        </div>

        {/* Quick add */}
        <button
          className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-emerald-400 hover:scale-110 transition-all duration-300"
          aria-label={`Quick add ${product.name}`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Product details */}
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-1 text-amber-400 text-xs">
          {'★'.repeat(5)}
          <span className="text-gray-500 ml-1">(4.9)</span>
        </div>

        <h3 className="font-display text-lg font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors">
          {product.name}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className="text-[10px] bg-emerald-500/10 border border-emerald-500/15 text-emerald-300 px-2 py-1 rounded-full font-medium"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between pt-2">
          <div>
            <p className="text-xs text-gray-500">{product.weight}</p>

            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold text-amber-400">
                ₹{product.price}
              </span>

              <span className="text-sm text-gray-500 line-through">
                ₹{product.mrp}
              </span>
            </div>
          </div>

          <button className="inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white text-sm font-medium px-4 py-2.5 rounded-full hover:from-emerald-500 hover:to-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const [active, setActive] =
    useState<(typeof categories)[number]>('All');

  const filtered =
    active === 'All'
      ? products
      : products.filter((p) => p.category === active);

  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <section
      id="products"
      className="py-24 bg-[#030906] text-white relative overflow-hidden"
    >
      {/* Background emerald atmosphere */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-emerald-900/20 rounded-full blur-[110px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div
          ref={ref}
          className={`reveal ${inView ? 'in-view' : ''} text-center mb-12 space-y-3`}
        >
          <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-emerald-400">
            Our Collection
          </span>

          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">
            Premium Makhana, Crafted with Care
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto">
            From classic roasted to exciting new flavours — every batch is baked, not fried,
            and packed fresh from Darbhanga.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/20 border border-emerald-400/30'
                  : 'bg-white/[0.04] text-gray-300 border border-white/10 hover:border-emerald-400/40 hover:text-emerald-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              delay={i * 0.08}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="#b2b"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold px-8 py-4 rounded-full hover:from-emerald-500 hover:to-emerald-400 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-emerald-500/20"
          >
            <Star className="w-4 h-4 text-amber-300" />
            View All 31+ Products
          </a>
        </div>

      </div>
    </section>
  );
}
