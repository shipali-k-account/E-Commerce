// app/layout.js
import "./globals.css";

export const metadata = {
  title: "E-Commerce Configurator",
  description: "Custom product builder demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
