import Header from "@/components/header";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Faysal Fadel Maulana | Software Developer & AI Researcher",
    template: "%s | Faysal Fadel Maulana",
  },
  description:
    "Personal portfolio of Faysal Fadel Maulana, a Software Developer and AI Researcher focused on web application development, Computer Vision, and Medical Image Analysis.",
  applicationName: "Faysal Fadel Maulana Portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Faysal Fadel Maulana Portfolio",
    title: "Faysal Fadel Maulana | Software Developer & AI Researcher",
    description:
      "Explore Faysal's work in software development, Computer Vision, and Medical Image Analysis.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Faysal Fadel Maulana | Software Developer & AI Researcher",
    description:
      "Software development, Computer Vision, and Medical Image Analysis.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#15202b" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} relative bg-gray-50 pt-24 text-gray-950 dark:bg-[#15202B] dark:text-gray-50 dark:text-opacity-90 sm:pt-32`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[11rem] top-[-6rem] -z-10 h-[31.25rem] w-[31.25rem] rounded-full bg-[#ebe2fb] blur-[10rem] dark:bg-[#7b6294] sm:w-[68.75rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-35rem] top-[-1rem] -z-10 h-[31.25rem] w-[50rem] rounded-full bg-[#d7d8fb] blur-[10rem] dark:bg-[#636c94] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem]"
        />
        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <MotionConfig reducedMotion="user">
              <Header />
              {children}
              <Footer />
              <Toaster position="top-right" />
              <ThemeSwitch />
            </MotionConfig>
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
