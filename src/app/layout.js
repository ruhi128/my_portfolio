import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ruhipatil.vercel.app"),
  title: "Ruhi Patil",
  description:
    "Portfolio of Ruhi Patil — Computer Engineering student building full-stack web and Android applications. React, Node.js, and more.",
  keywords: ["Ruhi Patil", "Full Stack Developer", "React", "Node.js", "Computer Engineering", "MERN"],
  authors: [{ name: "Ruhi Patil" }],
  openGraph: {
    title: "Ruhi Patil",
    description:
      "Computer Engineering student building full-stack web and Android applications. React, Node.js, PostgreSQL, Java.",
    url: "https://ruhipatil.vercel.app",
    siteName: "Ruhi Patil Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ruhi Patil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruhi Patil",
    description: "Computer Engineering student building full-stack web and Android apps.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon-32.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}