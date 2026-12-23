import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import "../style/article-content.css";
import Navigation from "@/ui/header/navigation";
import Footer from "@/ui/footer/main";
import MobileBottomNav from "@/ui/mobile-bottom-nav";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});

// Default cache window for every page (pages may set a shorter one).
// Keeps DB-driven menus and footer fresh without rendering per request.
export const revalidate = 300;

export const metadata: Metadata = {
  metadataBase: new URL("https://weddinplanner.com"),
  title: "Weddin Planner",
  description:
    "Plan your wedding with Weddin Planner: digital invitation videos, shubh muhurat dates, wedding traditions from across India and shopping guides.",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/favicon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.className}>
      <body className="bg-main-lighter min-h-screen pb-12 md:pb-0">
        <Navigation />
        {children}
        <Footer />
        <MobileBottomNav />
      </body>
    </html>
  );
}
