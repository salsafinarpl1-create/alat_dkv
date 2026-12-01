import { verifyAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { tambahAlat, toggleAktifAlat, hapusAlat } from "@/actions/admin-alat";
import Link from "next/link";
import { ArrowLeft, PlusCircle, Trash2, Power } from "lucide-react";
import { Suspense } from "react";

// Izinkan blocking route untuk autentikasi berbasis cookies/runtime pada Next.js versi terbaru
export const instant = false;

async function TabelInventaris() {
  const { data: alatList, error } = await supabaseAdmin
    .from("alat")
    .select("*")
    .order("id", { ascending: false });

  return (
    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
      <div className="p-6 border-b border-slate-200">
        <h2 className="font-bold text-slate-800 text-lg">
          Daftar Inventaris Alat ({alatList?.length || 0})
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
              <th className="py-3 px-4">Alat & Kategori</th>
              <th className="py-3 px-4">Stok</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-center">Aksi Cepat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {error && (
              <tr>
                <td colSpan={4} className="text-center py-6 text-rose-600">
                  Gagal memuat data alat dari database.
                </td>
              </tr>
            )}
            {(!alatList || alatList.length === 0) && !error && (
              <tr>
                <td colSpan={4} className="text-center py-8 text-slate-400">
                  Belum ada alat yang ditambahkan ke inventaris.
                </td>
              </tr>
            )}
            {alatList?.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/60 transition">
                <td className="py-4 px-4">
                  <div className="font-semibold text-slate-800">
                    {item.nama}
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                    {item.kategori}
                  </span>
                </td>
                <td className="py-4 px-4 font-bold text-slate-700">
                  {item.stok} unit
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      item.aktif
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.aktif ? "Aktif" : "Nonaktif"}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <form
                      action={async () => {
                        "use server";
                        await toggleAktifAlat(item.id, !item.aktif);
                      }}
                    >
                      <button
                        type="submit"
                        title={
                          item.aktif ? "Nonaktifkan Alat" : "Aktifkan Alat"
                        }
                        className={`p-2 rounded-lg border transition ${
                          item.aktif
                            ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                        }`}
                      >
                        <Power className="w-4 h-4" />
                      </button>
                    </form>

                    <form
                      action={async () => {
                        "use server";
                        await hapusAlat(item.id);
                      }}
                    >
                      <button
                        type="submit"
                        title="Hapus Alat"
                        className="p-2 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function AdminAlatPage() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) redirect("/admin");

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/admin"
              className="text-slate-400 hover:text-slate-600 transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-slate-800">
              Kelola Inventaris Alat
            </h1>
          </div>
          <p className="text-sm text-slate-500">
            Tambah, ubah stok, aktifkan/nonaktifkan, atau hapus peralatan lab
            DKV.
          </p>
        </div>
        <Link
          href="/admin"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition"
        >
          Kembali ke Dasbor Peminjaman
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6 h-fit">
          <div className="flex items-center gap-2 border-b pb-4">
            <PlusCircle className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-slate-800 text-lg">
              Tambah Alat Baru
            </h2>
          </div>

          <form
            action={async (formData) => {
              "use server";
              await tambahAlat(null, formData);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nama Alat
              </label>
              <input
                type="text"
                name="nama"
                required
                placeholder="Contoh: Kamera Sony A6400"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Kategori
              </label>
              <input
                type="text"
                name="kategori"
                required
                placeholder="Contoh: Kamera / Lighting / Audio"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Jumlah Stok
              </label>
              <input
                type="number"
                name="stok"
                min={1}
                defaultValue={1}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow transition"
            >
              Simpan Alat Baru
            </button>
          </form>
        </div>

        <Suspense
          fallback={
            <div className="lg:col-span-2 text-center py-12 text-slate-400">
              Memuat data inventaris alat...
            </div>
          }
        >
          <TabelInventaris />
        </Suspense>
      </div>
    </div>
  );
}
