import { Suspense } from "react";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TopBanner from "@/components/TopBanner";
import { CartProvider } from "@/context/CartContext";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <CartProvider>
      <div className="min-h-full flex flex-col">
        <Suspense fallback={null}>
          <TopBanner />
        </Suspense>

        <Suspense
          fallback={
            <header className="sticky top-0 z-50 h-[72px] w-full border-b border-[#741010]/10 bg-white" />
          }
        >
          <Header />
        </Suspense>

        <main className="flex-1">{children}</main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </CartProvider>
  );
}
