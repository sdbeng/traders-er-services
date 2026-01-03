import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";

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
        <Providers>
          <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="mx-auto max-w-6xl px-6 py-4 flex justify-between items-center">
              <span className="font-bold text-xl tracking-tight text-slate-900">
                BERKELEY TRADERS SERVICES
              </span>
              <a href="tel:5105550123" className="text-blue-600 font-bold">510-555-0123</a>
            </div>
          </nav>
          {children}
          <footer className="bg-slate-900 text-slate-400 py-12 text-center">
              <p>© 2026 Berkeley Plumbing Services. License #123456</p>
            </footer>
        </Providers>
      </body>
    </html>
  );
}
