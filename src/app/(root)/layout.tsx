import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:'Bike Share',
    template:"%s | Bike Share"
  },
  description: "Layout & Navigation",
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
      <header >
        <Navbar/>
      </header>
        <main className="p-6 w-11/12 mx-auto h-screen">
          {children}
        </main>
        <footer className="p-6 w-11/12 mx-auto border-t">
          Footer
        </footer>
        
      </body>
    </html>
  );
}
