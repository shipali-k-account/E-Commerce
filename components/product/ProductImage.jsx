// components/product/ProductImage.jsx
"use client";
import { AnimatePresence, motion } from "framer-motion";

export default function ProductImage({ src, alt }) {
  return (
    <div className="w-full flex items-center justify-center">
      <div className="w-80 h-80 bg-white rounded shadow flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={src}
            src={src}
            alt={alt}
            className="max-w-full max-h-full object-contain"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28 }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
