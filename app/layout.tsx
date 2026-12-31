import type { Metadata, Viewport } from "next";
import { ReactNode, Suspense } from "react";
import Navbar from "@/sections/Navbar";
import BookAppointment from "@/sections/BookAppointment";
import Banner from "@/sections/Banner";
import Reviews from "@/sections/Reviews";
import Footer from "@/sections/Footer";
import MobileBottomBar from "@/sections/MobileBottomBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Innovante Laminates",
  description: "Laminates for kitchens, wardrobes and furniture in Gurugram.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Suspense
          fallback={<header className="h-[72px] bg-[#f3f6f7] shadow-sm" />}
        >
          <Navbar />
        </Suspense>
        <BookAppointment />
        <Banner />
        {children}
        <Reviews />
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
