import { verifyAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { toggleAktifAlat, hapusAlat } from "@/actions/alat";
import Link from "next/link";
import {
  Package,
  PlusCircle,
  ArrowLeft,
  Power,
  Trash2,
  Tag,
  Layers,
} from "lucide-react";

export const instant = false;

export default async function KelolaAlatPage() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) redirect("/admin/login");

  const { data: alatList, error } = await supabaseAdmin
    .from("alat")
    .select("*")
    .order("id", { ascending: false });

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Package className="w-8 h-8 text-blue-600" />
            Kelola Inventaris Alat
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Tambah, ubah stok, aktifkan/nonaktifkan, atau hapus peralatan lab
            DKV.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link
            href="/admin/alat/tambah"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/20 transition-all"
          >
            <PlusCircle className="w-4 h-4" /> Tambah Alat Baru
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
        </div>
      </div>

      {/* Tabel Daftar Inventaris Alat (Full Width Memenuhi Halaman) */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div className="p-6 sm:p-7 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-slate-400" />
            Daftar Inventaris Alat ({alatList?.length || 0})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="py-4 px-6 font-bold">Alat & Kategori</th>
                <th className="py-4 px-6 font-bold">Stok</th>
                <th className="py-4 px-6 font-bold">Status</th>
                <th className="py-4 px-6 font-bold text-center">Aksi Cepat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {error && (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-8 text-rose-600 font-medium"
                  >
                    Gagal memuat data inventaris dari database.
                  </td>
                </tr>
              )}
              {(!alatList || alatList.length === 0) && !error && (
                <tr>
                  <td colSpan={4} className="text-center py-12 text-slate-400">
                    Belum ada alat yang terdaftar di inventaris.
                  </td>
                </tr>
              )}
              {alatList?.map((alat) => (
                <tr
                  key={alat.id}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="font-bold text-slate-900">{alat.nama}</div>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-100 px-2.5 py-1 rounded-md mt-1">
                      <Tag className="w-3 h-3 text-slate-400" /> {alat.kategori}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-700 whitespace-nowrap">
                    {alat.stok} unit
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        alat.aktif
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {alat.aktif ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      {/* Tombol Toggle Aktif/Nonaktif */}
                      <form
                        action={async () => {
                          "use server";
                          await toggleAktifAlat(alat.id, !alat.aktif);
                        }}
                      >
                        <button
                          type="submit"
                          title={
                            alat.aktif ? "Nonaktifkan Alat" : "Aktifkan Alat"
                          }
                          className={`p-2.5 rounded-xl transition-all ${
                            alat.aktif
                              ? "bg-amber-50 hover:bg-amber-100 text-amber-700"
                              : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      </form>

                      {/* Tombol Hapus Alat */}
                      <form
                        action={async () => {
                          "use server";
                          await hapusAlat(alat.id);
                        }}
                      >
                        <button
                          type="submit"
                          title="Hapus Alat"
                          className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-all"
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
    </div>
  );
}
