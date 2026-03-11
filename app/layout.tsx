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
  title: "BrainStorm — Collaborate Visually in Real Time",
  description:
    "A lightweight whiteboard for remote teams. Create a room, share the link, and sketch ideas together — no accounts required.",
  applicationName: "BrainStorm",
  keywords: [
    "whiteboard",
    "collaboration",
    "real-time",
    "remote teams",
    "brainstorming",
    "sketching",
  ],
  authors: [{ name: "BrainStorm" }],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    siteName: "BrainStorm",
    title: "BrainStorm — Collaborate Visually in Real Time",
    description:
      "A lightweight whiteboard for remote teams. Create a room, share the link, and sketch ideas together — no accounts required.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrainStorm — Collaborate Visually in Real Time",
    description:
      "A lightweight whiteboard for remote teams. Sketch ideas together in real time — no accounts required.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
