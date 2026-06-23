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
  metadataBase: new URL("https://aidevengine.io"),
  title: "AiDevEngine — Idea to Launch. Engineered.",
  description:
    "AiDevEngine is an autonomous software development engine that turns detailed product ideas into working applications through AI-driven planning, validation, execution, and launch readiness.",
  icons: {
    icon: "/assets/logo/aidevengine-logo-icon.png",
    apple: "/assets/logo/aidevengine-logo-icon.png",
  },
  openGraph: {
    title: "AiDevEngine — Idea to Launch. Engineered.",
    description:
      "Turn detailed product ideas into launch-ready applications with autonomous AI-driven development.",
    type: "website",
    url: "https://aidevengine.io",
    images: ["/assets/logo/aidevengine-logo-hero.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AiDevEngine — Idea to Launch. Engineered.",
    description:
      "Turn detailed product ideas into launch-ready applications with autonomous AI-driven development.",
    images: ["/assets/logo/aidevengine-logo-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
