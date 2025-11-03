import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RKTECHGROUP - AI-Powered Digital Services & Career Platform",
  description: "Transform your career with AI-powered services. Professional portfolio making, website development, AI agents, project support, and job opportunities. Empowering students and professionals.",
  keywords: ["RKTECHGROUP", "AI services", "portfolio making", "website development", "AI agents", "project support", "career guidance", "job opportunities", "digital services", "career platform"],
  authors: [{ name: "RKTECHGROUP Team" }],
  icons: {
    icon: "/RKTECHGROUPLOGO1.jpg",
  },
  openGraph: {
    title: "RKTECHGROUP - Your Gateway to Digital Excellence",
    description: "AI-powered services for portfolio making, website development, and career growth. Discover job opportunities and professional support.",
    url: "https://rktechgroup.com",
    siteName: "RKTECHGROUP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RKTECHGROUP - AI-Powered Digital Services",
    description: "Transform your career with our AI-powered services and job opportunities.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
