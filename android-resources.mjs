// `npm run android:add` এটি নিজে চালায়: আইকন ও স্প্ল্যাশ Android প্রজেক্টে কপি করে।
import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('resources/android');
const dest = path.resolve('android/app/src/main/res');
if (!fs.existsSync(dest)) { console.error('android ফোল্ডার পাওয়া যায়নি'); process.exit(1); }
for (const dir of fs.readdirSync(src)) {
  fs.mkdirSync(path.join(dest, dir), { recursive: true });
  for (const f of fs.readdirSync(path.join(src, dir))) fs.copyFileSync(path.join(src, dir, f), path.join(dest, dir, f));
}
// Adaptive icon থাকলে পুরোনো রঙিন ব্যাকগ্রাউন্ড/ফোরগ্রাউন্ড বাদ দিয়ে সাধারণ আইকন ব্যবহার
fs.rmSync(path.join(dest, 'mipmap-anydpi-v26'), { recursive: true, force: true });
console.log('✓ আইকন ও স্প্ল্যাশ কপি হয়েছে');
