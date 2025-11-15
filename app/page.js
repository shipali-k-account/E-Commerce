// app/page.js
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">E-Commerce Configurator</h1>
      
      <Link
        href="/products/custom-tshirt"
        className="px-6 py-3 bg-black text-white rounded-lg transition-colors duration-300 hover:bg-gray-800"
      >
        Open Product
      </Link>
    </main>
  );
}
