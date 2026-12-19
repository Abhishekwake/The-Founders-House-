import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thefounderhouse.in"),
  title: "The Founder House | Software, Apps & Digital Platforms",
  description:
    "We design and ship production software for real businesses: ECBill POS, ECBill Salon, JR Logistics TMS, GreenPad Solar, and custom web applications.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "The Founder House | Software, Apps & Digital Platforms",
    description:
      "Production software built for restaurants, salons, freight operators, solar EPCs, and AI products.",
    type: "website",
    siteName: "The Founder House",
    images: [{ url: "/products/ecbill-pos.jpg", width: 1024, height: 819, alt: "The Founder House product showcase" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Founder House | Software, Apps & Digital Platforms",
    description:
      "Production software built for restaurants, salons, freight operators, solar EPCs, and AI products.",
    images: ["/products/ecbill-pos.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
