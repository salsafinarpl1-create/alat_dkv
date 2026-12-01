import Link from "next/link";
import { Camera } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo / Judul Aplikasi dengan ikon kamera putih */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Camera className="w-6 h-6 text-white group-hover:scale-105 transition-transform" />
          <span className="text-lg font-bold text-white tracking-tight">
            Alat<span className="text-blue-500">DKV</span>
          </span>
        </Link>

        {/* Menu Navigasi */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition"
          >
            Beranda
          </Link>
          <Link
            href="/alat"
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition"
          >
            Daftar Alat
          </Link>
          <Link
            href="/ajukan"
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition"
          >
            Ajukan Pinjam
          </Link>
          <Link
            href="/cek"
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition"
          >
            Cek Status
          </Link>
          <Link
            href="/admin"
            className="ml-1 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/30 transition"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
