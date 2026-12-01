import { verifyAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { aksiAdminPeminjaman } from "@/actions/peminjaman";
import Link from "next/link";
import {
  Package,
  LogOut,
  CheckCircle2,
  Clock,
  XCircle,
  RotateCcw,
  Filter,
} from "lucide-react";

// Izinkan blocking route untuk autentikasi berbasis cookies/runtime
export const instant = false;

interface PageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function AdminDashboardPage({ searchParams }: PageProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) redirect("/admin/login");

  const resolvedSearchParams = await searchParams;
  const currentFilter = resolvedSearchParams?.status || "semua";

  // Ambil data peminjaman beserta relasi alat
  let query = supabaseAdmin
    .from("peminjaman_alat")
    .select("*, alat:alat_id(nama)")
    .order("id", { ascending: false });

  // Terapkan filter berdasarkan status jika dipilih
  if (currentFilter !== "semua") {
    if (currentFilter === "disetujui") {
      query = query.eq("status", "dipinjam");
    } else {
      query = query.eq("status", currentFilter);
    }
  }

  const { data: peminjamanList, error } = await query;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16 px-4 sm:px-6">
      {/* Header Dasbor */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Dashboard Kelola Peminjaman
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Persetujuan, penyerahan, dan pengembalian peralatan laboratorium
            DKV.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/alat"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold transition"
          >
            <Package className="w-4 h-4" /> Kelola Inventaris Alat
          </Link>

          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold transition"
            >
              <LogOut className="w-4 h-4" /> Keluar
            </button>
          </form>
        </div>
      </div>

      {/* Filter Status Peminjaman */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-sm border border-slate-200/80 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 px-2">
          <Filter className="w-4 h-4" /> Filter Status:
        </div>
        {[
          { label: "Semua", value: "semua" },
          { label: "Menunggu", value: "menunggu" },
          { label: "Disetujui / Dipinjam", value: "disetujui" },
          { label: "Dikembalikan", value: "dikembalikan" },
          { label: "Ditolak", value: "ditolak" },
        ].map((tab) => {
          const isActive = currentFilter === tab.value;
          return (
            <Link
              key={tab.value}
              href={`/admin?status=${tab.value}`}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Tabel Data Peminjaman */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900 text-lg">
            Daftar Permohonan ({peminjamanList?.length || 0})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="py-4 px-6 font-bold">ID</th>
                <th className="py-4 px-6 font-bold">Peminjam</th>
                <th className="py-4 px-6 font-bold">Alat & Jumlah</th>
                <th className="py-4 px-6 font-bold">Tanggal</th>
                <th className="py-4 px-6 font-bold">Status</th>
                <th className="py-4 px-6 font-bold text-center">
                  Aksi & Keputusan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {error && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-8 text-rose-600 font-medium"
                  >
                    Gagal memuat data peminjaman dari database.
                  </td>
                </tr>
              )}
              {(!peminjamanList || peminjamanList.length === 0) && !error && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400">
                    Tidak ada data permohonan peminjaman untuk filter ini.
                  </td>
                </tr>
              )}
              {peminjamanList?.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50/60 transition-colors"
                >
                  <td className="py-5 px-6 font-bold text-slate-400">
                    #{item.id}
                  </td>
                  <td className="py-5 px-6">
                    <div className="font-bold text-slate-900">
                      {item.peminjam}
                    </div>
                    <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded-md inline-block mt-1">
                      {item.kelas}
                    </span>
                  </td>
                  <td className="py-5 px-6">
                    <div className="font-semibold text-slate-800">
                      {item.alat?.nama || "Alat tidak ditemukan"}
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      {item.jumlah} unit
                    </span>
                  </td>
                  <td className="py-5 px-6 text-slate-600 text-xs font-medium">
                    {item.tgl_pinjam} s/d {item.tgl_kembali}
                  </td>
                  <td className="py-5 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        item.status === "menunggu"
                          ? "bg-amber-100 text-amber-800"
                          : item.status === "dipinjam"
                            ? "bg-blue-100 text-blue-800"
                            : item.status === "dikembalikan"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {item.status === "menunggu" && (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {item.status === "dipinjam" && (
                        <RotateCcw className="w-3.5 h-3.5" />
                      )}
                      {item.status === "dikembalikan" && (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      {item.status === "ditolak" && (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {item.status}
                    </span>
                  </td>
                  <td className="py-5 px-6">
                    <div className="flex items-center justify-center gap-2">
                      {/* Status MENUNGGU: Tombol Serahkan & Tolak */}
                      {item.status === "menunggu" && (
                        <div className="flex items-center gap-2">
                          <form
                            action={async () => {
                              "use server";
                              await aksiAdminPeminjaman(item.id, "serahkan");
                            }}
                          >
                            <button
                              type="submit"
                              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition"
                            >
                              Serahkan
                            </button>
                          </form>

                          <form
                            action={async (formData) => {
                              "use server";
                              const alasan = String(
                                formData.get("alasan") || "",
                              );
                              await aksiAdminPeminjaman(
                                item.id,
                                "tolak",
                                alasan,
                              );
                            }}
                            className="flex items-center gap-1.5"
                          >
                            <input
                              type="text"
                              name="alasan"
                              required
                              placeholder="Alasan tolak..."
                              className="px-3 py-1.5 border border-slate-300 rounded-xl text-xs outline-none focus:ring-2 focus:ring-rose-500 w-32 bg-slate-50"
                            />
                            <button
                              type="submit"
                              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs shadow-sm transition"
                            >
                              Tolak
                            </button>
                          </form>
                        </div>
                      )}

                      {/* Status DIPINJAM: Tombol Pengembalian */}
                      {item.status === "dipinjam" && (
                        <form
                          action={async (formData) => {
                            "use server";
                            const kondisi = String(
                              formData.get("kondisi") || "baik",
                            );
                            await aksiAdminPeminjaman(
                              item.id,
                              "kembalikan",
                              kondisi,
                            );
                          }}
                          className="flex items-center gap-2"
                        >
                          <select
                            name="kondisi"
                            className="px-3 py-1.5 border border-slate-300 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-medium"
                          >
                            <option value="baik">Baik</option>
                            <option value="rusak ringan">Rusak Ringan</option>
                            <option value="rusak berat">Rusak Berat</option>
                          </select>
                          <button
                            type="submit"
                            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition whitespace-nowrap"
                          >
                            Terima Kembali
                          </button>
                        </form>
                      )}

                      {/* Status SELESAI / DITOLAK */}
                      {(item.status === "dikembalikan" ||
                        item.status === "ditolak") && (
                        <span className="text-xs text-slate-400 font-medium italic">
                          Selesai
                        </span>
                      )}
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
