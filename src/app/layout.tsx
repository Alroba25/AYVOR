import type { Metadata, Viewport } from "next";
import "./globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ivory text-charcoal antialiased selection:bg-terracotta/25 selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}
