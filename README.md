# Md. Saiful Islam - Personal Portfolio

Personal portfolio website for **Md. Saiful Islam**, Computer Science & Engineering student at East West University, focusing on Data Science, Machine Learning, and Web Development.

---

## 🚀 How to Deploy / ডেপ্লয় করার নিয়ম

এই প্রজেক্টটি একটি স্ট্যাটিক ওয়েবসাইট (HTML, CSS, JavaScript)। এটি আপনি সম্পূর্ণ ফ্রিতে নিচের যে কোনো প্ল্যাটফর্মে ডেপ্লয় করতে পারেন:

---

### অপশন ১: GitHub Pages (সবচেয়ে সহজ ও রেকমেন্ডেড)

আপনার এই প্রজেক্টের সাথে গিটহাব রিপোজিটরি ইতিমধ্যে যুক্ত করা আছে (`https://github.com/saiful1103/saiful_portfolio.git`)।

#### ধাপ ১: কোড গিটহাবে পুশ করুন
টার্মিনালে নিচের কমান্ডগুলো রান করুন:
```bash
git add .
git commit -m "Add realistic skill icons and deployment configs"
git push origin main
```

#### ধাপ ২: GitHub Pages চালু করুন
1. ব্রাউজারে যান: https://github.com/saiful1103/saiful_portfolio/settings/pages
2. **Build and deployment** সেকশনের ভেতর:
   - **Source**: ড্রপডাউন থেকে **GitHub Actions** সিলেক্ট করুন (যেহেতু প্রজেক্টে স্বয়ংক্রিয় `.github/workflows/deploy.yml` দেওয়া আছে)।
   - অথবা **Deploy from a branch** বেছে নিয়ে `main` ব্রাঞ্চ এবং `/ (root)` ফোল্ডার সিলেক্ট করে **Save** দিন।
3. ১-২ মিনিটের মধ্যে আপনার পোর্টফোলিও লাইভ হয়ে যাবে এই লিঙ্কে:
   👉 **https://saiful1103.github.io/saiful_portfolio/**

---

### অপশন ২: Vercel এ ডেপ্লয় (সুপার ফাস্ট সিডিএন)

1. [Vercel](https://vercel.com) এ গিয়ে আপনার GitHub একাউন্ট দিয়ে লগইন করুন।
2. **Add New...** &rarr; **Project** বাটনে ক্লিক করুন।
3. আপনার `saiful_portfolio` রিপোজিটরি ইমপোর্ট (Import) করুন।
4. ফোল্ডারে ইতিমধ্যে [vercel.json](file:///f:/My%20Project/for%20saiful/vercel.json) দেওয়া আছে, তাই কোনো সেটিংস পরিবর্তন না করে সরাসরি **Deploy** বাটনে ক্লিক করুন।
5. সাথে সাথে আপনার জন্য একটি ফ্রি কাস্টম ডোমেইন তৈরি হয়ে যাবে (যেমন: `saiful-portfolio.vercel.app`)।

---

### অপশন ৩: Netlify এ ডেপ্লয় (Drag & Drop অথবা Git)

1. [Netlify](https://app.netlify.com) এ লগইন করুন।
2. **Add new site** &rarr; **Import an existing project** থেকে GitHub এর `saiful_portfolio` সিলেক্ট করুন।
3. অথবা এই সম্পূর্ণ ফোল্ডারটি সরাসরি Netlify ড্যাশবোর্ডে **Drag & Drop** করুন।
4. ফোল্ডারে [netlify.toml](file:///f:/My%20Project/for%20saiful/netlify.toml) কনফিগ ফাইল দেওয়া আছে, ফলে অটোমেটিক অপ্টিমাইজড হয়ে লাইভ হয়ে যাবে।

---

## 📁 ফাইল স্ট্রাকচার

```text
├── CV/                          # CV/Resume PDF ফাইল
├── image/                       # ছবি ও সার্টিফিকেটের ফাইল
│   └── skills/                  # আসল টেক লোগোর রঙিন SVG আইকনসমূহ
├── .github/workflows/deploy.yml # অটোমেটিক GitHub Pages ডেপ্লয়মেন্ট অ্যাকশন
├── .gitignore                   # অপ্রয়োজনীয় ফাইল ইগনোর করার কনফিগ
├── index.html                   # মূল পোর্টফোলিও কাঠামো
├── netlify.toml                 # Netlify ডেপ্লয়মেন্ট রুলস ও ক্যাশিং
├── README.md                    # ডেপ্লয়মেন্ট ও প্রোজেক্ট গাইড
├── robots.txt                   # সার্চ ইঞ্জিন ক্রলার ইনডেক্সিং রুলস
├── script.js                    # ইন্টারঅ্যাক্টিভ ফাংশনালিটি ও কার্সর
├── sitemap.xml                  # গুগল সার্চ কনসোল ও এসইও সাইটম্যাপ
├── style.css                    # স্টাইলিং ও রেসপনসিভ ডিজাইন
└── vercel.json                  # Vercel ডেপ্লয়মেন্ট অপ্টিমাইজেশন
```
