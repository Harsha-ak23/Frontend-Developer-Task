import React from "react";
import { Star, Heart, ShoppingCart } from "lucide-react";

export default function CustomCard({
  title = "Classic Leather Jacket",
  subtitle = "Men's outerwear",
  image = "https://images.unsplash.com/photo-1526178612432-3c4b1c6a7f9a?auto=format&fit=crop&w=800&q=60",
  description = "Premium leather jacket with a slim fit. Best for autumn and winter. Durable and stylish.",
  tags = ["New", "Limited"],
  rating = 4.5,
  price = "₹7,499",
  onPrimaryClick = () => {},
  onSecondaryClick = () => {},
  variant = "default",
}) {
  const variantClasses = {
    default: "w-full max-w-sm",
    compact: "w-full max-w-xs",
    featured: "w-full max-w-md",
  };

  return (
    <article
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 ${variantClasses[variant]}`}
    >
      {/* IMAGE + BADGES */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover sm:h-56 md:h-64"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="text-xs font-medium bg-white/90 text-gray-800 px-2 py-1 rounded-full shadow"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Favorite button */}
        <button
          onClick={onSecondaryClick}
          aria-label="save"
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:scale-105 transition-transform"
        >
          <Heart className="w-4 h-4 text-red-500" />
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          </div>

          <div className="text-right">
            <div className="flex items-center justify-end gap-2">
              <span className="text-sm font-bold text-gray-900">{price}</span>
            </div>
            <div className="mt-2 flex items-center justify-end gap-1 text-sm text-yellow-500">
              <Star className="w-4 h-4" />
              <span className="text-gray-700 font-medium">{rating}</span>
              <span className="text-gray-400">(128)</span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm text-gray-600 line-clamp-3">{description}</p>

        {/* ACTIONS */}
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={onPrimaryClick}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow hover:brightness-105 transition"
          >
            <ShoppingCart className="w-4 h-4" />
            Buy Now
          </button>

          <button
            onClick={onSecondaryClick}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 transition"
          >
            Quick view
          </button>
        </div>
      </div>

      {/* FOOTER BADGE */}
      <div className="px-4 pb-4 md:px-5 flex items-center justify-between text-xs text-gray-500">
        <span>Free returns • 2-day shipping</span>
        <span className="hidden sm:inline">
          Sold by <strong>Harbor Co.</strong>
        </span>
      </div>
    </article>
  );
}
