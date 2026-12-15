import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Inter,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AYVOR — Engineered for Impact | Software Solutions & AI Engineering",
  description:
    "AYVOR engineers complete intelligent software products, combining advanced software engineering with integrated cloud, on-device, and hybrid AI capabilities.",
  keywords: [
    "AYVOR",
    "Software Engineering",
    "AI Engineering",
    "On-Device AI",
    "Cloud AI",
    "Hybrid AI",
    "Product Engineering",
    "Intelligent Software Products",
  ],
  openGraph: {
    title: "AYVOR — Engineered for Impact.",
    description:
      "Intelligence Built Into Real Products. We design, engineer, and scale powerful digital products — embedding intelligence at every layer.",
    type: "website",
    siteName: "AYVOR",
  },
  twitter: {
    card: "summary_large_image",
    title: "AYVOR — Engineered for Impact.",
    description: "Intelligence Built Into Real Products.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F4EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${manrope.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-ivory text-charcoal antialiased selection:bg-terracotta/25 selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
