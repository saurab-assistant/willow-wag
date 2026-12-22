import type { Metadata } from "next";
import { Fredoka, Nunito_Sans, Caveat } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-fredoka", display: "swap" });
const nunito = Nunito_Sans({ subsets: ["latin"], weight: ["400", "600", "700", "800", "900"], variable: "--f-nunito", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-caveat", display: "swap" });

const vars = [fredoka, nunito, caveat].map(f => f.variable).join(" ");

export const metadata: Metadata = {
  title: "Willow & Wag — Good pets. Great stuff.",
  description: "The clubhouse scrapbook for dogs and cats: take the 3-tap quiz, build a routine box, and shop beds, harnesses, toys and treats sized to your animal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}
