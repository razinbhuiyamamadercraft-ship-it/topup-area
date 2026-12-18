import { createSeed } from '../data/seed';
import type { Database } from '../types';

// ডেমো ডেটা এই ডিভাইসের LocalStorage-এ থাকে। ভবিষ্যতে এখানে Supabase বসবে।
const KEY = 'topup-area-db-v1';
const listeners = new Set<() => void>();
let cache: Database | null = null;

function read(): Database {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw) as Database;
      if (data.version === 1) return data;
    }
  } catch {
    // নষ্ট বা অনুপলব্ধ storage হলে নতুন ডেটা দিয়ে শুরু
  }
  return cache ?? createSeed();
}

export function getDb(): Database {
  cache ??= read();
  return cache;
}

/** সর্বশেষ ডেটার কপিতে পরিবর্তন করে সেভ করে। fn error দিলে কিছুই সেভ হয় না। */
export function mutate<T>(fn: (db: Database) => T): T {
  const draft = structuredClone(read());
  const result = fn(draft);
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    throw new Error('ডেটা সেভ করা যায়নি। Storage পূর্ণ বা বন্ধ আছে।');
  }
  cache = draft;
  listeners.forEach((l) => l());
  return result;
}

export function reload(): void {
  cache = read();
  listeners.forEach((l) => l());
}

export function resetDb(): void {
  localStorage.removeItem(KEY);
  cache = createSeed();
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) reload();
  });
}
