import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Optimización de fuentes de Next.js
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MayFrut | Frutas Frescas de Colombia",
  description: "MayFrut es una empresa colombiana distribuidora de frutas de la más alta calidad para tiendas y distribuidores.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
