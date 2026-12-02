"use client";

import { useActionState } from "react";
import { cekStatusPeminjaman } from "@/actions/peminjaman";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Calendar,
  User,
  Package,
} from "lucide-react";

export default function CekStatusPage() {
  const [state, formAction, pending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      const nomor = Number(formData.get("nomor"));
      const peminjam = String(formData.get("peminjam") || "");
      return await cekStatusPeminjaman(nomor, peminjam);
    },
    null,
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-16 px-4 sm:px-0">
      {/* Tombol Kembali ke Beranda */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>

      {/* Kartu Formulir Pencarian */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/80 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-blue-600 mb-1">
            <Search className="w-5 h-5" />
            <h1 className="text-2xl font-bold text-slate-900">
              Cek Status Peminjaman
            </h1>
          </div>
          <p className="text-sm text-slate-500">
            Masukkan Nomor Peminjaman dan Nama Peminjam dengan benar untuk
            melacak status alat.
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nomor Peminjaman
            </label>
            <input
              type="number"
              name="nomor"
              required
              placeholder="Contoh: 1"
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-slate-50/50 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nama Peminjam
            </label>
            <input
              type="text"
              name="peminjam"
              required
              placeholder="Contoh: Budi Santoso"
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-slate-50/50 transition"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-sm shadow-blue-600/30 transition-all disabled:opacity-50"
          >
            {pending ? "Mencari..." : "Cek Status Sekarang"}
          </button>
        </form>
      </div>

      {/* Hasil Pencarian (jika ada data ditemukan atau pesan error) */}
      {state?.message && !state?.data && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-sm font-medium flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          <p>{state.message}</p>
        </div>
      )}

      {state?.data && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200/80 space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                Hasil Pengecekan
              </span>
              <h2 className="text-lg font-bold text-slate-800">
                Detail Permohonan
              </h2>
            </div>
            {/* Badge Status dengan Warna Dinamis */}
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                state.data.status === "dipinjam"
                  ? "bg-amber-100 text-amber-800"
                  : state.data.status === "dikembalikan"
                    ? "bg-emerald-100 text-emerald-800"
                    : state.data.status === "ditolak"
                      ? "bg-rose-100 text-rose-800"
                      : "bg-blue-100 text-blue-800"
              }`}
            >
              {state.data.status === "dipinjam" && (
                <Clock className="w-3.5 h-3.5" />
              )}
              {state.data.status === "dikembalikan" && (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              {state.data.status}
            </span>
          </div>

          {/* Rincian Informasi */}
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <Package className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-xs text-slate-400 block">
                  Alat yang Dipinjam
                </span>
                <span className="font-semibold text-slate-900">
                  {state.data.alat_nama} ({state.data.jumlah} unit)
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-xs text-slate-400 block">Peminjam</span>
                <span className="font-semibold text-slate-900">
                  {state.data.peminjam} ({state.data.kelas})
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-xs text-slate-400 block">
                  Jadwal Peminjaman
                </span>
                <span className="font-medium text-slate-800">
                  {state.data.tgl_pinjam} s/d {state.data.tgl_kembali}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
