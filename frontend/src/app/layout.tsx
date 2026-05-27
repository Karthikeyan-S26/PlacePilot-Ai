import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "@/lib/env.validation";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "PlacePilot AI — Smart Placement Preparation",
  description: "AI-powered placement prep for TCS, Infosys, Wipro & more. Personalized roadmaps, mock tests, and real-time analytics.",
  keywords: ["Placement Prep", "AI Preparation", "TCS Mock Test", "Infosys Prep", "Resume Scanner", "PlacePilot"],
  openGraph: {
    title: "PlacePilot AI — Smart Placement Preparation",
    description: "AI-powered placement prep for TCS, Infosys, Wipro & more. Personalized roadmaps, mock tests, and real-time analytics.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlacePilot AI — Smart Placement Preparation",
    description: "AI-powered placement prep for TCS, Infosys, Wipro & more. Personalized roadmaps, mock tests, and real-time analytics.",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
