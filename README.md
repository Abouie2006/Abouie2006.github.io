# وب‌سایت شخصی و پورتفولیوی آکادمیک معصومه ابویی مهریزی
# Academic Research Portfolio — Masoome Abouie Mehrizi

یک وب‌سایت تک‌صفحه‌ای، واکنش‌گرا، دوزبانه (**فارسی RTL / انگلیسی LTR**) و بدون نیاز به بیلد (HTML5 / CSS3 / Vanilla JS) با امکانات حرفه‌ای آکادمیک:

- **لینک مستقیم زبان:**
  - فارسی (پیش‌فرض): `https://abouie2006.github.io/`
  - انگلیسی (مناسب ایمیل به اساتید خارجی و LinkedIn): `https://abouie2006.github.io/?lang=en`
- **کارت پروفایل رسمی پژوهشگر** با پرتره استودیویی (`assets/portrait.jpg`) و نشان تاییدشده **ORCID** (`0009-0004-6214-1332`)
- **بنر پیش‌نمایش شبکه‌های اجتماعی** (`assets/og-banner.png` در ابعاد استاندارد `1200×630`)
- **مطالعات موردی تعاملی (Interactive Case Studies)** با دیاگرام‌های شماتیک SVG معماری پایپ‌لاین‌ها، ماتریس مقایسه مدل‌های `HAM10000` و شماتیک `Grad-CAM` (بدون نمایش تصویر واقعی بیمار)
- **دکمه ارجاع علمی (`Cite / BibTeX`)** و نشان `arXiv Preprint` روی مقالات در دست تدوین
- **بخش یادداشت‌های پژوهشی کوتاه (`#notes`)** با پنجره مطالعه تمام‌متن
- **اتصال مستقیم به تلگرام (`@abouiemhrz`)، ORCID، GitHub، LinkedIn و ایمیل**

## مشاهده روی کامپیوتر (Local Preview)

هیچ پیش‌نیازی لازم نیست؛ فایل زیر را با دو بار کلیک در مرورگر باز کنید:

```text
d:\cv\website\index.html
```

## ساختار پوشه (Website Structure)

```text
website/
├── index.html          # ساختار معنایی، متاتگ‌های OG/Twitter، JSON-LD و مودال
├── styles.css          # طراحی تاریک/روشن، ویژگی‌های منطقی RTL/LTR و مودال‌ها
├── script.js           # مسیریابی ?lang=en، مطالعات موردی SVG، BibTeX و یادداشت‌ها
├── README.md           # همین راهنما
└── assets/             # فقط فایل‌های پاک‌سازی‌شده (بدون اسکن خام مدارک)
    ├── portrait.jpg
    ├── og-banner.png
    ├── CV_Masoome_Abouie_Mehrizi_FA.pdf
    ├── CV_Masoome_Abouie_Mehrizi_EN.pdf
    ├── CV_Masoome_Abouie_Mehrizi_FA.html
    └── CV_Masoome_Abouie_Mehrizi_EN.html
```

## قالب‌های آماده GitHub README

دو فایل آماده برای مخازن کد شما در پوشه جداگانه `d:\cv\github-templates\` ساخته شده است (خارج از پوشه سایت):
- `HAM10000-Skin-Cancer-ML-README.md`
- `Adversarial-Medical-AI-Security-README.md`

## نحوه افزودن لینک‌های جدید (arXiv / زیرمخزن GitHub)

هر زمان مخازن مجزا در GitHub یا لینک پیش‌چاپ `arXiv` آماده شدند، فقط در فایل `script.js` این فیلدها را تغییر دهید:
- در آرایه `researchData`: مقدار `preprintUrl: ""` را با آدرس `arXiv` جایگزین کنید تا دکمه فعال **View arXiv Preprint** ظاهر شود.
- در آرایه `projectsData`: مقدار `repoUrl` را از `https://github.com/Abouie2006` به لینک دقیق مخزن همان پروژه تغییر دهید.

## انتشار رایگان روی GitHub Pages

1. تمام محتویات داخل `d:\cv\website\` (`index.html`, `styles.css`, `script.js`, `README.md`, و پوشه `assets/`) را در ریشه مخزن عمومی `Abouie2006.github.io` آپلود و Commit کنید.
2. از **Settings → Pages** شاخه `main` و پوشه `/ (root)` را ذخیره کنید.
3. برای مکاتبات خارجی همیشه لینک **`https://abouie2006.github.io/?lang=en`** را قرار دهید.
