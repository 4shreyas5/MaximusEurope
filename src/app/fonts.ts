import { Cormorant_Garamond, Inter } from "next/font/google";

export const serifDisplay = Cormorant_Garamond({
  weight: "300",
  subsets: ["latin"],
  variable: "--font-serif-display",
  display: "swap",
});

export const sansBody = Inter({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-sans-body",
  display: "swap",
});
