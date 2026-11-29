// import { cache } from "react";
// import type { Metadata } from "next";
// import { notFound } from "next/navigation";

// import { getProductBySlug } from "@/services/Product";
// import ProductPurchase from "@/components/store/ProductPurchase";

// const siteUrl = (
//   process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
// ).replace(/\/$/, "");

// type Props = {
//   params: Promise<{ slug: string }>;
// };

// // Shared product lookup for metadata and page rendering
// const getPublicProduct = cache(async (slug: string) => {
//   const product = await getProductBySlug(slug);

//   if (!product.isActive) {
//     return null;
//   }

//   return product;
// });

// async function fetchProduct(slug: string) {
//   const product = await getPublicProduct(slug);

//   if (!product) {
//     notFound();
//   }

//   return product;
// }

// // SEO metadata
// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { slug } = await params;
//   const product = await fetchProduct(slug);

//   const title =
//     product.metaTitle?.trim() || `${product.name} | Refinix Solutions`;

//   const description =
//     product.metaDescription?.trim() ||
//     product.description?.replace(/\s+/g, " ").trim().slice(0, 160) ||
//     `Explore ${product.name} at Refinix Solutions.`;

//   const canonicalUrl = `${siteUrl}/our-store/products/${encodeURIComponent(product.slug)}`;

//   return {
//     title,
//     description,

//     alternates: {
//       canonical: canonicalUrl,
//     },

//     robots: {
//       index: true,
//       follow: true,
//     },

//     openGraph: {
//       type: "website",
//       title,
//       description,
//       url: canonicalUrl,
//       siteName: "Refinix Solutions",
//       images: product.image ? [{ url: product.image, alt: product.name }] : [],
//     },

//     twitter: {
//       card: "summary_large_image",
//       title,
//       description,
//       images: product.image ? [product.image] : [],
//     },
//   };
// }

// // Product detail page
// export default async function ProductPage({ params }: Props) {
//   const { slug } = await params;
//   const product = await fetchProduct(slug);

//   const productUrl = `${siteUrl}/our-store/products/${encodeURIComponent(product.slug)}`;

//   const price = Number(product.price);

//   const compareAtPrice =
//     product.compareAtPrice !== null ? Number(product.compareAtPrice) : null;

//   const jsonLd = {
//     "@context": "https://schema.org",
//     "@type": "Product",
//     name: product.name,
//     description: product.metaDescription || product.description || product.name,
//     image: product.image ? [product.image] : undefined,
//     sku: product.sku || undefined,
//     url: productUrl,

//     brand: {
//       "@type": "Brand",
//       name: "Refinix Solutions",
//     },

//     offers: {
//       "@type": "Offer",
//       url: productUrl,
//       priceCurrency: "INR",
//       price: price.toFixed(2),
//       availability:
//         product.stock > 0
//           ? "https://schema.org/InStock"
//           : "https://schema.org/OutOfStock",
//       itemCondition: "https://schema.org/NewCondition",
//     },
//   };

//   return (
//     <main className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{
//           __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
//         }}
//       />

//       <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
//         {/* Product image */}
//         <div className="space-y-4">
//           <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl  bg-gradient-to-br from-muted/60 to-muted/20 ">
//             {product.image ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
//               />
//             ) : (
//               <div className="flex flex-col items-center gap-3 text-muted-foreground">
//                 <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="36"
//                     height="36"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.5"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   >
//                     <rect width="18" height="18" x="3" y="3" rx="2" />
//                     <path d="m9 8 6 8" />
//                     <path d="m15 8-6 8" />
//                   </svg>
//                 </div>

//                 <p className="text-sm font-medium">
//                   No product image available
//                 </p>
//               </div>
//             )}
//           </div>

//           <p className="text-center text-xs text-muted-foreground">
//             Product images are for illustrative purposes.
//           </p>
//         </div>

//         {/* Product information */}
//         <div className="flex flex-col lg:py-4">
//           <div className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
//             <a href="/our-store" className="transition hover:text-foreground">
//               Store
//             </a>
//             <span>/</span>
//             <span className="font-medium text-foreground">Product details</span>
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
//             {product.name}
//           </h1>

//           {product.sku && (
//             <p className="mt-3 text-sm text-muted-foreground">
//               SKU:{" "}
//               <span className="font-medium text-foreground">{product.sku}</span>
//             </p>
//           )}

//           {/* Pricing */}
//           <div className="mt-7 rounded-xl border bg-card p-5">
//             <div className="flex flex-wrap items-baseline gap-3">
//               <span className="text-3xl font-bold tracking-tight sm:text-4xl">
//                 ₹{price.toFixed(2)}
//               </span>

//               {compareAtPrice !== null && compareAtPrice > price && (
//                 <>
//                   <span className="text-lg text-muted-foreground line-through">
//                     ₹{compareAtPrice.toFixed(2)}
//                   </span>

//                   <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-400">
//                     {Math.round(
//                       ((compareAtPrice - price) / compareAtPrice) * 100,
//                     )}
//                     % OFF
//                   </span>
//                 </>
//               )}
//             </div>

//             <p className="mt-2 text-xs text-muted-foreground">
//               Inclusive of applicable taxes
//             </p>

//             <div className="mt-5 flex items-center gap-2 border-t pt-4">
//               <span
//                 className={`relative flex h-2.5 w-2.5 rounded-full ${
//                   product.stock > 0 ? "bg-green-500" : "bg-destructive"
//                 }`}
//               />

//               <span
//                 className={`text-sm font-semibold ${
//                   product.stock > 0
//                     ? "text-green-700 dark:text-green-400"
//                     : "text-destructive"
//                 }`}
//               >
//                 {product.stock > 0
//                   ? product.stock <= 5
//                     ? `Only ${product.stock} left in stock`
//                     : "In stock"
//                   : "Currently out of stock"}
//               </span>
//             </div>
//           </div>

//           {/* Description */}
//           {product.description && (
//             <section className="mt-8 space-y-3">
//               <h2 className="text-lg font-semibold">About this product</h2>

//               <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
//                 {product.description}
//               </p>
//             </section>
//           )}

//           {/* Purchase */}
//           <div className="mt-8 space-y-4 border-t pt-7">
//             <ProductPurchase
//               product={{
//                 id: product.id,
//                 name: product.name,
//                 slug: product.slug,
//                 image: product.image,
//                 price,
//                 compareAtPrice,
//                 stock: product.stock,
//               }}
//             />

//             <div className="grid grid-cols-2 gap-3">
//               <div className="rounded-lg bg-muted/50 p-3">
//                 <p className="text-xs text-muted-foreground">Product quality</p>
//                 <p className="mt-1 text-sm font-semibold">Quality assured</p>
//               </div>

//               <div className="rounded-lg bg-muted/50 p-3">
//                 <p className="text-xs text-muted-foreground">Availability</p>
//                 <p className="mt-1 text-sm font-semibold">
//                   {product.stock > 0 ? "Ready to ship" : "Unavailable"}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getProductBySlug } from "@/services/Product";
import ProductPurchase from "@/components/store/ProductPurchase";

// Allow this database-driven route to render on request.
export const instant = false;

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

type Props = {
  params: Promise<{ slug: string }>;
};

// Deduplicate product lookup between metadata and page rendering.
const getPublicProduct = cache(async (slug: string) => {
  try {
    const product = await getProductBySlug(slug);

    if (!product.isActive) {
      return null;
    }

    return product;
  } catch (error) {
    // Treat a missing product as a 404.
    if (error instanceof Error && error.name === "ProductNotFoundError") {
      return null;
    }

    throw error;
  }
});

async function fetchProduct(slug: string) {
  const product = await getPublicProduct(slug);

  if (!product) {
    notFound();
  }

  return product;
}

// ---------------------------------------------------------------------------
// SEO METADATA
// ---------------------------------------------------------------------------

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  const title =
    product.metaTitle?.trim() || `${product.name} | Refinix Solutions`;

  const description =
    product.metaDescription?.trim() ||
    product.description?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    `Explore ${product.name} at Refinix Solutions.`;

  const canonicalUrl = `${siteUrl}/our-store/products/${encodeURIComponent(
    product.slug,
  )}`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName: "Refinix Solutions",
      images: product.image ? [{ url: product.image, alt: product.name }] : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.image ? [product.image] : [],
    },
  };
}

// ---------------------------------------------------------------------------
// PRODUCT DETAIL PAGE
// ---------------------------------------------------------------------------

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  const productUrl = `${siteUrl}/our-store/products/${encodeURIComponent(
    product.slug,
  )}`;

  const price = Number(product.price);

  const compareAtPrice =
    product.compareAtPrice !== null ? Number(product.compareAtPrice) : null;

  const isInStock = product.stock > 0;

  // Structured data for search engines.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.metaDescription || product.description || product.name,
    image: product.image ? [product.image] : undefined,
    sku: product.sku || undefined,
    url: productUrl,

    brand: {
      "@type": "Brand",
      name: "Refinix Solutions",
    },

    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: price.toFixed(2),
      availability: isInStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <main className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* PRODUCT IMAGE */}
        <div className="space-y-4">
          <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-muted/60 to-muted/20">
            {product.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="m9 8 6 8" />
                    <path d="m15 8-6 8" />
                  </svg>
                </div>

                <p className="text-sm font-medium">
                  No product image available
                </p>
              </div>
            )}
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Product images are for illustrative purposes.
          </p>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col lg:py-4">
          {/* BREADCRUMB */}
          <div className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href="/our-store"
              className="transition hover:text-foreground"
            >
              Store
            </Link>

            <span>/</span>

            <span className="font-medium text-foreground">Product details</span>
          </div>

          {/* PRODUCT NAME */}
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {product.name}
          </h1>

          {/* SKU */}
          {product.sku && (
            <p className="mt-3 text-sm text-muted-foreground">
              SKU:{" "}
              <span className="font-medium text-foreground">{product.sku}</span>
            </p>
          )}

          {/* PRICING */}
          <div className="mt-7 rounded-xl border bg-card p-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold tracking-tight sm:text-4xl">
                ₹{price.toFixed(2)}
              </span>

              {compareAtPrice !== null && compareAtPrice > price && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{compareAtPrice.toFixed(2)}
                  </span>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-400">
                    {Math.round(
                      ((compareAtPrice - price) / compareAtPrice) * 100,
                    )}
                    % OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              Inclusive of applicable taxes
            </p>

            {/* STOCK STATUS */}
            <div className="mt-5 flex items-center gap-2 border-t pt-4">
              <span
                className={`relative flex h-2.5 w-2.5 rounded-full ${
                  isInStock ? "bg-green-500" : "bg-destructive"
                }`}
              />

              <span
                className={`text-sm font-semibold ${
                  isInStock
                    ? "text-green-700 dark:text-green-400"
                    : "text-destructive"
                }`}
              >
                {isInStock
                  ? product.stock <= 5
                    ? `Only ${product.stock} left in stock`
                    : "In stock"
                  : "Currently out of stock"}
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          {product.description && (
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold">About this product</h2>

              <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
                {product.description}
              </p>
            </section>
          )}

          {/* PURCHASE SECTION */}
          <div className="mt-8 space-y-4 border-t pt-7">
            <ProductPurchase
              product={{
                id: product.id,
                name: product.name,
                slug: product.slug,
                image: product.image,
                price,
                compareAtPrice,
                stock: product.stock,
              }}
            />

            {/* PRODUCT BENEFITS */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Product quality</p>

                <p className="mt-1 text-sm font-semibold">Quality assured</p>
              </div>

              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Availability</p>

                <p className="mt-1 text-sm font-semibold">
                  {isInStock ? "Ready to ship" : "Unavailable"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
