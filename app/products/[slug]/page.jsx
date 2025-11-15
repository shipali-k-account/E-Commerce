// app/products/[slug]/page.jsx

import ProductClient from "@/components/product/ProductClient";
import { PRODUCTS } from "@/lib/products";

// ---------- SEO Metadata ----------
export async function generateMetadata({ params }) {
  const { slug } = await params;            // 🔥 REQUIRED
  const product = PRODUCTS[slug];

  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.colors?.[0]?.thumb || "/products/thumbnails/default.png",
          alt: product.name,
        },
      ],
    },
  };
}

// ---------- PAGE ----------
export default async function ProductPage({ params }) {
  const { slug } = await params;            // 🔥 REQUIRED
  const product = PRODUCTS[slug];

  if (!product) {
    return <div className="p-6 text-red-500">Product Not Found</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <ProductClient product={product} />
    </div>
  );
}
