import type { Metadata } from "next";
import { Archivo, Great_Vibes } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-vibes", display: "swap" });

export const metadata: Metadata = {
  title: "Thuruli Distributors | Prima flour delivered in Sri Lanka",
  description:
    "Thuruli Distributors supplies the Prima wheat flour range in 10, 25 and 50 kg bags for bakeries, hotels, retailers and homes. Based in Horana, delivering across Sri Lanka.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${script.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
