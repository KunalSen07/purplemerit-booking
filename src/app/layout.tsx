import type { Metadata } from "next";
import { Geist, Inter, Manrope } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter-face", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Creators.app",
  description: "Creator sign-in and bookings",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
