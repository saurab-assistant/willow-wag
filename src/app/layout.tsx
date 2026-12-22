import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--f-sora", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--f-manrope", display: "swap" });

const vars = [sora, manrope].map(f => f.variable).join(" ");

export const metadata: Metadata = { title: "Ten Stores — E-commerce Portfolio", description: "Ten original full e-commerce stores across jewellery, fashion, beauty, home and more." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}
