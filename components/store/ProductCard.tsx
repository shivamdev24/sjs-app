"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";
import AddToCartButton from "@/components/cart/AddToCart";

type ProductCardProps = {
  product: {
    id: string;
    title: string;
    slug: string;
    image: string | null;
    price: number;
    compareAtPrice: number | null;
    stock: number;
    category: string;
    sku?: string | null;
    shortDescription?: string | null;
    isFeatured?: boolean;
  };
  formatPrice: (price: number) => string;
  layout?: "grid" | "list";
};

export default function ProductCard({
  product,
  formatPrice,
  layout = "grid",
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const href = `/our-store/products/${encodeURIComponent(product.slug)}`;

  const oldPrice = product.compareAtPrice ?? 0;

  const discountPercentage =
    oldPrice > product.price
      ? Math.round(((oldPrice - product.price) / oldPrice) * 100)
      : 0;

  function toggleFavorite() {
    setIsFavorite((previous) => !previous);
  }

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-[#e3ddcf] bg-white shadow-[0_4px_18px_rgba(50,40,20,.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(50,40,20,.09)] ${
        layout === "list" ? "sm:flex" : ""
      }`}
    >
      {/* Product Image */}
      <div
        className={`relative overflow-hidden bg-[#e6dfd0] ${
          layout === "list" ? "sm:w-64 sm:shrink-0" : ""
        }`}
      >
        <Link href={href} aria-label={`View ${product.title}`}>
          <div
            className={`relative overflow-hidden ${
              layout === "list"
                ? "h-64 sm:h-full sm:min-h-[250px]"
                : "h-[270px] sm:h-[245px] xl:h-[260px]"
            }`}
          >
            <img
              src={product.image || "/products/placeholder.webp"}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/products/placeholder.webp";
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {product.isFeatured && (
              <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-[#fffdf4]/95 px-3 py-1.5 text-[10px] uppercase tracking-wider text-[#741010]">
                Featured
              </span>
            )}

            {discountPercentage > 0 && (
              <span className="absolute right-3 top-3 rounded-full bg-[#741010] px-3 py-1.5 text-[10px] font-semibold text-white">
                {discountPercentage}% OFF
              </span>
            )}

            <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-widest text-white">
              {product.category}
            </span>
          </div>
        </Link>

        {/* Wishlist */}
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isFavorite}
          className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#741010] shadow-sm transition hover:scale-110"
        >
          <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-[0.13em] text-[#741010]">
            {product.category}
          </p>

          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${
              product.stock > 0
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <Link
          href={href}
          className="rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#741010]"
        >
          <h3 className="min-h-[44px] font-display text-lg leading-snug tracking-tight text-[#302d25] transition-colors group-hover:text-[#741010]">
            {product.title}
          </h3>
        </Link>

        {/* Pricing */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-xl font-semibold text-[#741010]">
              {formatPrice(product.price)}
            </span>

            {oldPrice > product.price && (
              <span className="text-xs text-[#a39c8b] line-through">
                {formatPrice(oldPrice)}
              </span>
            )}
          </div>

          {discountPercentage > 0 && (
            <p className="mt-1 text-[10px] font-medium text-green-700">
              You save {formatPrice(oldPrice - product.price)}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex flex-col gap-2">
          <AddToCartButton
            product={{
              id: product.id,
              name: product.title,
              slug: product.slug,
              image: product.image,
              price: product.price,
              compareAtPrice: product.compareAtPrice,
              stock: product.stock,
            }}
            label="Add to Cart"
            className="w-full"
          />

          <Link
            href={href}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#e3ddcf] bg-white px-4 py-2.5 text-sm font-semibold text-[#4b4438] transition hover:border-[#741010] hover:bg-[#fffaf5] hover:text-[#741010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#741010] focus-visible:ring-offset-2"
          >
            View Product
          </Link>
        </div>
      </div>
    </article>
  );
}
