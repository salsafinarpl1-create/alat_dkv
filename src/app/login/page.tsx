'use client';

import { useActionState } from 'react';
import { loginAdmin } from '@/actions/admin-alat';

type ActionState = {
  success?: boolean;
  error?: string;
  message?: string;
} | null;

export default function LoginPage() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    loginAdmin,
    null
  );

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6 mt-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Login Admin Lab</h1>
        <p className="text-sm text-slate-500 mt-1">Masukkan kata sandi admin untuk mengakses dasbor.</p>
      </div>

      {state?.error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-lg text-sm">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Kata Sandi Admin</label>
          <input
            type="password"
            name="password"
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="w-full bg-slate-900 text-white font-semibold py-2.5 rounded-lg hover:bg-slate-800 transition shadow disabled:opacity-50"
        >
          {pending ? 'Memeriksa...' : 'Masuk Dasbor'}
        </button>
      </form>
    </div>
  );
}
