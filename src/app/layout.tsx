import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Scrappy Baker | GF Baking on a Budget",
  description:
    "Beat the coeliac tax. Use cheap supermarket flour to bake GF bread, pizza, cakes, and more with elite texture — for pennies.",
  keywords: "gluten free baking, coeliac budget, cheap GF flour, gluten free bread recipe",
  openGraph: {
    title: "The Scrappy Baker",
    description: "Beat the coeliac tax. GF baking that tastes brilliant for almost nothing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
