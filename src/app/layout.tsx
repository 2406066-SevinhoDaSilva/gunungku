import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GUNUNGKU — Portal Pendakian Gunung Indonesia",
    template: "%s | GUNUNGKU",
  },
  description:
    "Jelajahi gunung-gunung Indonesia bersama GUNUNGKU. Informasi jalur, tingkat kesulitan, tiket, dan pendaftaran pendakian dalam satu tempat.",
  keywords: [
    "pendakian gunung",
    "gunung Indonesia",
    "GUNUNGKU",
    "jalur pendakian",
    "pendaftaran pendakian",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
