import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Top Notch Sound — Custom Speakers, Built for Carnival & Beyond",
  description:
    "Trinidad-built, production-grade speakers for large events, carnival sound trucks, and your living room. Custom-engineered audio — now for everyone. Try the AI Sound Matcher.",
  keywords: [
    "speakers",
    "custom speakers",
    "sound system",
    "carnival sound truck",
    "line array",
    "Trinidad audio",
    "PA system",
  ],
  openGraph: {
    title: "Top Notch Sound — Custom Speakers, Built for Carnival & Beyond",
    description:
      "Production-grade, custom-built speakers from Trinidad. Find your perfect system with the AI Sound Matcher.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
