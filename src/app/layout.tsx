import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AlatDKV - Peminjaman Alat Laboratorium DKV",
  description: "Aplikasi Peminjaman Alat Laboratorium Desain Komunikasi Visual",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}
      >
        {/* Menggunakan Navbar dari folder components */}
        <Navbar />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="bg-slate-200 text-slate-600 text-center py-4 text-xs mt-auto">
          &copy; 2026 Laboratorium DKV &bull; Final Project Junior Web Developer
        </footer>
      </body>
    </html>
  );
}
