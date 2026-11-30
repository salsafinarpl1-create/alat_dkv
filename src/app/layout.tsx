import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AlatDKV - Peminjaman Alat Laboratorium DKV',
  description: 'Aplikasi Peminjaman Alat Laboratorium Desain Komunikasi Visual',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        <header className="bg-slate-900 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center">
            <Link href="/" className="font-bold text-xl tracking-wide">
              📷 AlatDKV
            </Link>
            <nav className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-blue-400 transition">Beranda</Link>
              <Link href="/alat" className="hover:text-blue-400 transition">Daftar Alat</Link>
              <Link href="/ajukan" className="hover:text-blue-400 transition">Ajukan Pinjam</Link>
              <Link href="/cek" className="hover:text-blue-400 transition">Cek Status</Link>
              <Link href="/admin" className="hover:text-blue-400 transition text-yellow-400">Admin</Link>
            </nav>
          </div>
        </header>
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