"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/components/store/cart-store";

type AddToCartButtonProps = {
  product: {
    id: string;
    name: string;
    slug: string;
    image: string | null;
    price: number;
    compareAtPrice: number | null;
    stock: number;
  };
  className?: string;
  label?: string;
};

export default function AddToCartButton({
  product,
  className = "",
  label = "Add to Cart",
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    if (product.stock <= 0) return;

    addItem(
      {
        productId: product.id,
        name: product.name,
        slug: product.slug,
        image: product.image,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        stock: product.stock,
      },
      1,
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={product.stock <= 0}
      className={`
    group inline-flex w-full min-h-12 items-center justify-center gap-2
    rounded-xl bg-[#741010] px-4 py-3
    text-base font-semibold text-white
    shadow-sm shadow-[#741010]/15
    transition-all duration-200 ease-out
    hover:bg-[#5b0808] hover:shadow-md hover:shadow-[#741010]/20
    active:scale-[0.98]
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[#741010] focus-visible:ring-offset-2
    disabled:cursor-not-allowed disabled:opacity-50
    ${className}
  `}
    >
      {product.stock <= 0 ? (
        "Out of Stock"
      ) : added ? (
        <>
          <Check className="h-5 w-5 shrink-0" strokeWidth={2.5} />
          <span>Added to Cart</span>
        </>
      ) : (
        <>
          <span>{label}</span>
          <ShoppingBag
            className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </>
      )}
    </button>
  );
}
