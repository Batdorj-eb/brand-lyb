import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CatalogProvider } from "@/lib/catalog";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Lyb",
  description: "Олон дэлгүүр бараагаа Brand Lyb-ээр зардаг платформ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="mn" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <CatalogProvider>{children}</CatalogProvider>
      </body>
    </html>
  );
}
