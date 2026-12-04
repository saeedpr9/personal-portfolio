import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const arad = localFont({
  src: "../fonts/AradFDVF.woff2",
  variable: "--font-arad",
  weight: "100 950",
  display: "swap",
});

export const metadata: Metadata = {
  title: "سعید پورمحرم | بازی‌ساز مستقل",
  description:
    "پورتفولیوی شخصی سعید پورمحرم — بازی‌ساز مستقل، معرفی بازی‌های «فانوس» و «راه قلعه»",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={arad.variable}>
      <body className="font-sans antialiased selection:bg-[#d4ff00] selection:text-[#07070b]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
