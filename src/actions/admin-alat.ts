"use server";

import { supabaseAdmin } from "@/lib/supabase";
import {
  setAdminSession,
  clearAdminSession,
  verifyAdminSession,
} from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Aksi Login Admin
export async function loginAdmin(prevState: unknown, formData: FormData) {
  const password = String(formData.get("password") || "").trim();
  const adminPass = (process.env.ADMIN_SECRET_KEY || "adminlabdkv").trim();

  if (password === adminPass) {
    await setAdminSession();
    redirect("/admin");
  }

  return { success: false, error: "Kata sandi admin salah." };
}

// Aksi Logout Admin
export async function logoutAdmin() {
  await clearAdminSession();
  revalidatePath("/admin");
  return { success: true };
}

// 1. Tambah Alat Baru
export async function tambahAlat(prevState: unknown, formData: FormData) {
  if (!(await verifyAdminSession())) {
    return { success: false, error: "Akses ditolak." };
  }

  const nama = String(formData.get("nama") || "").trim();
  const kategori = String(formData.get("kategori") || "").trim();
  const stok = Number(formData.get("stok") || 0);

  if (!nama || !kategori || stok <= 0) {
    return {
      success: false,
      error: "Mohon isi nama, kategori, dan stok dengan benar.",
    };
  }

  const { error } = await supabaseAdmin.from("alat").insert({
    nama,
    kategori,
    stok,
    aktif: true,
  });

  if (error)
    return { success: false, error: "Gagal menambahkan alat ke database." };

  revalidatePath("/admin/alat");
  revalidatePath("/alat");
  return { success: true, message: "Alat berhasil ditambahkan." };
}

// 2. Ubah Stok Alat
export async function ubahStokAlat(id: number, stokBaru: number) {
  if (!(await verifyAdminSession())) {
    return { success: false, error: "Akses ditolak." };
  }

  if (stokBaru < 0)
    return { success: false, error: "Stok tidak boleh kurang dari 0." };

  const { error } = await supabaseAdmin
    .from("alat")
    .update({ stok: stokBaru })
    .eq("id", id);

  if (error) return { success: false, error: "Gagal memperbarui stok." };

  revalidatePath("/admin/alat");
  revalidatePath("/alat");
  return { success: true, message: "Stok berhasil diperbarui." };
}

// 3. Toggle Status Aktif / Nonaktif Alat
export async function toggleAktifAlat(id: number, statusAktif: boolean) {
  if (!(await verifyAdminSession())) {
    return { success: false, error: "Akses ditolak." };
  }

  const { error } = await supabaseAdmin
    .from("alat")
    .update({ aktif: statusAktif })
    .eq("id", id);

  if (error)
    return { success: false, error: "Gagal mengubah status aktif alat." };

  revalidatePath("/admin/alat");
  revalidatePath("/alat");
  return { success: true, message: "Status alat berhasil diubah." };
}

// 4. Hapus Alat
export async function hapusAlat(id: number) {
  if (!(await verifyAdminSession())) {
    return { success: false, error: "Akses ditolak." };
  }

  const { error } = await supabaseAdmin.from("alat").delete().eq("id", id);

  if (error) return { success: false, error: "Gagal menghapus alat." };

  revalidatePath("/admin/alat");
  revalidatePath("/alat");
  return { success: true, message: "Alat berhasil dihapus." };
}