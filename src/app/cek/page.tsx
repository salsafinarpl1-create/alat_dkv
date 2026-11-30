"use client";

import { useState } from "react";
import { cekStatusPeminjaman } from "@/actions/peminjaman";

type StatusResult = Awaited<ReturnType<typeof cekStatusPeminjaman>> | null;

export default function CekStatusPage() {
  const [nomor, setNomor] = useState("");
  const [nama, setNama] = useState("");
  const [result, setResult] = useState<StatusResult>(null);
  const [loading, setLoading] = useState(false);

  async function handleCek(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await cekStatusPeminjaman(Number(nomor), nama);
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Cek Status Peminjaman
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Masukkan Nomor Peminjaman dan Nama Peminjam yang cocok.
          </p>
        </div>

        <form onSubmit={handleCek} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nomor Peminjaman
            </label>
            <input
              type="number"
              value={nomor}
              onChange={(e) => setNomor(e.target.value)}
              required
              placeholder="Contoh: 1"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nama Peminjam
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
              placeholder="Contoh: Budi Santoso"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-lg hover:bg-blue-700 transition shadow disabled:opacity-50"
          >
            {loading ? "Mencari..." : "Cek Status"}
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          {!result.found ? (
            <p className="text-rose-600 text-sm font-medium text-center">
              {result.message}
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b pb-3">
                <span className="text-sm text-slate-500">
                  Status Peminjaman
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    result.isTerlambat
                      ? "bg-rose-100 text-rose-800"
                      : result.data.status === "pinjam"
                        ? "bg-blue-100 text-blue-800"
                        : result.data.status === "dikembalikan"
                          ? "bg-emerald-100 text-emerald-800"
                          : result.data.status === "ditolak"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {result.isTerlambat ? "Terlambat" : result.data.status}
                </span>
              </div>
              <div className="text-sm space-y-1.5">
                <p>
                  <b>Alat:</b> {result.data.alat?.nama}
                </p>
                <p>
                  <b>Peminjam:</b> {result.data.peminjam} ({result.data.kelas})
                </p>
                <p>
                  <b>Jumlah:</b> {result.data.jumlah} unit
                </p>
                <p>
                  <b>Tanggal Pinjam:</b> {result.data.tgl_pinjam}
                </p>
                <p>
                  <b>Tanggal Kembali:</b> {result.data.tgl_kembali}
                </p>
                {result.data.alasan_tolak && (
                  <p className="text-rose-600">
                    <b>Alasan Ditolak:</b> {result.data.alasan_tolak}
                  </p>
                )}
                {result.data.kondisi_kembali && (
                  <p className="text-emerald-700">
                    <b>Kondisi Kembali:</b> {result.data.kondisi_kembali}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}