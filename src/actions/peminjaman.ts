"use server";

import { supabaseAdmin } from "@/lib/supabase";
import { verifyAdminSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

function getTodayWIB(): Date {
  const now = new Date();
  const wibTime = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return new Date(wibTime.toISOString().split("T")[0]);
}

function isWeekend(dateStr: string): boolean {
  const day = new Date(dateStr).getUTCDay();
  return day === 0 || day === 6;
}

export async function ajukanPeminjaman(prevState: unknown, formData: FormData) {
  const rawAlatId = formData.get("alat_id");
  console.log("--> DEBUG: rawAlatId diterima dari form:", rawAlatId);

  const alat_id = rawAlatId ? Number(rawAlatId) : 0;
  const peminjam = String(formData.get("peminjam") || "").trim();
  const kelas = String(formData.get("kelas") || "").trim();
  const keperluan = String(formData.get("keperluan") || "").trim();
  const jumlah = Number(formData.get("jumlah"));
  const tgl_pinjam = String(formData.get("tgl_pinjam") || "");
  const tgl_kembali = String(formData.get("tgl_kembali") || "");

  const errors: Record<string, string> = {};

  if (peminjam.length < 3 || peminjam.length > 40)
    errors.peminjam = "Nama peminjam harus 3–40 huruf.";
  if (kelas.length < 3 || kelas.length > 20)
    errors.kelas = "Kelas harus 3–20 huruf.";
  if (keperluan.length < 5 || keperluan.length > 120)
    errors.keperluan = "Keperluan harus 5–120 huruf.";
  if (!alat_id || isNaN(alat_id))
    errors.alat_id = "Pilih alat terlebih dahulu dengan benar.";
  if (jumlah < 1 || jumlah > 5)
    errors.jumlah = "Jumlah peminjaman harus antara 1–5 unit.";

  const today = getTodayWIB();
  const dPinjam = new Date(tgl_pinjam);
  const dKembali = new Date(tgl_kembali);
  const maxFuture = new Date(today);
  maxFuture.setUTCDate(today.getUTCDate() + 14);

  if (!tgl_pinjam || isNaN(dPinjam.getTime())) {
    errors.tgl_pinjam = "Tanggal pinjam tidak valid.";
  } else if (dPinjam < today) {
    errors.tgl_pinjam = "Tanggal pinjam tidak boleh tanggal lampau.";
  } else if (dPinjam > maxFuture) {
    errors.tgl_pinjam = "Tanggal pinjam paling jauh 14 hari ke depan.";
  } else if (isWeekend(tgl_pinjam)) {
    errors.tgl_pinjam = "Tanggal pinjam tidak boleh hari Sabtu atau Minggu.";
  }

  if (!tgl_kembali || isNaN(dKembali.getTime())) {
    errors.tgl_kembali = "Tanggal kembali tidak valid.";
  } else if (dKembali < dPinjam) {
    errors.tgl_kembali = "Tanggal kembali tidak boleh sebelum tanggal pinjam.";
  } else if (isWeekend(tgl_kembali)) {
    errors.tgl_kembali = "Tanggal kembali tidak boleh hari Sabtu atau Minggu.";
  } else {
    const diffDays = Math.ceil(
      (dKembali.getTime() - dPinjam.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays > 3) {
      errors.tgl_kembali = "Lama peminjaman maksimal 3 hari.";
    }
  }

  if (Object.keys(errors).length > 0) {
    console.log("--> DEBUG: Gagal validasi form lokal:", errors);
    return {
      success: false,
      errors,
      message: "Periksa kembali isian formulir Anda.",
    };
  }

  // Pengecekan alat ke database dengan penangkapan error detail
  const { data: alat, error: alatError } = await supabaseAdmin
    .from("alat")
    .select("*")
    .eq("id", alat_id)
    .single();

  if (alatError) {
    console.error("--> SUPABASE QUERY ERROR:", alatError);
    return {
      success: false,
      errors: { alat_id: `Database Error: ${alatError.message}` },
    };
  }

  if (!alat || !alat.aktif) {
    console.log(
      "--> DEBUG: Alat tidak ditemukan atau nonaktif di DB untuk ID:",
      alat_id,
    );
    return {
      success: false,
      errors: { alat_id: "Alat tidak ditemukan atau sedang nonaktif." },
    };
  }

  const { data: sedangDipinjam } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("jumlah")
    .eq("alat_id", alat_id)
    .eq("status", "dipinjam");

  const totalDipinjam = (sedangDipinjam || []).reduce(
    (acc, row) => acc + row.jumlah,
    0,
  );
  const stokTersedia = alat.stok - totalDipinjam;

  if (jumlah > stokTersedia) {
    return {
      success: false,
      errors: { jumlah: `Stok tersedia saat ini hanya ${stokTersedia} unit.` },
    };
  }

  const { data: aktifUser } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("id")
    .ilike("peminjam", peminjam)
    .in("status", ["menunggu", "dipinjam"]);

  if ((aktifUser || []).length >= 2) {
    return {
      success: false,
      message: "Anda sudah memiliki 2 permohonan aktif (menunggu/dipinjam).",
    };
  }

  const { data: inserted, error: insertError } = await supabaseAdmin
    .from("peminjaman_alat")
    .insert({
      alat_id,
      peminjam,
      kelas,
      keperluan,
      jumlah,
      tgl_pinjam,
      tgl_kembali,
      status: "menunggu",
    })
    .select("id")
    .single();

  if (insertError) {
    console.error("--> SUPABASE INSERT ERROR:", insertError);
    return {
      success: false,
      message: `Gagal menyimpan permohonan: ${insertError.message}`,
    };
  }

  revalidatePath("/");
  revalidatePath("/alat");
  revalidatePath("/admin");

  return {
    success: true,
    nomorPeminjaman: inserted.id,
    message: `Permohonan berhasil! Nomor Peminjaman: #${inserted.id}`,
  };
}

export async function cekStatusPeminjaman(nomor: number, nama: string) {
  const { data } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("*, alat(nama, kategori)")
    .eq("id", nomor)
    .ilike("peminjam", nama.trim())
    .single();

  if (!data) {
    return {
      found: false,
      message: "Data tidak ditemukan. Periksa kembali nomor dan nama.",
    };
  }

  const today = getTodayWIB().toISOString().split("T")[0];
  const isTerlambat = data.status === "dipinjam" && data.tgl_kembali < today;

  return { found: true, data, isTerlambat };
}

export async function aksiAdminPeminjaman(
  id: number,
  aksi: "serahkan" | "tolak" | "kembalikan",
  extra?: string,
) {
  if (!(await verifyAdminSession())) {
    return { success: false, message: "Akses ditolak." };
  }

  const { data: pinjam } = await supabaseAdmin
    .from("peminjaman_alat")
    .select("*, alat(*)")
    .eq("id", id)
    .single();

  if (!pinjam) {
    return { success: false, message: "Data tidak ditemukan." };
  }

  if (aksi === "serahkan") {
    await supabaseAdmin
      .from("peminjaman_alat")
      .update({ status: "dipinjam" })
      .eq("id", id);
  } else if (aksi === "tolak") {
    const alasan = (extra || "").trim();
    if (alasan.length < 5) {
      return { success: false, message: "Alasan penolakan minimal 5 huruf." };
    }
    await supabaseAdmin
      .from("peminjaman_alat")
      .update({ status: "ditolak", alasan_tolak: alasan })
      .eq("id", id);
  } else if (aksi === "kembalikan") {
    const kondisi = extra || "baik";
    const todayWIB = getTodayWIB().toISOString().split("T")[0];
    await supabaseAdmin
      .from("peminjaman_alat")
      .update({
        status: "dikembalikan",
        kondisi_kembali: kondisi,
        tgl_dikembalikan: todayWIB,
      })
      .eq("id", id);
  }

  revalidatePath("/");
  revalidatePath("/alat");
  revalidatePath("/admin");

  return { success: true, message: "Status berhasil diperbarui." };
}