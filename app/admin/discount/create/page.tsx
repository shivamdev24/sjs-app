// import Link from "next/link";
// import { ArrowLeft, TicketPercent } from "lucide-react";

// import CreateDiscountForm from "@/components/discount/create-discount-form";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// export default function CreateDiscountPage() {
//   return (
//     <main className="min-h-screen space-y-6 bg-muted/30 p-6 md:p-8">
//       <div className="mx-auto max-w-3xl space-y-6">
//         <Button variant="ghost">
//           <Link href="/admin/discount" className="flex items-center">
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Discounts
//           </Link>
//         </Button>

//         <div>
//           <div className="flex items-center gap-3">
//             <TicketPercent className="h-8 w-8" />
//             <h1 className="text-3xl font-bold tracking-tight">
//               Create Discount
//             </h1>
//           </div>
//           <p className="mt-2 text-sm text-muted-foreground">
//             Create a promotional coupon for your products and services.
//           </p>
//         </div>

//         <Card>
//           <CardHeader>
//             <CardTitle>Discount Details</CardTitle>
//             <CardDescription>
//               Enter the coupon information and configure its validity.
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             <CreateDiscountForm />
//           </CardContent>
//         </Card>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, TicketPercent, Sparkles } from "lucide-react";

import CreateDiscountForm from "@/components/discount/create-discount-form";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CreateDiscountPage() {
  return (
    <main className="min-h-screen space-y-7 bg-[#f2e9d6]/40 p-4 dark:bg-[#250b0a] md:p-8">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Back Navigation */}
        <Button
          variant="ghost"
          className="-ml-3 gap-2 text-[#74100d] hover:bg-[#a80707]/10 hover:text-[#a80707] dark:text-[#f2b84b] dark:hover:bg-[#f2b84b]/10"
        >
          <Link href="/admin/discount">
            <ArrowLeft className="h-4 w-4" />
            Back to Discounts
          </Link>
        </Button>

        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-[#c89222]/30 bg-gradient-to-br from-[#5c201d] via-[#74100d] to-[#a80707] p-6 text-white shadow-xl shadow-[#5c201d]/10 md:p-8">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#f2b84b]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-[#a80707]/40 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <Badge className="mb-4 border border-[#f2b84b]/40 bg-[#f2b84b]/15 text-[#f5dfb1] hover:bg-[#f2b84b]/15">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                Promotions & Offers
              </Badge>

              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                Create Discount
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-7 text-white/75 md:text-base">
                Create promotional coupons for your products and services.
                Configure discount values, validity periods, and redemption
                limits from one place.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-[#f2b84b]/30 bg-[#f2b84b]/10 sm:self-center">
              <TicketPercent className="h-10 w-10 text-[#f2b84b]" />
            </div>
          </div>
        </section>

        {/* Form */}
        <Card className="overflow-hidden rounded-2xl border-[#c89222]/20 bg-[#fffdf8] shadow-sm dark:border-[#c89222]/20 dark:bg-[#351311]">
          <CardHeader className="border-b border-[#c89222]/20 bg-[#f2e9d6]/30 px-5 py-5 dark:bg-[#250b0a]/30 md:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#a80707]/10 dark:bg-[#f2b84b]/10">
                <TicketPercent className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
              </div>

              <div>
                <CardTitle className="text-lg font-bold text-[#5c201d] dark:text-[#f5dfb1]">
                  Discount Details
                </CardTitle>
                <CardDescription className="mt-1">
                  Enter coupon information and configure its validity.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-4 sm:p-6 md:p-7">
            <CreateDiscountForm />
          </CardContent>
        </Card>

        <div className="flex items-center justify-center gap-2 pb-2 text-xs text-muted-foreground">
          <ArrowUpRight className="h-3.5 w-3.5 text-[#c89222]" />
          Make sure to verify the coupon details before publishing.
        </div>
      </div>
    </main>
  );
}
