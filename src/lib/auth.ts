import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "alat_dkv_admin_session";

// Fungsi untuk memeriksa apakah sesi admin sedang aktif
export async function verifyAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME);
  return session?.value === "authenticated";
}

// Fungsi untuk membuat sesi login admin
export async function setAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24, // Berlaku selama 24 jam
    path: "/",
  });
}

// Fungsi untuk menghapus sesi login admin (Logout)
export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
