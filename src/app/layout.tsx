import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NAYVORN | NetrIQ — Intelligent Cybersecurity. Autonomous Defense.",
    template: "%s | NAYVORN",
  },
  description:
    "NetrIQ by Nayvorn is an intelligent cybersecurity platform transforming network activity into actionable security intelligence, validating sensor integrity, and enabling controlled autonomous threat containment.",
  keywords: [
    "Nayvorn",
    "NetrIQ",
    "Enterprise Cybersecurity",
    "Autonomous Defense",
    "Sensor Trust",
    "Staged Autonomous Containment",
    "Network Visibility",
    "Suricata",
    "Zeek",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#000000] text-[#fff5e1] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
