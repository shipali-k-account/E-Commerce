// components/product/ProductClient.jsx
"use client";

import { useEffect, useMemo, useState } from "react";
import ProductImage from "./ProductImage";
import VariantSelector from "./VariantSelector";
import AddToCartBar from "./AddToCartBar";
import useLocalStorage from "@/hooks/useLocalStorage";
import { calcUnitPrice, calcTotalPrice } from "@/lib/price";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function ProductClient({ product, initialSearchParams = {} }) {
  // initial values: prefer query params if present
  const initColorId = initialSearchParams.color || product.colors[0].id;
  const initSizeId = initialSearchParams.size || product.sizes[0].id;
  const initQty = initialSearchParams.qty ? Number(initialSearchParams.qty) : 1;

  const initialColor = product.colors.find(c => c.id === initColorId) || product.colors[0];
  const initialSize = product.sizes.find(s => s.id === initSizeId) || product.sizes[0];

  const [color, setColor] = useState(initialColor);
  const [size, setSize] = useState(initialSize);
  const [qty, setQty] = useState(Math.max(1, initQty));
  const [cart, setCart] = useLocalStorage("cart", []);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // When user changes variant, update URL (so shareable) but don't reload
  useEffect(() => {
    // Build search string
    const sp = new URLSearchParams(Object.fromEntries(searchParams ? Array.from(searchParams.entries()) : []));
    sp.set("color", color.id);
    sp.set("size", size.id);
    sp.set("qty", String(qty || 1));
    // Replace the current URL with updated search params (client-side, no reload)
    router.replace(`${pathname}?${sp.toString()}`);
  }, [color, size, qty, router, pathname, searchParams]);

  // store selected variant in localStorage as a convenience
  useEffect(() => {
    try {
      localStorage.setItem("selectedVariant", JSON.stringify({ slug: product.slug, color: color.id, size: size.id }));
    } catch {}
  }, [product.slug, color, size]);

  const unitPrice = useMemo(() => calcUnitPrice(product.basePrice, color, size), [product.basePrice, color, size]);
  const totalPrice = useMemo(() => calcTotalPrice(unitPrice, qty), [unitPrice, qty]);


  function addToCart() {
    const itemId = `${product.id}::${color.id}::${size.id}`;
    const item = {
      id: itemId,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      color: { id: color.id, label: color.label },
      size: { id: size.id, label: size.label },
      qty: Number(qty),
      unitPrice,
      totalPrice
    };

    const idx = cart.findIndex(c => c.id === itemId);
    let updated;
    if (idx >= 0) {
      updated = [...cart];
      updated[idx].qty += item.qty;
      updated[idx].totalPrice = updated[idx].unitPrice * updated[idx].qty;
    } else {
      updated = [...cart, item];
    }
    setCart(updated);
    // small confirmation
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch {}
    alert("Added to cart ✅ (saved to localStorage)");
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      {/* Left: Image */}
      <div>
        <ProductImage key={color.id} src={color.image} alt={`${product.name} — ${color.label}`} />
      </div>

      {/* Right: Controls */}
      <div className="flex flex-col">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-sm text-gray-600 mt-2">{product.description}</p>

        <div className="mt-6">
          <VariantSelector
            product={product}
            color={color}
            setColor={setColor}
            size={size}
            setSize={setSize}
            qty={qty}
            setQty={setQty}
          />
        </div>

        <div className="mt-6">
          <div className="text-lg">Unit Price: <span className="font-bold">₹{unitPrice.toFixed(0)}</span></div>
          <div className="text-2xl font-extrabold mt-2">Total: ₹{totalPrice.toFixed(0)}</div>
        </div>

        {/* Desktop add-to-cart */}
        <div className="hidden md:block mt-6">
          <AddToCartBar price={totalPrice} qty={qty} onAdd={addToCart} />
        </div>
      </div>

      {/* Mobile sticky add-to-cart (fixed) */}
      <div className="md:hidden">
        <div className="fixed left-4 right-4 bottom-4">
          <div className="bg-white border rounded p-3 shadow-md flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Total</div>
              <div className="font-bold text-lg">₹{totalPrice.toFixed(0)}</div>
            </div>
            <button onClick={addToCart} className="bg-black text-white px-4 py-2 rounded ml-4">
              Add {qty} to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
