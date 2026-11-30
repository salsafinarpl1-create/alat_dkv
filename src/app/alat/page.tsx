import Link from "next/link";
import { Suspense } from "react";
import { supabasePublic, supabaseAdmin } from "@/lib/supabase";

// 1. Komponen utama pembungkus dengan Suspense
export default function DaftarAlatPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="text-center py-12 text-slate-500">
          Memuat katalog alat...
        </div>
      }
    >
      <DaftarAlatContent searchParams={searchParams} />
    </Suspense>
  );
}

// 2. Komponen isi yang aman mengakses searchParams dan database secara async
async function DaftarAlatContent({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const resolvedParams = await searchParams;
  const kategoriFilter = resolvedParams?.kategori;

  let query = supabasePublic.from("alat").select("*").eq("aktif", true);
  if (kategoriFilter) {
    query = query.ilike("kategori", kategoriFilter);
  }

  const { data: alatList } = await query;

  // Hitung stok tersedia real-time
  const { data: sedangDipinjam } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("alat_id, jumlah")
    .eq("status", "dipinjam");

  const peminjamanMap: Record<number, number> = {};
  (sedangDipinjam || []).forEach((row) => {
    peminjamanMap[row.alat_id] = (peminjamanMap[row.alat_id] || 0) + row.jumlah;
  });

  const kategoriList = [
    "semua",
    "kamera",
    "pencahayaan",
    "audio",
    "tablet",
    "aksesori",
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">
        Katalog Peralatan Laboratorium
      </h1>

      <div className="flex flex-wrap gap-2">
        {kategoriList.map((kat) => {
          const isActive =
            kat === "semua" ? !kategoriFilter : kategoriFilter === kat;
          const href = kat === "semua" ? "/alat" : `/alat?kategori=${kat}`;
          return (
            <Link
              key={kat}
              href={href}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                isActive
                  ? "bg-blue-600 text-white shadow"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {kat}
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {(alatList || []).map((alat) => {
          const dipinjamQty = peminjamanMap[alat.id] || 0;
          const stokTersedia = Math.max(0, alat.stok - dipinjamQty);

          return (
            <div
              key={alat.id}
              className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full uppercase tracking-wider">
                  {alat.kategori}
                </span>
                <h3 className="font-bold text-lg mt-3 text-slate-900">
                  {alat.nama}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {alat.keterangan || "Alat laboratorium DKV."}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">
                    Stok Tersedia
                  </span>
                  <span className="font-bold text-blue-600">
                    {stokTersedia} dari {alat.stok} unit
                  </span>
                </div>
                <Link
                  href={`/ajukan?alat=${alat.id}`}
                  className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Pinjam
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
