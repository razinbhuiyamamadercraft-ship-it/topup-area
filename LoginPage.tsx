import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { LogoMark } from '../components/Logo';
import { useUser } from '../hooks/useDb';
import { authService } from '../services/AuthService';

export function LoginPage() {
  const user = useUser();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const [register, setRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from} replace />;

  async function run(action: () => Promise<unknown>) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    run(() => (register ? authService.register(name, email, password) : authService.login(email, password)));
  }

  return (
    <div className="card mx-auto mt-4 max-w-sm p-4">
      <div className="mb-3 flex flex-col items-center gap-2"><LogoMark size={52} /><h1 className="text-xl font-bold">{register ? 'অ্যাকাউন্ট খুলুন' : 'লগইন'}</h1></div>
      <form onSubmit={submit} className="space-y-3" noValidate>
        {register && <input className="input" placeholder="আপনার নাম" aria-label="নাম" value={name} onChange={(e) => setName(e.target.value)} />}
        <input className="input" type="email" placeholder="ইমেইল" aria-label="ইমেইল" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৬)" aria-label="পাসওয়ার্ড" autoComplete={register ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="err" role="alert">{error}</p>}
        <button className="btn-primary w-full" disabled={busy}>{register ? 'Register' : 'Login'}</button>
      </form>
      <button className="mt-3 w-full cursor-pointer text-sm font-semibold text-brand-dark underline" onClick={() => { setRegister(!register); setError(''); }}>
        {register ? 'আগে থেকে অ্যাকাউন্ট আছে? লগইন' : 'নতুন? রেজিস্টার করুন'}
      </button>
      <hr className="my-3 border-line" />
      <button className="btn-outline w-full" disabled={busy} onClick={() => run(() => authService.loginWithGoogle())}>Google দিয়ে লগইন (কনফিগার করা নেই)</button>
      <button className="btn-outline mt-2 w-full border-brand text-brand-dark" disabled={busy} onClick={() => run(async () => authService.loginDemo())}>ডেমো লগইন (এক ট্যাপে)</button>
      <p className="mt-2 text-xs text-muted">ডেমো অ্যাকাউন্ট শুধু এই ডিভাইসে থাকে। অন্য কোথাও ব্যবহার করা পাসওয়ার্ড দেবেন না।</p>
    </div>
  );
}
