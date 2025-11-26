import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layout/BottomNav";
import { CouponProvider } from "@/context/CouponContext";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CouponMoa",
  description: "Smart Coupon Wallet",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${notoSansKr.variable} font-sans`}>
        <main>
          <CouponProvider>
            {children}
          </CouponProvider>
          <BottomNav />
        </main>
      </body>
    </html>
  );
}
