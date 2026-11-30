import Link from "next/link";
import {
  ArrowRight,
  Box,
  FileText,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section dengan Gradient Background & Glass Effect */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-8 sm:p-14 shadow-xl border border-slate-800">
        {/* Efek Cahaya Dekoratif di Background */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            Laboratorium Desain Komunikasi Visual
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Peminjaman Alat{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
              Lab DKV
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Platform digital peminjaman inventaris peralatan laboratorium DKV.
            Cek ketersediaan alat, ajukan peminjaman dengan mudah, dan pantau
            status persetujuan secara{" "}
            <span className="text-white font-semibold">real-time</span>.
          </p>

          {/* Tombol Aksi Utama */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/alat"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Lihat Daftar Alat
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cek"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-white font-semibold border border-slate-700 backdrop-blur-sm transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Cek Status Peminjaman
            </Link>
          </div>
        </div>
      </section>

      {/* Grid Kartu Fitur Interaktif */}
      <section className="max-w-6xl mx-auto px-4 sm:px-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Kartu 1 */}
          <div className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Box className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-3">
                Inventaris Lengkap
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Jelajahi berbagai perangkat lab DKV mulai dari kamera, lighting,
                hingga peralatan penunjang lainnya beserta info stok terkini.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/alat"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-blue-700 transition-colors"
              >
                Eksplor Alat
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Kartu 2 */}
          <div className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <FileText className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-3">
                Ajukan Cepat
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Formulir pengajuan peminjaman praktis dengan validasi otomatis
                untuk durasi maksimal peminjaman dan batas kuota unit.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/ajukan"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 group-hover:text-indigo-700 transition-colors"
              >
                Buat Pengajuan
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Kartu 3 */}
          <div className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Search className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-3">
                Pantau Status
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Periksa apakah permohonan Anda sudah disetujui, sedang dipinjam,
                atau sudah dikembalikan menggunakan nomor transaksi.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/cek"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 group-hover:text-emerald-700 transition-colors"
              >
                Cek Sekarang
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Info Tambahan Singkat */}
      <section className="max-w-6xl mx-auto px-4 sm:px-0">
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">
                Tertib & Aman Bersama
              </h3>
              <p className="text-slate-500 text-sm">
                Pastikan mengembalikan alat sesuai jadwal dan dalam kondisi baik
                demi kenyamanan bersama.
              </p>
            </div>
          </div>
          <Link
            href="/alat"
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-semibold shadow-sm transition whitespace-nowrap"
          >
            Lihat Katalog
          </Link>
        </div>
      </section>
    </div>
  );
}
