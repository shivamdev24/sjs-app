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
//   Truck,
//   ShieldCheck,
//   Package,
//   ArrowLeft,
//   Tag,
//   AlertCircle,
//   CheckCircle2,
// } from "lucide-react";

// const COURIER_CHARGE_PER_PRODUCT = 99;

// const formatPrice = (price: number) =>
//   `₹${price.toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;

// export default function CartPage() {
//   const items = useCartStore((state) => state.items);
//   const updateQuantity = useCartStore((state) => state.updateQuantity);
//   const removeItem = useCartStore((state) => state.removeItem);

//   const subtotal = items.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0,
//   );

//   // Courier charge is calculated once per distinct product.
//   // Quantity does not affect the courier charge.
//   const uniqueProductCount = new Set(items.map((item) => item.productId)).size;

//   const estimatedShipping = uniqueProductCount * COURIER_CHARGE_PER_PRODUCT;

//   const estimatedTotal = subtotal + estimatedShipping;

//   const outOfStockItems = items.filter(
//     (item) => item.stock <= 0 || item.quantity > item.stock,
//   );

//   const hasStockIssues = outOfStockItems.length > 0;

//   if (items.length === 0) {
//     return (
//       <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4 py-16">
//         <div className="w-full max-w-md text-center">
//           <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
//             <ShoppingBag className="h-11 w-11 text-primary" />
//           </div>

//           <p className="text-sm font-semibold uppercase tracking-widest text-primary">
//             Shopping bag
//           </p>

//           <h1 className="mt-3 text-3xl font-bold tracking-tight">
//             Your cart is empty
//           </h1>

//           <p className="mt-3 leading-7 text-muted-foreground">
//             You haven&apos;t added anything to your cart yet. Explore our
//             collection and find something you love.
//           </p>

//           <Link
//             href="/our-store"
//             className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90"
//           >
//             <ShoppingCart className="h-4 w-4" />
//             Explore Store
//             <ArrowRight className="h-4 w-4" />
//           </Link>

//           <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
//             <ShieldCheck className="h-4 w-4" />
//             Secure shopping experience
//           </div>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-muted/20">
//       <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
//         {/* Header */}
//         <div className="mb-8">
//           <Link
//             href="/our-store"
//             className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Continue shopping
//           </Link>

//           <div className="flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <p className="text-sm font-semibold uppercase tracking-widest text-primary">
//                 Your shopping bag
//               </p>

//               <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
//                 Shopping Cart
//               </h1>

//               <p className="mt-2 text-sm text-muted-foreground">
//                 Review your items before proceeding to checkout.
//               </p>
//             </div>

//             <div className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium">
//               <ShoppingBag className="h-4 w-4 text-primary" />
//               {items.length} {items.length === 1 ? "product" : "products"}
//             </div>
//           </div>
//         </div>

//         <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_370px]">
//           {/* Cart items */}
//           <section className="min-w-0 space-y-4">
//             {items.map((item) => {
//               const hasStockIssue =
//                 item.stock <= 0 || item.quantity > item.stock;

//               return (
//                 <article
//                   key={item.productId}
//                   className="overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-sm"
//                 >
//                   <div className="flex gap-3 p-3 sm:gap-5 sm:p-5">
//                     {/* Product image */}
//                     <Link
//                       href={`/our-store/products/${encodeURIComponent(item.slug)}`}
//                       className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:h-36 sm:w-36"
//                     >
//                       {item.image ? (
//                         <Image
//                           src={item.image}
//                           alt={item.name}
//                           fill
//                           sizes="(max-width: 640px) 112px, 144px"
//                           className="object-contain p-2 transition-transform duration-300 hover:scale-105"
//                         />
//                       ) : (
//                         <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
//                           <Package className="h-7 w-7" />
//                           <span className="text-xs">No image</span>
//                         </div>
//                       )}
//                     </Link>

//                     {/* Product details */}
//                     <div className="flex min-w-0 flex-1 flex-col">
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="min-w-0">
//                           <Link
//                             href={`/our-store/products/${encodeURIComponent(item.slug)}`}
//                             className="line-clamp-2 font-semibold leading-6 transition hover:text-primary sm:text-lg"
//                           >
//                             {item.name}
//                           </Link>

//                           <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
//                             {item.stock > 0
//                               ? `${item.stock} available`
//                               : "Currently out of stock"}
//                           </p>
//                         </div>

//                         <button
//                           type="button"
//                           onClick={() => removeItem(item.productId)}
//                           aria-label={`Remove ${item.name}`}
//                           title="Remove item"
//                           className="shrink-0 rounded-lg p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>

//                       <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
//                         {/* Quantity controls */}
//                         <div className="flex h-9 items-center overflow-hidden rounded-lg border bg-background">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               updateQuantity(item.productId, item.quantity - 1)
//                             }
//                             disabled={item.quantity <= 1}
//                             aria-label="Decrease quantity"
//                             className="flex h-full w-9 items-center justify-center transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-30"
//                           >
//                             <Minus className="h-3.5 w-3.5" />
//                           </button>

//                           <span className="w-10 text-center text-sm font-semibold tabular-nums">
//                             {item.quantity}
//                           </span>

//                           <button
//                             type="button"
//                             onClick={() =>
//                               updateQuantity(item.productId, item.quantity + 1)
//                             }
//                             disabled={
//                               item.quantity >= item.stock || item.stock <= 0
//                             }
//                             aria-label="Increase quantity"
//                             className="flex h-full w-9 items-center justify-center transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-30"
//                           >
//                             <Plus className="h-3.5 w-3.5" />
//                           </button>
//                         </div>

//                         {/* Price */}
//                         <div className="text-right">
//                           <p className="text-xs text-muted-foreground">
//                             {formatPrice(item.price)} each
//                           </p>

//                           <p className="mt-1 text-base font-bold tabular-nums sm:text-lg">
//                             {formatPrice(item.price * item.quantity)}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {hasStockIssue && (
//                     <div className="flex items-center gap-2 border-t border-destructive/20 bg-destructive/5 px-4 py-3 text-xs font-medium text-destructive sm:px-5">
//                       <AlertCircle className="h-4 w-4 shrink-0" />
//                       {item.stock <= 0
//                         ? "This product is currently out of stock. Remove it to continue."
//                         : `Only ${item.stock} units are available. Please reduce the quantity.`}
//                     </div>
//                   )}
//                 </article>
//               );
//             })}

//             {/* Shopping links */}
//             <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
//               <Link
//                 href="/our-store"
//                 className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-primary transition hover:underline"
//               >
//                 <ArrowLeft className="h-4 w-4" />
//                 Continue shopping
//               </Link>

//               <p className="text-xs text-muted-foreground">
//                 Prices are shown in Indian Rupees (INR).
//               </p>
//             </div>
//           </section>

//           {/* Order summary */}
//           <aside className="lg:sticky lg:top-6">
//             <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//               <div className="border-b px-5 py-5 sm:px-6">
//                 <h2 className="text-lg font-bold">Order Summary</h2>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Your estimated order total
//                 </p>
//               </div>

//               <div className="space-y-4 p-5 sm:p-6">
//                 <div className="flex justify-between gap-3 text-sm">
//                   <span className="text-muted-foreground">
//                     Subtotal ({items.length}{" "}
//                     {items.length === 1 ? "item" : "items"})
//                   </span>

//                   <span className="font-semibold tabular-nums">
//                     {formatPrice(subtotal)}
//                   </span>
//                 </div>

//                 <div className="flex justify-between gap-3 text-sm">
//                   <div>
//                     <p className="font-medium">Courier charge</p>
//                     <p className="mt-0.5 text-xs text-muted-foreground">
//                       ₹99 × {uniqueProductCount}{" "}
//                       {uniqueProductCount === 1
//                         ? "distinct product"
//                         : "distinct products"}
//                     </p>
//                   </div>

//                   <span className="font-semibold tabular-nums">
//                     {formatPrice(estimatedShipping)}
//                   </span>
//                 </div>

//                 <div className="flex justify-between gap-3 text-sm">
//                   <div>
//                     <p className="font-medium">Taxes</p>
//                     <p className="mt-0.5 text-xs text-muted-foreground">
//                       Confirmed at checkout
//                     </p>
//                   </div>

//                   <span className="font-medium text-muted-foreground">
//                     As applicable
//                   </span>
//                 </div>

//                 <div className="border-t pt-4">
//                   <div className="flex items-center justify-between gap-3">
//                     <span className="font-bold">Estimated total</span>

//                     <span className="text-xl font-bold tabular-nums sm:text-2xl">
//                       {formatPrice(estimatedTotal)}
//                     </span>
//                   </div>

//                   <p className="mt-2 text-xs leading-5 text-muted-foreground">
//                     Discounts and any applicable taxes are finalized at
//                     checkout. Courier charges are estimated using the number of
//                     distinct products in your cart.
//                   </p>
//                 </div>

//                 {/* Stock validation */}
//                 {hasStockIssues && (
//                   <div className="flex gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-xs leading-5 text-destructive">
//                     <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//                     Please resolve the stock issues in your cart before
//                     proceeding to checkout.
//                   </div>
//                 )}

//                 {/* Checkout */}
//                 <Link
//                   href="/checkout"
//                   aria-disabled={hasStockIssues}
//                   onClick={(event) => {
//                     if (hasStockIssues) {
//                       event.preventDefault();
//                     }
//                   }}
//                   className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition ${
//                     hasStockIssues
//                       ? "pointer-events-none cursor-not-allowed bg-muted text-muted-foreground"
//                       : "bg-primary text-primary-foreground shadow-lg shadow-primary/15 hover:-translate-y-0.5 hover:opacity-90"
//                   }`}
//                 >
//                   Proceed to Checkout
//                   <ArrowRight className="h-4 w-4" />
//                 </Link>

//                 <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
//                   <ShieldCheck className="h-4 w-4 text-primary" />
//                   Secure checkout and payment
//                 </div>
//               </div>
//             </div>

//             {/* Delivery information */}
//             <div className="mt-4 rounded-2xl border bg-card p-5">
//               <div className="flex gap-3">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
//                   <Truck className="h-5 w-5 text-primary" />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold">
//                     Courier charges explained
//                   </p>

//                   <p className="mt-1 text-xs leading-5 text-muted-foreground">
//                     A fixed ₹99 courier charge applies to each distinct product
//                     in your order, regardless of its quantity.
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-4 flex gap-3 border-t pt-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
//                   <CheckCircle2 className="h-5 w-5 text-primary" />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold">
//                     Safe and secure shopping
//                   </p>

//                   <p className="mt-1 text-xs leading-5 text-muted-foreground">
//                     Your order and payment details are handled securely.
//                   </p>
//                 </div>
//               </div>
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
  AlertCircle,
  CheckCircle2,
  LockKeyhole,
  Sparkles,
  Wallet,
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
  const uniqueProductCount = new Set(items.map((item) => item.productId)).size;
  const estimatedShipping = uniqueProductCount * COURIER_CHARGE_PER_PRODUCT;
  const estimatedTotal = subtotal + estimatedShipping;

  const outOfStockItems = items.filter(
    (item) => item.stock <= 0 || item.quantity > item.stock,
  );

  const hasStockIssues = outOfStockItems.length > 0;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#f7f2e8] px-4 py-16 dark:bg-[#1b0909]">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#a80707]/5 blur-3xl dark:bg-[#f2b84b]/5" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#c89222]/10 blur-3xl" />

        <div className="relative w-full max-w-lg text-center">
          <div className="mx-auto mb-7 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-[#c89222]/30 bg-white shadow-xl shadow-[#5c201d]/5 dark:bg-[#2b1110]">
            <ShoppingBag className="h-12 w-12 text-[#a80707] dark:text-[#f2b84b]" />
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c89222]/30 bg-[#c89222]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8a6115] dark:text-[#f2b84b]">
            <Sparkles className="h-3.5 w-3.5" />
            Your shopping bag
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#5c201d] dark:text-[#f7eee4] sm:text-4xl">
            Your cart is empty
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#765c53] dark:text-[#c7aaa0]">
            Looks like you haven&apos;t added anything yet. Explore our
            collection and discover something special.
          </p>

          <Link
            href="/our-store"
            className="mt-8 inline-flex h-13 items-center justify-center gap-3 rounded-xl bg-[#a80707] px-8 font-semibold text-white shadow-lg shadow-[#a80707]/20 transition hover:-translate-y-1 hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#28100d] dark:hover:bg-[#e5a936]"
          >
            <ShoppingCart className="h-4 w-4" />
            Explore Store
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="mt-9 flex items-center justify-center gap-2 text-xs font-medium text-[#765c53] dark:text-[#c7aaa0]">
            <ShieldCheck className="h-4 w-4 text-[#c89222]" />
            Secure shopping experience
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f2e8] text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f7eee4]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/our-store"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#765c53] transition hover:text-[#a80707] dark:text-[#c7aaa0] dark:hover:text-[#f2b84b]"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue shopping
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c89222]/30 bg-[#c89222]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6115] dark:text-[#f2b84b]">
                <ShoppingBag className="h-3.5 w-3.5" />
                Your shopping bag
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm text-[#765c53] dark:text-[#c7aaa0]">
                Review your selected products before checkout.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#e5d7c5] bg-white px-5 py-3 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a80707]/10 dark:bg-[#f2b84b]/10">
                <ShoppingBag className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
              </div>
              <div>
                <p className="text-lg font-bold tabular-nums">
                  {totalQuantity}
                </p>
                <p className="text-xs text-[#765c53] dark:text-[#c7aaa0]">
                  {totalQuantity === 1 ? "Item" : "Items"} in cart
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-[#e5d7c5] bg-white p-4 dark:border-[#57302b] dark:bg-[#2b1110] sm:px-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#a80707] text-white dark:bg-[#f2b84b] dark:text-[#28100d]">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">Shopping Cart</p>
            <p className="text-xs text-[#765c53] dark:text-[#c7aaa0]">
              Review your items
            </p>
          </div>
          <div className="h-px w-8 bg-[#d9c7b2] dark:bg-[#57302b] sm:w-16" />
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d9c7b2] text-[#9a8074] dark:border-[#57302b] dark:text-[#b89a8d]">
            <Wallet className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#9a8074] dark:text-[#b89a8d]">
              Checkout
            </p>
            <p className="text-xs text-[#9a8074] dark:text-[#b89a8d]">
              Delivery and payment
            </p>
          </div>
          <div className="h-px w-8 bg-[#d9c7b2] dark:bg-[#57302b] sm:w-16" />
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d9c7b2] text-[#9a8074] dark:border-[#57302b] dark:text-[#b89a8d]">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div className="hidden min-w-0 flex-1 sm:block">
            <p className="text-sm font-semibold text-[#9a8074] dark:text-[#b89a8d]">
              Confirmation
            </p>
            <p className="text-xs text-[#9a8074] dark:text-[#b89a8d]">
              Order placed
            </p>
          </div>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_370px]">
          {/* Cart items */}
          <section className="min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Your Items</h2>
              <span className="text-xs font-medium text-[#765c53] dark:text-[#c7aaa0]">
                {items.length} {items.length === 1 ? "product" : "products"}
              </span>
            </div>

            <div className="space-y-4">
              {items.map((item) => {
                const hasStockIssue =
                  item.stock <= 0 || item.quantity > item.stock;

                return (
                  <article
                    key={item.productId}
                    className="overflow-hidden rounded-2xl border border-[#e5d7c5] bg-white shadow-sm transition-all duration-300 hover:border-[#c89222]/50 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]"
                  >
                    <div className="flex gap-3 p-3 sm:gap-5 sm:p-5">
                      {/* Product image */}
                      <Link
                        href={`/our-store/products/${encodeURIComponent(item.slug)}`}
                        className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[#eee4d7] bg-[#f7f2e8] dark:border-[#57302b] dark:bg-[#1b0909] sm:h-36 sm:w-36"
                      >
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 640px) 112px, 144px"
                            className="object-contain p-2 transition-transform duration-500 hover:scale-110"
                          />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center gap-2 text-[#9a8074] dark:text-[#b89a8d]">
                            <Package className="h-8 w-8" />
                            <span className="text-[10px] font-medium">
                              No image
                            </span>
                          </div>
                        )}
                      </Link>

                      {/* Product details */}
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/our-store/products/${encodeURIComponent(item.slug)}`}
                              className="line-clamp-2 font-bold leading-6 transition hover:text-[#a80707] dark:hover:text-[#f2b84b] sm:text-lg"
                            >
                              {item.name}
                            </Link>

                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                                  item.stock > 0
                                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                                    : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    item.stock > 0
                                      ? "bg-emerald-500"
                                      : "bg-red-500"
                                  }`}
                                />
                                {item.stock > 0
                                  ? `${item.stock} available`
                                  : "Out of stock"}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            aria-label={`Remove ${item.name}`}
                            title="Remove item"
                            className="shrink-0 rounded-xl border border-transparent p-2 text-[#9a8074] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:text-[#b89a8d] dark:hover:border-red-900 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                          {/* Quantity controls */}
                          <div>
                            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9a8074] dark:text-[#b89a8d]">
                              Quantity
                            </p>

                            <div className="flex h-9 items-center overflow-hidden rounded-lg border border-[#e5d7c5] bg-[#fdfaf5] dark:border-[#57302b] dark:bg-[#1b0909]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity - 1,
                                  )
                                }
                                disabled={item.quantity <= 1}
                                aria-label="Decrease quantity"
                                className="flex h-full w-9 items-center justify-center transition hover:bg-[#f0e6d9] disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-[#3a1b19]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>

                              <span className="w-10 text-center text-sm font-bold tabular-nums">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity + 1,
                                  )
                                }
                                disabled={
                                  item.quantity >= item.stock || item.stock <= 0
                                }
                                aria-label="Increase quantity"
                                className="flex h-full w-9 items-center justify-center transition hover:bg-[#f0e6d9] disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-[#3a1b19]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="text-[11px] text-[#9a8074] dark:text-[#b89a8d]">
                              {formatPrice(item.price)} each
                            </p>
                            <p className="mt-1 text-lg font-bold tabular-nums text-[#5c201d] dark:text-[#f2b84b] sm:text-xl">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {hasStockIssue && (
                      <div className="flex items-center gap-2 border-t border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-500/10 dark:text-red-400 sm:px-5">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        {item.stock <= 0
                          ? "This product is currently out of stock. Remove it to continue."
                          : `Only ${item.stock} units are available. Please reduce the quantity.`}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Shopping links */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5d7c5] bg-white px-4 py-3 dark:border-[#57302b] dark:bg-[#2b1110]">
              <Link
                href="/our-store"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#a80707] transition hover:gap-3 dark:text-[#f2b84b]"
              >
                <ArrowLeft className="h-4 w-4" />
                Continue shopping
              </Link>
              <p className="text-[11px] text-[#9a8074] dark:text-[#b89a8d]">
                All prices in Indian Rupees (INR)
              </p>
            </div>
          </section>

          {/* Order summary */}
          <aside className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-[#e5d7c5] bg-white shadow-lg shadow-[#5c201d]/5 dark:border-[#57302b] dark:bg-[#2b1110]">
              <div className="relative overflow-hidden bg-[#5c201d] px-5 py-6 text-white dark:bg-[#3a1715] sm:px-6">
                <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border-[20px] border-white/5" />
                <div className="relative flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <ShoppingBag className="h-5 w-5 text-[#f2c76b]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Order Summary</h2>
                    <p className="mt-0.5 text-xs text-white/70">
                      Your estimated order total
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-[#765c53] dark:text-[#c7aaa0]">
                    Subtotal ({items.length}{" "}
                    {items.length === 1 ? "item" : "items"})
                  </span>
                  <span className="font-bold tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <div>
                    <p className="font-semibold">Courier charge</p>
                    <p className="mt-1 text-[11px] text-[#9a8074] dark:text-[#b89a8d]">
                      ₹99 × {uniqueProductCount}{" "}
                      {uniqueProductCount === 1
                        ? "distinct product"
                        : "distinct products"}
                    </p>
                  </div>
                  <span className="font-bold tabular-nums">
                    {formatPrice(estimatedShipping)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <div>
                    <p className="font-semibold">Taxes</p>
                    <p className="mt-1 text-[11px] text-[#9a8074] dark:text-[#b89a8d]">
                      Confirmed at checkout
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#9a8074] dark:text-[#b89a8d]">
                    As applicable
                  </span>
                </div>

                <div className="border-t border-dashed border-[#d9c7b2] pt-5 dark:border-[#57302b]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold">Estimated total</span>
                    <span className="text-xl font-extrabold tabular-nums text-[#a80707] dark:text-[#f2b84b] sm:text-2xl">
                      {formatPrice(estimatedTotal)}
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] leading-5 text-[#9a8074] dark:text-[#b89a8d]">
                    Discounts and applicable taxes are finalized at checkout.
                    Courier charges are estimated based on distinct products.
                  </p>
                </div>

                {/* Stock validation */}
                {hasStockIssues && (
                  <div className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700 dark:border-red-900/60 dark:bg-red-500/10 dark:text-red-400">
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
                  className={`flex h-13 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-all duration-300 ${
                    hasStockIssues
                      ? "pointer-events-none cursor-not-allowed bg-[#e9dfd2] text-[#9a8074] dark:bg-[#3a2421] dark:text-[#927c72]"
                      : "bg-[#a80707] text-white shadow-lg shadow-[#a80707]/20 hover:-translate-y-0.5 hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#28100d] dark:shadow-[#f2b84b]/10 dark:hover:bg-[#e5a936]"
                  }`}
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-[#765c53] dark:text-[#c7aaa0]">
                  <LockKeyhole className="h-3.5 w-3.5 text-[#c89222]" />
                  Secure checkout and payment
                </div>
              </div>
            </div>

            {/* Delivery information */}
            <div className="mt-4 rounded-2xl border border-[#e5d7c5] bg-white p-5 dark:border-[#57302b] dark:bg-[#2b1110]">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c89222]/10">
                  <Truck className="h-5 w-5 text-[#a87819] dark:text-[#f2b84b]" />
                </div>
                <div>
                  <p className="text-sm font-bold">Courier charges explained</p>
                  <p className="mt-1 text-xs leading-5 text-[#765c53] dark:text-[#c7aaa0]">
                    A fixed ₹99 courier charge applies to each distinct product,
                    regardless of its quantity.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-3 border-t border-[#eee4d7] pt-4 dark:border-[#57302b]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-bold">Safe and secure shopping</p>
                  <p className="mt-1 text-xs leading-5 text-[#765c53] dark:text-[#c7aaa0]">
                    Your order and payment details are handled securely.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#f7f2e8] px-3 py-2.5 text-[11px] font-medium text-[#765c53] dark:bg-[#1b0909] dark:text-[#c7aaa0]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#c89222]" />
                Protected shopping experience
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
