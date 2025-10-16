import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VR Design Showcase | Eugene's Portfolio",
  description: "Explore cutting-edge VR design projects including gaming, architecture, art, educational, and product design experiences. Professional VR development portfolio.",
  keywords: ["VR design", "virtual reality", "VR development", "immersive experiences", "VR portfolio"],
  authors: [{ name: "Eugene" }],
  creator: "Eugene",
  openGraph: {
    title: "VR Design Showcase | Eugene's Portfolio",
    description: "Explore cutting-edge VR design projects including gaming, architecture, art, educational, and product design experiences.",
    url: "https://vr-showcase.vercel.app",
    siteName: "VR Design Showcase",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VR Design Showcase Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VR Design Showcase | Eugene's Portfolio",
    description: "Explore cutting-edge VR design projects including gaming, architecture, art, educational, and product design experiences.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
