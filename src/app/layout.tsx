import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
  title: "Alghany Kennedy Adam — Software Engineer",
  description:
    "Building scalable systems that power real-world business. Software Engineer specializing in Go, React, Next.js, and cloud infrastructure.",
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "Go",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
  ],
  authors: [{ name: "Alghany Kennedy Adam" }],
  openGraph: {
    title: "Alghany Kennedy Adam — Software Engineer",
    description:
      "Building scalable systems that power real-world business.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
