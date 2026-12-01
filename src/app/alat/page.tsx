import { supabasePublic } from "@/lib/supabase";
import Link from "next/link";
import { Package, ArrowLeft } from "lucide-react";

// Izinkan blocking route untuk data dinamis pada Next.js versi terbaru
export const instant = false;

export default async function KatalogAlatPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const params = await searchParams;
  const selectedKategori = params?.kategori || "Semua";

  // Ambil data alat dari Supabase
  let query = supabasePublic.from("alat").select("*").eq("aktif", true);
  if (selectedKategori && selectedKategori !== "Semua") {
    query = query.ilike("kategori", `%${selectedKategori}%`);
  }
  const { data: alatList } = await query.order("nama", { ascending: true });

  // Ambil daftar peminjaman aktif untuk menghitung stok tersedia
  const { data: peminjamanAktif } = await supabasePublic
    .from("peminjaman_alat")
    .select("alat_id, jumlah, status")
    .in("status", ["menunggu", "dipinjam"]);

  const kategoriList = [
    "Semua",
    "Kamera",
    "Pencahayaan",
    "Audio",
    "Tablet",
    "Aksesori",
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 px-4 sm:px-6">
      {/* Bagian Header & Tombol Navigasi */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/"
              className="text-slate-400 hover:text-slate-600 transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Katalog Peralatan Laboratorium
            </h1>
          </div>
          <p className="text-sm text-slate-500">
            Pilih dan pinjam peralatan praktik Desain Komunikasi Visual dengan
            mudah.
          </p>
        </div>
      </div>

      {/* Filter Kategori Modern */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {kategoriList.map((kat) => {
          const isActive = selectedKategori.toLowerCase() === kat.toLowerCase();
          return (
            <Link
              key={kat}
              href={
                kat === "Semua"
                  ? "/alat"
                  : `/alat?kategori=${kat.toLowerCase()}`
              }
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shadow-sm ${
                isActive
                  ? "bg-blue-600 text-white shadow-blue-600/30 shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              {kat}
            </Link>
          );
        })}
      </div>

      {/* Grid Katalog Alat */}
      {!alatList || alatList.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-3">
          <Package className="w-12 h-12 text-slate-300 mx-auto" />
          <h2 className="text-lg font-bold text-slate-800">
            Tidak ada alat ditemukan
          </h2>
          <p className="text-sm text-slate-500">
            Belum ada peralatan yang terdaftar untuk kategori ini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {alatList.map((item) => {
            const dipinjamCount =
              peminjamanAktif
                ?.filter((p) => Number(p.alat_id) === Number(item.id))
                .reduce((acc, curr) => acc + (curr.jumlah || 0), 0) || 0;

            const stokTersedia = Math.max(0, item.stok - dipinjamCount);

            return (
              <div
                key={item.id}
                className="group bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="inline-block text-xs font-bold px-3 py-1 bg-blue-50 text-blue-700 rounded-full uppercase tracking-wider">
                    {item.kategori}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {item.nama}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                    {item.keterangan ||
                      "Peralatan laboratorium standar untuk praktik dan kegiatan DKV."}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block font-medium">
                      Stok Tersedia
                    </span>
                    <span className="text-sm sm:text-base font-bold text-slate-800">
                      {stokTersedia}{" "}
                      <span className="text-xs text-slate-400 font-normal">
                        dari {item.stok} unit
                      </span>
                    </span>
                  </div>

                  <Link
                    href={`/ajukan?alat=${item.id}`}
                    className={`inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all transform hover:-translate-y-0.5 shrink-0 ${
                      stokTersedia > 0
                        ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    {stokTersedia > 0 ? "Pinjam" : "Habis"}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
