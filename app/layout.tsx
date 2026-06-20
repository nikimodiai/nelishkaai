import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nelishkai.in"),
  title: {
    default: "Nelishka AI Solutions — AI software businesses run on",
    template: "%s · Nelishka AI Solutions",
  },
  description:
    "Nelishka builds AI SaaS products that businesses depend on day to day. Our flagship, Swarnix, brings smart inventory and an AI WhatsApp agent to jewellery store owners.",
  keywords: [
    "Nelishka",
    "AI software company India",
    "AI SaaS",
    "Swarnix",
    "AI WhatsApp agent",
    "inventory software",
  ],
  openGraph: {
    title: "Nelishka AI Solutions",
    description:
      "AI SaaS products that businesses run on. Built in India, for real operations.",
    url: "https://nelishkai.in",
    siteName: "Nelishka AI Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nelishka AI Solutions",
    description: "AI SaaS products that businesses run on.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
