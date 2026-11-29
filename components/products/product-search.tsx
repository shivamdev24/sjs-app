"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, Loader2, Package, ArrowUpRight } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type ProductSuggestion = {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  image: string | null;
  price: string;
  compareAtPrice: string | null;
  stock: number;
  categoryName: string;
};

type ProductSearchProps = {
  placeholder?: string;
  resultsHref: string;
  searchParam?: string;
  productHrefPrefix?: string;
  productHrefType?: "id" | "slug";
};

export default function ProductSearch({
  placeholder = "Search products...",
  resultsHref,
  searchParam = "search",
  productHrefPrefix = "/products",
  productHrefType = "slug",
}: ProductSearchProps) {
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [items, setItems] = useState<ProductSuggestion[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  // Debounced product search
  useEffect(() => {
    const value = query.trim();

    if (value.length < 2) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/v1/products/search?q=${encodeURIComponent(value)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const data = await response.json();

        setItems(data.items ?? []);
        setActiveIndex(-1);
        setOpen(true);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setItems([]);
          setOpen(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function navigateToResults() {
    const value = query.trim();

    if (!value) return;

    const params = new URLSearchParams();
    params.set(searchParam, value);

    setOpen(false);
    router.push(`${resultsHref}?${params.toString()}`);
  }

  function getProductHref(product: ProductSuggestion) {
    const identifier = productHrefType === "id" ? product.id : product.slug;

    const baseHref = `${productHrefPrefix}/${encodeURIComponent(identifier)}`;

    return productHrefType === "id" ? `${baseHref}/edit` : baseHref;
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);

      setActiveIndex((current) =>
        items.length ? (current + 1) % items.length : -1,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((current) =>
        items.length ? (current <= 0 ? items.length - 1 : current - 1) : -1,
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();

      if (activeIndex >= 0 && items[activeIndex]) {
        setOpen(false);
        router.push(getProductHref(items[activeIndex]));
      } else {
        navigateToResults();
      }
    }

    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          navigateToResults();
        }}
        className="flex gap-2"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="search"
            value={query}
            onChange={(event) => {
              const value = event.target.value;

              setQuery(value);
              setOpen(true);
              setActiveIndex(-1);

              if (value.trim().length < 2) {
                setItems([]);
                setLoading(false);
              }
            }}
            onFocus={() => {
              if (query.trim().length >= 2) setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            autoComplete="off"
            role="combobox"
            aria-expanded={showDropdown}
            aria-controls="product-search-results"
            aria-autocomplete="list"
            className="pl-9"
          />

          {loading && (
            <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          )}
        </div>

        <Button type="submit" className="gap-2">
          <Search className="h-4 w-4" />
          Search
        </Button>
      </form>

      {showDropdown && (
        <div
          id="product-search-results"
          role="listbox"
          className="absolute z-50 mt-2 max-h-[420px] w-full overflow-y-auto rounded-lg border bg-popover p-2 shadow-lg"
        >
          {loading && items.length === 0 ? (
            <p className="p-4 text-center text-sm text-muted-foreground">
              Searching products...
            </p>
          ) : items.length > 0 ? (
            <>
              {items.map((product, index) => (
                <Link
                  key={product.id}
                  href={getProductHref(product)}
                  role="option"
                  aria-selected={activeIndex === index}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-md p-2 transition-colors ${
                    activeIndex === index ? "bg-accent" : "hover:bg-accent"
                  }`}
                >
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    ) : (
                      <Package className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {product.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {product.sku || product.categoryName}
                    </p>
                  </div>

                  <span className="text-sm font-medium">
                    ₹{Number(product.price).toFixed(2)}
                  </span>
                </Link>
              ))}

              <button
                type="button"
                onClick={navigateToResults}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-md border-t p-3 text-sm font-medium hover:bg-accent"
              >
                View all results
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </>
          ) : (
            <p className="p-4 text-center text-sm text-muted-foreground">
              No matching products found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
