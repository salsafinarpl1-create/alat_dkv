import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12 py-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Peminjaman Alat Lab DKV
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Platform digital peminjaman inventaris peralatan laboratorium Desain
          Komunikasi Visual. Cek ketersediaan alat, ajukan peminjaman dengan
          mudah, dan pantau status persetujuan secara real-time.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link
            href="/alat"
            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-sm"
          >
            Lihat Daftar Alat
          </Link>
          <Link
            href="/cek"
            className="bg-white text-slate-700 font-semibold px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition shadow-sm"
          >
            Cek Status Peminjaman
          </Link>
        </div>
      </div>

      {/* Fitur / Menu Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">
            📦
          </div>
          <h2 className="text-lg font-bold text-slate-800">
            Inventaris Lengkap
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Jelajahi berbagai perangkat lab DKV mulai dari kamera, lighting,
            hingga peralatan penunjang lainnya beserta info stok terkini.
          </p>
          <Link
            href="/alat"
            className="text-blue-600 font-semibold text-sm inline-block hover:underline"
          >
            Eksplor Alat &rarr;
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-lg">
            📝
          </div>
          <h2 className="text-lg font-bold text-slate-800">Ajukan Cepat</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Formulir pengajuan peminjaman praktis dengan validasi otomatis untuk
            durasi maksimal peminjaman dan batas kuota unit.
          </p>
          <Link
            href="/ajukan"
            className="text-emerald-600 font-semibold text-sm inline-block hover:underline"
          >
            Buat Pengajuan &rarr;
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center font-bold text-lg">
            🔍
          </div>
          <h2 className="text-lg font-bold text-slate-800">Pantau Status</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Periksa apakah permohonan Anda sudah disetujui, sedang dipinjam,
            atau sudah dikembalikan menggunakan nomor transaksi.
          </p>
          <Link
            href="/cek"
            className="text-amber-600 font-semibold text-sm inline-block hover:underline"
          >
            Cek Sekarang &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
