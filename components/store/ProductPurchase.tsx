"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
} from "lucide-react";
import { useCartStore } from "./cart-store";

type Props = {
  product: {
    id: string;
    name: string;
    slug: string;
    image: string | null;
    price: number;
    compareAtPrice: number | null;
    stock: number;
  };
};

const CART_KEY = "refinix-cart";
const WISHLIST_KEY = "refinix-wishlist";

export default function ProductPurchase({ product }: Props) {
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState("");
  const [wishlisted, setWishlisted] = useState(false);

  const outOfStock = product.stock <= 0;

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100,
        )
      : 0;

  function getCart(): { productId: string; quantity: number }[] {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  function saveCart(nextCart: { productId: string; quantity: number }[]) {
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cart-updated"));
  }

  const addItem = useCartStore((state) => state.addItem);

  function addToCart(redirect = false) {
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
      quantity,
    );

    setAdded(true);

    if (redirect) {
      router.push("/checkout");
    }
  }

  function toggleWishlist() {
    try {
      const wishlist: string[] = JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || "[]",
      );

      const nextWishlist = wishlisted
        ? wishlist.filter((id) => id !== product.id)
        : [...new Set([...wishlist, product.id])];

      localStorage.setItem(WISHLIST_KEY, JSON.stringify(nextWishlist));

      setWishlisted(!wishlisted);
    } catch {
      setMessage("Unable to update wishlist.");
    }
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Price */}
      <div className="rounded-2xl border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl font-bold tracking-tight sm:text-4xl">
            ₹
            {product.price.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </span>

          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <>
              <span className="text-lg text-muted-foreground line-through">
                ₹
                {product.compareAtPrice.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })}
              </span>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-950 dark:text-green-400">
                {discount}% OFF
              </span>
            </>
          )}
        </div>

        <p className="mt-2 text-xs text-muted-foreground">
          Inclusive of applicable taxes
        </p>

        <div className="mt-5 flex items-center gap-2 border-t pt-4">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              outOfStock ? "bg-destructive" : "bg-green-500"
            }`}
          />

          <span
            className={`text-sm font-semibold ${
              outOfStock
                ? "text-destructive"
                : "text-green-700 dark:text-green-400"
            }`}
          >
            {outOfStock
              ? "Currently unavailable"
              : product.stock <= 5
                ? `Only ${product.stock} left in stock`
                : "In stock and ready to order"}
          </span>
        </div>
      </div>

      {/* Quantity */}
      <div className="space-y-3">
        <p className="text-sm font-semibold">Quantity</p>

        <div className="flex items-center gap-4">
          <div className="flex h-12 items-center overflow-hidden rounded-xl border bg-background">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-full w-12 items-center justify-center transition hover:bg-muted disabled:opacity-30"
            >
              <Minus className="h-4 w-4" />
            </button>

            <span className="w-12 text-center text-sm font-bold tabular-nums">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              disabled={quantity >= product.stock}
              aria-label="Increase quantity"
              className="flex h-full w-12 items-center justify-center transition hover:bg-muted disabled:opacity-30"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <span className="text-xs text-muted-foreground">
            {product.stock} available
          </span>
        </div>
      </div>

      {/* Purchase buttons */}
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <button
          type="button"
          onClick={() => addToCart()}
          disabled={outOfStock}
          className="flex h-14 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {added ? (
            <>
              <Check className="h-5 w-5" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag className="h-5 w-5" />
              Add to Cart
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => addToCart(true)}
          disabled={outOfStock}
          className="flex h-14 items-center justify-center gap-2 rounded-xl border border-primary bg-background px-6 text-sm font-bold text-primary transition hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Zap className="h-5 w-5" />
          Buy Now
        </button>
      </div>

      {/* Wishlist */}
      <button
        type="button"
        onClick={toggleWishlist}
        className="flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition hover:bg-muted"
      >
        <Heart
          className={`h-4 w-4 ${wishlisted ? "fill-red-500 text-red-500" : ""}`}
        />
        {wishlisted ? "Added to Wishlist" : "Add to Wishlist"}
      </button>

      {message && (
        <p
          role="status"
          aria-live="polite"
          className={`rounded-lg px-4 py-3 text-sm ${
            message.includes("Only") || message.includes("Unable")
              ? "bg-destructive/10 text-destructive"
              : "bg-green-500/10 text-green-700 dark:text-green-400"
          }`}
        >
          {message}
        </p>
      )}

      {/* Cart link */}
      <div className="text-center">
        <Link
          href="/cart"
          className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          View Shopping Cart →
        </Link>
      </div>

      {/* Trust indicators */}
      <div className="grid grid-cols-3 gap-3 border-t pt-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Truck className="h-5 w-5 text-muted-foreground" />
          <span className="text-xs font-medium">Delivery</span>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <ShieldCheck className="h-5 w-5 text-muted-foreground" />
          <span className="text-xs font-medium">Secure Checkout</span>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <RotateCcw className="h-5 w-5 text-muted-foreground" />
          <span className="text-xs font-medium">Order Support</span>
        </div>
      </div>
    </div>
  );
}
