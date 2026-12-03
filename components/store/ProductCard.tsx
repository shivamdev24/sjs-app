// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { Heart } from "lucide-react";
// import AddToCartButton from "@/components/cart/AddToCart";
// import Image from "next/image";

// type ProductCardProps = {
//   product: {
//     id: string;
//     title: string;
//     slug: string;
//     image: string | null;
//     price: number;
//     compareAtPrice: number | null;
//     stock: number;
//     category: string;
//     sku?: string | null;
//     shortDescription?: string | null;
//     isFeatured?: boolean;
//   };
//   formatPrice: (price: number) => string;
//   layout?: "grid" | "list";
// };

// export default function ProductCard({
//   product,
//   formatPrice,
//   layout = "grid",
// }: ProductCardProps) {
//   const [isFavorite, setIsFavorite] = useState(false);

//   const href = `/our-store/products/${encodeURIComponent(product.slug)}`;

//   const oldPrice = product.compareAtPrice ?? 0;

//   const discountPercentage =
//     oldPrice > product.price
//       ? Math.round(((oldPrice - product.price) / oldPrice) * 100)
//       : 0;

//   function toggleFavorite() {
//     setIsFavorite((previous) => !previous);
//   }

//   return (
//     <article
//       className={`group overflow-hidden rounded-2xl bg-white shadow-[0_4px_18px_rgba(50,40,20,.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(50,40,20,.09)] ${
//         layout === "list" ? "sm:flex" : ""
//       }`}
//     >
//       {/* Product Image */}
//       <div
//         className={`relative overflow-hidden bg-white ${
//           layout === "list" ? "sm:w-64 sm:shrink-0" : ""
//         }`}
//       >
//         <Link href={href} aria-label={`View ${product.title}`}>
//           <div
//             className={`relative overflow-hidden ${
//               layout === "list"
//                 ? "h-64 sm:h-full sm:min-h-[250px] p-4"
//                 : "h-[270px] sm:h-[245px] xl:h-[260px] p-4 bg-white"
//             }`}
//           >
//             <img
//               src={product.image || "/products/placeholder.webp"}
//               alt={product.title}
//               loading="lazy"
//               className="h-full w-full object-cover rounded-lg transition-transform duration-700 group-hover:scale-105"
//               onError={(event) => {
//                 event.currentTarget.onerror = null;
//                 event.currentTarget.src = "/products/placeholder.webp";
//               }}
//             />

//             {/* <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" /> */}

//             {product.isFeatured && (
//               <span className="absolute left-5 top-5 rounded-full border border-white/70 bg-primary px-3 py-1 text-[10px] uppercase tracking-wider text-white">
//                 Featured
//               </span>
//             )}
//           </div>
//         </Link>
//       </div>

//       {/* Product Details */}
//       <div className="flex min-w-0 flex-1 flex-col p-4">
//         <div className="mb-2 flex items-center justify-between gap-2">
//           <p className="text-[10px] uppercase tracking-[0.13em] text-[#741010]">
//             {product.category}
//           </p>

//           <span
//             className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${
//               product.stock > 0
//                 ? "bg-green-50 text-green-700"
//                 : "bg-red-50 text-red-700"
//             }`}
//           >
//             {product.stock > 0 ? "In Stock" : "Out of Stock"}
//           </span>
//         </div>

//         <Link
//           href={href}
//           className="rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#741010]"
//         >
//           <h3 className="min-h-[44px] font-display text-lg leading-snug tracking-tight text-[#302d25] transition-colors group-hover:text-[#741010]">
//             {product.title}
//           </h3>
//         </Link>

//         {/* Pricing */}
//         <div className="mt-auto pt-5">
//           <div className="flex flex-wrap items-baseline gap-2">
//             <span className="font-display text-xl font-semibold text-[#741010]">
//               {formatPrice(product.price)}
//             </span>

//             {oldPrice > product.price && (
//               <span className="text-xs text-[#a39c8b] line-through">
//                 {formatPrice(oldPrice)}
//               </span>
//             )}
//           </div>

//           <div className="flex flex-wrap  gap-2">
//             {discountPercentage > 0 && (
//               <p className="mt-1 text-[10px] font-medium text-green-700">
//                 You save {formatPrice(oldPrice - product.price)}
//               </p>
//             )}
//             {discountPercentage > 0 && (
//               <span className="absolute right-3 top-3 rounded-full bg-[#741010] px-3 py-1.5 text-[10px] font-semibold text-white">
//                 {discountPercentage}% OFF
//               </span>
//             )}
//           </div>
//         </div>

//         {/* Actions */}
//         <div className="mt-4 flex flex-col gap-2">
//           <AddToCartButton
//             product={{
//               id: product.id,
//               name: product.title,
//               slug: product.slug,
//               image: product.image,
//               price: product.price,
//               compareAtPrice: product.compareAtPrice,
//               stock: product.stock,
//             }}
//             label="Add to Cart"
//             className="w-full"
//           />

//           <Link
//             href={href}
//             className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#e3ddcf] bg-white px-4 py-2.5 text-sm font-semibold text-[#4b4438] transition hover:border-[#741010] hover:bg-[#fffaf5] hover:text-[#741010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#741010] focus-visible:ring-offset-2"
//           >
//             View Product
//           </Link>
//         </div>
//       </div>
//     </article>
//   );
// }

"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, Zap } from "lucide-react";

import { useCartStore } from "./cart-store";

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
  const router = useRouter();

  const addItem = useCartStore((state) => state.addItem);

  const [added, setAdded] = useState(false);

  const href = `/our-store/products/${encodeURIComponent(product.slug)}`;

  const oldPrice = product.compareAtPrice ?? 0;

  const discountPercentage =
    oldPrice > product.price
      ? Math.round(((oldPrice - product.price) / oldPrice) * 100)
      : 0;

  const isList = layout === "list";
  const outOfStock = product.stock <= 0;

  function addToCart() {
    if (outOfStock) return;

    addItem(
      {
        productId: product.id,
        name: product.title,
        slug: product.slug,
        image: product.image,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        stock: product.stock,
      },
      1,
    );

    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 2000);
  }

  function buyNow() {
    if (product.stock <= 0) return;

    router.push(`/checkout?buyNow=${encodeURIComponent(product.id)}`);
  }

  return (
    <article
      className={`group relative h-full w-full overflow-hidden rounded-[32px] border-none bg-white p-3 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(75,8,8,0.13)] ${
        isList ? "sm:flex sm:gap-4" : "aspect-[4/6]"
      }`}
    >
      {/* IMAGE */}
      <div
        className={`relative overflow-hidden rounded-3xl bg-[#f3e8db] ${
          isList ? "sm:w-64 sm:shrink-0" : "w-full"
        }`}
      >
        <Link href={href} aria-label={`View ${product.title}`}>
          <div
            className={`relative overflow-hidden ${
              isList
                ? "aspect-square sm:h-full sm:aspect-auto sm:min-h-[250px]"
                : "aspect-square w-full"
            }`}
          >
            <img
              src={product.image || "/products/placeholder.webp"}
              alt={product.title}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/products/placeholder.webp";
              }}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

            {/* FEATURED BADGE */}
            {product.isFeatured && (
              <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-[#7b1010]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#ffe9b4] backdrop-blur-sm">
                Featured
              </span>
            )}

            {/* DISCOUNT BADGE */}
            {discountPercentage > 0 && (
              <span className="absolute right-3 top-3 rounded-full bg-[#7b1010]/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#ffe9b4] shadow-sm">
                {discountPercentage}% OFF
              </span>
            )}

            {/* STOCK BADGE */}
            <span
              className={`absolute bottom-3 left-3 rounded-full border border-white/30 px-3 py-1 text-[10px] font-medium backdrop-blur-sm ${
                !outOfStock
                  ? "bg-white/90 text-green-700"
                  : "bg-[#7b1010]/90 text-white"
              }`}
            >
              {!outOfStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        </Link>
      </div>

      {/* CONTENT */}
      <div className="flex min-w-0 flex-1 flex-col px-2 pb-2 pt-4">
        {/* CATEGORY */}
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a07736]">
          {product.category}
        </p>

        {/* TITLE + PRICE */}
        <div className="flex w-full min-w-0 items-start justify-between gap-2">
          <Link
            href={href}
            className="min-w-0 flex-1 rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#741010]"
          >
            <h3 className="line-clamp-2 font-serif text-lg font-semibold leading-tight text-[#4b0808] transition-colors group-hover:text-[#8c171d]">
              {product.title}
            </h3>
          </Link>

          <div className="shrink-0 pt-1 text-right">
            <p className="text-base font-bold text-[#8c171d]">
              {formatPrice(product.price)}
            </p>

            {oldPrice > product.price && (
              <p className="text-[11px] text-[#a39c8b] line-through">
                {formatPrice(oldPrice)}
              </p>
            )}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-3 h-px bg-[#eadbca]" />

        {/* ACTIONS */}
        <div className="mt-auto flex items-center gap-2">
          {/* ADD TO CART */}
          <button
            type="button"
            onClick={addToCart}
            disabled={outOfStock}
            className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#741010] px-3 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#5d0808] disabled:opacity-50"
          >
            <ShoppingBag className="h-4 w-4" />
            {outOfStock ? "Out of Stock" : added ? "Added!" : "Add to Cart"}
          </button>

          {/* VIEW PRODUCT */}

          {/* BUY NOW */}
          <button
            type="button"
            onClick={buyNow}
            disabled={product.stock <= 0}
            className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#c79a4a] bg-[#fffaf5] px-3 text-xs font-bold text-[#741010] transition-all hover:bg-[#c79a4a] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Zap className="h-4 w-4" />
            Buy Now
          </button>
        </div>
      </div>

      {/* BOTTOM GOLD ACCENT */}
      <div className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#c79a4a] transition-all duration-500 group-hover:w-1/2" />
    </article>
  );
}
