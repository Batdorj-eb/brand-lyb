import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { ThemeBoot } from "@/components/theme-toggle";
import { CatalogProvider } from "@/lib/catalog";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Lyb",
  description: "Олон дэлгүүр бараагаа Brand Lyb-ээр зардаг платформ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="mn" suppressHydrationWarning className={cn(inter.variable, "h-full antialiased")}>
      <body className="min-h-full flex flex-col">
        <Script id="lyb-theme" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("lyb-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`}
        </Script>
        <ThemeBoot />
        <CatalogProvider>{children}</CatalogProvider>
      </body>
    </html>
  );
}
