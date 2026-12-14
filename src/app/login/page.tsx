'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!supabase) { setError('Supabase ist noch nicht konfiguriert.'); return; }
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) { setError(authError.message); return; }
    router.replace('/');
    router.refresh();
  }

  return <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5 py-10">
    <header className="wood-panel rounded-xl px-5 py-6 text-center">
      <p className="mb-1 text-[10px] uppercase tracking-[.34em] text-[#d5b875]">Verwaltung</p>
      <h1 className="saloon-title text-2xl text-[#f4e8d1]">Jürgens Musik-Saloon</h1>
      <p className="mt-1 text-sm tracking-wider text-[#d8b777]">Admin-Anmeldung</p>
    </header>
    <form onSubmit={submit} className="paper-card mt-5 space-y-4 rounded-xl p-5 sm:p-7">
      <label className="block text-sm font-bold">E-Mail<input required type="email" autoComplete="username" className="mt-1 w-full rounded-lg border border-[#98703b] bg-[#fff9ed] px-3 py-3 font-normal text-[#2b1a10]" value={email} onChange={e=>setEmail(e.target.value)} /></label>
      <label className="block text-sm font-bold">Passwort<input required type="password" autoComplete="current-password" className="mt-1 w-full rounded-lg border border-[#98703b] bg-[#fff9ed] px-3 py-3 font-normal text-[#2b1a10]" value={password} onChange={e=>setPassword(e.target.value)} /></label>
      {error&&<p role="alert" className="rounded-lg border border-[#8b261d] bg-[#8b261d12] p-3 text-sm text-[#8b261d]">{error}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-[#2b1a10] px-4 py-3 font-bold text-[#f4e8d1] disabled:opacity-60">{busy?'Anmeldung läuft …':'Anmelden'}</button>
    </form>
    <Link href="/" className="mt-5 text-center text-sm text-[#d6bb84] underline underline-offset-4">Zurück zum öffentlichen Katalog</Link>
  </main>;
}
