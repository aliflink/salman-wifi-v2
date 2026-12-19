# Salman Hotspots - Final Project (v2)

## ডিজাইন
- `index.html` — লগইন / রেজিস্টার পেজ (আপনার দেওয়া ডিজাইন হুবহু)
- `dashboard.html` — ফ্রি ইন্টারনেট অ্যাড পপআপ পেজ

## সেটআপ

```bash
cd server
npm install
node server.js
```

তারপর ব্রাউজারে খুলুন:
- http://localhost:3000/index.html

## ডেভেলপার নোট

1. **Cloudflare Turnstile**: `index.html` এ `YOUR_CLOUDFLARE_SITE_KEY` এর জায়গায় আপনার আসল Cloudflare Turnstile Site Key বসান।

2. **Login/Register Logic** (`/api/login-or-register`):
   - নম্বর আগে থেকে থাকলে → নাম ছাড়াই লগইন → `/dashboard.html`
   - নতুন নম্বর হলে → নামসহ সেভ করে লগইন

3. **Free Internet Ad**: `dashboard.html` এ অ্যাড পপআপ সিস্টেম আছে। ১০ সেকেন্ড অ্যাড দেখার পর ইন্টারনেট সংযোগ বাটন সক্রিয় হয়।

4. **Users Data**: `server/users.json` ফাইলে ইউজার সেভ হয়।

## Admin
Admin dashboard আগের ভার্সন থেকে কপি করা যায়। PIN: 1234
