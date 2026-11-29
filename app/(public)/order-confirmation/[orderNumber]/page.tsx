import { Suspense } from "react";
import OrderDetails from "./OrderDetails";

export default function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading your order...</p>}>
      <OrderDetails params={params} />
    </Suspense>
  );
}
