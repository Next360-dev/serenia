import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Serenia | Holistic Wellness Studio",
  description: "Holistic pathways designed for mental focus, physical vitality, and absolute renewal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="app-root" className={`${inter.variable} font-sans`}>
        <div className="font-sans bg-neutral-background text-text-primary overflow-x-hidden min-h-screen flex flex-col w-full relative">
          {children}
        </div>
      </body>
    </html>
  );
}
