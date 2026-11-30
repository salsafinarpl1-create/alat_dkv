import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseSecretKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Supabase URL dan Anon Key wajib diisi di environment variables.",
  );
}

// Klien publik untuk akses umum / client component
export const supabasePublic = createClient(supabaseUrl, supabaseAnonKey);

// Klien admin untuk akses server-side yang aman
export const supabaseAdmin = createClient(
  supabaseUrl,
  supabaseSecretKey || supabaseAnonKey,
  {
    auth: { persistSession: false },
  },
);
