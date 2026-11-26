import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ahmed Oualid Bahri | AI Engineer & Full-Stack Developer",
  description:
    "Engineering portfolio of Ahmed Oualid Bahri — AI Engineer, Data Scientist, and Full-Stack Developer specializing in calibrated deep learning, medical computer vision, and resilient offline systems.",
  keywords: [
    "Ahmed Oualid Bahri",
    "AI Engineer",
    "Data Scientist",
    "Machine Learning",
    "Deep Learning",
    "Multimodal AI",
    "Full-Stack Developer",
    "Python Coach",
    "Constantine",
    "ENP Constantine",
  ],
  authors: [{ name: "Ahmed Oualid Bahri" }],
  creator: "Ahmed Oualid Bahri",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-[#070B14] text-[#CBD5E1] antialiased selection:bg-sky-500/25 selection:text-sky-300 min-h-screen">
        {children}
      </body>
    </html>
  );
}
