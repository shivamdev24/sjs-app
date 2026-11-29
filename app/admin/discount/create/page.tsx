import Link from "next/link";
import { ArrowLeft, TicketPercent } from "lucide-react";

import CreateDiscountForm from "@/components/discount/create-discount-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CreateDiscountPage() {
  return (
    <main className="min-h-screen space-y-6 bg-muted/30 p-6 md:p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Button variant="ghost">
          <Link href="/admin/discount" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Discounts
          </Link>
        </Button>

        <div>
          <div className="flex items-center gap-3">
            <TicketPercent className="h-8 w-8" />
            <h1 className="text-3xl font-bold tracking-tight">
              Create Discount
            </h1>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Create a promotional coupon for your products and services.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Discount Details</CardTitle>
            <CardDescription>
              Enter the coupon information and configure its validity.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <CreateDiscountForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
