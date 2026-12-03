// "use client";

// import { Suspense, useEffect, useState } from "react";
// import type { FormEvent, ReactNode } from "react";

// import { getBuyNowProductAction } from "@/actions/Product";
// import Link from "next/link";
// import Image from "next/image";
// import Script from "next/script";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useCartStore } from "@/components/store/cart-store";

// import {
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   ShieldCheck,
//   Truck,
//   CreditCard,
//   Package,
//   MapPin,
//   UserRound,
//   Mail,
//   Phone,
//   Tag,
//   LockKeyhole,
//   LoaderCircle,
//   ShoppingBag,
//   AlertCircle,
// } from "lucide-react";

// const COURIER_CHARGE_PER_PRODUCT = 99;

// const formatPrice = (price: number) =>
//   `₹${price.toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;

// type Address = {
//   fullName: string;
//   phone: string;
//   email: string;
//   address: string;
//   landmark: string;
//   city: string;
//   state: string;
//   postalCode: string;
//   country: string;
// };

// type BuyNowProduct = {
//   id: string;
//   name: string;
//   image: string | null;
//   price: number;
//   compareAtPrice: number | null;
//   stock: number;
//   slug: string;
// };

// const emptyAddress: Address = {
//   fullName: "",
//   phone: "",
//   email: "",
//   address: "",
//   landmark: "",
//   city: "",
//   state: "",
//   postalCode: "",
//   country: "India",
// };

// const inputClass =
//   "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10";

// const labelClass = "mb-2 block text-sm font-semibold text-foreground";

// // --------------------------------------------------
// // CHECKOUT PAGE
// // --------------------------------------------------

// export default function CheckoutPage() {
//   return (
//     <Suspense
//       fallback={
//         <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4">
//           <div className="text-center">
//             <LoaderCircle className="mx-auto h-9 w-9 animate-spin text-primary" />
//             <p className="mt-4 text-sm font-medium">Loading your checkout...</p>
//           </div>
//         </main>
//       }
//     >
//       <CheckoutContent />
//     </Suspense>
//   );
// }

// // --------------------------------------------------
// // CHECKOUT CONTENT
// // --------------------------------------------------

// function CheckoutContent() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const buyNowId = searchParams.get("buyNow");

//   const cartItems = useCartStore((state) => state.items);
//   const clearCart = useCartStore((state) => state.clearCart);

//   // --------------------------------------------------
//   // STATES
//   // --------------------------------------------------

//   const [buyNowProduct, setBuyNowProduct] = useState<BuyNowProduct | null>(
//     null,
//   );

//   const [buyNowError, setBuyNowError] = useState("");

//   const [razorpayLoaded, setRazorpayLoaded] = useState(false);

//   const [shipping, setShipping] = useState<Address>(emptyAddress);
//   const [billing, setBilling] = useState<Address>(emptyAddress);

//   const [sameBilling, setSameBilling] = useState(true);

//   const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">(
//     "ONLINE",
//   );

//   const [couponCode, setCouponCode] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // --------------------------------------------------
//   // FETCH BUY NOW PRODUCT
//   // --------------------------------------------------

//   useEffect(() => {
//     if (!buyNowId) {
//       return;
//     }

//     let cancelled = false;

//     async function loadProduct() {
//       try {
//         const result = await getBuyNowProductAction(buyNowId!);

//         if (cancelled) return;

//         if (!result.success || !result.product) {
//           setBuyNowError(result.message || "Product not found or unavailable.");
//           setBuyNowProduct(null);
//           return;
//         }

//         setBuyNowProduct(result.product);
//       } catch {
//         if (!cancelled) {
//           setBuyNowError("Unable to load this product. Please try again.");
//         }
//       }
//     }

//     void loadProduct();

//     return () => {
//       cancelled = true;
//     };
//   }, [buyNowId]);

//   // --------------------------------------------------
//   // CHECKOUT ITEMS
//   // --------------------------------------------------

//   const items = buyNowId
//     ? buyNowProduct
//       ? [
//           {
//             productId: buyNowProduct.id,
//             name: buyNowProduct.name,
//             slug: buyNowProduct.slug,
//             image: buyNowProduct.image,
//             price: buyNowProduct.price,
//             compareAtPrice: buyNowProduct.compareAtPrice,
//             stock: buyNowProduct.stock,
//             quantity: 1,
//           },
//         ]
//       : []
//     : cartItems;

//   // --------------------------------------------------
//   // PRICE CALCULATIONS
//   // --------------------------------------------------

//   const subtotal = items.reduce(
//     (sum, item) => sum + Number(item.price) * item.quantity,
//     0,
//   );

//   // One courier charge per distinct product.
//   // Quantity does not affect the courier charge.
//   const uniqueProductCount = new Set(items.map((item) => item.productId)).size;

//   const shippingEstimate = uniqueProductCount * COURIER_CHARGE_PER_PRODUCT;

//   const estimatedTotal = subtotal + shippingEstimate;

//   // --------------------------------------------------
//   // ADDRESS HANDLERS
//   // --------------------------------------------------

//   function updateShipping(key: keyof Address, value: string) {
//     setShipping((current) => ({
//       ...current,
//       [key]: value,
//     }));
//   }

//   function updateBilling(key: keyof Address, value: string) {
//     setBilling((current) => ({
//       ...current,
//       [key]: value,
//     }));
//   }

//   // --------------------------------------------------
//   // ADDRESS FIELDS
//   // --------------------------------------------------

//   const addressFields: {
//     key: keyof Address;
//     label: string;
//     placeholder: string;
//     type?: string;
//     icon?: ReactNode;
//     required?: boolean;
//     fullWidth?: boolean;
//   }[] = [
//     {
//       key: "fullName",
//       label: "Full name",
//       placeholder: "Enter your full name",
//       icon: <UserRound className="h-4 w-4" />,
//       required: true,
//     },
//     {
//       key: "phone",
//       label: "Mobile number",
//       placeholder: "10-digit mobile number",
//       type: "tel",
//       icon: <Phone className="h-4 w-4" />,
//       required: true,
//     },
//     {
//       key: "email",
//       label: "Email address",
//       placeholder: "you@example.com",
//       type: "email",
//       icon: <Mail className="h-4 w-4" />,
//       required: true,
//     },
//     {
//       key: "address",
//       label: "House number and street",
//       placeholder: "House no., street, area",
//       icon: <MapPin className="h-4 w-4" />,
//       required: true,
//       fullWidth: true,
//     },
//     {
//       key: "landmark",
//       label: "Landmark",
//       placeholder: "Nearby landmark (optional)",
//       required: false,
//       fullWidth: true,
//     },
//     {
//       key: "city",
//       label: "City",
//       placeholder: "Enter city",
//       required: true,
//     },
//     {
//       key: "state",
//       label: "State",
//       placeholder: "Enter state",
//       required: true,
//     },
//     {
//       key: "postalCode",
//       label: "PIN code",
//       placeholder: "6-digit PIN code",
//       required: true,
//     },
//   ];

//   function renderAddressFields(
//     value: Address,
//     update: (key: keyof Address, value: string) => void,
//     prefix: string,
//   ) {
//     return (
//       <div className="grid gap-5 sm:grid-cols-2">
//         {addressFields.map((field) => (
//           <div
//             key={`${prefix}-${field.key}`}
//             className={field.fullWidth ? "sm:col-span-2" : ""}
//           >
//             <label htmlFor={`${prefix}-${field.key}`} className={labelClass}>
//               {field.label}
//               {field.required && (
//                 <span className="ml-1 text-destructive">*</span>
//               )}
//             </label>

//             <div className="relative">
//               {field.icon && (
//                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
//                   {field.icon}
//                 </span>
//               )}

//               <input
//                 id={`${prefix}-${field.key}`}
//                 type={field.type || "text"}
//                 required={field.required}
//                 value={value[field.key]}
//                 onChange={(event) => update(field.key, event.target.value)}
//                 placeholder={field.placeholder}
//                 maxLength={field.key === "phone" ? 20 : 255}
//                 className={`${inputClass} ${field.icon ? "pl-11" : ""}`}
//               />
//             </div>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // CHECKOUT SUBMISSION
//   // --------------------------------------------------

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     setError("");

//     if (!items.length) {
//       setError("Your cart is empty.");
//       return;
//     }

//     if (paymentMethod === "ONLINE" && !razorpayLoaded) {
//       setError("Payment gateway is loading. Please try again.");
//       return;
//     }

//     if (!shipping.fullName.trim()) {
//       setError("Please enter your full name.");
//       return;
//     }

//     if (!/^\d{10,15}$/.test(shipping.phone.replace(/\D/g, ""))) {
//       setError("Please enter a valid mobile number.");
//       return;
//     }

//     if (!shipping.email.trim()) {
//       setError("Please enter your email address.");
//       return;
//     }

//     if (!shipping.address.trim()) {
//       setError("Please enter your delivery address.");
//       return;
//     }

//     if (!shipping.city.trim()) {
//       setError("Please enter your city.");
//       return;
//     }

//     if (!shipping.state.trim()) {
//       setError("Please enter your state.");
//       return;
//     }

//     if (!/^\d{6}$/.test(shipping.postalCode)) {
//       setError("Please enter a valid 6-digit PIN code.");
//       return;
//     }

//     if (!sameBilling) {
//       if (
//         !billing.fullName.trim() ||
//         !billing.phone.trim() ||
//         !billing.email.trim() ||
//         !billing.address.trim() ||
//         !billing.city.trim() ||
//         !billing.state.trim() ||
//         !billing.postalCode.trim()
//       ) {
//         setError("Please complete all required billing address fields.");
//         return;
//       }
//     }

//     setLoading(true);

//     try {
//       const response = await fetch("/api/v1/checkout", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           items: items.map((item) => ({
//             productId: item.productId,
//             quantity: item.quantity,
//           })),
//           shippingAddress: shipping,
//           billingAddress: sameBilling ? shipping : billing,
//           paymentMethod,
//           couponCode: couponCode.trim() || undefined,
//         }),
//       });

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Unable to place your order.");
//       }

//       // ----------------------------------------------
//       // ONLINE PAYMENT
//       // ----------------------------------------------

//       if (paymentMethod === "ONLINE") {
//         if (!result.checkoutSessionId) {
//           throw new Error("Checkout session ID is missing.");
//         }

//         if (!result.gatewayOrderId || !result.clientData?.key) {
//           throw new Error("Razorpay configuration is missing.");
//         }

//         if (!window.Razorpay) {
//           throw new Error("Razorpay SDK is unavailable.");
//         }

//         const razorpay = new window.Razorpay({
//           key: result.clientData.key,
//           amount: result.clientData.amount,
//           currency: result.clientData.currency,
//           name: "Refinix Solutions",
//           description: "Payment for your order",
//           order_id: result.gatewayOrderId,

//           prefill: {
//             name: shipping.fullName,
//             email: shipping.email,
//             contact: shipping.phone,
//           },

//           theme: {
//             color: "#391711",
//           },

//           handler: async (paymentResponse) => {
//             try {
//               setLoading(true);
//               setError("");

//               const verifyResponse = await fetch("/api/v1/checkout/verify", {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                   checkoutSessionId: result.checkoutSessionId,
//                   razorpay_payment_id: paymentResponse.razorpay_payment_id,
//                   razorpay_signature: paymentResponse.razorpay_signature,
//                 }),
//               });

//               const verification = await verifyResponse.json();

//               if (!verifyResponse.ok || !verification.success) {
//                 throw new Error(
//                   verification.message || "Payment verification failed.",
//                 );
//               }

//               if (!verification.orderNumber) {
//                 throw new Error(
//                   "Payment verified, but the order number was not returned.",
//                 );
//               }

//               // Do not clear the existing cart during direct purchase.
//               if (!buyNowId) {
//                 clearCart();
//               }

//               router.replace(
//                 `/order-confirmation/${encodeURIComponent(
//                   verification.orderNumber,
//                 )}`,
//               );
//             } catch (verificationError) {
//               setError(
//                 verificationError instanceof Error
//                   ? verificationError.message
//                   : "Payment verification failed.",
//               );

//               setLoading(false);
//             }
//           },

//           modal: {
//             ondismiss: () => {
//               setError(
//                 buyNowId
//                   ? "Payment was cancelled. You can try again."
//                   : "Payment was cancelled. Your cart is still saved.",
//               );

//               setLoading(false);
//             },
//           },
//         });

//         setLoading(false);
//         razorpay.open();

//         return;
//       }

//       // ----------------------------------------------
//       // CASH ON DELIVERY
//       // ----------------------------------------------

//       if (!result.orderNumber) {
//         throw new Error("Order number was not returned.");
//       }

//       // Do not clear the existing cart during direct purchase.
//       if (!buyNowId) {
//         clearCart();
//       }

//       router.replace(
//         `/order-confirmation/${encodeURIComponent(result.orderNumber)}`,
//       );
//     } catch (submitError) {
//       setError(
//         submitError instanceof Error
//           ? submitError.message
//           : "Something went wrong. Please try again.",
//       );

//       setLoading(false);
//     }
//   }

//   // --------------------------------------------------
//   // BUY NOW LOADING
//   // --------------------------------------------------

//   if (buyNowId && !buyNowProduct && !buyNowError) {
//     return (
//       <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4">
//         <div className="text-center">
//           <LoaderCircle className="mx-auto h-9 w-9 animate-spin text-primary" />
//           <p className="mt-4 text-sm font-medium">Loading your checkout...</p>
//         </div>
//       </main>
//     );
//   }

//   // --------------------------------------------------
//   // BUY NOW PRODUCT ERROR
//   // --------------------------------------------------

//   if (buyNowId && (buyNowError || !buyNowProduct)) {
//     return (
//       <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4">
//         <div className="w-full max-w-md rounded-3xl border bg-card p-8 text-center">
//           <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" />

//           <h1 className="mt-5 text-2xl font-bold">Product unavailable</h1>

//           <p className="mt-3 text-sm text-muted-foreground">
//             {buyNowError || "This product is no longer available."}
//           </p>

//           <Link
//             href="/our-store"
//             className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground"
//           >
//             Explore Store
//             <ArrowRight className="h-4 w-4" />
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   // --------------------------------------------------
//   // EMPTY CART
//   // --------------------------------------------------

//   if (!items.length) {
//     return (
//       <main className="flex min-h-[75vh] items-center justify-center bg-muted/20 px-4">
//         <div className="w-full max-w-md rounded-3xl border bg-card p-8 text-center shadow-sm">
//           <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
//             <ShoppingBag className="h-9 w-9" />
//           </div>

//           <h1 className="mt-6 text-2xl font-bold">Your cart is empty</h1>

//           <p className="mt-3 text-sm leading-6 text-muted-foreground">
//             You haven&apos;t added anything to your cart yet. Explore our store
//             and find something you love.
//           </p>

//           <Link
//             href="/our-store"
//             className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition hover:opacity-90"
//           >
//             Explore Store
//             <ArrowRight className="h-4 w-4" />
//           </Link>

//           <Link
//             href="/"
//             className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to home
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   // --------------------------------------------------
//   // CHECKOUT PAGE
//   // --------------------------------------------------

//   return (
//     <>
//       <Script
//         src="https://checkout.razorpay.com/v1/checkout.js"
//         strategy="afterInteractive"
//         onReady={() => setRazorpayLoaded(true)}
//         onError={() => {
//           setError("Unable to load the payment gateway.");
//         }}
//       />

//       <main className="min-h-screen bg-muted/20">
//         <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
//           {/* HEADER */}

//           <div className="mb-8">
//             <Link
//               href={buyNowId ? "/our-store" : "/cart"}
//               aria-label={buyNowId ? "Continue shopping" : "Back to cart"}
//               className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
//             >
//               <ArrowLeft className="h-4 w-4" />
//               {buyNowId ? "Continue shopping" : "Back to cart"}
//             </Link>

//             <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
//                   Secure checkout
//                 </p>

//                 <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
//                   {buyNowId ? "Buy this product" : "Complete your order"}
//                 </h1>

//                 <p className="mt-2 text-sm text-muted-foreground sm:text-base">
//                   Enter your delivery details and choose your payment method.
//                 </p>
//               </div>

//               <div className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-xs font-medium text-muted-foreground">
//                 <LockKeyhole className="h-4 w-4 text-primary" />
//                 Secure &amp; encrypted checkout
//               </div>
//             </div>
//           </div>

//           {/* CHECKOUT STEPS */}

//           <div className="mb-8 grid grid-cols-3 gap-2 sm:max-w-xl">
//             {[
//               { label: "Cart", number: "01", active: true },
//               { label: "Checkout", number: "02", active: true },
//               { label: "Confirmation", number: "03", active: false },
//             ].map((step) => (
//               <div key={step.number} className="flex items-center gap-2">
//                 <div
//                   className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
//                     step.active
//                       ? "bg-primary text-primary-foreground"
//                       : "border bg-card text-muted-foreground"
//                   }`}
//                 >
//                   {step.number}
//                 </div>

//                 <span
//                   className={`hidden text-xs font-semibold sm:block ${
//                     step.active ? "text-foreground" : "text-muted-foreground"
//                   }`}
//                 >
//                   {step.label}
//                 </span>

//                 {step.number !== "03" && (
//                   <div className="h-px flex-1 bg-border" />
//                 )}
//               </div>
//             ))}
//           </div>

//           <form
//             onSubmit={handleSubmit}
//             className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_390px]"
//           >
//             {/* LEFT COLUMN */}

//             <div className="space-y-6">
//               {/* CONTACT DETAILS */}

//               <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//                 <div className="border-b px-5 py-5 sm:px-7">
//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                       <UserRound className="h-5 w-5" />
//                     </div>

//                     <div>
//                       <h2 className="font-bold">Contact information</h2>

//                       <p className="mt-1 text-xs text-muted-foreground">
//                         Your order and delivery updates will be sent here.
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="p-5 sm:p-7">
//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <div>
//                       <label className={labelClass}>
//                         Full name <span className="text-destructive">*</span>
//                       </label>

//                       <input
//                         required
//                         value={shipping.fullName}
//                         onChange={(e) =>
//                           updateShipping("fullName", e.target.value)
//                         }
//                         placeholder="Your full name"
//                         className={inputClass}
//                         autoComplete="name"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Mobile number{" "}
//                         <span className="text-destructive">*</span>
//                       </label>

//                       <input
//                         required
//                         type="tel"
//                         value={shipping.phone}
//                         onChange={(e) =>
//                           updateShipping("phone", e.target.value)
//                         }
//                         placeholder="10-digit mobile number"
//                         className={inputClass}
//                         autoComplete="tel"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className={labelClass}>
//                         Email address{" "}
//                         <span className="text-destructive">*</span>
//                       </label>

//                       <input
//                         required
//                         type="email"
//                         value={shipping.email}
//                         onChange={(e) =>
//                           updateShipping("email", e.target.value)
//                         }
//                         placeholder="you@example.com"
//                         className={inputClass}
//                         autoComplete="email"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               {/* SHIPPING ADDRESS */}

//               <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//                 <div className="border-b px-5 py-5 sm:px-7">
//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                       <MapPin className="h-5 w-5" />
//                     </div>

//                     <div>
//                       <h2 className="font-bold">Delivery address</h2>

//                       <p className="mt-1 text-xs text-muted-foreground">
//                         Where should we deliver your products?
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="p-5 sm:p-7">
//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <div className="sm:col-span-2">
//                       <label className={labelClass}>
//                         House number, street and area
//                         <span className="text-destructive"> *</span>
//                       </label>

//                       <input
//                         required
//                         value={shipping.address}
//                         onChange={(e) =>
//                           updateShipping("address", e.target.value)
//                         }
//                         placeholder="House no., street, area"
//                         className={inputClass}
//                         autoComplete="street-address"
//                       />
//                     </div>

//                     <div className="sm:col-span-2">
//                       <label className={labelClass}>Landmark</label>

//                       <input
//                         value={shipping.landmark}
//                         onChange={(e) =>
//                           updateShipping("landmark", e.target.value)
//                         }
//                         placeholder="Nearby landmark (optional)"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         City <span className="text-destructive">*</span>
//                       </label>

//                       <input
//                         required
//                         value={shipping.city}
//                         onChange={(e) => updateShipping("city", e.target.value)}
//                         placeholder="City"
//                         className={inputClass}
//                         autoComplete="address-level2"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         State <span className="text-destructive">*</span>
//                       </label>

//                       <input
//                         required
//                         value={shipping.state}
//                         onChange={(e) =>
//                           updateShipping("state", e.target.value)
//                         }
//                         placeholder="State"
//                         className={inputClass}
//                         autoComplete="address-level1"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         PIN code <span className="text-destructive">*</span>
//                       </label>

//                       <input
//                         required
//                         value={shipping.postalCode}
//                         onChange={(e) =>
//                           updateShipping(
//                             "postalCode",
//                             e.target.value.replace(/\D/g, "").slice(0, 6),
//                           )
//                         }
//                         placeholder="6-digit PIN code"
//                         inputMode="numeric"
//                         maxLength={6}
//                         pattern="[0-9]{6}"
//                         className={inputClass}
//                         autoComplete="postal-code"
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>Country</label>

//                       <input
//                         readOnly
//                         value={shipping.country}
//                         className={`${inputClass} cursor-not-allowed bg-muted`}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               {/* BILLING ADDRESS */}

//               <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//                 <div className="p-5 sm:p-7">
//                   <div className="flex items-start gap-3">
//                     <input
//                       id="sameBilling"
//                       type="checkbox"
//                       checked={sameBilling}
//                       onChange={(e) => setSameBilling(e.target.checked)}
//                       className="mt-1 h-4 w-4 accent-primary"
//                     />

//                     <label htmlFor="sameBilling" className="cursor-pointer">
//                       <span className="block text-sm font-semibold">
//                         Billing address same as delivery address
//                       </span>

//                       <span className="mt-1 block text-xs text-muted-foreground">
//                         Use the delivery address for billing.
//                       </span>
//                     </label>
//                   </div>

//                   {!sameBilling && (
//                     <div className="mt-7 border-t pt-7">
//                       <h3 className="mb-5 font-bold">Billing address</h3>

//                       {renderAddressFields(billing, updateBilling, "billing")}
//                     </div>
//                   )}
//                 </div>
//               </section>

//               {/* PAYMENT METHOD */}

//               <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//                 <div className="border-b px-5 py-5 sm:px-7">
//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                       <CreditCard className="h-5 w-5" />
//                     </div>

//                     <div>
//                       <h2 className="font-bold">Payment method</h2>

//                       <p className="mt-1 text-xs text-muted-foreground">
//                         Choose how you want to pay.
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-3 p-5 sm:p-7">
//                   <label
//                     className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
//                       paymentMethod === "ONLINE"
//                         ? "border-primary bg-primary/5 ring-1 ring-primary"
//                         : "hover:bg-muted/50"
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       name="payment"
//                       value="ONLINE"
//                       checked={paymentMethod === "ONLINE"}
//                       onChange={() => setPaymentMethod("ONLINE")}
//                       className="h-4 w-4 accent-primary"
//                     />

//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
//                       <CreditCard className="h-5 w-5" />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <p className="text-sm font-bold">Pay online</p>

//                       <p className="mt-1 text-xs text-muted-foreground">
//                         UPI, debit card, credit card and net banking.
//                       </p>
//                     </div>

//                     {paymentMethod === "ONLINE" && (
//                       <Check className="h-5 w-5 text-primary" />
//                     )}
//                   </label>

//                   <label
//                     className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
//                       paymentMethod === "COD"
//                         ? "border-primary bg-primary/5 ring-1 ring-primary"
//                         : "hover:bg-muted/50"
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       name="payment"
//                       value="COD"
//                       checked={paymentMethod === "COD"}
//                       onChange={() => setPaymentMethod("COD")}
//                       className="h-4 w-4 accent-primary"
//                     />

//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
//                       <Package className="h-5 w-5" />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <p className="text-sm font-bold">Cash on delivery</p>

//                       <p className="mt-1 text-xs text-muted-foreground">
//                         Pay when your order arrives.
//                       </p>
//                     </div>

//                     {paymentMethod === "COD" && (
//                       <Check className="h-5 w-5 text-primary" />
//                     )}
//                   </label>
//                 </div>
//               </section>
//             </div>

//             {/* RIGHT COLUMN: ORDER SUMMARY */}

//             <aside className="space-y-5 lg:sticky lg:top-6">
//               <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//                 <div className="border-b px-5 py-5">
//                   <div className="flex items-center justify-between">
//                     <h2 className="text-lg font-bold">Order summary</h2>

//                     <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
//                       {buyNowId ? "Direct purchase" : `${items.length} items`}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="max-h-[350px] space-y-5 overflow-y-auto p-5">
//                   {items.map((item) => (
//                     <div
//                       key={item.productId}
//                       className="flex items-center gap-3"
//                     >
//                       <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border bg-muted">
//                         {item.image ? (
//                           <Image
//                             src={item.image}
//                             alt={item.name}
//                             fill
//                             sizes="68px"
//                             className="object-contain p-1"
//                           />
//                         ) : (
//                           <div className="flex h-full items-center justify-center">
//                             <Package className="h-7 w-7 text-muted-foreground" />
//                           </div>
//                         )}

//                         <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
//                           {item.quantity}
//                         </span>
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <p className="line-clamp-2 text-sm font-semibold">
//                           {item.name}
//                         </p>

//                         <p className="mt-1 text-xs text-muted-foreground">
//                           {formatPrice(Number(item.price))} × {item.quantity}
//                         </p>
//                       </div>

//                       <p className="shrink-0 text-sm font-bold">
//                         {formatPrice(Number(item.price) * item.quantity)}
//                       </p>
//                     </div>
//                   ))}
//                 </div>

//                 {/* COUPON */}

//                 <div className="border-t p-5">
//                   <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
//                     <Tag className="h-4 w-4 text-primary" />
//                     Have a coupon?
//                   </label>

//                   <input
//                     value={couponCode}
//                     onChange={(e) => setCouponCode(e.target.value)}
//                     placeholder="Enter coupon code"
//                     maxLength={50}
//                     className="h-11 w-full rounded-xl border bg-background px-3 text-sm uppercase outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
//                   />

//                   <p className="mt-2 text-xs text-muted-foreground">
//                     Your coupon will be validated securely when you place your
//                     order.
//                   </p>
//                 </div>

//                 {/* PRICE BREAKDOWN */}

//                 <div className="border-t p-5">
//                   <div className="space-y-3 text-sm">
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Subtotal</span>

//                       <span className="font-medium">
//                         {formatPrice(subtotal)}
//                       </span>
//                     </div>

//                     <div className="flex justify-between">
//                       <div>
//                         <span className="text-muted-foreground">Shipping</span>

//                         <p className="mt-1 text-[11px] text-muted-foreground">
//                           ₹99 × {uniqueProductCount} product types
//                         </p>
//                       </div>

//                       <span className="font-medium">
//                         {formatPrice(shippingEstimate)}
//                       </span>
//                     </div>

//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Taxes</span>

//                       <span className="text-xs text-muted-foreground">
//                         Calculated at checkout
//                       </span>
//                     </div>
//                   </div>

//                   <div className="mt-5 border-t pt-5">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="font-bold">Estimated total</p>

//                         <p className="mt-1 text-xs text-muted-foreground">
//                           Including estimated shipping
//                         </p>
//                       </div>

//                       <p className="text-2xl font-bold tracking-tight">
//                         {formatPrice(estimatedTotal)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* ERROR */}

//                 {error && (
//                   <div
//                     role="alert"
//                     className="mx-5 mb-4 flex items-start gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
//                   >
//                     <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//                     <p>{error}</p>
//                   </div>
//                 )}

//                 {/* SUBMIT */}

//                 <div className="px-5 pb-5">
//                   <button
//                     type="submit"
//                     disabled={
//                       loading || (paymentMethod === "ONLINE" && !razorpayLoaded)
//                     }
//                     className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {loading ? (
//                       <>
//                         <LoaderCircle className="h-4 w-4 animate-spin" />
//                         Processing your order...
//                       </>
//                     ) : paymentMethod === "ONLINE" ? (
//                       razorpayLoaded ? (
//                         <>
//                           <LockKeyhole className="h-4 w-4" />
//                           Pay {formatPrice(estimatedTotal)}
//                         </>
//                       ) : (
//                         <>
//                           <LoaderCircle className="h-4 w-4 animate-spin" />
//                           Loading payment...
//                         </>
//                       )
//                     ) : (
//                       <>
//                         Place order
//                         <ArrowRight className="h-4 w-4" />
//                       </>
//                     )}
//                   </button>

//                   <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
//                     <ShieldCheck className="h-4 w-4 text-primary" />
//                     Secure checkout and protected information
//                   </div>
//                 </div>
//               </section>

//               {/* TRUST INFORMATION */}

//               <div className="grid grid-cols-2 gap-3">
//                 <div className="rounded-xl border bg-card p-4">
//                   <Truck className="h-5 w-5 text-primary" />

//                   <p className="mt-3 text-xs font-bold">Reliable delivery</p>

//                   <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
//                     Delivery tracking for your order.
//                   </p>
//                 </div>

//                 <div className="rounded-xl border bg-card p-4">
//                   <ShieldCheck className="h-5 w-5 text-primary" />

//                   <p className="mt-3 text-xs font-bold">Secure payments</p>

//                   <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
//                     Payments processed securely.
//                   </p>
//                 </div>
//               </div>

//               <Link
//                 href={buyNowId ? "/our-store" : "/cart"}
//                 aria-label={buyNowId ? "Continue shopping" : "Return to cart"}
//                 className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
//               >
//                 <ArrowLeft className="h-4 w-4" />
//                 {buyNowId ? "Continue shopping" : "Return to cart"}
//               </Link>
//             </aside>
//           </form>
//         </div>
//       </main>
//     </>
//   );
// }
"use client";

import { Suspense, useEffect, useState } from "react";
import type { FormEvent } from "react";

import { getBuyNowProductAction } from "@/actions/Product";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { useRouter, useSearchParams } from "next/navigation";
import { useCartStore } from "@/components/store/cart-store";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Truck,
  CreditCard,
  Package,
  MapPin,
  UserRound,
  Mail,
  Phone,
  Tag,
  LockKeyhole,
  LoaderCircle,
  ShoppingBag,
  AlertCircle,
  Sparkles,
  Wallet,
  Plus,
  MapPinned,
} from "lucide-react";

const COURIER_CHARGE_PER_PRODUCT = 99;

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

type CheckoutAddress = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

type SavedAddress = {
  id: string;
  type: "SHIPPING" | "BILLING";
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

type BuyNowProduct = {
  id: string;
  name: string;
  image: string | null;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  slug: string;
};

type ProfileDetails = {
  name: string | null;
  email: string | null;
  phone: string | null;
};

const emptyAddress: CheckoutAddress = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

const inputClass =
  "h-12 w-full rounded-xl border border-[#e5d7c5] bg-[#fdfaf5] px-4 text-sm text-[#5c201d] outline-none transition placeholder:text-[#a58c80] focus:border-[#a80707] focus:ring-4 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#f7eee4] dark:placeholder:text-[#927c72] dark:focus:border-[#f2b84b] dark:focus:ring-[#f2b84b]/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-[#5c201d] dark:text-[#f7eee4]";

const sectionClass =
  "overflow-hidden rounded-2xl border border-[#e5d7c5] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]";

const iconBoxClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]";

const mutedTextClass = "text-[#765c53] dark:text-[#c7aaa0]";

function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-[75vh] items-center justify-center bg-[#f7f2e8] dark:bg-[#1b0909]">
          <LoaderCircle className="h-9 w-9 animate-spin text-[#a80707] dark:text-[#f2b84b]" />
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}

export default CheckoutPage;

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const buyNowId = searchParams.get("buyNow");

  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [buyNowProduct, setBuyNowProduct] = useState<BuyNowProduct | null>(
    null,
  );
  const [buyNowError, setBuyNowError] = useState("");

  const [profile, setProfile] = useState<ProfileDetails | null>(null);
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressesError, setAddressesError] = useState("");

  const [shipping, setShipping] = useState<CheckoutAddress>(emptyAddress);
  const [billing, setBilling] = useState<CheckoutAddress>(emptyAddress);

  const [selectedShippingId, setSelectedShippingId] = useState("");
  const [selectedBillingId, setSelectedBillingId] = useState("");
  const [manualShipping, setManualShipping] = useState(false);
  const [manualBilling, setManualBilling] = useState(false);
  const [sameBilling, setSameBilling] = useState(true);

  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">(
    "ONLINE",
  );
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load Buy Now product.
  useEffect(() => {
    if (!buyNowId) return;

    let cancelled = false;

    async function loadProduct() {
      try {
        const result = await getBuyNowProductAction(buyNowId!);

        if (cancelled) return;

        if (!result.success || !result.product) {
          setBuyNowError(result.message || "Product not found or unavailable.");
          return;
        }

        setBuyNowProduct(result.product);
      } catch {
        if (!cancelled) {
          setBuyNowError("Unable to load this product. Please try again.");
        }
      }
    }

    void loadProduct();

    return () => {
      cancelled = true;
    };
  }, [buyNowId]);

  // Load profile details and saved addresses.
  useEffect(() => {
    let cancelled = false;

    async function loadAddresses() {
      try {
        setAddressesLoading(true);
        setAddressesError("");

        const response = await fetch("/api/v1/checkout/addresses", {
          method: "GET",
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          if (response.status !== 401) {
            throw new Error(result.message || "Unable to load addresses.");
          }
          return;
        }

        if (cancelled) return;

        const fetchedProfile = result.profile as ProfileDetails | null;
        const fetchedAddresses = (result.addresses || []) as SavedAddress[];

        setProfile(fetchedProfile);
        setSavedAddresses(fetchedAddresses);

        const shippingAddress = fetchedAddresses.find(
          (address) => address.type === "SHIPPING",
        );

        const billingAddress = fetchedAddresses.find(
          (address) => address.type === "BILLING",
        );

        const contactDetails = {
          fullName: fetchedProfile?.name || "",
          phone: fetchedProfile?.phone || "",
          email: fetchedProfile?.email || "",
        };

        if (shippingAddress) {
          setSelectedShippingId(shippingAddress.id);
          setShipping({
            ...emptyAddress,
            ...contactDetails,
            address: shippingAddress.line1,
            landmark: shippingAddress.line2 || "",
            city: shippingAddress.city,
            state: shippingAddress.state,
            country: shippingAddress.country,
            postalCode: shippingAddress.postalCode,
          });
        } else {
          setShipping((current) => ({
            ...current,
            ...contactDetails,
          }));
          setManualShipping(true);
        }

        if (billingAddress) {
          setSelectedBillingId(billingAddress.id);
          setBilling({
            ...emptyAddress,
            ...contactDetails,
            address: billingAddress.line1,
            landmark: billingAddress.line2 || "",
            city: billingAddress.city,
            state: billingAddress.state,
            country: billingAddress.country,
            postalCode: billingAddress.postalCode,
          });
        } else {
          setBilling((current) => ({
            ...current,
            ...contactDetails,
          }));
        }
      } catch (loadError) {
        if (!cancelled) {
          setAddressesError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load saved addresses.",
          );
          setManualShipping(true);
        }
      } finally {
        if (!cancelled) setAddressesLoading(false);
      }
    }

    void loadAddresses();

    return () => {
      cancelled = true;
    };
  }, []);

  const shippingAddresses = savedAddresses.filter(
    (address) => address.type === "SHIPPING",
  );
  const billingAddresses = savedAddresses.filter(
    (address) => address.type === "BILLING",
  );

  const items = buyNowId
    ? buyNowProduct
      ? [
          {
            productId: buyNowProduct.id,
            name: buyNowProduct.name,
            slug: buyNowProduct.slug,
            image: buyNowProduct.image,
            price: buyNowProduct.price,
            compareAtPrice: buyNowProduct.compareAtPrice,
            stock: buyNowProduct.stock,
            quantity: 1,
          },
        ]
      : []
    : cartItems;

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const uniqueProductCount = new Set(items.map((item) => item.productId)).size;
  const shippingEstimate = uniqueProductCount * COURIER_CHARGE_PER_PRODUCT;
  const estimatedTotal = subtotal + shippingEstimate;

  function updateShipping(key: keyof CheckoutAddress, value: string) {
    setShipping((current) => ({ ...current, [key]: value }));

    if (
      [
        "address",
        "landmark",
        "city",
        "state",
        "postalCode",
        "country",
      ].includes(key)
    ) {
      setSelectedShippingId("");
    }
  }

  function updateBilling(key: keyof CheckoutAddress, value: string) {
    setBilling((current) => ({ ...current, [key]: value }));

    if (
      [
        "address",
        "landmark",
        "city",
        "state",
        "postalCode",
        "country",
      ].includes(key)
    ) {
      setSelectedBillingId("");
    }
  }

  function selectShippingAddress(address: SavedAddress) {
    setSelectedShippingId(address.id);
    setManualShipping(false);

    setShipping((current) => ({
      ...current,
      address: address.line1,
      landmark: address.line2 || "",
      city: address.city,
      state: address.state,
      country: address.country,
      postalCode: address.postalCode,
    }));

    setError("");
  }

  function selectBillingAddress(address: SavedAddress) {
    setSelectedBillingId(address.id);
    setManualBilling(false);

    setBilling((current) => ({
      ...current,
      address: address.line1,
      landmark: address.line2 || "",
      city: address.city,
      state: address.state,
      country: address.country,
      postalCode: address.postalCode,
    }));

    setError("");
  }

  function renderAddressFields(
    value: CheckoutAddress,
    update: (key: keyof CheckoutAddress, value: string) => void,
    prefix: string,
  ) {
    const fields: {
      key: keyof CheckoutAddress;
      label: string;
      placeholder: string;
      required?: boolean;
      fullWidth?: boolean;
    }[] = [
      {
        key: "address",
        label: "House number and street",
        placeholder: "House no., street, area",
        required: true,
        fullWidth: true,
      },
      {
        key: "landmark",
        label: "Landmark",
        placeholder: "Nearby landmark (optional)",
        fullWidth: true,
      },
      {
        key: "city",
        label: "City",
        placeholder: "Enter city",
        required: true,
      },
      {
        key: "state",
        label: "State",
        placeholder: "Enter state",
        required: true,
      },
      {
        key: "postalCode",
        label: "PIN code",
        placeholder: "6-digit PIN code",
        required: true,
      },
    ];

    return (
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={`${prefix}-${field.key}`}
            className={field.fullWidth ? "sm:col-span-2" : ""}
          >
            <label htmlFor={`${prefix}-${field.key}`} className={labelClass}>
              {field.label}
              {field.required && <span className="ml-1 text-red-600">*</span>}
            </label>
            <input
              id={`${prefix}-${field.key}`}
              required={field.required}
              value={value[field.key]}
              onChange={(event) => {
                const nextValue =
                  field.key === "postalCode"
                    ? event.target.value.replace(/\D/g, "").slice(0, 6)
                    : event.target.value;

                update(field.key, nextValue);
              }}
              placeholder={field.placeholder}
              maxLength={field.key === "postalCode" ? 6 : 255}
              inputMode={field.key === "postalCode" ? "numeric" : undefined}
              pattern={field.key === "postalCode" ? "[0-9]{6}" : undefined}
              className={inputClass}
            />
          </div>
        ))}

        <div>
          <label htmlFor={`${prefix}-country`} className={labelClass}>
            Country
          </label>
          <input
            id={`${prefix}-country`}
            value={value.country}
            readOnly
            className={`${inputClass} cursor-not-allowed opacity-70`}
          />
        </div>
      </div>
    );
  }

  function renderSavedAddressCard(
    address: SavedAddress,
    selected: boolean,
    onSelect: () => void,
  ) {
    return (
      <button
        key={address.id}
        type="button"
        onClick={onSelect}
        className={`w-full rounded-xl border p-4 text-left transition ${
          selected
            ? "border-[#a80707] bg-[#a80707]/5 ring-1 ring-[#a80707] dark:border-[#f2b84b] dark:bg-[#f2b84b]/5 dark:ring-[#f2b84b]"
            : "border-[#e5d7c5] hover:border-[#c89222] hover:bg-[#fdfaf5] dark:border-[#57302b] dark:hover:bg-[#1b0909]"
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
            <MapPin className="h-4 w-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold">
                {address.type === "SHIPPING"
                  ? "Shipping address"
                  : "Billing address"}
              </p>
              {selected && (
                <Check className="h-4 w-4 shrink-0 text-[#a80707] dark:text-[#f2b84b]" />
              )}
            </div>

            <p className={`mt-2 text-sm leading-6 ${mutedTextClass}`}>
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ""}
              <br />
              {address.city}, {address.state} - {address.postalCode}
              <br />
              {address.country}
            </p>
          </div>
        </div>
      </button>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (loading) return;

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (paymentMethod === "ONLINE" && !razorpayLoaded) {
      setError("Payment gateway is loading. Please try again.");
      return;
    }

    if (!shipping.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^\d{10,15}$/.test(shipping.phone.replace(/\D/g, ""))) {
      setError("Please enter a valid mobile number.");
      return;
    }

    if (!shipping.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!shipping.address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    if (!shipping.city.trim()) {
      setError("Please enter your city.");
      return;
    }

    if (!shipping.state.trim()) {
      setError("Please enter your state.");
      return;
    }

    if (!/^\d{6}$/.test(shipping.postalCode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (!sameBilling) {
      if (
        !billing.fullName.trim() ||
        !billing.phone.trim() ||
        !billing.email.trim() ||
        !billing.address.trim() ||
        !billing.city.trim() ||
        !billing.state.trim() ||
        !/^\d{6}$/.test(billing.postalCode)
      ) {
        setError("Please complete all required billing address fields.");
        return;
      }
    }

    setLoading(true);

    try {
      const response = await fetch("/api/v1/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
          shippingAddress: shipping,
          billingAddress: sameBilling ? shipping : billing,
          paymentMethod,
          couponCode: couponCode.trim() || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to place your order.");
      }

      if (paymentMethod === "ONLINE") {
        if (!result.checkoutSessionId) {
          throw new Error("Checkout session ID is missing.");
        }

        if (!result.gatewayOrderId || !result.clientData?.key) {
          throw new Error("Razorpay configuration is missing.");
        }

        if (!window.Razorpay) {
          throw new Error("Razorpay SDK is unavailable.");
        }

        const razorpay = new window.Razorpay({
          key: result.clientData.key,
          amount: result.clientData.amount,
          currency: result.clientData.currency,
          name: "SJS",
          description: "Payment for your order",
          order_id: result.gatewayOrderId,
          prefill: {
            name: shipping.fullName,
            email: shipping.email,
            contact: shipping.phone,
          },
          theme: { color: "#a80707" },
          handler: async (paymentResponse) => {
            try {
              setLoading(true);
              setError("");

              const verifyResponse = await fetch("/api/v1/checkout/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  checkoutSessionId: result.checkoutSessionId,
                  razorpay_payment_id: paymentResponse.razorpay_payment_id,
                  razorpay_signature: paymentResponse.razorpay_signature,
                }),
              });

              const verification = await verifyResponse.json();

              if (!verifyResponse.ok || !verification.success) {
                throw new Error(
                  verification.message || "Payment verification failed.",
                );
              }

              if (!verification.orderNumber) {
                throw new Error(
                  "Payment verified, but the order number was not returned.",
                );
              }

              if (!buyNowId) clearCart();

              router.replace(
                `/order-confirmation/${encodeURIComponent(
                  verification.orderNumber,
                )}`,
              );
            } catch (verificationError) {
              setError(
                verificationError instanceof Error
                  ? verificationError.message
                  : "Payment verification failed.",
              );
              setLoading(false);
            }
          },
          modal: {
            ondismiss: () => {
              setError(
                buyNowId
                  ? "Payment was cancelled. You can try again."
                  : "Payment was cancelled. Your cart is still saved.",
              );
              setLoading(false);
            },
          },
        });

        setLoading(false);
        razorpay.open();
        return;
      }

      if (!result.orderNumber) {
        throw new Error("Order number was not returned.");
      }

      if (!buyNowId) clearCart();

      router.replace(
        `/order-confirmation/${encodeURIComponent(result.orderNumber)}`,
      );
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
      setLoading(false);
    }
  }

  if (buyNowId && !buyNowProduct && !buyNowError) {
    return <LoadingScreen message="Loading your checkout..." />;
  }

  if (buyNowId && buyNowError) {
    return (
      <EmptyState
        title="Product unavailable"
        description={buyNowError}
        action="Explore Store"
        href="/our-store"
      />
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        title="Your cart is empty"
        description="You haven't added anything to your cart yet. Explore our store and find something you love."
        action="Explore Store"
        href="/our-store"
      />
    );
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setRazorpayLoaded(true)}
        onError={() => setError("Unable to load the payment gateway.")}
      />

      <main className="min-h-screen bg-[#f7f2e8] text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f7eee4]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="mb-8">
            <Link
              href={buyNowId ? "/our-store" : "/cart"}
              className={`mb-6 inline-flex items-center gap-2 text-sm font-semibold ${mutedTextClass} transition hover:text-[#a80707] dark:hover:text-[#f2b84b]`}
            >
              <ArrowLeft className="h-4 w-4" />
              {buyNowId ? "Continue shopping" : "Back to cart"}
            </Link>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c89222]/30 bg-[#c89222]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a6115] dark:text-[#f2b84b]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Secure checkout
                </div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {buyNowId ? "Buy this product" : "Complete your order"}
                </h1>
                <p className={`mt-2 text-sm sm:text-base ${mutedTextClass}`}>
                  Confirm your delivery details and choose your payment method.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#e5d7c5] bg-white px-4 py-3 text-xs font-semibold text-[#765c53] shadow-sm dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#c7aaa0]">
                <LockKeyhole className="h-4 w-4 text-[#c89222]" />
                Secure &amp; encrypted checkout
              </div>
            </div>
          </div>

          <div className="mb-8 flex max-w-xl items-center gap-2 rounded-2xl border border-[#e5d7c5] bg-white p-4 dark:border-[#57302b] dark:bg-[#2b1110] sm:gap-4 sm:px-6">
            {[
              { label: "Cart", number: "01", active: true },
              { label: "Checkout", number: "02", active: true },
              { label: "Confirmation", number: "03", active: false },
            ].map((step, index) => (
              <div
                key={step.number}
                className="flex min-w-0 flex-1 items-center gap-2"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    step.active
                      ? "bg-[#a80707] text-white dark:bg-[#f2b84b] dark:text-[#28100d]"
                      : "border border-[#d9c7b2] text-[#9a8074] dark:border-[#57302b] dark:text-[#b89a8d]"
                  }`}
                >
                  {step.active ? <Check className="h-4 w-4" /> : step.number}
                </div>
                <span
                  className={`hidden truncate text-xs font-semibold sm:block ${
                    step.active
                      ? "text-[#5c201d] dark:text-[#f7eee4]"
                      : "text-[#9a8074] dark:text-[#b89a8d]"
                  }`}
                >
                  {step.label}
                </span>
                {index !== 2 && (
                  <div className="h-px min-w-3 flex-1 bg-[#e5d7c5] dark:bg-[#57302b]" />
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_390px]"
          >
            <div className="space-y-6">
              {/* CONTACT DETAILS */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={<UserRound className="h-5 w-5" />}
                  title="Contact information"
                  description="Your order and delivery updates will be sent here."
                />
                <div className="p-5 sm:p-7">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="shipping-name" className={labelClass}>
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <UserRound className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a8074]" />
                        <input
                          id="shipping-name"
                          required
                          value={shipping.fullName}
                          onChange={(event) =>
                            updateShipping("fullName", event.target.value)
                          }
                          placeholder="Your full name"
                          autoComplete="name"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="shipping-phone" className={labelClass}>
                        Mobile number <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a8074]" />
                        <input
                          id="shipping-phone"
                          required
                          type="tel"
                          value={shipping.phone}
                          onChange={(event) =>
                            updateShipping("phone", event.target.value)
                          }
                          placeholder="10-digit mobile number"
                          autoComplete="tel"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="shipping-email" className={labelClass}>
                        Email address <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a8074]" />
                        <input
                          id="shipping-email"
                          required
                          type="email"
                          value={shipping.email}
                          onChange={(event) =>
                            updateShipping("email", event.target.value)
                          }
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>
                  </div>

                  {profile && (
                    <p className={`mt-4 text-xs ${mutedTextClass}`}>
                      Contact details are prefilled from your saved profile.
                    </p>
                  )}
                </div>
              </section>

              {/* SHIPPING ADDRESS */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={<MapPin className="h-5 w-5" />}
                  title="Delivery address"
                  description="Choose where you want your order delivered."
                />

                <div className="space-y-5 p-5 sm:p-7">
                  {addressesLoading ? (
                    <div
                      className={`flex items-center gap-2 text-sm ${mutedTextClass}`}
                    >
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Loading your saved addresses...
                    </div>
                  ) : (
                    <>
                      {shippingAddresses.length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-bold">
                              Your saved delivery addresses
                            </p>
                            <span className={`text-xs ${mutedTextClass}`}>
                              {shippingAddresses.length} saved
                            </span>
                          </div>

                          <div className="grid gap-3">
                            {shippingAddresses.map((address) =>
                              renderSavedAddressCard(
                                address,
                                selectedShippingId === address.id,
                                () => selectShippingAddress(address),
                              ),
                            )}
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setManualShipping((current) => !current);
                          setSelectedShippingId("");
                        }}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#a80707] transition hover:text-[#850606] dark:text-[#f2b84b]"
                      >
                        <Plus className="h-4 w-4" />
                        {manualShipping
                          ? "Use a saved address"
                          : shippingAddresses.length
                            ? "Deliver to a different address"
                            : "Enter delivery address"}
                      </button>

                      {(manualShipping || shippingAddresses.length === 0) && (
                        <div className="rounded-xl border border-dashed border-[#d9c7b2] p-4 dark:border-[#57302b] sm:p-5">
                          <div className="mb-5 flex items-center gap-2">
                            <MapPinned className="h-4 w-4 text-[#c89222]" />
                            <p className="text-sm font-bold">
                              Enter delivery address
                            </p>
                          </div>
                          {renderAddressFields(
                            shipping,
                            updateShipping,
                            "shipping",
                          )}
                        </div>
                      )}

                      {addressesError && (
                        <p className="text-xs text-amber-700 dark:text-amber-400">
                          {addressesError} You can enter your address manually.
                        </p>
                      )}
                    </>
                  )}
                </div>
              </section>

              {/* BILLING ADDRESS */}
              <section className={sectionClass}>
                <div className="p-5 sm:p-7">
                  <label
                    htmlFor="sameBilling"
                    className="flex cursor-pointer items-start gap-3"
                  >
                    <input
                      id="sameBilling"
                      type="checkbox"
                      checked={sameBilling}
                      onChange={(event) => setSameBilling(event.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#a80707] dark:accent-[#f2b84b]"
                    />
                    <span>
                      <span className="block text-sm font-bold">
                        Billing address same as delivery address
                      </span>
                      <span className={`mt-1 block text-xs ${mutedTextClass}`}>
                        Use the delivery address for billing.
                      </span>
                    </span>
                  </label>

                  {!sameBilling && (
                    <div className="mt-7 border-t border-[#eee4d7] pt-7 dark:border-[#57302b]">
                      <div className="mb-5 flex items-center gap-3">
                        <div className={iconBoxClass}>
                          <Wallet className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold">Billing address</h3>
                          <p className={`mt-1 text-xs ${mutedTextClass}`}>
                            Select a saved billing address or enter a new one.
                          </p>
                        </div>
                      </div>

                      {billingAddresses.length > 0 && (
                        <div className="mb-5 grid gap-3">
                          {billingAddresses.map((address) =>
                            renderSavedAddressCard(
                              address,
                              selectedBillingId === address.id,
                              () => selectBillingAddress(address),
                            ),
                          )}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setManualBilling((current) => !current);
                          setSelectedBillingId("");
                        }}
                        className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#a80707] dark:text-[#f2b84b]"
                      >
                        <Plus className="h-4 w-4" />
                        {manualBilling
                          ? "Use a saved billing address"
                          : billingAddresses.length
                            ? "Enter a different billing address"
                            : "Enter billing address"}
                      </button>

                      {(manualBilling || billingAddresses.length === 0) && (
                        <div className="rounded-xl border border-dashed border-[#d9c7b2] p-4 dark:border-[#57302b] sm:p-5">
                          <div className="mb-5 grid gap-5 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="billing-name"
                                className={labelClass}
                              >
                                Full name{" "}
                                <span className="text-red-600">*</span>
                              </label>
                              <input
                                id="billing-name"
                                required
                                value={billing.fullName}
                                onChange={(event) =>
                                  updateBilling("fullName", event.target.value)
                                }
                                placeholder="Full name"
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="billing-phone"
                                className={labelClass}
                              >
                                Mobile number{" "}
                                <span className="text-red-600">*</span>
                              </label>
                              <input
                                id="billing-phone"
                                required
                                type="tel"
                                value={billing.phone}
                                onChange={(event) =>
                                  updateBilling("phone", event.target.value)
                                }
                                placeholder="Mobile number"
                                className={inputClass}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label
                                htmlFor="billing-email"
                                className={labelClass}
                              >
                                Email address{" "}
                                <span className="text-red-600">*</span>
                              </label>
                              <input
                                id="billing-email"
                                required
                                type="email"
                                value={billing.email}
                                onChange={(event) =>
                                  updateBilling("email", event.target.value)
                                }
                                placeholder="Email address"
                                className={inputClass}
                              />
                            </div>
                          </div>

                          {renderAddressFields(
                            billing,
                            updateBilling,
                            "billing",
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>

              {/* PAYMENT METHOD */}
              <section className={sectionClass}>
                <SectionHeading
                  icon={<CreditCard className="h-5 w-5" />}
                  title="Payment method"
                  description="Choose how you want to pay."
                />

                <div className="space-y-3 p-5 sm:p-7">
                  <PaymentOption
                    selected={paymentMethod === "ONLINE"}
                    onClick={() => setPaymentMethod("ONLINE")}
                    title="Pay online"
                    description="UPI, debit card, credit card and net banking."
                    icon={<CreditCard className="h-5 w-5" />}
                  />

                  <PaymentOption
                    selected={paymentMethod === "COD"}
                    onClick={() => setPaymentMethod("COD")}
                    title="Cash on delivery"
                    description="Pay when your order arrives."
                    icon={<Package className="h-5 w-5" />}
                  />
                </div>
              </section>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="space-y-5 lg:sticky lg:top-6">
              <section className="overflow-hidden rounded-2xl border border-[#e5d7c5] bg-white shadow-lg shadow-[#5c201d]/5 dark:border-[#57302b] dark:bg-[#2b1110]">
                <div className="relative overflow-hidden bg-[#5c201d] px-5 py-6 text-white dark:bg-[#3a1715]">
                  <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border-[20px] border-white/5" />
                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <ShoppingBag className="h-5 w-5 text-[#f2c76b]" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold">Order summary</h2>
                        <p className="mt-0.5 text-xs text-white/70">
                          Review your purchase
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold">
                      {buyNowId ? "BUY NOW" : `${items.length} ITEMS`}
                    </span>
                  </div>
                </div>

                <div className="max-h-[350px] space-y-5 overflow-y-auto p-5">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center gap-3"
                    >
                      <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border border-[#e5d7c5] bg-[#f7f2e8] dark:border-[#57302b] dark:bg-[#1b0909]">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="68px"
                            className="object-contain p-1"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-[#9a8074]">
                            <Package className="h-7 w-7" />
                          </div>
                        )}
                        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#a80707] px-1 text-[10px] font-bold text-white dark:bg-[#f2b84b] dark:text-[#28100d]">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-bold">
                          {item.name}
                        </p>
                        <p className={`mt-1 text-xs ${mutedTextClass}`}>
                          {formatPrice(Number(item.price))} × {item.quantity}
                        </p>
                      </div>

                      <p className="shrink-0 text-sm font-bold tabular-nums">
                        {formatPrice(Number(item.price) * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#eee4d7] p-5 dark:border-[#57302b]">
                  <label className="mb-2 flex items-center gap-2 text-sm font-bold">
                    <Tag className="h-4 w-4 text-[#c89222]" />
                    Have a coupon?
                  </label>
                  <input
                    value={couponCode}
                    onChange={(event) => setCouponCode(event.target.value)}
                    placeholder="Enter coupon code"
                    maxLength={50}
                    className={`${inputClass} h-11 uppercase`}
                  />
                  <p className={`mt-2 text-[11px] leading-5 ${mutedTextClass}`}>
                    Your coupon will be validated securely when you place your
                    order.
                  </p>
                </div>

                <div className="border-t border-[#eee4d7] p-5 dark:border-[#57302b]">
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className={mutedTextClass}>Subtotal</span>
                      <span className="font-bold tabular-nums">
                        {formatPrice(subtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <div>
                        <span className="font-semibold">Courier charge</span>
                        <p className={`mt-1 text-[11px] ${mutedTextClass}`}>
                          ₹99 × {uniqueProductCount} product types
                        </p>
                      </div>
                      <span className="font-bold tabular-nums">
                        {formatPrice(shippingEstimate)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className={mutedTextClass}>Taxes</span>
                      <span className={`text-xs ${mutedTextClass}`}>
                        Calculated at checkout
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-dashed border-[#d9c7b2] pt-5 dark:border-[#57302b]">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold">Estimated total</p>
                        <p className={`mt-1 text-[11px] ${mutedTextClass}`}>
                          Including estimated shipping
                        </p>
                      </div>
                      <p className="text-xl font-extrabold tracking-tight text-[#a80707] dark:text-[#f2b84b] sm:text-2xl">
                        {formatPrice(estimatedTotal)}
                      </p>
                    </div>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mx-5 mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium leading-5 text-red-700 dark:border-red-900/60 dark:bg-red-500/10 dark:text-red-400"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <div className="px-5 pb-5">
                  <button
                    type="submit"
                    disabled={
                      loading ||
                      addressesLoading ||
                      (paymentMethod === "ONLINE" && !razorpayLoaded)
                    }
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#a80707] px-5 text-sm font-bold text-white shadow-lg shadow-[#a80707]/20 transition hover:-translate-y-0.5 hover:bg-[#850606] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#f2b84b] dark:text-[#28100d] dark:shadow-[#f2b84b]/10 dark:hover:bg-[#e5a936]"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Processing your order...
                      </>
                    ) : paymentMethod === "ONLINE" ? (
                      razorpayLoaded ? (
                        <>
                          <LockKeyhole className="h-4 w-4" />
                          Pay {formatPrice(estimatedTotal)}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          <LoaderCircle className="h-4 w-4 animate-spin" />
                          Loading payment...
                        </>
                      )
                    ) : (
                      <>
                        Place order
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div
                    className={`mt-4 flex items-center justify-center gap-2 text-[11px] font-medium ${mutedTextClass}`}
                  >
                    <ShieldCheck className="h-4 w-4 text-[#c89222]" />
                    Secure checkout and protected information
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-2 gap-3">
                <TrustCard
                  icon={<Truck className="h-5 w-5 text-[#c89222]" />}
                  title="Reliable delivery"
                  description="Delivery tracking for your order."
                />
                <TrustCard
                  icon={<ShieldCheck className="h-5 w-5 text-[#c89222]" />}
                  title="Secure payments"
                  description="Payments processed securely."
                />
              </div>

              <Link
                href={buyNowId ? "/our-store" : "/cart"}
                className={`flex items-center justify-center gap-2 py-2 text-sm font-semibold ${mutedTextClass} transition hover:text-[#a80707] dark:hover:text-[#f2b84b]`}
              >
                <ArrowLeft className="h-4 w-4" />
                {buyNowId ? "Continue shopping" : "Return to cart"}
              </Link>
            </aside>
          </form>
        </div>
      </main>
    </>
  );
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-[#eee4d7] px-5 py-5 dark:border-[#57302b] sm:px-7">
      <div className="flex items-center gap-4">
        <div className={iconBoxClass}>{icon}</div>
        <div>
          <h2 className="font-bold">{title}</h2>
          <p className={`mt-1 text-xs ${mutedTextClass}`}>{description}</p>
        </div>
      </div>
    </div>
  );
}

function PaymentOption({
  selected,
  onClick,
  title,
  description,
  icon,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
        selected
          ? "border-[#a80707] bg-[#a80707]/5 ring-1 ring-[#a80707] dark:border-[#f2b84b] dark:bg-[#f2b84b]/5 dark:ring-[#f2b84b]"
          : "border-[#e5d7c5] hover:bg-[#fdfaf5] dark:border-[#57302b] dark:hover:bg-[#1b0909]"
      }`}
    >
      <input
        type="radio"
        name="payment"
        checked={selected}
        onChange={onClick}
        className="h-4 w-4 accent-[#a80707] dark:accent-[#f2b84b]"
      />
      <div className={iconBoxClass}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">{title}</p>
        <p className={`mt-1 text-xs ${mutedTextClass}`}>{description}</p>
      </div>
      {selected && (
        <Check className="h-5 w-5 shrink-0 text-[#a80707] dark:text-[#f2b84b]" />
      )}
    </label>
  );
}

function TrustCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-[#e5d7c5] bg-white p-4 dark:border-[#57302b] dark:bg-[#2b1110]">
      {icon}
      <p className="mt-3 text-xs font-bold">{title}</p>
      <p className={`mt-1 text-[11px] leading-5 ${mutedTextClass}`}>
        {description}
      </p>
    </div>
  );
}

function LoadingScreen({ message }: { message: string }) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#f7f2e8] px-4 dark:bg-[#1b0909]">
      <div className="text-center">
        <LoaderCircle className="mx-auto h-9 w-9 animate-spin text-[#a80707] dark:text-[#f2b84b]" />
        <p className="mt-4 text-sm font-medium text-[#5c201d] dark:text-[#f7eee4]">
          {message}
        </p>
      </div>
    </main>
  );
}

function EmptyState({
  title,
  description,
  action,
  href,
}: {
  title: string;
  description: string;
  action: string;
  href: string;
}) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#f7f2e8] px-4 dark:bg-[#1b0909]">
      <div className="w-full max-w-md rounded-3xl border border-[#e5d7c5] bg-white p-8 text-center shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#a80707]/10 text-[#a80707] dark:bg-[#f2b84b]/10 dark:text-[#f2b84b]">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[#5c201d] dark:text-[#f7eee4]">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#765c53] dark:text-[#c7aaa0]">
          {description}
        </p>
        <Link
          href={href}
          className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#a80707] px-6 text-sm font-bold text-white transition hover:bg-[#850606] dark:bg-[#f2b84b] dark:text-[#28100d]"
        >
          {action}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-sm text-[#765c53] transition hover:text-[#a80707] dark:text-[#c7aaa0] dark:hover:text-[#f2b84b]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
