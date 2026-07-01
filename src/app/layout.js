<head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
</head>
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Ruhi Patil — Full Stack Developer",
  description:
    "Portfolio of Ruhi Patil — Computer Engineering student building full-stack web and Android applications. React, Node.js, and more.",
  keywords: ["Ruhi Patil", "Full Stack Developer", "React", "Node.js", "Computer Engineering"],
  openGraph: {
    title: "Ruhi Patil — Full Stack Developer",
    description: "Computer Engineering student building full-stack web and Android applications.",
    url: "https://ruhipatil.vercel.app",
    siteName: "Ruhi Patil Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}