import type { Metadata } from "next";
import "./globals.css";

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

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('tfh-theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
