# TopUp ARea — ডেমো গেম টপ-আপ প্ল্যাটফর্ম

React + TypeScript + Vite + Tailwind + Capacitor। এটি **সম্পূর্ণ ডেমো**: আসল টাকা নেওয়া হয় না, আসল ডায়মন্ড পাঠানো হয় না। সব দাম নমুনা (SAMPLE), অফিসিয়াল দাম নয়।

## ১. StackBlitz-এ চালানো
1. ZIP আনজিপ করুন।
2. https://stackblitz.com → **Create → Vite → React TypeScript** দিয়ে নতুন প্রজেক্ট খুলুন।
3. আনজিপ করা ফোল্ডারের সব ফাইল (লুকানো `.github` সহ) StackBlitz-এ drag & drop করে পুরোনো ফাইল replace করুন; ফোল্ডার কাঠামো ঠিক রাখুন।
4. টার্মিনালে: `npm install` তারপর `npm run dev`।
5. ডানের প্রিভিউতে অ্যাপ খুলবে।

## ২. কম্পিউটারে চালানো
Node.js 20+ লাগবে। প্রজেক্ট ফোল্ডারে:
```
npm install
npm run dev        # চালু করুন
npm run typecheck  # টাইপ পরীক্ষা
npm run build      # dist ফোল্ডার তৈরি
```

## ৩. ডেমো পেমেন্ট টেস্ট
1. হোম → **Free Fire** → একটি ডায়মন্ড প্যাকেজ বাছুন।
2. Player ID (৬-১৪ সংখ্যা) ও মোবাইল (01XXXXXXXXX) দিন। পাসওয়ার্ড/OTP কখনো চাওয়া হয় না।
3. **Instant Pay → bKash Demo** বেছে **Buy Now** চাপুন। লগইন না থাকলে **"ডেমো লগইন"** চাপুন — আপনার বাছাই করা তথ্য ফিরে আসবে।
4. **Confirm Order** → ডেমো রেফারেন্স লিখুন (যেমন `DEMO12345`) → **Simulate Successful Payment** (বা Failed)।
5. **My Orders**-এ অর্ডার দেখুন; রিফ্রেশ করলেও থাকবে।
6. কুপন: `WELCOME10` (১০%), `DEMO20` (৳300+ এ ৳20 ছাড়)।
7. ওয়ালেট: **Add Money** থেকে ডেমো ব্যালেন্স যোগ করে **Wallet Pay** দিয়ে কিনুন।

## ৪. অ্যাডমিন ড্যাশবোর্ড
ঠিকানার শেষে `/admin` লিখুন (যেমন `http://localhost:5173/admin`) অথবা **My Account → Admin Dashboard**।
অর্ডার (খোঁজা/ফিল্টার/স্ট্যাটাস বদল), প্যাকেজ, ব্যানার, নোটিশ, কুপন, কাস্টমার, রিভিউ ও সেটিংস (WhatsApp, ইমেইল, রুলস) বদলানো যায়। বদল সাথে সাথে কাস্টমার পেজে দেখা যায়।

> ⚠️ **ডেমো অ্যাডমিন সুরক্ষিত নয়।** ডেটা LocalStorage-এ থাকে, তাই কাস্টমার ও অ্যাডমিন একই ডিভাইসে। আসল সার্ভিসে সার্ভার-সাইড লগইন ও রোল বাধ্যতামূলক। অ্যাডমিন পাসওয়ার্ড বা secret key কখনো ফ্রন্টএন্ডে রাখবেন না।

## ৫. Android APK বানানো
### সহজ উপায় (কম্পিউটার ছাড়া — GitHub দিয়ে)
1. GitHub-এ নতুন repository খুলে সব ফাইল আপলোড করুন (`.github` ফোল্ডারসহ)।
2. **Actions → Build APK → Run workflow** চাপুন।
3. ৫-১০ মিনিট পর রান শেষে **Artifacts → topup-area-debug-apk** ডাউনলোড করুন, ZIP খুলে `app-debug.apk` ফোনে ইনস্টল করুন।

### কম্পিউটারে
Node 20, JDK 21 ও Android Studio লাগবে।
```
npm install
npm run android:add     # build + android প্রজেক্ট + আইকন/স্প্ল্যাশ
npm run android:open    # Android Studio → Build > Build APK(s)
```
কোড বদলালে `npm run android:sync`। App ID: `com.topuparea.app` (`capacitor.config.ts`)।

## ৬. ফোল্ডার
`src/pages` কাস্টমার পেজ · `src/admin` অ্যাডমিন · `src/services` Payment/Order/Product/Auth/Wallet/Coupon · `src/data` নমুনা ডেটা · `docs/FUTURE_INTEGRATION.md` ভবিষ্যৎ আসল ইন্টিগ্রেশন · `supabase/schema.sql` ডাটাবেস খসড়া।

## ৭. মনে রাখবেন
- ফন্ট Google Fonts থেকে আসে (ইন্টারনেট লাগে)।
- Google Login কনফিগার করা নেই; বাটনে স্পষ্ট বলা আছে। নকল Google লগইন বানানো হয়নি।
- পাসওয়ার্ড plaintext রাখা হয় না (PBKDF2), তবু এটি ডেমো — আসল পাসওয়ার্ড দেবেন না।
- Roblox পেজে শুধু অফিসিয়াল লিংক; Robux বিক্রি/ট্রান্সফার নেই।
- WhatsApp নম্বর ও সাপোর্ট ইমেইল প্রথমে খালি; Admin → Settings থেকে দিন।
