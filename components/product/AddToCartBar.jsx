"use client";

export default function AddToCartBar({ price, onAdd }) {
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white p-4 shadow-md rounded-lg max-w-md w-[90%] flex justify-center">
      {/* Small centered button */}
      <button
        onClick={onAdd}
        className="bg-black text-white px-6 py-2 rounded-lg shadow-md text-lg"
      >
        Add to Cart
      </button>
    </div>
  );
}
