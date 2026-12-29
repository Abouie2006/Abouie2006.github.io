# وب‌سایت شخصی و پورتفولیوی آکادمیک معصومه ابویی مهریزی
# Academic Research & AI Portfolio — Masoome Abouie Mehrizi

یک وب‌سایت مدرن، واکنش‌گرا، دوزبانه (**فارسی RTL / انگلیسی LTR**) و بدون نیاز به بیلد (HTML5 / CSS3 / Vanilla JS) مناسب یک متخصص علوم کامپیوتر، هوش مصنوعی پزشکی حافظ حریم خصوصی و امنیت هوش مصنوعی (`Privacy-Preserving Medical AI & AI Security`).

## ویژگی‌های کلیدی (به‌روزرسانی دی ۱۴۰۵ / Dec 2026)

- **لینک مستقیم زبان:**
  - فارسی (پیش‌فرض): `https://abouie2006.github.io/`
  - انگلیسی (مناسب ایمیل به اساتید خارجی و LinkedIn): `https://abouie2006.github.io/?lang=en`
- **رزومه‌های به‌روز A4 (فارسی و انگلیسی · PDF و HTML):**
  - دانلود مستقیم هر دو نسخه رسمی به‌روزشده (`CV_Masoome_Abouie_Mehrizi_FA.pdf` و `CV_Masoome_Abouie_Mehrizi_EN.pdf`) از هدر، Hero و تب CV
  - **پیش‌نمایش زنده داخلی (Inline A4 Previewer)** با قابلیت جابه‌جایی آنی بین نسخه فارسی و انگلیسی و باز کردن برای چاپ استاندارد
- **میز کار تعاملی سیستم‌های هوش مصنوعی و امنیت (`#ai-workbench`):**
  1. **مرورگر دوره ۱۲‌جلدی و ۱۲ آزمایشگاه عملی** (`Privacy-Preserving Medical AI & AI Security`) با فیلتر حوزه‌ها، نمایش نام ماژول اجرایی (`lab_01`–`lab_12_mediguard_capstone.py`) و استانداردهای مرجع (`NIST AI 100-2`, `MITRE ATLAS`, `OWASP LLM Top 10`, `HIPAA/GDPR`, `EU AI Act`)
  2. **بنچمارک تعاملی تریاژ چندوجهی `HAM10000` (`n=2,004`):** مقایسه `EfficientNet-B0 + Metadata MLP` (**`0.9513` Macro ROC-AUC**, **`71.1%` Balanced Accuracy**, **`+13.2 pp`**, **`0.6615` Macro F1**) با حذف نشت `dx_type` و تفکیک `StratifiedGroupKFold`
  3. **شبیه‌ساز مفهومی عدم‌قطعیت و ارجاع انتخابی (`BraTS 2020`):** کنترل پویای پوشش خودکار (`60%`–`100%`) و رژیم تخریب تصویر (`Clean`, `Noise`, `Blur`, `Contrast`) با نمودار SVG ریسک–پوشش
- **دو مقاله فعال و مخازن عمومی GitHub:**
  - **ایمپلنت دندانی (`754` رادیوگرافی یکتا از `882` خام، `645` بیمار، `2,491` ایمپلنت، `7` برند، مدل داده رابطه‌ای و گارد حریم خصوصی CI):** [`github.com/Abouie2006/dental-implant-radiograph-curation`](https://github.com/Abouie2006/dental-implant-radiograph-curation)
  - **تریاژ چندوجهی ضایعات پوستی (`HAM10000`):** [`github.com/Abouie2006/skin-lesion-multimodal-ai`](https://github.com/Abouie2006/skin-lesion-multimodal-ai)
  - **کالیبراسیون و عدم‌قطعیت بخش‌بندی تومور مغزی (`BraTS 2020`):** `U-Net`, `Temperature Scaling`, `Monte Carlo Dropout`, `Dice/HD95`, `ECE/NLL/Brier`
- **آرشیو تعاملی ۱۳ مدرک و گواهینامه (پاک‌سازی‌شده):**
  - استعلام رسمی تخصص سه‌گانه **Stanford Online & DeepLearning.AI (`JFWPA4PKE8FV`)**، دوره ۶۰ ساعته پایتون و ML/DL دانشگاه تهران (`813-41048`) و اجلاس بین‌المللی **2nd MedAI Summit (`MEDAI26-40D7AC`)**
  - کد ملی، شماره‌های اداری و عکس پرسنلی مدارک ایرانی در تمامی پیش‌نمایش‌ها و فایل‌های PDF پوشانده/حذف شده‌اند.
- **قابلیت‌های دسترسی‌پذیری و UI مدرن:**
  - پالت OKLCH دوتایی تاریک/روشن با تغییر رنگ جواهری برای هر تب، انیمیشن تغییر تم با View Transition
  - دکمه توقف/شروع حرکت (WCAG 2.2.2) و پالت دستورات سریع (`Cmd+K` / `Ctrl+K` / `/`)
  - فیلتر حوزه‌ای مهارت‌ها، یادداشت‌های پژوهشی کوتاه (`4` یادداشت) و ارجاع علمی `APA / BibTeX`

## مشاهده روی کامپیوتر (Local Preview)

هیچ پیش‌نیاز بیلدی لازم نیست؛ فایل زیر را در مرورگر باز کنید:

```text
index.html
```

(سازگار کامل با پروتکل `file://` و GitHub Pages بدون استفاده از `fetch` یا ES modules)

## ساختار پوشه (Website Structure)

```text
website/
├── index.html          # ساختار معنایی، SEO/OG، JSON-LD، میز کار تعاملی و پیش‌نمایشگر A4
├── styles.css          # طراحی OKLCH تاریک/روشن، RTL/LTR، workbench و cv-inline-viewer
├── script.js           # داده‌های به‌روز، شبیه‌ساز SVG، Cmd+K، BibTeX و پیش‌نمایشگر رزومه
├── README.md           # همین راهنما
└── assets/
    ├── portrait.jpg
    ├── og-banner.png
    ├── CV_Masoome_Abouie_Mehrizi_FA.pdf   # نسخه به‌روز فارسی (A4)
    ├── CV_Masoome_Abouie_Mehrizi_FA.html  # نسخه وب قابل چاپ فارسی
    ├── CV_Masoome_Abouie_Mehrizi_EN.pdf   # نسخه به‌روز انگلیسی (A4)
    ├── CV_Masoome_Abouie_Mehrizi_EN.html  # نسخه وب قابل چاپ انگلیسی
    └── certificates/                      # ۱۳ مدرک پاک‌سازی‌شده (PDF و PNG پیش‌نمایش)
        ├── files/
        └── previews/
```

## انتشار رایگان روی GitHub Pages

1. تمام محتویات داخل پوشه `website/` (`index.html`, `styles.css`, `script.js`, `README.md`, و پوشه `assets/`) را در ریشه مخزن عمومی `Abouie2006.github.io` آپلود و Commit کنید.
2. از **Settings → Pages** شاخه `main` و پوشه `/ (root)` را ذخیره کنید.
3. برای مکاتبات خارجی همیشه لینک **`https://abouie2006.github.io/?lang=en`** را قرار دهید.
