// "use client";

// import { useState } from "react";
// import {
//   Tag,
//   Ticket,
//   Percent,
//   IndianRupee,
//   CalendarDays,
//   Hash,
//   ShoppingBag,
//   Sparkles,
//   ShieldCheck,
//   Clock,
//   CheckCircle2,
//   Loader2,
//   Info,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Switch } from "@/components/ui/switch";
// import { redirect } from "next/navigation";
// import { useRouter } from "next/navigation";
// import { useEffect, useRef } from "react";

// export default function CreateDiscountForm() {
//   const [pending, setPending] = useState(false);
//   const [message, setMessage] = useState("");
//   const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
//   const [success, setSuccess] = useState(false);
//   const [discountType, setDiscountType] = useState("PERCENTAGE");
//   const [active, setActive] = useState(true);
//   const [couponName, setCouponName] = useState("");
//   const [couponCode, setCouponCode] = useState("");
//   const [discountValue, setDiscountValue] = useState("");

//   const router = useRouter();
//   const messageTimeout = useRef<NodeJS.Timeout | null>(null);

//   useEffect(() => {
//     return () => {
//       if (messageTimeout.current) {
//         clearTimeout(messageTimeout.current);
//       }
//     };
//   }, []);

//   function showMessage(message: string, isSuccess: boolean) {
//     if (messageTimeout.current) {
//       clearTimeout(messageTimeout.current);
//     }

//     setMessage(message);
//     setSuccess(isSuccess);

//     messageTimeout.current = setTimeout(() => {
//       setMessage("");
//       setSuccess(false);
//     }, 3000);
//   }

//   async function handleSubmit(formData: FormData) {
//     setPending(true);
//     setMessage("");
//     setFieldErrors({});
//     setSuccess(false);

//     try {
//       const startDate = String(formData.get("startDate") || "");
//       const endDate = String(formData.get("endDate") || "");

//       if (!startDate || !endDate) {
//         throw new Error("Please select both validity dates.");
//       }

//       const selectedType = String(formData.get("discountType"));

//       const response = await fetch("/api/v1/discounts", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify({
//           name: String(formData.get("name") || "").trim(),
//           code: String(formData.get("code") || "")
//             .trim()
//             .toUpperCase(),
//           description: String(formData.get("description") || "").trim() || null,
//           discountType: selectedType,
//           value: Number(formData.get("value")),
//           minOrderAmount: formData.get("minOrderAmount")
//             ? Number(formData.get("minOrderAmount"))
//             : null,
//           maxDiscount:
//             selectedType === "PERCENTAGE" && formData.get("maxDiscount")
//               ? Number(formData.get("maxDiscount"))
//               : null,
//           usageLimit: formData.get("usageLimit")
//             ? Number(formData.get("usageLimit"))
//             : null,
//           startDate: new Date(startDate).toISOString(),
//           endDate: new Date(endDate).toISOString(),
//           isActive: active,
//         }),
//       });

//       const result = await response.json();

//       if (!response.ok || result.success !== true) {
//         if (result.fieldErrors) {
//           setFieldErrors(result.fieldErrors);
//         }

//         showMessage(
//           result.message || result.error || "Failed to create discount.",
//           false,
//         );
//         return;
//       }

//       showMessage(result.message || "Discount created successfully.", true);

//       // Redirect after a short success message.
//       setTimeout(() => {
//         router.push("/admin/discount");
//         router.refresh();
//       }, 1500);
//     } catch (error) {
//       console.error("Create discount error:", error);

//       showMessage(
//         error instanceof Error
//           ? error.message
//           : "Unable to connect to the server.",
//         false,
//       );
//     } finally {
//       setPending(false);
//     }
//   }

//   function renderError(field: string) {
//     return fieldErrors[field]?.map((error) => (
//       <p
//         key={error}
//         className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive"
//       >
//         <Info className="h-3.5 w-3.5" />
//         {error}
//       </p>
//     ));
//   }

//   const inputClass =
//     "h-11 rounded-xl bg-background shadow-none transition-all focus-visible:ring-2";

//   return (
//     <form id="create-discount-form" action={handleSubmit} className="space-y-7">
//       {/* Preview */}
//       <Card className="overflow-hidden rounded-2xl border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background shadow-sm">
//         <CardContent className="p-5 sm:p-7">
//           <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
//             <div className="space-y-3">
//               <Badge
//                 variant="outline"
//                 className="gap-1.5 rounded-full border-primary/30 bg-background/70"
//               >
//                 <Sparkles className="h-3.5 w-3.5 text-primary" />
//                 Coupon Preview
//               </Badge>

//               <div>
//                 <h2 className="text-2xl font-bold tracking-tight">
//                   {couponName || "Your Discount Name"}
//                 </h2>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Preview how your promotional offer is configured.
//                 </p>
//               </div>
//             </div>

//             <div className="min-w-[180px] rounded-2xl border border-dashed border-primary/40 bg-background/80 p-5 text-center">
//               <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
//                 Coupon Code
//               </p>
//               <p className="mt-2 break-all text-xl font-black tracking-widest text-primary">
//                 {couponCode.toUpperCase() || "YOURCODE"}
//               </p>
//               <div className="my-3 border-t border-dashed" />
//               <p className="text-3xl font-black">
//                 {discountValue || "0"}
//                 {discountType === "PERCENTAGE" ? "%" : " ₹"}
//               </p>
//               <p className="text-xs text-muted-foreground">
//                 {discountType === "PERCENTAGE"
//                   ? "Percentage Discount"
//                   : "Fixed Discount"}
//               </p>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Main Layout */}
//       <div className="grid items-start gap-7 lg:grid-cols-[1fr_320px]">
//         <div className="space-y-7">
//           {/* Basic Information */}
//           <Card className="rounded-2xl shadow-sm">
//             <CardHeader className="border-b bg-muted/20 px-6 py-5">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
//                   <Ticket className="h-5 w-5 text-primary" />
//                 </div>
//                 <div>
//                   <CardTitle className="text-base">Basic Information</CardTitle>
//                   <CardDescription>
//                     Set the name and coupon code for your offer.
//                   </CardDescription>
//                 </div>
//               </div>
//             </CardHeader>

//             <CardContent className="space-y-5 p-6">
//               <div className="space-y-2">
//                 <label htmlFor="name" className="text-sm font-semibold">
//                   Discount Name <span className="text-destructive">*</span>
//                 </label>
//                 <Input
//                   id="name"
//                   name="name"
//                   required
//                   minLength={2}
//                   placeholder="e.g. Diwali Special Offer"
//                   className={inputClass}
//                   value={couponName}
//                   onChange={(e) => setCouponName(e.target.value)}
//                 />
//                 {renderError("name")}
//               </div>

//               <div className="space-y-2">
//                 <label htmlFor="code" className="text-sm font-semibold">
//                   Coupon Code <span className="text-destructive">*</span>
//                 </label>
//                 <div className="relative">
//                   <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                   <Input
//                     id="code"
//                     name="code"
//                     required
//                     minLength={3}
//                     maxLength={30}
//                     placeholder="DIWALI20"
//                     className={`${inputClass} pl-10 font-mono uppercase tracking-wider`}
//                     value={couponCode}
//                     onChange={(e) =>
//                       setCouponCode(e.target.value.toUpperCase())
//                     }
//                   />
//                 </div>
//                 <p className="text-xs text-muted-foreground">
//                   Customers will enter this code at checkout.
//                 </p>
//                 {renderError("code")}
//               </div>

//               <div className="space-y-2">
//                 <label htmlFor="description" className="text-sm font-semibold">
//                   Description
//                 </label>
//                 <Textarea
//                   id="description"
//                   name="description"
//                   rows={4}
//                   placeholder="Describe this promotional offer..."
//                   className="resize-none rounded-xl shadow-none focus-visible:ring-2"
//                 />
//                 {renderError("description")}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Discount Configuration */}
//           <Card className="rounded-2xl shadow-sm">
//             <CardHeader className="border-b bg-muted/20 px-6 py-5">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
//                   <Percent className="h-5 w-5 text-blue-500" />
//                 </div>
//                 <div>
//                   <CardTitle className="text-base">
//                     Discount Configuration
//                   </CardTitle>
//                   <CardDescription>
//                     Choose the discount type and set its value.
//                   </CardDescription>
//                 </div>
//               </div>
//             </CardHeader>

//             <CardContent className="space-y-5 p-6">
//               <div className="space-y-2">
//                 <label htmlFor="discountType" className="text-sm font-semibold">
//                   Discount Type <span className="text-destructive">*</span>
//                 </label>
//                 <select
//                   id="discountType"
//                   name="discountType"
//                   value={discountType}
//                   onChange={(e) => setDiscountType(e.target.value)}
//                   className={`${inputClass} w-full border border-input px-3 text-sm`}
//                 >
//                   <option value="PERCENTAGE">Percentage Discount (%)</option>
//                   <option value="FIXED">Fixed Amount (₹)</option>
//                 </select>
//                 {renderError("discountType")}
//               </div>

//               <div className="grid gap-5 sm:grid-cols-2">
//                 <div className="space-y-2">
//                   <label htmlFor="value" className="text-sm font-semibold">
//                     Discount Value <span className="text-destructive">*</span>
//                   </label>
//                   <div className="relative">
//                     {discountType === "PERCENTAGE" ? (
//                       <Percent className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                     ) : (
//                       <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                     )}
//                     <Input
//                       id="value"
//                       name="value"
//                       type="number"
//                       required
//                       min="0.01"
//                       max={discountType === "PERCENTAGE" ? 100 : undefined}
//                       step="0.01"
//                       placeholder={discountType === "PERCENTAGE" ? "20" : "100"}
//                       className={`${inputClass} pl-10`}
//                       value={discountValue}
//                       onChange={(e) => setDiscountValue(e.target.value)}
//                     />
//                   </div>
//                   {renderError("value")}
//                 </div>

//                 <div className="space-y-2">
//                   <label
//                     htmlFor="minOrderAmount"
//                     className="text-sm font-semibold"
//                   >
//                     Minimum Order (₹)
//                   </label>
//                   <div className="relative">
//                     <ShoppingBag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                     <Input
//                       id="minOrderAmount"
//                       name="minOrderAmount"
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       placeholder="500"
//                       className={`${inputClass} pl-10`}
//                     />
//                   </div>
//                   {renderError("minOrderAmount")}
//                 </div>
//               </div>

//               {discountType === "PERCENTAGE" && (
//                 <div className="space-y-2">
//                   <label
//                     htmlFor="maxDiscount"
//                     className="text-sm font-semibold"
//                   >
//                     Maximum Discount Amount (₹)
//                   </label>
//                   <div className="relative">
//                     <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                     <Input
//                       id="maxDiscount"
//                       name="maxDiscount"
//                       type="number"
//                       min="0.01"
//                       step="0.01"
//                       placeholder="300"
//                       className={`${inputClass} pl-10`}
//                     />
//                   </div>
//                   <p className="text-xs text-muted-foreground">
//                     Caps the total discount for percentage-based offers.
//                   </p>
//                   {renderError("maxDiscount")}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Validity */}
//           <Card className="rounded-2xl shadow-sm">
//             <CardHeader className="border-b bg-muted/20 px-6 py-5">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
//                   <CalendarDays className="h-5 w-5 text-orange-500" />
//                 </div>
//                 <div>
//                   <CardTitle className="text-base">Validity & Usage</CardTitle>
//                   <CardDescription>
//                     Define when and how often this coupon can be used.
//                   </CardDescription>
//                 </div>
//               </div>
//             </CardHeader>

//             <CardContent className="space-y-5 p-6">
//               <div className="grid gap-5 sm:grid-cols-2">
//                 <div className="space-y-2">
//                   <label htmlFor="startDate" className="text-sm font-semibold">
//                     Start Date <span className="text-destructive">*</span>
//                   </label>
//                   <Input
//                     id="startDate"
//                     name="startDate"
//                     type="datetime-local"
//                     required
//                     className={inputClass}
//                   />
//                   {renderError("startDate")}
//                 </div>

//                 <div className="space-y-2">
//                   <label htmlFor="endDate" className="text-sm font-semibold">
//                     End Date <span className="text-destructive">*</span>
//                   </label>
//                   <Input
//                     id="endDate"
//                     name="endDate"
//                     type="datetime-local"
//                     required
//                     className={inputClass}
//                   />
//                   {renderError("endDate")}
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <label htmlFor="usageLimit" className="text-sm font-semibold">
//                   Total Usage Limit
//                 </label>
//                 <div className="relative">
//                   <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//                   <Input
//                     id="usageLimit"
//                     name="usageLimit"
//                     type="number"
//                     min="1"
//                     step="1"
//                     placeholder="100"
//                     className={`${inputClass} pl-10`}
//                   />
//                 </div>
//                 <p className="text-xs text-muted-foreground">
//                   Leave empty to allow unlimited redemptions.
//                 </p>
//                 {renderError("usageLimit")}
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Sidebar */}
//         <aside className="space-y-6 lg:sticky lg:top-6">
//           <Card className="rounded-2xl shadow-sm">
//             <CardHeader>
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
//                 <ShieldCheck className="h-5 w-5 text-green-600" />
//               </div>
//               <CardTitle className="text-base">Discount Status</CardTitle>
//               <CardDescription>
//                 Control whether this coupon is enabled.
//               </CardDescription>
//             </CardHeader>

//             <CardContent>
//               <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
//                 <div className="space-y-1">
//                   <p className="text-sm font-semibold">Active Discount</p>
//                   <p className="text-xs text-muted-foreground">
//                     {active
//                       ? "Available when within its validity period."
//                       : "Disabled for customers."}
//                   </p>
//                 </div>
//                 <Switch checked={active} onCheckedChange={setActive} />
//               </div>

//               <div className="mt-4 flex items-start gap-2 rounded-xl bg-muted/50 p-3 text-xs leading-5 text-muted-foreground">
//                 <Info className="mt-0.5 h-4 w-4 shrink-0" />
//                 <p>
//                   A discount must be active and within its validity dates to be
//                   available at checkout.
//                 </p>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl shadow-sm">
//             <CardHeader>
//               <div className="flex items-center gap-3">
//                 <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
//                   <Clock className="h-4 w-4 text-primary" />
//                 </div>
//                 <CardTitle className="text-base">Before Publishing</CardTitle>
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-3 text-sm text-muted-foreground">
//               <div className="flex items-start gap-2">
//                 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
//                 <span>Use a unique coupon code.</span>
//               </div>
//               <div className="flex items-start gap-2">
//                 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
//                 <span>Set the correct discount value.</span>
//               </div>
//               <div className="flex items-start gap-2">
//                 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
//                 <span>Verify the start and end dates.</span>
//               </div>
//               <div className="flex items-start gap-2">
//                 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
//                 <span>Review usage limits before publishing.</span>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Response */}
//           {message && (
//             <div
//               role="status"
//               className={`rounded-xl border p-4 text-sm ${
//                 success
//                   ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
//                   : "border-destructive/30 bg-destructive/10 text-destructive"
//               }`}
//             >
//               <div className="flex items-start gap-2">
//                 {success ? (
//                   <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
//                 ) : (
//                   <Info className="mt-0.5 h-4 w-4 shrink-0" />
//                 )}
//                 <p>{message}</p>
//               </div>
//             </div>
//           )}

//           <Button
//             type="submit"
//             disabled={pending}
//             className="h-12 w-full rounded-xl text-sm font-semibold shadow-sm"
//           >
//             {pending ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Creating Discount...
//               </>
//             ) : (
//               <>
//                 <Sparkles className="mr-2 h-4 w-4" />
//                 Create Discount
//               </>
//             )}
//           </Button>

//           <p className="text-center text-xs text-muted-foreground">
//             Review all details before creating this discount.
//           </p>
//         </aside>
//       </div>
//     </form>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Tag,
  Ticket,
  Percent,
  IndianRupee,
  CalendarDays,
  Hash,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Loader2,
  Info,
  Gift,
  ArrowRight,
  CalendarClock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Switch } from "@/components/ui/switch";

type DiscountType = "PERCENTAGE" | "FIXED";

export default function CreateDiscountForm() {
  const router = useRouter();

  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState(false);

  const [discountType, setDiscountType] = useState<DiscountType>("PERCENTAGE");

  const [active, setActive] = useState(true);
  const [couponName, setCouponName] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discountValue, setDiscountValue] = useState("");

  const messageTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const redirectTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (messageTimeout.current) {
        clearTimeout(messageTimeout.current);
      }

      if (redirectTimeout.current) {
        clearTimeout(redirectTimeout.current);
      }
    };
  }, []);

  function showMessage(text: string, isSuccess: boolean) {
    if (messageTimeout.current) {
      clearTimeout(messageTimeout.current);
    }

    setMessage(text);
    setSuccess(isSuccess);

    messageTimeout.current = setTimeout(() => {
      setMessage("");
      setSuccess(false);
    }, 5000);
  }

  async function handleSubmit(formData: FormData) {
    if (pending) return;

    setPending(true);
    setMessage("");
    setFieldErrors({});
    setSuccess(false);

    try {
      const startDate = String(formData.get("startDate") || "");
      const endDate = String(formData.get("endDate") || "");

      if (!startDate || !endDate) {
        throw new Error("Please select both validity dates.");
      }

      const start = new Date(startDate);
      const end = new Date(endDate);

      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        throw new Error("Please enter valid start and end dates.");
      }

      if (end <= start) {
        throw new Error("End date must be after the start date.");
      }

      const selectedType = String(formData.get("discountType")) as DiscountType;

      const value = Number(formData.get("value"));

      if (!Number.isFinite(value) || value <= 0) {
        throw new Error("Please enter a valid discount value.");
      }

      if (selectedType === "PERCENTAGE" && value > 100) {
        throw new Error("Percentage discount cannot exceed 100%.");
      }

      const response = await fetch("/api/v1/discounts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(formData.get("name") || "").trim(),
          code: String(formData.get("code") || "")
            .trim()
            .toUpperCase(),
          description: String(formData.get("description") || "").trim() || null,
          discountType: selectedType,
          value,
          minOrderAmount: formData.get("minOrderAmount")
            ? Number(formData.get("minOrderAmount"))
            : null,
          maxDiscount:
            selectedType === "PERCENTAGE" && formData.get("maxDiscount")
              ? Number(formData.get("maxDiscount"))
              : null,
          usageLimit: formData.get("usageLimit")
            ? Number(formData.get("usageLimit"))
            : null,
          startDate: start.toISOString(),
          endDate: end.toISOString(),
          isActive: active,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }

        showMessage(
          result.message || result.error || "Failed to create discount.",
          false,
        );

        return;
      }

      showMessage(result.message || "Discount created successfully.", true);

      redirectTimeout.current = setTimeout(() => {
        router.push("/admin/discount");
        router.refresh();
      }, 1500);
    } catch (error) {
      console.error("Create discount error:", error);

      showMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server.",
        false,
      );
    } finally {
      setPending(false);
    }
  }

  function renderError(field: string) {
    return fieldErrors[field]?.map((error) => (
      <p
        key={error}
        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive"
      >
        <Info className="h-3.5 w-3.5 shrink-0" />
        {error}
      </p>
    ));
  }

  const inputClass =
    "h-11 rounded-xl border-[#c89222]/25 bg-background shadow-none transition-all focus-visible:ring-2 focus-visible:ring-[#c89222]/40";

  const sectionHeaderClass =
    "border-b border-[#c89222]/15 bg-[#f2e9d6]/30 px-5 py-5 dark:bg-[#250b0a]/30 sm:px-6";

  const sectionTitleClass =
    "text-base font-bold text-[#5c201d] dark:text-[#f5dfb1]";

  return (
    <form id="create-discount-form" action={handleSubmit} className="space-y-7">
      {/* Coupon Preview */}
      <Card className="overflow-hidden rounded-2xl border-[#c89222]/30 bg-gradient-to-br from-[#5c201d] via-[#74100d] to-[#a80707] text-white shadow-md">
        <CardContent className="relative p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#f2b84b]/15 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-3">
              <Badge className="gap-1.5 border border-[#f2b84b]/40 bg-[#f2b84b]/15 text-[#f5dfb1] hover:bg-[#f2b84b]/15">
                <Sparkles className="h-3.5 w-3.5" />
                Coupon Preview
              </Badge>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {couponName || "Your Discount Name"}
                </h2>

                <p className="mt-1 text-sm text-white/65">
                  Preview your promotional offer.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-white/65">
                <Gift className="h-4 w-4 text-[#f2b84b]" />
                {active ? "Discount enabled" : "Discount disabled"}
              </div>
            </div>

            <div className="min-w-[190px] rounded-2xl border border-dashed border-[#f2b84b]/50 bg-white/10 p-5 text-center backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5dfb1]/75">
                Coupon Code
              </p>

              <p className="mt-2 break-all font-mono text-xl font-black tracking-widest text-[#f2b84b]">
                {couponCode || "YOURCODE"}
              </p>

              <div className="my-3 border-t border-dashed border-white/20" />

              <p className="text-3xl font-black">
                {discountValue || "0"}
                {discountType === "PERCENTAGE" ? "%" : " ₹"}
              </p>

              <p className="mt-1 text-xs text-white/65">
                {discountType === "PERCENTAGE"
                  ? "Percentage Discount"
                  : "Fixed Discount"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0 space-y-6">
          {/* Basic Information */}
          <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:bg-[#351311]">
            <CardHeader className={sectionHeaderClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 dark:bg-[#f2b84b]/10">
                  <Ticket className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
                </div>

                <div>
                  <CardTitle className={sectionTitleClass}>
                    Basic Information
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Set the name and coupon code for your offer.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-5 sm:p-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold">
                  Discount Name <span className="text-destructive">*</span>
                </label>

                <Input
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  placeholder="e.g. Diwali Special Offer"
                  className={inputClass}
                  value={couponName}
                  onChange={(e) => setCouponName(e.target.value)}
                />

                {renderError("name")}
              </div>

              <div className="space-y-2">
                <label htmlFor="code" className="text-sm font-semibold">
                  Coupon Code <span className="text-destructive">*</span>
                </label>

                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c89222]" />

                  <Input
                    id="code"
                    name="code"
                    required
                    minLength={3}
                    maxLength={30}
                    placeholder="DIWALI20"
                    className={`${inputClass} pl-10 font-mono uppercase tracking-wider`}
                    value={couponCode}
                    onChange={(e) =>
                      setCouponCode(e.target.value.toUpperCase())
                    }
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  Customers will enter this code at checkout.
                </p>

                {renderError("code")}
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-semibold">
                  Description
                </label>

                <Textarea
                  id="description"
                  name="description"
                  rows={4}
                  placeholder="Describe this promotional offer..."
                  className="resize-none rounded-xl border-[#c89222]/25 bg-background shadow-none focus-visible:ring-2 focus-visible:ring-[#c89222]/40"
                />

                {renderError("description")}
              </div>
            </CardContent>
          </Card>

          {/* Discount Configuration */}
          <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:bg-[#351311]">
            <CardHeader className={sectionHeaderClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                  <Percent className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <CardTitle className={sectionTitleClass}>
                    Discount Configuration
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Choose the discount type and set its value.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-5 sm:p-6">
              <div className="space-y-2">
                <label htmlFor="discountType" className="text-sm font-semibold">
                  Discount Type <span className="text-destructive">*</span>
                </label>

                <select
                  id="discountType"
                  name="discountType"
                  value={discountType}
                  onChange={(e) =>
                    setDiscountType(e.target.value as DiscountType)
                  }
                  className={`${inputClass} w-full border px-3 text-sm`}
                >
                  <option value="PERCENTAGE">Percentage Discount (%)</option>
                  <option value="FIXED">Fixed Amount (₹)</option>
                </select>

                {renderError("discountType")}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="value" className="text-sm font-semibold">
                    Discount Value <span className="text-destructive">*</span>
                  </label>

                  <div className="relative">
                    {discountType === "PERCENTAGE" ? (
                      <Percent className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c89222]" />
                    ) : (
                      <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c89222]" />
                    )}

                    <Input
                      id="value"
                      name="value"
                      type="number"
                      required
                      min="0.01"
                      max={discountType === "PERCENTAGE" ? 100 : undefined}
                      step="0.01"
                      placeholder={discountType === "PERCENTAGE" ? "20" : "100"}
                      className={`${inputClass} pl-10`}
                      value={discountValue}
                      onChange={(e) => setDiscountValue(e.target.value)}
                    />
                  </div>

                  {renderError("value")}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="minOrderAmount"
                    className="text-sm font-semibold"
                  >
                    Minimum Order (₹)
                  </label>

                  <div className="relative">
                    <ShoppingBag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c89222]" />

                    <Input
                      id="minOrderAmount"
                      name="minOrderAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="500"
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  {renderError("minOrderAmount")}
                </div>
              </div>

              {discountType === "PERCENTAGE" && (
                <div className="space-y-2">
                  <label
                    htmlFor="maxDiscount"
                    className="text-sm font-semibold"
                  >
                    Maximum Discount Amount (₹)
                  </label>

                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c89222]" />

                    <Input
                      id="maxDiscount"
                      name="maxDiscount"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="300"
                      className={`${inputClass} pl-10`}
                    />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Caps the total discount for percentage-based offers.
                  </p>

                  {renderError("maxDiscount")}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Validity & Usage */}
          <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:bg-[#351311]">
            <CardHeader className={sectionHeaderClass}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
                  <CalendarDays className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>

                <div>
                  <CardTitle className={sectionTitleClass}>
                    Validity & Usage
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Define when and how often this coupon can be used.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-5 sm:p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="startDate" className="text-sm font-semibold">
                    Start Date <span className="text-destructive">*</span>
                  </label>

                  <Input
                    id="startDate"
                    name="startDate"
                    type="datetime-local"
                    required
                    className={inputClass}
                  />

                  {renderError("startDate")}
                </div>

                <div className="space-y-2">
                  <label htmlFor="endDate" className="text-sm font-semibold">
                    End Date <span className="text-destructive">*</span>
                  </label>

                  <Input
                    id="endDate"
                    name="endDate"
                    type="datetime-local"
                    required
                    className={inputClass}
                  />

                  {renderError("endDate")}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="usageLimit" className="text-sm font-semibold">
                  Total Usage Limit
                </label>

                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#c89222]" />

                  <Input
                    id="usageLimit"
                    name="usageLimit"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="100"
                    className={`${inputClass} pl-10`}
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  Leave empty to allow unlimited redemptions.
                </p>

                {renderError("usageLimit")}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-6">
          {/* Status */}
          <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:bg-[#351311]">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>

              <CardTitle className="text-base font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                Discount Status
              </CardTitle>

              <CardDescription>
                Control whether this coupon is enabled.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#c89222]/20 bg-[#f2e9d6]/30 p-4 dark:bg-[#250b0a]/30">
                <div className="space-y-1">
                  <p className="text-sm font-semibold">Active Discount</p>
                  <p className="text-xs text-muted-foreground">
                    {active
                      ? "Enabled for customers."
                      : "Disabled for customers."}
                  </p>
                </div>

                <Switch checked={active} onCheckedChange={setActive} />
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-blue-500/10 p-3 text-xs leading-5 text-blue-700 dark:text-blue-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  A discount must be active and within its validity period to be
                  available at checkout.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Checklist */}
          <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:bg-[#351311]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c89222]/15">
                  <Clock className="h-4 w-4 text-[#a80707] dark:text-[#f2b84b]" />
                </div>

                <CardTitle className="text-base font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                  Before Publishing
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 text-sm text-muted-foreground">
              {[
                "Use a unique coupon code.",
                "Set the correct discount value.",
                "Verify the validity dates.",
                "Review usage limits.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Form Response */}
          {message && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border p-4 text-sm ${
                success
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                  : "border-destructive/30 bg-destructive/10 text-destructive"
              }`}
            >
              <div className="flex items-start gap-2">
                {success ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                )}

                <p>{message}</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            form="create-discount-form"
            disabled={pending}
            className="h-12 w-full rounded-xl bg-[#a80707] text-sm font-bold text-white shadow-md shadow-[#a80707]/15 hover:bg-[#74100d] disabled:opacity-60 dark:bg-[#f2b84b] dark:text-[#250b0a] dark:hover:bg-[#e5a933]"
          >
            {pending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Discount...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Create Discount
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <p className="text-center text-xs leading-5 text-muted-foreground">
            Review all details before creating this discount.
          </p>
        </aside>
      </div>
    </form>
  );
}
