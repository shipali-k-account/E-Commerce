// components/product/VariantSelector.jsx
"use client";
export default function VariantSelector({ product, color, setColor, size, setSize, qty, setQty }) {
  return (
    <div className="space-y-4">
      {/* Colors */}
      <div>
        <div className="font-medium">Color</div>
        <div className="flex gap-2 mt-2">
          {product.colors.map(c => (
            <button
              key={c.id}
              onClick={() => setColor(c)}
              className={`px-3 py-2 rounded border flex items-center gap-2 ${c.id === color.id ? "border-black" : "border-gray-300"}`}
              aria-pressed={c.id === color.id}
            >
              <span className="w-4 h-4 rounded-full border" style={{
                background: c.id === "red" ? "#f43f5e" : c.id === "blue" ? "#3b82f6" : c.id === "green" ? "#10b981" : "#ddd"
              }} />
              <span>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <div className="font-medium">Size</div>
        <div className="flex gap-2 mt-2">
          {product.sizes.map(s => (
            <button
              key={s.id}
              onClick={() => setSize(s)}
              className={`px-3 py-2 rounded border ${s.id === size.id ? "border-black" : "border-gray-300"}`}
              aria-pressed={s.id === size.id}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <div className="font-medium">Quantity</div>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value || 1)))}
          className="mt-2 border rounded px-3 py-2 w-28"
        />
      </div>
    </div>
  );
}
