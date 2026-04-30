import type { Metadata } from "next";
import {
  Bagel_Fat_One,
  Caprasimo,
  Funnel_Sans,
  JetBrains_Mono,
} from "next/font/google";
import ProgressSync from "@/components/ProgressSync";
import "./globals.css";

const display = Bagel_Fat_One({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const serif = Caprasimo({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const body = Funnel_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AP Stats · A Study Arcade",
  description:
    "Drill, fight bosses, beat the exam. AP Statistics practice that doesn't feel like homework.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${body.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <ProgressSync />
        {children}
      </body>
    </html>
  );
}
