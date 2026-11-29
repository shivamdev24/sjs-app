// "use client";

// import { useState } from "react";
// import { updateDiscountAction } from "@/actions/Discount";
// import type { Discount } from "@/generated/prisma/client";

// type Props = {
//   discount: Discount;
// };

// export default function UpdateDiscountForm({ discount }: Props) {
//   const [pending, setPending] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

//   const [discountType, setDiscountType] = useState(discount.discountType);

//   async function handleSubmit(formData: FormData) {
//     setPending(true);
//     setMessage("");
//     setFieldErrors({});
//     setSuccess(false);

//     try {
//       const result = await updateDiscountAction(discount.id, {
//         name: String(formData.get("name") || "").trim(),
//         code: String(formData.get("code") || "")
//           .trim()
//           .toUpperCase(),
//         description: String(formData.get("description") || "").trim() || null,
//         discountType: formData.get("discountType"),
//         value: Number(formData.get("value")),
//         minOrderAmount:
//           formData.get("minOrderAmount") !== ""
//             ? Number(formData.get("minOrderAmount"))
//             : null,
//         maxDiscount:
//           discountType === "PERCENTAGE" && formData.get("maxDiscount") !== ""
//             ? Number(formData.get("maxDiscount"))
//             : null,
//         usageLimit:
//           formData.get("usageLimit") !== ""
//             ? Number(formData.get("usageLimit"))
//             : null,
//         startDate: new Date(String(formData.get("startDate"))),
//         endDate: new Date(String(formData.get("endDate"))),
//         isActive: formData.get("isActive") === "on",
//       });

//       setMessage(result.message);
//       setSuccess(result.success);

//       if (result.fieldErrors) {
//         setFieldErrors(result.fieldErrors);
//       }
//     } catch (error) {
//       console.error("Update discount error:", error);
//       setMessage("Something went wrong. Please try again.");
//     } finally {
//       setPending(false);
//     }
//   }

//   function renderError(field: string) {
//     return fieldErrors[field]?.map((error) => (
//       <p key={error} className="mt-1 text-sm text-red-600">
//         {error}
//       </p>
//     ));
//   }

//   function formatDate(date: Date) {
//     const value = new Date(date);
//     const local = new Date(value.getTime() - value.getTimezoneOffset() * 60000);

//     return local.toISOString().slice(0, 16);
//   }

//   return (
//     <form action={handleSubmit} className="space-y-5">
//       {/* Discount Name */}
//       <div>
//         <label htmlFor="name" className="mb-2 block text-sm font-medium">
//           Discount Name *
//         </label>
//         <input
//           id="name"
//           name="name"
//           required
//           minLength={2}
//           maxLength={100}
//           defaultValue={discount.name}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         {renderError("name")}
//       </div>

//       {/* Coupon Code */}
//       <div>
//         <label htmlFor="code" className="mb-2 block text-sm font-medium">
//           Coupon Code *
//         </label>
//         <input
//           id="code"
//           name="code"
//           required
//           minLength={3}
//           maxLength={30}
//           defaultValue={discount.code}
//           className="w-full rounded-md border px-3 py-2 uppercase"
//         />
//         {renderError("code")}
//       </div>

//       {/* Description */}
//       <div>
//         <label htmlFor="description" className="mb-2 block text-sm font-medium">
//           Description
//         </label>
//         <textarea
//           id="description"
//           name="description"
//           rows={3}
//           defaultValue={discount.description ?? ""}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         {renderError("description")}
//       </div>

//       {/* Discount Type */}
//       <div>
//         <label
//           htmlFor="discountType"
//           className="mb-2 block text-sm font-medium"
//         >
//           Discount Type *
//         </label>
//         <select
//           id="discountType"
//           name="discountType"
//           value={discountType}
//           onChange={(e) =>
//             setDiscountType(e.target.value as typeof discount.discountType)
//           }
//           className="w-full rounded-md border px-3 py-2"
//         >
//           <option value="PERCENTAGE">Percentage (%)</option>
//           <option value="FIXED">Fixed Amount (₹)</option>
//         </select>
//         {renderError("discountType")}
//       </div>

//       {/* Discount Value */}
//       <div>
//         <label htmlFor="value" className="mb-2 block text-sm font-medium">
//           Discount Value *
//         </label>
//         <input
//           id="value"
//           name="value"
//           type="number"
//           required
//           min="0.01"
//           max={discountType === "PERCENTAGE" ? 100 : undefined}
//           step="0.01"
//           defaultValue={discount.value}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         {renderError("value")}
//       </div>

//       {/* Minimum Order Amount */}
//       <div>
//         <label
//           htmlFor="minOrderAmount"
//           className="mb-2 block text-sm font-medium"
//         >
//           Minimum Order Amount (₹)
//         </label>
//         <input
//           id="minOrderAmount"
//           name="minOrderAmount"
//           type="number"
//           min="0"
//           step="0.01"
//           defaultValue={discount.minOrderAmount ?? ""}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         {renderError("minOrderAmount")}
//       </div>

//       {/* Maximum Discount */}
//       {discountType === "PERCENTAGE" && (
//         <div>
//           <label
//             htmlFor="maxDiscount"
//             className="mb-2 block text-sm font-medium"
//           >
//             Maximum Discount Amount (₹)
//           </label>
//           <input
//             id="maxDiscount"
//             name="maxDiscount"
//             type="number"
//             min="0.01"
//             step="0.01"
//             defaultValue={discount.maxDiscount ?? ""}
//             className="w-full rounded-md border px-3 py-2"
//           />
//           {renderError("maxDiscount")}
//         </div>
//       )}

//       {/* Usage Limit */}
//       <div>
//         <label htmlFor="usageLimit" className="mb-2 block text-sm font-medium">
//           Usage Limit
//         </label>
//         <input
//           id="usageLimit"
//           name="usageLimit"
//           type="number"
//           min="1"
//           step="1"
//           defaultValue={discount.usageLimit ?? ""}
//           className="w-full rounded-md border px-3 py-2"
//         />
//         <p className="mt-1 text-xs text-muted-foreground">
//           Leave empty for unlimited usage.
//         </p>
//         {renderError("usageLimit")}
//       </div>

//       {/* Validity Dates */}
//       <div className="grid gap-4 sm:grid-cols-2">
//         <div>
//           <label htmlFor="startDate" className="mb-2 block text-sm font-medium">
//             Start Date *
//           </label>
//           <input
//             id="startDate"
//             name="startDate"
//             type="datetime-local"
//             required
//             defaultValue={formatDate(discount.startDate)}
//             className="w-full rounded-md border px-3 py-2"
//           />
//           {renderError("startDate")}
//         </div>

//         <div>
//           <label htmlFor="endDate" className="mb-2 block text-sm font-medium">
//             End Date *
//           </label>
//           <input
//             id="endDate"
//             name="endDate"
//             type="datetime-local"
//             required
//             defaultValue={formatDate(discount.endDate)}
//             className="w-full rounded-md border px-3 py-2"
//           />
//           {renderError("endDate")}
//         </div>
//       </div>

//       {/* Active Status */}
//       <div className="flex items-center gap-2">
//         <input
//           id="isActive"
//           name="isActive"
//           type="checkbox"
//           defaultChecked={discount.isActive}
//           className="h-4 w-4"
//         />
//         <label htmlFor="isActive" className="text-sm font-medium">
//           Active Discount
//         </label>
//       </div>

//       {/* Response Message */}
//       {message && (
//         <div
//           className={`rounded-md p-3 text-sm ${
//             success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
//           }`}
//         >
//           {message}
//         </div>
//       )}

//       {/* Submit */}
//       <button
//         type="submit"
//         disabled={pending}
//         className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
//       >
//         {pending ? "Updating..." : "Update Discount"}
//       </button>
//     </form>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateDiscountAction } from "@/actions/Discount";
import type { Discount } from "@/generated/prisma/client";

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
  Pencil,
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

type Props = {
  discount: Discount;
};

export default function UpdateDiscountForm({ discount }: Props) {
  const router = useRouter();

  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const [discountType, setDiscountType] = useState(discount.discountType);
  const [active, setActive] = useState(discount.isActive);
  const [couponName, setCouponName] = useState(discount.name);
  const [couponCode, setCouponCode] = useState(discount.code);
  const [discountValue, setDiscountValue] = useState(String(discount.value));

  function formatDate(date: Date) {
    const value = new Date(date);
    const local = new Date(value.getTime() - value.getTimezoneOffset() * 60000);

    return local.toISOString().slice(0, 16);
  }

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setMessage("");
    setFieldErrors({});
    setSuccess(false);

    try {
      const startDate = String(formData.get("startDate") || "");
      const endDate = String(formData.get("endDate") || "");
      const selectedType = String(formData.get("discountType"));

      if (!startDate || !endDate) {
        throw new Error("Please select both validity dates.");
      }

      const result = await updateDiscountAction(discount.id, {
        name: String(formData.get("name") || "").trim(),
        code: String(formData.get("code") || "")
          .trim()
          .toUpperCase(),
        description: String(formData.get("description") || "").trim() || null,
        discountType: selectedType as Discount["discountType"],
        value: Number(formData.get("value")),
        minOrderAmount:
          formData.get("minOrderAmount") !== ""
            ? Number(formData.get("minOrderAmount"))
            : null,
        maxDiscount:
          selectedType === "PERCENTAGE" && formData.get("maxDiscount") !== ""
            ? Number(formData.get("maxDiscount"))
            : null,
        usageLimit:
          formData.get("usageLimit") !== ""
            ? Number(formData.get("usageLimit"))
            : null,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        isActive: active,
      });

      setMessage(result.message);
      setSuccess(result.success);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }

      if (result.success) {
        router.refresh();
      }
    } catch (error) {
      console.error("Update discount error:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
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
        <Info className="h-3.5 w-3.5" />
        {error}
      </p>
    ));
  }

  const inputClass =
    "h-11 rounded-xl bg-background shadow-none transition-all focus-visible:ring-2";

  return (
    <form action={handleSubmit} className="space-y-7">
      {/* Preview */}
      <Card className="overflow-hidden rounded-2xl border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background shadow-sm">
        <CardContent className="p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-3">
              <Badge
                variant="outline"
                className="gap-1.5 rounded-full border-primary/30 bg-background/70"
              >
                <Pencil className="h-3.5 w-3.5 text-primary" />
                Editing Discount
              </Badge>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {couponName || "Discount Name"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Update your promotional offer and coupon configuration.
                </p>
              </div>
            </div>

            <div className="min-w-[180px] rounded-2xl border border-dashed border-primary/40 bg-background/80 p-5 text-center">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Coupon Code
              </p>
              <p className="mt-2 break-all text-xl font-black tracking-widest text-primary">
                {couponCode.toUpperCase() || "YOURCODE"}
              </p>
              <div className="my-3 border-t border-dashed" />
              <p className="text-3xl font-black">
                {discountValue || "0"}
                {discountType === "PERCENTAGE" ? "%" : " ₹"}
              </p>
              <p className="text-xs text-muted-foreground">
                {discountType === "PERCENTAGE"
                  ? "Percentage Discount"
                  : "Fixed Discount"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Layout */}
      <div className="grid items-start gap-7 lg:grid-cols-[1fr_320px]">
        <div className="space-y-7">
          {/* Basic Information */}
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="border-b bg-muted/20 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Ticket className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">Basic Information</CardTitle>
                  <CardDescription>
                    Update the name and coupon code for your offer.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold">
                  Discount Name <span className="text-destructive">*</span>
                </label>
                <Input
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  defaultValue={discount.name}
                  className={inputClass}
                  onChange={(e) => setCouponName(e.target.value)}
                />
                {renderError("name")}
              </div>

              <div className="space-y-2">
                <label htmlFor="code" className="text-sm font-semibold">
                  Coupon Code <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="code"
                    name="code"
                    required
                    minLength={3}
                    maxLength={30}
                    defaultValue={discount.code}
                    className={`${inputClass} pl-10 font-mono uppercase tracking-wider`}
                    onChange={(e) =>
                      setCouponCode(e.target.value.toUpperCase())
                    }
                  />
                </div>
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
                  defaultValue={discount.description ?? ""}
                  placeholder="Describe this promotional offer..."
                  className="resize-none rounded-xl shadow-none focus-visible:ring-2"
                />
                {renderError("description")}
              </div>
            </CardContent>
          </Card>

          {/* Discount Configuration */}
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="border-b bg-muted/20 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                  <Percent className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-base">
                    Discount Configuration
                  </CardTitle>
                  <CardDescription>
                    Configure discount type, value, and order requirements.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-6">
              <div className="space-y-2">
                <label htmlFor="discountType" className="text-sm font-semibold">
                  Discount Type <span className="text-destructive">*</span>
                </label>
                <select
                  id="discountType"
                  name="discountType"
                  value={discountType}
                  onChange={(e) =>
                    setDiscountType(e.target.value as Discount["discountType"])
                  }
                  className={`${inputClass} w-full border border-input px-3 text-sm`}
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
                      <Percent className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    ) : (
                      <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    )}
                    <Input
                      id="value"
                      name="value"
                      type="number"
                      required
                      min="0.01"
                      max={discountType === "PERCENTAGE" ? 100 : undefined}
                      step="0.01"
                      defaultValue={discount.value}
                      className={`${inputClass} pl-10`}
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
                    <ShoppingBag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="minOrderAmount"
                      name="minOrderAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={discount.minOrderAmount ?? ""}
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
                    <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="maxDiscount"
                      name="maxDiscount"
                      type="number"
                      min="0.01"
                      step="0.01"
                      defaultValue={discount.maxDiscount ?? ""}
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

          {/* Validity */}
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="border-b bg-muted/20 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10">
                  <CalendarDays className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <CardTitle className="text-base">Validity & Usage</CardTitle>
                  <CardDescription>
                    Manage the coupon validity period and redemption limits.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5 p-6">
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
                    defaultValue={formatDate(discount.startDate)}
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
                    defaultValue={formatDate(discount.endDate)}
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
                  <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="usageLimit"
                    name="usageLimit"
                    type="number"
                    min="1"
                    step="1"
                    defaultValue={discount.usageLimit ?? ""}
                    className={`${inputClass} pl-10`}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Leave empty to allow unlimited redemptions.
                </p>
                <p className="text-xs text-muted-foreground">
                  Already used: {discount.usageCount}
                </p>
                {renderError("usageLimit")}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-6">
          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                <ShieldCheck className="h-5 w-5 text-green-600" />
              </div>
              <CardTitle className="text-base">Discount Status</CardTitle>
              <CardDescription>
                Control whether this coupon is enabled.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex items-center justify-between gap-4 rounded-xl border p-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold">Active Discount</p>
                  <p className="text-xs text-muted-foreground">
                    {active
                      ? "Available within its validity period."
                      : "Disabled for customers."}
                  </p>
                </div>
                <Switch checked={active} onCheckedChange={setActive} />
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-muted/50 p-3 text-xs leading-5 text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  A discount must be active and within its validity dates to be
                  available at checkout.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Usage Information */}
          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Hash className="h-4 w-4 text-primary" />
                </div>
                <CardTitle className="text-base">Usage Information</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Times Used</span>
                <span className="font-semibold">{discount.usageCount}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Usage Limit</span>
                <span className="font-semibold">
                  {discount.usageLimit ?? "Unlimited"}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Discount ID</span>
                <span className="max-w-32 truncate font-mono text-xs">
                  {discount.id}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Response */}
          {message && (
            <div
              role="status"
              className={`rounded-xl border p-4 text-sm ${
                success
                  ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400"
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

          {/* Submit */}
          <Button
            type="submit"
            disabled={pending}
            className="h-12 w-full rounded-xl text-sm font-semibold shadow-sm"
          >
            {pending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating Discount...
              </>
            ) : (
              <>
                <Pencil className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Review your changes before saving.
          </p>
        </aside>
      </div>
    </form>
  );
}
