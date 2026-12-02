import Link from "next/link";
import { supabasePublic, supabaseAdmin } from "@/lib/supabase";
import { notFound } from "next/navigation";
import { connection } from "next/server";

export const instant = false;

export default async function DetailAlatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Beritahu Next.js bahwa halaman ini bersifat dinamis pada runtime
  await connection();

  const resolvedParams = await params;
  const alatId = Number(resolvedParams.id);
  if (isNaN(alatId)) notFound();

  const { data: alat } = await supabasePublic
    .from("alat")
    .select("*")
    .eq("id", alatId)
    .single();
  if (!alat) notFound();

  const { data: sedangDipinjam } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("jumlah")
    .eq("alat_id", alatId)
    .eq("status", "dipinjam");

  const totalDipinjam = (sedangDipinjam || []).reduce(
    (acc: number, r: { jumlah: number }) => acc + r.jumlah,
    0,
  );
  const stokTersedia = Math.max(0, alat.stok - totalDipinjam);

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
      <span className="text-xs font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full uppercase tracking-wider">
        {alat.kategori}
      </span>
      <h1 className="text-3xl font-bold text-slate-900">{alat.nama}</h1>
      <p className="text-slate-600">
        {alat.keterangan || "Tidak ada keterangan."}
      </p>

      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center">
        <div>
          <span className="text-sm text-slate-500 block">
            Total Stok Laboratorium
          </span>
          <span className="font-bold text-lg text-slate-800">
            {alat.stok} unit
          </span>
        </div>
        <div>
          <span className="text-sm text-slate-500 block">
            Stok Siap Dipinjam
          </span>
          <span className="font-bold text-lg text-blue-600">
            {stokTersedia} unit
          </span>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Link
          href="/alat"
          className="px-6 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
        >
          Kembali
        </Link>
        <Link
          href={`/ajukan?alat=${alat.id}`}
          className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow"
        >
          Ajukan Peminjaman
        </Link>
      </div>
    </div>
  );
}
