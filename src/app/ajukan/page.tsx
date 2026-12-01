"use client";

import { useActionState, useEffect, useState } from "react";
import { ajukanPeminjaman } from "@/actions/peminjaman";
import { supabasePublic } from "@/lib/supabase";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface AlatItem {
  id: number | string;
  nama: string;
  stok: number;
}

interface FormState {
  success?: boolean;
  message?: string;
  nomorPeminjaman?: number;
  errors?: {
    alat_id?: string;
    peminjam?: string;
    kelas?: string;
    keperluan?: string;
    jumlah?: string;
    tgl_pinjam?: string;
    tgl_kembali?: string;
  };
}

export default function AjukanPage({
  searchParams,
}: {
  searchParams: Promise<{ alat?: string }>;
}) {
  const [selectedAlat, setSelectedAlat] = useState<string>("");
  const [alatList, setAlatList] = useState<AlatItem[]>([]);
  const [loadingAlat, setLoadingAlat] = useState<boolean>(true);

  const [state, formAction, pending] = useActionState<FormState, FormData>(
    ajukanPeminjaman,
    {},
  );

  // Ambil parameter URL (?alat=...)
  useEffect(() => {
    searchParams.then((params) => {
      if (params?.alat) {
        setSelectedAlat(params.alat);
      }
    });
  }, [searchParams]);

  // Ambil daftar alat aktif dari Supabase menggunakan client publik
  useEffect(() => {
    supabasePublic
      .from("alat")
      .select("id, nama, stok")
      .eq("aktif", true)
      .order("nama", { ascending: true })
      .then(({ data, error }) => {
        if (error) {
          console.error("Gagal memuat alat:", error.message);
        }
        if (data) {
          setAlatList(data);
        }
        setLoadingAlat(false);
      });
  }, []);

  return (
    <div className="max-w-xl mx-auto space-y-6 pb-12 px-4 sm:px-0">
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

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/80 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Formulir Peminjaman Alat
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Isi data diri dan detail keperluan peminjaman dengan benar.
          </p>
        </div>

        {state?.success && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-sm font-medium">
            {state.message}
          </div>
        )}

        {state?.message && !state?.success && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl text-sm font-medium">
            {state.message}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Pilih Alat
            </label>
            <select
              name="alat_id"
              value={selectedAlat}
              onChange={(e) => setSelectedAlat(e.target.value)}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
            >
              <option value="">
                {loadingAlat
                  ? "Memuat daftar alat..."
                  : "-- Pilih Alat Laboratorium --"}
              </option>
              {alatList.map((a) => (
                <option key={a.id} value={String(a.id)}>
                  {a.nama} (Stok: {a.stok})
                </option>
              ))}
            </select>
            {state?.errors?.alat_id && (
              <p className="text-xs text-rose-600 mt-1">{state.errors.alat_id}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nama Peminjam
              </label>
              <input
                type="text"
                name="peminjam"
                required
                placeholder="Contoh: Budi Santoso"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
              {state?.errors?.peminjam && (
                <p className="text-xs text-rose-600 mt-1">
                  {state.errors.peminjam}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Kelas
              </label>
              <input
                type="text"
                name="kelas"
                required
                placeholder="Contoh: XI DKV 1"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
              {state?.errors?.kelas && (
                <p className="text-xs text-rose-600 mt-1">{state.errors.kelas}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Keperluan
            </label>
            <textarea
              name="keperluan"
              required
              rows={3}
              placeholder="Contoh: Praktik Fotografi Studio Iklan (min. 5 karakter)"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            ></textarea>
            {state?.errors?.keperluan && (
              <p className="text-xs text-rose-600 mt-1">
                {state.errors.keperluan}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Jumlah (1-5)
              </label>
              <input
                type="number"
                name="jumlah"
                min={1}
                max={5}
                defaultValue={1}
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
              {state?.errors?.jumlah && (
                <p className="text-xs text-rose-600 mt-1">
                  {state.errors.jumlah}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Tanggal Pinjam
              </label>
              <input
                type="date"
                name="tgl_pinjam"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
              {state?.errors?.tgl_pinjam && (
                <p className="text-xs text-rose-600 mt-1">
                  {state.errors.tgl_pinjam}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Tanggal Kembali
              </label>
              <input
                type="date"
                name="tgl_kembali"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
              {state?.errors?.tgl_kembali && (
                <p className="text-xs text-rose-600 mt-1">
                  {state.errors.tgl_kembali}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition shadow disabled:opacity-50"
          >
            {pending ? "Memproses..." : "Ajukan Permohonan Peminjaman"}
          </button>
        </form>
      </div>
    </div>
  );
}