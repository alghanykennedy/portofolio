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
  metadataBase: new URL("https://www.alghanykennedy.space"),
  title: "Alghany Kennedy Adam — Software Engineer",
  description:
    "Building scalable systems that power real-world business. Software Engineer specializing in Go, React, Next.js, and cloud infrastructure.",
  keywords: [
    "Software Engineer",
    "Frontend Engineer",
    "Backend Engineer",
    "Mobile Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Mobile Developer",
    "Fullstack Developer",
    "Full-stack Developer",
    "Full-Stack Developer",
    "Full-Stack Developer",
    "Dart",
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "Php",
    "PHP",
    "Go",
    "Flutter",
    "Kotlin",
    "Swift",
    "React",
    "Laravel",
    "Node",
    "Vue",
    "Nuxt",
    "Astro",
    "Vite",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "iOS",
    "Android",
  ],
  authors: [{ name: "Alghany Kennedy Adam" }],
  openGraph: {
    title: "Alghany Kennedy Adam — Software Engineer",
    description:
      "build software that handles real-world complexity at scale",
    url: "https://www.alghanykennedy.space",
    siteName: "Alghany Kennedy Adam Portfolio",
    images: [
      {
        url: "/profile-img.png",
        width: 632,
        height: 632,
        alt: "Alghany Kennedy Adam — Software Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alghany Kennedy Adam — Software Engineer",
    description:
      "Building scalable systems that power real-world business.",
    images: ["/profile-img.png"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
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
