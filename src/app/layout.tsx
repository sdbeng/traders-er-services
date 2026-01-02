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
  title: "Traders Emergency Services demo App | Fast 24/7 Response",
  description: "Licensed Traders Emergency Services demo application serving Berkeley and the East Bay. Tap to call us now!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="border-b border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
          <div>
            <span className="max-w-6xl px-4 py-4 text-2xl font-bold text-zinc-900 dark:text-white sm:px-6 lg:px-8">
              BERKKELEY TRADERS SERVICES
              </span>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
