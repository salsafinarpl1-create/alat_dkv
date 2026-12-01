import { verifyAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { tambahAlat } from "@/actions/alat";
import Link from "next/link";
import { PlusCircle, ArrowLeft, PackagePlus } from "lucide-react";

export const instant = false;

export default async function TambahAlatPage() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) redirect("/admin/login");

  async function handleTambahAlat(formData: FormData) {
    "use server";
    await tambahAlat(null, formData);
    redirect("/admin/alat");
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20 px-4 sm:px-6">
      {/* Header Halaman */}
      <div className="flex items-center justify-between bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <PackagePlus className="w-7 h-7 text-blue-600" />
            Tambah Alat Baru
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Masukkan detail spesifikasi peralatan baru untuk inventaris lab DKV.
          </p>
        </div>

        <Link
          href="/admin/alat"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </Link>
      </div>

      {/* Form Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/80">
        <form action={handleTambahAlat} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Nama Alat
            </label>
            <input
              type="text"
              name="nama"
              required
              placeholder="Contoh: Kamera Sony A6400 atau Kamera Canon EOS 60D (Rusak/Cadangan)"
              className="w-full px-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Kategori
            </label>
            <input
              type="text"
              name="kategori"
              required
              placeholder="Contoh: Kamera / aksesoris / tablet / audio / pencahayaan"
              className="w-full px-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              Jumlah Stok (Unit)
            </label>
            <input
              type="number"
              name="stok"
              required
              min="1"
              defaultValue="1"
              className="w-full px-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
            />
          </div>

          <div className="pt-4 flex items-center gap-3">
            <button
              type="submit"
              className="flex-1 py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-5 h-5" /> Simpan Alat Baru
            </button>
            <Link
              href="/admin/alat"
              className="px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all text-center"
            >
              Batal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
