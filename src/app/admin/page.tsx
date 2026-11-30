import { verifyAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase";
import { logoutAdmin } from "@/actions/admin-alat";
import { aksiAdminPeminjaman } from "@/actions/peminjaman";
import Link from "next/link";

export const instant = false;

export default async function AdminPage() {
  const isAdmin = await verifyAdminSession();
  if (!isAdmin) redirect("/login");

  const { data: list } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("*, alat(nama)")
    .order("dibuat", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dasbor Kelola Peminjaman
          </h1>
          <p className="text-sm text-slate-500">
            Persetujuan, penyerahan, dan pengembalian alat DKV.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/alat"
            className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Kelola Inventaris Alat
          </Link>
          <form
            action={async () => {
              "use server";
              await logoutAdmin();
            }}
          >
            <button
              type="submit"
              className="bg-rose-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-rose-700 transition"
            >
              Keluar
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 uppercase text-xs">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Peminjam</th>
              <th className="p-4">Alat & Jumlah</th>
              <th className="p-4">Tanggal</th>
              <th className="p-4">Status</th>
              <th className="p-4">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(list || []).map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="p-4 font-bold">#{row.id}</td>
                <td className="p-4">
                  <div className="font-semibold text-slate-900">
                    {row.peminjam}
                  </div>
                  <div className="text-xs text-slate-500">{row.kelas}</div>
                </td>
                <td className="p-4">
                  <div className="font-medium text-slate-800">
                    {row.alat?.nama}
                  </div>
                  <div className="text-xs text-slate-500">
                    {row.jumlah} unit
                  </div>
                </td>
                <td className="p-4 text-xs text-slate-600">
                  {row.tgl_pinjam} s.d. {row.tgl_kembali}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                      row.status === "dipinjam"
                        ? "bg-blue-100 text-blue-800"
                        : row.status === "dikembalikan"
                          ? "bg-emerald-100 text-emerald-800"
                          : row.status === "ditolak"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="p-4 space-y-2">
                  {row.status === "menunggu" && (
                    <div className="flex gap-2">
                      <form
                        action={async () => {
                          "use server";
                          await aksiAdminPeminjaman(row.id, "serahkan");
                        }}
                      >
                        <button className="bg-emerald-600 text-white text-xs px-3 py-1.5 rounded font-medium hover:bg-emerald-700">
                          Serahkan
                        </button>
                      </form>
                      <form
                        action={async (formData) => {
                          "use server";
                          const alasan = formData.get("alasan") as string;
                          await aksiAdminPeminjaman(row.id, "tolak", alasan);
                        }}
                        className="flex gap-1"
                      >
                        <input
                          type="text"
                          name="alasan"
                          placeholder="Alasan min. 5 huruf"
                          required
                          className="border text-xs px-2 py-1 rounded w-32"
                        />
                        <button className="bg-rose-600 text-white text-xs px-3 py-1.5 rounded font-medium">
                          Tolak
                        </button>
                      </form>
                    </div>
                  )}
                  {row.status === "dipinjam" && (
                    <form
                      action={async (formData) => {
                        "use server";
                        const kondisi = formData.get("kondisi") as string;
                        await aksiAdminPeminjaman(
                          row.id,
                          "kembalikan",
                          kondisi,
                        );
                      }}
                      className="flex gap-2 items-center"
                    >
                      <select
                        name="kondisi"
                        className="border text-xs px-2 py-1 rounded"
                      >
                        <option value="baik">Baik</option>
                        <option value="rusak ringan">Rusak Ringan</option>
                        <option value="rusak berat">Rusak Berat</option>
                      </select>
                      <button className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded font-medium">
                        Terima Kembali
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}