'use client'
import Hero from "@/components/Hero";
import ProductGroup from "@/components/ProductGroup";
import ProductCategories from "@/components/ProductCategories";
import HotDeals from "@/components/HotDeals";

export default function Home() {
    return (
      <div>
        <Hero />
        <main className="container m-auto">
          <section className="relative z-[40] -mt-[99px]">
            <ProductGroup />
          </section>
          <section className="product-category my-[80px]">
            <h3 className="text-[#1B1818] sm:text-lg md:text-xl font-semibold mb-6 text-center">
              PRODUCTS CATEGORIES
            </h3>
            <ProductCategories />
          </section>
        </main>
        <HotDeals />
      </div>
    );
}
