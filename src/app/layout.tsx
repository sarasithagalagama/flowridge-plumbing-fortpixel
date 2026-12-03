import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flowridge.fortpixel.com"),
  title: {
    default: "FLOWRIDGE — Plumbing & Home Services",
    template: "%s | FLOWRIDGE",
  },
  description:
    "Expert solutions. Everyday peace of mind. Modern residential and commercial plumbing services, interactive cost estimation, and structured service requests.",
  openGraph: {
    title: "FLOWRIDGE — Plumbing & Home Services",
    description:
      "Expert solutions. Everyday peace of mind. Designed & Developed by FortPixel.",
    url: "https://flowridge.fortpixel.com/",
    siteName: "FLOWRIDGE",
    type: "website",
    images: [
      {
        url: "/og/flowridge-og.jpg",
        width: 1200,
        height: 630,
        alt: "FLOWRIDGE — Plumbing & Home Services",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#172332]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
