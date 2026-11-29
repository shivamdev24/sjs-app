import { notFound } from "next/navigation";
import Link from "next/link";

import { getDiscountById } from "@/services/Discounts";
import UpdateDiscountForm from "@/components/discount/update-discount-form";
import DeleteDiscountButton from "@/components/discount/delete-discount-button";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ArrowLeft,
  Tag,
  Settings2,
  ShieldCheck,
  Trash2,
  Pencil,
  Percent,
  IndianRupee,
  Ticket,
  Hash,
} from "lucide-react";

export default async function DiscountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let discount;

  try {
    discount = await getDiscountById(id);
  } catch {
    notFound();
  }

  if (!discount) notFound();

  const now = new Date();

  const status = !discount.isActive
    ? "Inactive"
    : discount.startDate > now
      ? "Upcoming"
      : discount.endDate < now
        ? "Expired"
        : "Active";
  const statusStyles = {
    Active:
      "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
    Upcoming: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100",
    Expired: "bg-rose-100 text-rose-700 border-rose-200 hover:bg-rose-100",
    Inactive: "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-100",
  };

  const statusStyle = statusStyles[status as keyof typeof statusStyles];

  const discountValue =
    discount.discountType === "PERCENTAGE"
      ? `${discount.value}%`
      : `₹${discount.value}`;

  const formatDate = (date: Date) =>
    new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-8 md:py-12">
        {/* Header */}
        <div className="space-y-4">
          <Button
            variant="ghost"
            className="-ml-3 text-muted-foreground hover:text-foreground"
          >
            <Link href="/admin/discount" className="flex items-center">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Discounts
            </Link>
          </Button>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Tag className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <p className="text-sm font-medium text-primary">
                    Discount Management
                  </p>
                  <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                    {discount.name}
                  </h1>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                View, update, and manage your discount information.
              </p>
            </div>

            <Badge
              variant="outline"
              className={`w-fit px-3 py-1.5 font-semibold ${statusStyle}`}
            >
              {status}
            </Badge>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Tag className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Discount Name</p>
                <p className="truncate font-semibold">{discount.name}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
                <Ticket className="h-5 w-5 text-blue-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Coupon Code</p>
                <p className="truncate font-semibold">{discount.code}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10">
                {discount.discountType === "PERCENTAGE" ? (
                  <Percent className="h-5 w-5 text-green-600" />
                ) : (
                  <IndianRupee className="h-5 w-5 text-green-600" />
                )}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Discount Value</p>
                <p className="font-semibold">{discountValue}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10">
                <Hash className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Usage Count</p>
                <p className="font-semibold">
                  {discount.usageCount}
                  {discount.usageLimit != null
                    ? ` / ${discount.usageLimit}`
                    : " / Unlimited"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            {/* Discount Information */}
            <Card className="overflow-hidden rounded-2xl shadow-sm">
              <CardHeader className="border-b">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Settings2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Discount Information</CardTitle>
                    <CardDescription>
                      Discount details, limits, and configuration.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="grid gap-6 p-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Discount Name
                  </p>
                  <p className="font-semibold">{discount.name}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Coupon Code
                  </p>
                  <p className="font-semibold">{discount.code}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Discount Type
                  </p>
                  <Badge variant="outline">{discount.discountType}</Badge>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Discount Value
                  </p>
                  <p className="font-semibold">{discountValue}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Minimum Order Amount
                  </p>
                  <p className="font-semibold">
                    {discount.minOrderAmount != null
                      ? `₹${discount.minOrderAmount}`
                      : "No minimum"}
                  </p>
                </div>

                {discount.discountType === "PERCENTAGE" && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Maximum Discount
                    </p>
                    <p className="font-semibold">
                      {discount.maxDiscount != null
                        ? `₹${discount.maxDiscount}`
                        : "No maximum"}
                    </p>
                  </div>
                )}

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Usage Limit
                  </p>
                  <p className="font-semibold">
                    {discount.usageLimit ?? "Unlimited"}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Times Used
                  </p>
                  <p className="font-semibold">{discount.usageCount}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Start Date
                  </p>
                  <p className="font-medium">
                    {formatDate(discount.startDate)}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    End Date
                  </p>
                  <p className="font-medium">{formatDate(discount.endDate)}</p>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Description
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {discount.description || "No description provided."}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Update Discount */}
            <Card className="overflow-hidden rounded-2xl shadow-sm">
              <CardHeader className="border-b">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                    <Pencil className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <CardTitle>Update Discount</CardTitle>
                    <CardDescription>
                      Modify discount details, dates, limits, and status.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 md:p-8">
                <UpdateDiscountForm discount={discount} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/10">
                  <ShieldCheck className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle className="text-base">Discount Status</CardTitle>
                <CardDescription>
                  Current availability of this discount.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between rounded-xl border p-3">
                  <span className="text-sm font-medium">Visibility</span>
                  <Badge
                    variant="outline"
                    className={`w-fit px-3 py-1.5 font-semibold ${statusStyle}`}
                  >
                    {status}
                  </Badge>
                </div>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {status === "Active"
                    ? "This discount is active and currently available."
                    : status === "Upcoming"
                      ? "This discount will become available on its start date."
                      : status === "Expired"
                        ? "This discount has passed its end date."
                        : "This discount has been manually disabled."}
                </p>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="overflow-hidden rounded-2xl border-destructive/30 shadow-sm">
              <CardHeader className="border-b border-destructive/20 bg-destructive/5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
                    <Trash2 className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-destructive">
                      Danger Zone
                    </CardTitle>
                    <CardDescription>Irreversible actions.</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div>
                  <p className="font-semibold">Delete Discount</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Permanently remove this discount. This action cannot be
                    undone.
                  </p>
                </div>

                <DeleteDiscountButton id={discount.id} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
