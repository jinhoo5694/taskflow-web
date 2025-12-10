import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TaskFlow - Google Task Manager for Mac",
  description: "The perfect Google Task management app for macOS. Manage multiple accounts, drag & drop tasks, keyboard shortcuts, and more.",
  icons: {
    icon: [
      { url: "/logos/icon_32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/logos/icon_16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/logos/icon_256x256.png", sizes: "256x256", type: "image/png" },
    ],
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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
