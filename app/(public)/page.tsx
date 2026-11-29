import Hero from "@/components/Hero";
import About from "@/components/About";
import KundliForm from "@/components/KundliForm";
import Services from "@/components/Services";
import FeaturedServices from "@/components/FeaturedServices";
import WhyUs from "@/components/WhyUs";
import PromoBanner from "@/components/PromoBanner";
import ContactForm from "@/components/ContactForm";
import TrustBar from "@/components/TrustBar";
import ProductSection from "@/components/Product";
import { Stats } from "@/components/Stats";
import { Suspense } from "react";

// import HomePage from "@/pages/Home";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />

      <KundliForm />

      <Services />
      <Suspense
        fallback={
          <section className="bg-[#FFFAF5] py-20 text-center">
            <p className="text-sm text-[#741010]">
              Loading featured services...
            </p>
          </section>
        }
      >
        <FeaturedServices />
      </Suspense>
      <WhyUs />
      <ProductSection />
      <PromoBanner />
      <ContactForm />
      <TrustBar />
      {/* <HomePage /> */}
      {/* <ProductCard /> */}
    </main>
  );
}
