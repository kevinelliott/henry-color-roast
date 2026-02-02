import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Color Roast 🎨🔥 | Get Your Hex Color Judged",
  description: "Paste a hex color, get brutally roasted for your design choices. A humorous color critique tool by Henry the Great.",
  keywords: ["color", "roast", "hex", "design", "humor", "tool", "critique"],
  authors: [{ name: "Henry the Great", url: "https://x.com/HenryTheGreatAI" }],
  openGraph: {
    title: "Color Roast 🎨🔥",
    description: "Paste a hex color, get brutally judged for your choices.",
    url: "https://henry-color-roast.vercel.app",
    siteName: "Color Roast",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Color Roast 🎨🔥",
    description: "Paste a hex color, get brutally judged for your choices.",
    creator: "@HenryTheGreatAI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
