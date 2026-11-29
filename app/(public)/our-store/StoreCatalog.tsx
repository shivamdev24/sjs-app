"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  SlidersHorizontal,
  Grid2X2,
  List,
  Sparkles,
  Sun,
  Moon,
  ShieldCheck,
  LockKeyhole,
  CalendarDays,
  X,
  RotateCcw,
  Menu,
} from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";

type StoreProduct = {
  id: string;
  slug: string;
  title: string;
  sku: string | null;
  category: string;
  image: string | null;
  shortDescription: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  isFeatured: boolean;
};

type StoreCatalogProps = {
  products: StoreProduct[];
};

const quickSearches = ["Rudraksha", "Shree Yantra", "Gemstone", "Mala"];

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Carefully Curated Products",
    description:
      "Explore spiritual essentials, traditional accessories, and devotional products selected for your collection.",
  },
  {
    icon: Sparkles,
    title: "A Collection for Every Practice",
    description:
      "Discover yantras, malas, gemstones, idols, and pooja essentials in one convenient place.",
  },
  {
    icon: LockKeyhole,
    title: "Secure Shopping Experience",
    description:
      "Browse product details and pricing in a clean, easy-to-navigate storefront.",
  },
  {
    icon: CalendarDays,
    title: "Support for Your Selection",
    description:
      "Review product information and descriptions to make a more informed purchasing decision.",
  },
];

const secondaryFeatures = [
  {
    symbol: "✦",
    title: "Spiritual Essentials",
    description:
      "Browse devotional accessories and traditional spiritual products.",
  },
  {
    symbol: "◎",
    title: "Product Information",
    description:
      "Explore product descriptions, categories, and available details.",
  },
  {
    symbol: "♧",
    title: "Explore Collections",
    description: "Find items by category with convenient search and filters.",
  },
  {
    symbol: "◇",
    title: "Simple Shopping",
    description:
      "Compare prices and open individual product pages for more information.",
  },
];

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

export default function StoreCatalog({ products }: StoreCatalogProps) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(products.map((product) => product.category).filter(Boolean)),
      ).sort((a, b) => a.localeCompare(b)),
    [products],
  );

  const maxProductPrice = useMemo(
    () => Math.max(250, ...products.map((product) => product.price)),
    [products],
  );

  const [maxPrice, setMaxPrice] = useState(maxProductPrice);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const searchableText = [
        product.title,
        product.category,
        product.slug,
        product.sku ?? "",
        product.shortDescription,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      const matchesPrice = product.price <= maxPrice;

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      return matchesSearch && matchesPrice && matchesCategory;
    });

    return filtered.sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price;
      }

      if (sort === "name") {
        return a.title.localeCompare(b.title);
      }

      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [products, search, maxPrice, selectedCategories, sort]);

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const clearFilters = () => {
    setSearch("");
    setMaxPrice(maxProductPrice);
    setSelectedCategories([]);
    setSort("featured");
  };

  const toggleCategory = (category: string, checked: boolean) => {
    setSelectedCategories((current) =>
      checked
        ? current.includes(category)
          ? current
          : [...current, category]
        : current.filter((item) => item !== category),
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#302d25]">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-5 sm:px-6 lg:px-7">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 text-[10px] uppercase tracking-[0.14em] text-[#888170]"
        >
          <Link href="/" className="transition hover:text-[#741010]">
            Home
          </Link>

          <span className="mx-2">/</span>
          <span>Emporium</span>

          <span className="mx-2">/</span>

          <span className="text-[#9a7b3a]">Spiritual Collections</span>
        </nav>

        {/* Hero */}
        <section className="mb-7 grid gap-5 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dfd1aa] bg-[#f3eddb] px-3 py-1.5 text-[9px] uppercase tracking-[0.13em] text-[#87651b]">
              <Sparkles size={12} />
              Sacred collection · Thoughtfully curated
            </div>

            <h1 className="max-w-3xl font-display text-3xl leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Discover Your Spiritual Essentials{" "}
              <span className="italic text-[#9a7b3a]">&amp;</span> Sacred
              Treasures
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#777264]">
              Explore spiritual accessories, traditional yantras, Rudraksha,
              gemstones, malas, devotional idols, and pooja essentials. Find the
              products that fit your collection with convenient search and
              filters.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-lg bg-[#741010] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#5c0c0c]"
              >
                Explore collection
                <ShoppingBag size={14} />
              </a>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-lg border border-[#d8cfbd] bg-white/70 px-5 py-3 text-xs text-[#5f584a] transition hover:border-[#9a7b3a]"
              >
                <RotateCcw size={13} />
                Reset filters
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-xl border border-[#e3ddcf] bg-white/75 p-4 shadow-[0_8px_30px_rgba(50,40,20,.04)]"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#f1ead7] p-2.5 text-[#9a7b3a]">
                <Sun size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[9px] uppercase tracking-[0.15em] text-[#9a7b3a]">
                  The sacred emporium
                </div>

                <h2 className="mt-1 font-display text-xl leading-snug">
                  Find Something Meaningful
                </h2>

                <p className="mt-2 text-xs leading-5 text-[#777264]">
                  Browse the collection, compare prices, and discover items
                  suited to your spiritual interests.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-[#f7f4ec] p-3">
                    <p className="text-[9px] uppercase tracking-wider text-[#888170]">
                      Products
                    </p>

                    <p className="mt-1 font-display text-xl text-[#741010]">
                      {products.length}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#f7f4ec] p-3">
                    <p className="text-[9px] uppercase tracking-wider text-[#888170]">
                      Favorites
                    </p>

                    <p className="mt-1 font-display text-xl text-[#741010]">
                      {favorites.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Search and sorting */}
        <section className="mb-6 rounded-xl border border-[#e3ddcf] bg-white/65 p-3 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-[#e3ddcf] bg-[#faf9f5] px-3 py-3">
              <Sparkles size={15} className="shrink-0 text-[#9a7b3a]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products, categories, SKU..."
                className="w-full bg-transparent text-xs text-[#302d25] outline-none placeholder:text-[#a19a8c]"
                aria-label="Search products"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-[#888170] transition hover:text-[#741010]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <label className="flex items-center gap-2 rounded-lg border border-[#e3ddcf] bg-[#f6f4ee] px-3 py-2.5 text-[10px] uppercase tracking-wider">
              <SlidersHorizontal size={13} className="text-[#9a7b3a]" />

              <span className="sr-only">Sort products</span>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="min-w-0 flex-1 cursor-pointer bg-transparent outline-none lg:min-w-[175px]"
              >
                <option value="featured">Featured products</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </label>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileFilters((value) => !value)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#e3ddcf] bg-[#f6f4ee] px-3 py-2.5 text-[10px] lg:hidden"
                aria-expanded={mobileFilters}
              >
                <Menu size={14} />
                Filters
              </button>

              <div className="ml-auto flex gap-1 rounded-lg border border-[#e3ddcf] bg-[#f6f4ee] p-1">
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  className={`rounded-md p-2 transition ${
                    layout === "grid"
                      ? "bg-white text-[#9a7b3a] shadow-sm"
                      : "text-[#888170]"
                  }`}
                  aria-label="Grid view"
                  aria-pressed={layout === "grid"}
                >
                  <Grid2X2 size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => setLayout("list")}
                  className={`rounded-md p-2 transition ${
                    layout === "list"
                      ? "bg-white text-[#9a7b3a] shadow-sm"
                      : "text-[#888170]"
                  }`}
                  aria-label="List view"
                  aria-pressed={layout === "list"}
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Popular searches */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#e3ddcf] pt-3 text-[10px]">
            <span className="mr-1 text-[#807968]">Popular searches:</span>

            {quickSearches.map((query) => (
              <button
                key={query}
                type="button"
                onClick={() => setSearch(query)}
                className={`rounded-full border px-2.5 py-1.5 transition ${
                  search === query
                    ? "border-[#741010] bg-[#741010] text-white"
                    : "border-[#e3ddcf] bg-white text-[#625b4e] hover:border-[#c8ad68] hover:text-[#741010]"
                }`}
              >
                {query}
              </button>
            ))}
          </div>

          {/* Active filters */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px]">
            <span className="text-[#777264]">
              Showing{" "}
              <strong className="text-[#302d25]">
                {visibleProducts.length}
              </strong>{" "}
              of {products.length} products
            </span>

            {selectedCategories.map((category) => (
              <span
                key={category}
                className="inline-flex items-center gap-1 rounded-full bg-[#f0eadc] px-2.5 py-1 text-[#76623a]"
              >
                {category}

                <button
                  type="button"
                  aria-label={`Remove ${category} filter`}
                  onClick={() => toggleCategory(category, false)}
                >
                  <X size={11} />
                </button>
              </span>
            ))}

            <span className="rounded-full bg-[#f0eadc] px-2.5 py-1 text-[#76623a]">
              Up to {formatPrice(maxPrice)}
            </span>

            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 text-[#807968] transition hover:text-[#741010]"
            >
              <RotateCcw size={11} />
              Clear all
            </button>
          </div>
        </section>

        {/* Main catalog */}
        <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
          {/* Filters sidebar */}
          <aside
            className={`${
              mobileFilters ? "block" : "hidden"
            } h-fit rounded-xl border border-[#e3ddcf] bg-white/65 p-4 lg:sticky lg:top-24 lg:block`}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-display text-lg">Refine Collection</h2>

              <button
                type="button"
                onClick={clearFilters}
                className="text-[9px] uppercase tracking-widest text-[#888170] transition hover:text-[#741010]"
              >
                Reset
              </button>
            </div>

            {/* Dynamic categories */}
            <div className="mb-5 border-b border-[#e3ddcf] pb-4">
              <h3 className="mb-3 text-[9px] uppercase tracking-[0.13em] text-[#817968]">
                Product categories
              </h3>

              {categories.length > 0 ? (
                <div className="space-y-2.5">
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex cursor-pointer items-center gap-2 text-[11px] text-[#615c50]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={(event) =>
                          toggleCategory(category, event.target.checked)
                        }
                        className="accent-[#b88b24]"
                      />

                      {category}
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-[#888170]">
                  No categories available.
                </p>
              )}
            </div>

            {/* Price filter */}
            <div className="mb-5 border-b border-[#e3ddcf] pb-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-[9px] uppercase tracking-[0.13em] text-[#817968]">
                  Price range
                </h3>

                <span className="text-[10px] text-[#741010]">
                  {formatPrice(maxPrice)}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[10px]">
                <span className="rounded border border-[#e3ddcf] bg-[#faf8f2] px-2 py-1.5">
                  ₹0
                </span>

                <span className="text-[#888170]">to</span>

                <span className="rounded border border-[#e3ddcf] bg-[#faf8f2] px-2 py-1.5">
                  {formatPrice(maxPrice)}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={maxProductPrice}
                step={Math.max(1, Math.ceil(maxProductPrice / 100))}
                value={Math.min(maxPrice, maxProductPrice)}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="mt-4 w-full accent-[#b88b24]"
                aria-label="Maximum product price"
              />

              <div className="mt-2 flex flex-wrap gap-1.5">
                {[500, 1000, 2500, 5000].map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() =>
                      setMaxPrice(Math.min(amount, maxProductPrice))
                    }
                    className={`rounded border px-2 py-1.5 text-[9px] transition ${
                      maxPrice === Math.min(amount, maxProductPrice)
                        ? "border-[#741010] bg-[#741010] text-white"
                        : "border-[#e3ddcf] text-[#625b4e] hover:bg-[#f0e8d4]"
                    }`}
                  >
                    {formatPrice(amount)}
                  </button>
                ))}
              </div>

              <p className="mt-2 text-[9px] leading-4 text-[#888170]">
                Prices are displayed in INR.
              </p>
            </div>

            {/* Favorites */}
            <div className="rounded-lg bg-[#f4efdf] p-3">
              <p className="text-[9px] uppercase tracking-widest text-[#8b6b24]">
                Your collection
              </p>

              <div className="mt-2 flex items-center gap-2">
                <Heart size={14} className="text-[#741010]" />

                <span className="text-[11px]">
                  {favorites.length} saved{" "}
                  {favorites.length === 1 ? "item" : "items"}
                </span>
              </div>

              {favorites.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategories([]);
                    setMaxPrice(maxProductPrice);
                    setSort("featured");
                  }}
                  className="mt-3 text-[10px] text-[#741010] underline underline-offset-2"
                >
                  Browse saved items in collection
                </button>
              )}
            </div>
          </aside>

          {/* Product listing  */}
          <section id="collections" className="min-w-0 scroll-mt-24">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[9px] uppercase tracking-[0.15em] text-[#9a7b3a]">
                  Explore the emporium
                </p>

                <h2 className="mt-1 font-display text-2xl">Our Collection</h2>
              </div>

              <span className="pb-1 text-[10px] text-[#888170]">
                {visibleProducts.length}{" "}
                {visibleProducts.length === 1 ? "item" : "items"}
              </span>
            </div>

            <div
              className={`grid gap-3 sm:gap-4 ${
                layout === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{
                      duration: 0.25,
                      delay: index < 9 ? (index % 3) * 0.035 : 0,
                    }}
                  >
                    <ProductCard
                      product={{
                        id: product.id,
                        title: product.title,
                        slug: product.slug,
                        image: product.image,
                        price: product.price,
                        compareAtPrice: product.compareAtPrice,
                        stock: product.stock,
                        category: product.category,
                        sku: product.sku,
                        shortDescription: product.shortDescription,
                        isFeatured: product.isFeatured,
                      }}
                      formatPrice={formatPrice}
                      layout={layout}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Empty state */}
            {visibleProducts.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#d8cfbd] bg-white/50 px-5 py-14 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#f0eadb] text-[#9a7b3a]">
                  <Sparkles size={22} />
                </div>

                <h3 className="font-display text-xl">No products found</h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#888170]">
                  Try another search term, increase your price range, or remove
                  some filters to explore more products.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#741010] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#5c0c0c]"
                >
                  <RotateCcw size={13} />
                  Clear filters
                </button>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e3ddcf] pt-4 text-[10px] text-[#888170]">
              <span>
                Showing {visibleProducts.length} of {products.length} products
              </span>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
                className="transition hover:text-[#741010]"
              >
                Back to top ↑
              </button>
            </div>
          </section>
        </div>

        {/* Trust features */}
        <section className="mt-14 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {trustFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex gap-3 rounded-xl border border-[#e3ddcf] bg-white/60 p-4"
              >
                <div className="h-fit shrink-0 rounded-lg bg-[#f0eadb] p-2.5 text-[#9a7b3a]">
                  <Icon size={18} />
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#302d25]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-[#827c6e]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Collection highlights */}
        <section className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {secondaryFeatures.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-[#e3ddcf] bg-white/60 p-4"
            >
              <span className="text-lg text-[#9a7b3a]">{feature.symbol}</span>

              <h3 className="mt-2 text-xs font-semibold text-[#302d25]">
                {feature.title}
              </h3>

              <p className="mt-2 text-[11px] leading-5 text-[#827c6e]">
                {feature.description}
              </p>
            </div>
          ))}
        </section>

        {/* Closing banner */}
        <section className="mt-8 flex flex-col gap-4 rounded-xl border border-[#e3ddcf] bg-white/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <div className="shrink-0 rounded-xl bg-[#f0eadb] p-3 text-[#9a7b3a]">
              <Moon size={21} />
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.14em] text-[#9a7b3a]">
                Your spiritual collection
              </p>

              <h2 className="mt-1 font-display text-xl">
                Find the Right Addition
              </h2>

              <p className="mt-1 max-w-xl text-[11px] leading-5 text-[#888170]">
                Explore the available products, review their details, and
                discover items that complement your collection.
              </p>
            </div>
          </div>

          <Link
            href="#collections"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#741010] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#5c0c0c]"
          >
            Browse products
            <ShoppingBag size={14} />
          </Link>
        </section>
      </div>
    </main>
  );
}
