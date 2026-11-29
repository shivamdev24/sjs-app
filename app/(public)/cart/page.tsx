// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { useCartStore } from "@/components/store/cart-store";
// import {
//   ShoppingBag,
//   Trash2,
//   Plus,
//   Minus,
//   ArrowRight,
//   ShoppingCart,
// } from "lucide-react";

// const formatPrice = (price: number) =>
//   `₹${price.toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//   })}`;

// export default function CartPage() {
//   const items = useCartStore((state) => state.items);
//   const updateQuantity = useCartStore((state) => state.updateQuantity);
//   const removeItem = useCartStore((state) => state.removeItem);

//   const subtotal = items.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0,
//   );

//   if (items.length === 0) {
//     return (
//       <main className="container mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center px-4 py-16">
//         <div className="max-w-md text-center">
//           <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
//             <ShoppingBag className="h-11 w-11 text-muted-foreground" />
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight">
//             Your cart is empty
//           </h1>

//           <p className="mt-3 text-muted-foreground">
//             Looks like you haven&apos;t added anything to your cart yet. Explore
//             our collection and find something you love.
//           </p>

//           <Link
//             href="/our-store"
//             className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 font-semibold text-primary-foreground transition hover:opacity-90"
//           >
//             <ShoppingCart className="h-4 w-4" />
//             Explore Store
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-muted/20">
//       <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
//         <div className="mb-9">
//           <p className="text-sm font-semibold uppercase tracking-wider text-primary">
//             Your shopping bag
//           </p>

//           <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
//             Shopping Cart
//           </h1>

//           <p className="mt-2 text-muted-foreground">
//             Review your items before proceeding to checkout.
//           </p>
//         </div>

//         <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
//           {/* Cart items */}
//           <section className="space-y-4">
//             {items.map((item) => (
//               <article
//                 key={item.productId}
//                 className="rounded-2xl border bg-card p-4 sm:p-5"
//               >
//                 <div className="flex gap-4 sm:gap-6">
//                   <Link
//                     href={`/our-store/products/${encodeURIComponent(item.slug)}`}
//                     className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-36 sm:w-36"
//                   >
//                     {item.image ? (
//                       <Image
//                         src={item.image}
//                         alt={item.name}
//                         fill
//                         sizes="144px"
//                         className="object-contain p-2"
//                       />
//                     ) : (
//                       <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
//                         No image
//                       </div>
//                     )}
//                   </Link>

//                   <div className="flex min-w-0 flex-1 flex-col">
//                     <div className="flex justify-between gap-3">
//                       <div>
//                         <Link
//                           href={`/our-store/products/${encodeURIComponent(item.slug)}`}
//                           className="line-clamp-2 font-semibold transition hover:text-primary sm:text-lg"
//                         >
//                           {item.name}
//                         </Link>

//                         <p className="mt-1 text-sm text-muted-foreground">
//                           {item.stock > 0
//                             ? `${item.stock} available`
//                             : "Out of stock"}
//                         </p>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => removeItem(item.productId)}
//                         aria-label={`Remove ${item.name}`}
//                         className="h-fit rounded-lg p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </button>
//                     </div>

//                     <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
//                       <div className="flex h-9 items-center overflow-hidden rounded-lg border">
//                         <button
//                           type="button"
//                           onClick={() =>
//                             updateQuantity(item.productId, item.quantity - 1)
//                           }
//                           disabled={item.quantity <= 1}
//                           aria-label="Decrease quantity"
//                           className="flex h-full w-9 items-center justify-center hover:bg-muted disabled:opacity-30"
//                         >
//                           <Minus className="h-3.5 w-3.5" />
//                         </button>

//                         <span className="w-9 text-center text-sm font-semibold">
//                           {item.quantity}
//                         </span>

//                         <button
//                           type="button"
//                           onClick={() =>
//                             updateQuantity(item.productId, item.quantity + 1)
//                           }
//                           disabled={item.quantity >= item.stock}
//                           aria-label="Increase quantity"
//                           className="flex h-full w-9 items-center justify-center hover:bg-muted disabled:opacity-30"
//                         >
//                           <Plus className="h-3.5 w-3.5" />
//                         </button>
//                       </div>

//                       <div className="text-right">
//                         <p className="text-xs text-muted-foreground">
//                           {formatPrice(item.price)} each
//                         </p>

//                         <p className="mt-1 font-bold">
//                           {formatPrice(item.price * item.quantity)}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </article>
//             ))}

//             <Link
//               href="/our-store"
//               className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-primary hover:underline"
//             >
//               <ArrowRight className="h-4 w-4 rotate-180" />
//               Continue shopping
//             </Link>
//           </section>

//           {/* Order summary */}
//           <aside className="sticky top-6 rounded-2xl border bg-card p-6 shadow-sm">
//             <h2 className="text-lg font-bold">Order Summary</h2>

//             <div className="mt-6 space-y-4 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-muted-foreground">Subtotal</span>
//                 <span className="font-medium">{formatPrice(subtotal)}</span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-muted-foreground">Shipping</span>
//                 <span className="font-medium">Calculated at checkout</span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-muted-foreground">Taxes</span>
//                 <span className="font-medium">Calculated at checkout</span>
//               </div>

//               <div className="border-t pt-4">
//                 <div className="flex justify-between text-base font-bold">
//                   <span>Estimated subtotal</span>
//                   <span>{formatPrice(subtotal)}</span>
//                 </div>
//                 <p className="mt-2 text-xs text-muted-foreground">
//                   Final shipping, taxes and discounts are calculated securely at
//                   checkout.
//                 </p>
//               </div>
//             </div>

//             <Link
//               href="/checkout"
//               className="mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90"
//             >
//               Proceed to Checkout
//               <ArrowRight className="h-4 w-4" />
//             </Link>

//             <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
//               <ShoppingBag className="h-4 w-4" />
//               Secure checkout
//             </div>
//           </aside>
//         </div>
//       </div>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/components/store/cart-store";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingCart,
  Truck,
  ShieldCheck,
  Package,
  ArrowLeft,
  Tag,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const COURIER_CHARGE_PER_PRODUCT = 99;

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Courier charge is calculated once per distinct product.
  // Quantity does not affect the courier charge.
  const uniqueProductCount = new Set(items.map((item) => item.productId)).size;

  const estimatedShipping = uniqueProductCount * COURIER_CHARGE_PER_PRODUCT;

  const estimatedTotal = subtotal + estimatedShipping;

  const outOfStockItems = items.filter(
    (item) => item.stock <= 0 || item.quantity > item.stock,
  );

  const hasStockIssues = outOfStockItems.length > 0;

  if (items.length === 0) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4 py-16">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
            <ShoppingBag className="h-11 w-11 text-primary" />
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Shopping bag
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Your cart is empty
          </h1>

          <p className="mt-3 leading-7 text-muted-foreground">
            You haven&apos;t added anything to your cart yet. Explore our
            collection and find something you love.
          </p>

          <Link
            href="/our-store"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <ShoppingCart className="h-4 w-4" />
            Explore Store
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4" />
            Secure shopping experience
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted/20">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/our-store"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Your shopping bag
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm text-muted-foreground">
                Review your items before proceeding to checkout.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium">
              <ShoppingBag className="h-4 w-4 text-primary" />
              {items.length} {items.length === 1 ? "product" : "products"}
            </div>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_370px]">
          {/* Cart items */}
          <section className="min-w-0 space-y-4">
            {items.map((item) => {
              const hasStockIssue =
                item.stock <= 0 || item.quantity > item.stock;

              return (
                <article
                  key={item.productId}
                  className="overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-sm"
                >
                  <div className="flex gap-3 p-3 sm:gap-5 sm:p-5">
                    {/* Product image */}
                    <Link
                      href={`/our-store/products/${encodeURIComponent(item.slug)}`}
                      className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-36 sm:w-36"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 112px, 144px"
                          className="object-contain p-2 transition-transform duration-300 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                          <Package className="h-7 w-7" />
                          <span className="text-xs">No image</span>
                        </div>
                      )}
                    </Link>

                    {/* Product details */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/our-store/products/${encodeURIComponent(item.slug)}`}
                            className="line-clamp-2 font-semibold leading-6 transition hover:text-primary sm:text-lg"
                          >
                            {item.name}
                          </Link>

                          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                            {item.stock > 0
                              ? `${item.stock} available`
                              : "Currently out of stock"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.name}`}
                          title="Remove item"
                          className="shrink-0 rounded-lg p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                        {/* Quantity controls */}
                        <div className="flex h-9 items-center overflow-hidden rounded-lg border bg-background">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="flex h-full w-9 items-center justify-center transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>

                          <span className="w-10 text-center text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            disabled={
                              item.quantity >= item.stock || item.stock <= 0
                            }
                            aria-label="Increase quantity"
                            className="flex h-full w-9 items-center justify-center transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            {formatPrice(item.price)} each
                          </p>

                          <p className="mt-1 text-base font-bold tabular-nums sm:text-lg">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {hasStockIssue && (
                    <div className="flex items-center gap-2 border-t border-destructive/20 bg-destructive/5 px-4 py-3 text-xs font-medium text-destructive sm:px-5">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {item.stock <= 0
                        ? "This product is currently out of stock. Remove it to continue."
                        : `Only ${item.stock} units are available. Please reduce the quantity.`}
                    </div>
                  )}
                </article>
              );
            })}

            {/* Shopping links */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link
                href="/our-store"
                className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-primary transition hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue shopping
              </Link>

              <p className="text-xs text-muted-foreground">
                Prices are shown in Indian Rupees (INR).
              </p>
            </div>
          </section>

          {/* Order summary */}
          <aside className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <div className="border-b px-5 py-5 sm:px-6">
                <h2 className="text-lg font-bold">Order Summary</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your estimated order total
                </p>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    Subtotal ({items.length}{" "}
                    {items.length === 1 ? "item" : "items"})
                  </span>

                  <span className="font-semibold tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <div>
                    <p className="font-medium">Courier charge</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      ₹99 × {uniqueProductCount}{" "}
                      {uniqueProductCount === 1
                        ? "distinct product"
                        : "distinct products"}
                    </p>
                  </div>

                  <span className="font-semibold tabular-nums">
                    {formatPrice(estimatedShipping)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <div>
                    <p className="font-medium">Taxes</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Confirmed at checkout
                    </p>
                  </div>

                  <span className="font-medium text-muted-foreground">
                    As applicable
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold">Estimated total</span>

                    <span className="text-xl font-bold tabular-nums sm:text-2xl">
                      {formatPrice(estimatedTotal)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Discounts and any applicable taxes are finalized at
                    checkout. Courier charges are estimated using the number of
                    distinct products in your cart.
                  </p>
                </div>

                {/* Stock validation */}
                {hasStockIssues && (
                  <div className="flex gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs leading-5 text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    Please resolve the stock issues in your cart before
                    proceeding to checkout.
                  </div>
                )}

                {/* Checkout */}
                <Link
                  href="/checkout"
                  aria-disabled={hasStockIssues}
                  onClick={(event) => {
                    if (hasStockIssues) {
                      event.preventDefault();
                    }
                  }}
                  className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition ${
                    hasStockIssues
                      ? "pointer-events-none cursor-not-allowed bg-muted text-muted-foreground"
                      : "bg-primary text-primary-foreground shadow-lg shadow-primary/15 hover:-translate-y-0.5 hover:opacity-90"
                  }`}
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Secure checkout and payment
                </div>
              </div>
            </div>

            {/* Delivery information */}
            <div className="mt-4 rounded-2xl border bg-card p-5">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Truck className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Courier charges explained
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    A fixed ₹99 courier charge applies to each distinct product
                    in your order, regardless of its quantity.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-3 border-t pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Safe and secure shopping
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Your order and payment details are handled securely.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
