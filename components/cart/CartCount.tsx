"use client";

import { useCartStore } from "@/components/store/cart-store";

type CartCountProps = {
  className?: string;
};

export default function CartCount({ className }: CartCountProps) {
  const cartCount = useCartStore((state) => state.getTotalItems());

  if (cartCount === 0) return null;

  return (
    <span aria-label={`${cartCount} items in cart`} className={className}>
      {cartCount > 99 ? "99+" : cartCount}
    </span>
  );
}
