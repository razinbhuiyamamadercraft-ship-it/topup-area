import type { User } from '../types';
import { isEmail, uid } from '../utils';
import { getDb, mutate } from './store';

export interface AuthService {
  register(name: string, email: string, password: string): Promise<User>;
  login(email: string, password: string): Promise<User>;
  loginDemo(): User;
  loginWithGoogle(): Promise<User>;
  logout(): void;
}

const toHex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');

// পাসওয়ার্ড কখনো plaintext রাখা হয় না (PBKDF2 + salt)। Production-এ server-side auth লাগবে।
async function hashPassword(password: string, salt: string): Promise<string> {
  if (!globalThis.crypto?.subtle) throw new Error('এই ব্রাউজারে নিরাপদ হ্যাশিং নেই (https দরকার)। ডেমো লগইন ব্যবহার করুন।');
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 120_000 }, key, 256);
  return toHex(bits);
}

export const authService: AuthService = {
  async register(name, email, password) {
    const mail = email.trim().toLowerCase();
    if (name.trim().length < 2) throw new Error('আপনার নাম লিখুন।');
    if (!isEmail(mail)) throw new Error('সঠিক ইমেইল লিখুন।');
    if (password.length < 6) throw new Error('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
    const salt = uid('SALT');
    const passwordHash = await hashPassword(password, salt);
    return mutate((db) => {
      if (db.users.some((u) => u.email === mail)) throw new Error('এই ইমেইলে অ্যাকাউন্ট আগে থেকেই আছে।');
      const user: User = { id: uid('USR'), name: name.trim(), email: mail, provider: 'password', salt, passwordHash, createdAt: new Date().toISOString() };
      db.users.push(user);
      db.sessionUserId = user.id;
      return user;
    });
  },
  async login(email, password) {
    const mail = email.trim().toLowerCase();
    const found = getDb().users.find((u) => u.email === mail && u.provider === 'password');
    if (!found?.salt || (await hashPassword(password, found.salt)) !== found.passwordHash) {
      throw new Error('ইমেইল বা পাসওয়ার্ড ভুল।');
    }
    mutate((db) => { db.sessionUserId = found.id; });
    return found;
  },
  loginDemo() {
    return mutate((db) => {
      let user = db.users.find((u) => u.provider === 'demo');
      if (!user) {
        user = { id: uid('USR'), name: 'Demo User', email: 'demo@example.com', provider: 'demo', createdAt: new Date().toISOString() };
        db.users.push(user);
      }
      db.sessionUserId = user.id;
      return user;
    });
  },
  async loginWithGoogle() {
    // নকল Google লগইন করা হয়নি। docs/FUTURE_INTEGRATION.md দেখুন।
    throw new Error('Google Login এখনো কনফিগার করা হয়নি (OAuth credentials দরকার)। ইমেইল বা ডেমো লগইন ব্যবহার করুন।');
  },
  logout() {
    mutate((db) => { db.sessionUserId = null; });
  },
};
