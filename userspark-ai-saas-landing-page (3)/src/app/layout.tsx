import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Background } from "@/components/Background";
import { BookingProvider } from "@/components/BookingProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://userspark.ai"),
  title: "Userspark — Your AI Employee That Never Misses A Lead",
  description:
    "Userspark helps businesses automate conversations, qualify leads, and book appointments 24/7 with Jessica, your AI sales assistant.",
  keywords: [
    "AI sales assistant",
    "lead qualification",
    "appointment booking automation",
    "AI voice agent",
    "WhatsApp automation",
  ],
  openGraph: {
    title: "Userspark — Your AI Employee That Never Misses A Lead",
    description:
      "Automate conversations, qualify leads, and book appointments 24/7 with AI.",
    type: "website",
    url: "https://userspark.ai",
    siteName: "Userspark",
  },
  twitter: {
    card: "summary_large_image",
    title: "Userspark — Your AI Employee That Never Misses A Lead",
    description:
      "Automate conversations, qualify leads, and book appointments 24/7 with AI.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <BookingProvider>
          <Background />
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
