import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { siteConfig } from "@/lib/site";

const pretendard = localFont({
  src: "../public/fonts/PretendardVariable.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const dungGeunMo = localFont({
  src: "../public/fonts/DungGeunMo.woff2",
  variable: "--font-retro-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "web experiments",
    "internet playground",
    "design studies",
    "creative coding",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${pretendard.variable} ${dungGeunMo.variable}`}>{children}</body>
    </html>
  );
}
