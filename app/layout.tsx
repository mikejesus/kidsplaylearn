import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const nunito = Nunito({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
});

const quicksand = Quicksand({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-quicksand',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "KidsFocusLearn - ADHD-Friendly Learning Games & Parent Resources",
  description: "Learning games designed for ADHD brains. Short sessions, immediate rewards, and executive function skill building. Research-backed strategies and resources for parents.",
  keywords: ["ADHD learning games", "ADHD educational games", "games for ADHD kids", "ADHD learning strategies", "executive function games", "ADHD parent resources", "ADHD homework help", "working memory games"],
  authors: [{ name: "KidsFocusLearn Team" }],
  openGraph: {
    title: "KidsFocusLearn - ADHD-Friendly Learning Games",
    description: "Learning games designed for ADHD brains. Short sessions, immediate rewards, research-backed strategies for parents.",
    url: "https://kidsfocuslearn.com",
    siteName: "KidsFocusLearn",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "KidsFocusLearn - ADHD-Friendly Learning Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KidsFocusLearn - ADHD-Friendly Learning Games",
    description: "Learning games designed for ADHD brains. Short sessions, immediate rewards, research-backed strategies.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${quicksand.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
