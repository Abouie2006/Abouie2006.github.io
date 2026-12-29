/* ==========================================================================
   Interactive Logic, Motion Engine, Scrollytelling, Command Palette & Data
   Personal Academic Portfolio: Masoome Abouie Mehrizi
   Classic IIFE script (no ES modules, no fetch) for file:// & GitHub Pages
   ========================================================================== */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Bilingual UI Text (Zero em dashes, zero banned buzzwords)
     -------------------------------------------------------------------------- */

  var uiText = {
    fa: {
      page_title: "معصومه ابویی مهریزی | پژوهشگر علوم کامپیوتر، هوش مصنوعی پزشکی و امنیت AI",
      skip_link: "رفتن به محتوای اصلی",
      nav_brand: "معصومه ابویی مهریزی",
      nav_home: "خانه",
      nav_research: "پژوهش‌ها",
      nav_certificates: "گواهینامه‌ها",
      nav_cv: "رزومه",
      nav_blog: "یادداشت‌ها",
      nav_now: "اکنون",
      nav_download_cv: "دانلود رزومه",
      cmd_btn: "جستجو",
      cmd_title: "جستجو و ناوبری سریع",
      cmd_placeholder: "جستجوی بخش‌ها، پژوهش‌ها، گواهینامه‌ها یا دستورات...",
      cmd_empty: "موردی مطابق جستجوی شما پیدا نشد.",
      cmd_hint_nav: "↑↓ جابه‌جایی",
      cmd_hint_enter: "Enter اجرا",
      cmd_hint_esc: "Esc بستن",
      motion_pause: "توقف حرکت",
      motion_resume: "شروع حرکت",
      hero_availability: "آماده همکاری‌های پژوهشی و علمی بین‌المللی",
      hero_name: "معصومه ابویی مهریزی",
      hero_alt_name: "<span class=\"ltr\">Masoome Abouie Mehrizi</span> <span class=\"muted-inline\">(ثبت گواهینامه‌ها: <span class=\"ltr\">Masoume / Masoumeh Abouie Mehrizi</span>)</span>",
      hero_role: "پژوهشگر علوم کامپیوتر | هوش مصنوعی پزشکی حافظ حریم خصوصی و امنیت هوش مصنوعی",
      hero_summary: "دانشجوی ترم ۳ کارشناسی علوم کامپیوتر در دانشگاه آزاد اسلامی واحد تهران مرکزی و فارغ‌التحصیل سمپاد (فرزانگان ۱ تهران). همکار در دو مقاله علمی زیر نظر دکتر فرهنگ حسینی (پالایش رابطه‌ای ۷۵۴ رادیوگرافی ایمپلنت دندانی و بخش‌بندی تومور مغزی BraTS 2020 با برآورد عدم‌قطعیت)، توسعه‌دهنده پایپ‌لاین چندوجهی HAM10000 (ROC-AUC = 0.9513) و مؤلف دوره آزمایشگاه‌محور ۱۲‌جلدی امنیت هوش مصنوعی و حریم خصوصی پزشکی.",
      hero_location: "تهران، ایران",
      hero_affiliation: "دانشگاه آزاد اسلامی واحد تهران مرکزی (IAUCTB)",
      hero_cta_cv_direct: "دانلود رزومه به‌روز (PDF)",
      hero_cta_cv_interactive: "پیش‌نمایش رزومه تعاملی",
      hero_cta_certs: "آرشیو گواهینامه‌ها (۱۳ مدرک)",
      hero_cta_cv_fa: "دانلود رزومه فارسی (PDF)",
      hero_cta_cv_en: "دانلود رزومه انگلیسی (PDF)",
      hero_cta_research: "آزمایشگاه و پژوهش‌ها",
      hero_card_title: "محور پژوهشی",
      profile_card_name: "معصومه ابویی مهریزی",
      profile_card_affil: "علوم کامپیوتر · دانشگاه آزاد تهران مرکزی",
      telemetry_repos: "GitHub: 2 Public Medical AI Repos",
      telemetry_orcid: "ORCID Verified · Updated Dec 2026",
      metric_1_label: "Macro ROC-AUC در تریاژ چندوجهی HAM10000 (بهبود ۱۳٫۲ واحدی Bal. Acc)",
      metric_2_label: "رادیوگرافی دندانی یکتای تاییدشده (۲٬۴۹۱ ایمپلنت · مدل داده رابطه‌ای)",
      metric_3_label: "جلد و آزمایشگاه عملی امنیت AI و حریم خصوصی پزشکی (MediGuard AI)",
      metric_4_label: "مقاله علمی فعال + ۱۳ گواهینامه و لوح مستند",
      ledger_kicker: "فهرست منتخب",
      ledger_title: "نگاه سریع به محورهای کلیدی",
      showcase_kicker: "مرور تعاملی مدارک",
      showcase_title: "چهار مدرک شاخص در حرکت",
      home_certs_kicker: "مستندات پیوست‌شده",
      home_certs_title: "منتخب گواهینامه‌ها و افتخارات",
      home_certs_all: "مشاهده همه ۱۳ مدرک و نمایش تعاملی",
      home_notes_title: "تازه‌ترین یادداشت‌های پژوهشی",
      home_notes_all: "رفتن به بخش یادداشت‌ها",
      cert_stat_1: "مدرک پیوست‌شده با PDF و پیش‌نمایش آرشیوی",
      cert_stat_2: "گواهی بین‌المللی استنفورد، DeepLearning.AI و MedAI",
      cert_stat_3: "نسخه ترجمه‌شده انگلیسی بدون عکس و کد ملی",
      cert_search_label: "جستجوی گواهینامه‌ها",
      cert_search_ph: "جستجو بر اساس عنوان یا صادرکننده...",
      cert_empty: "گواهینامه‌ای مطابق جستجوی شما پیدا نشد.",
      filter_honors: "افتخارات و جشنواره‌ها",
      btn_inspect: "مشاهده مدرک",
      btn_open_pdf: "مشاهده PDF",
      lb_prev: "قبلی",
      lb_next: "بعدی",
      cv_page_kicker: "رزومه جامع آکادمیک",
      cv_page_title: "سوابق تحصیلی، مهارت‌ها و افتخارات",
      cv_page_subtitle: "مسیر علمی، توانمندی‌های فنی، افتخارات رسمی و فایل‌های قابل چاپ A4 به دو زبان فارسی و انگلیسی.",
      cv_jump_edu: "تحصیلات",
      cv_jump_skills: "مهارت‌ها",
      cv_jump_honors: "افتخارات",
      cv_jump_downloads: "پیش‌نمایش و دانلود PDF",
      cv_jump_certs: "آرشیو ۱۳ مدرک",
      cv_quick_fa: "رزومه فارسی (PDF)",
      cv_quick_en: "English CV (PDF)",
      cv_quick_preview: "مشاهده پیش‌نمایش A4",
      cv_preview_title: "پیش‌نمایش زنده نسخه رسمی A4",
      cv_preview_fa: "نسخه فارسی (FA A4)",
      cv_preview_en: "English CV (EN A4)",
      cv_preview_open: "باز کردن و چاپ",
      cv_preview_toggle_hide: "بستن پیش‌نمایش",
      cv_preview_toggle_show: "نمایش پیش‌نمایش",
      skill_filter_all: "همه حوزه‌ها",
      skill_filter_dl: "یادگیری عمیق و برنامه‌نویسی",
      skill_filter_sec: "امنیت AI و حریم خصوصی",
      skill_filter_vis: "بینایی ماشین و علم داده",
      skill_filter_sys: "سیستم‌ها و زیرساخت",
      cred_strip_kicker: "مدارک شاخص آکادمیک",
      cred_strip_title: "گواهینامه‌های کلیدی هوش مصنوعی و پزشکی",
      wb_kicker: "آزمایشگاه تعاملی",
      wb_title: "میز کار سیستم‌های هوش مصنوعی، امنیت و کالیبراسیون",
      wb_subtitle: "مرور تعاملی دوره ۱۲‌جلدی امنیت AI و حریم خصوصی پزشکی، نتایج کمی بنچمارک چندوجهی HAM10000 و شبیه‌ساز مفهومی ریسک–پوشش پروتکل BraTS 2020.",
      wb_tab_curriculum: "دوره ۱۲‌جلدی حریم خصوصی و امنیت AI",
      wb_tab_ham: "بنچمارک چندوجهی HAM10000",
      wb_tab_brats: "شبیه‌ساز عدم‌قطعیت BraTS 2020",
      about_kicker: "معرفی و چشم‌انداز پژوهشی",
      about_title: "درباره من",
      about_subtitle: "پژوهش در تقاطع هوش مصنوعی پزشکی، بینایی ماشین و امنیت سیستم‌های یادگیری عمیق.",
      about_p1: "دانشجوی ترم ۳ کارشناسی علوم کامپیوتر در دانشگاه آزاد اسلامی واحد تهران مرکزی و فارغ‌التحصیل سمپاد (فرزانگان ۱ تهران)، دارای گواهی تخصصی Machine Learning Specialization از استنفورد و DeepLearning.AI، دوره ۶۰ ساعته پایتون و یادگیری عمیق دانشگاه تهران و گواهی دومین اجلاس بین‌المللی 2nd MedAI Summit.",
      about_p2: "دارای تجربه عملی در PyTorch، MONAI، بینایی ماشین چندوجهی پزشکی (EfficientNet-B0/Grad-CAM با Macro ROC-AUC = 0.9513 روی HAM10000)، طراحی پایگاه‌داده رابطه‌ای تصاویر پزشکی (۷۵۴ رادیوگرافی تاییدشده از ۸۸۲ فایل خام) و حاشیه‌نویسی در CVAT Cloud؛ همکار در دو مقاله علمی زیر نظر دکتر فرهنگ حسینی و مؤلف یک دوره آزمایشگاه‌محور ۱۲‌جلدی در Privacy-Preserving Medical AI، AI Security و امنیت سایبری سلامت.",
      pillar_1_title: "هوش مصنوعی پزشکی حافظ حریم خصوصی",
      pillar_1_desc: "پیاده‌سازی و مطالعه حریم خصوصی تفاضلی (DP-SGD)، یادگیری فدرال، رمزنگاری همومورفیک و SMPC در کنار مهندسی پایگاه‌داده رابطه‌ای بی‌هویت‌سازی‌شده و ابزارهای خودکار حفظ حریم خصوصی در CI.",
      pillar_2_title: "امنیت هوش مصنوعی و مقاومت خصمانه",
      pillar_2_desc: "ممیزی آسیب‌پذیری مدل‌های یادگیری عمیق در برابر حملات و دفاع‌های خصمانه (FGSM/PGD، Randomized Smoothing)، استنتاج عضویت، IBM ART، Foolbox و امنیت سایبری سلامت (IoMT، MITRE ATT&CK و NIST AI 100-2).",
      pillar_3_title: "بینایی ماشین پزشکی، عدم‌قطعیت و XAI",
      pillar_3_desc: "طراحی پایپ‌لاین‌های چندوجهی بدون نشت داده با PyTorch، MONAI، timm و OpenCV، کالیبراسیون و برآورد عدم‌قطعیت (U-Net، Temperature Scaling، MC Dropout) و تفسیرپذیری بالینی با Grad-CAM و SHAP.",
      research_kicker: "فعالیت‌های علمی",
      research_title: "پژوهش‌های علمی و مقالات در دست تدوین",
      research_subtitle: "دو پژوهش فعال در حوزه تصویربرداری پزشکی زیر نظر دکتر فرهنگ حسینی، همراه با مخزن کد، معماری فنی و ارجاع علمی BibTeX.",
      projects_kicker: "تجربه‌های عملی",
      projects_title: "پروژه‌های منتخب دانشگاهی و مستقل",
      projects_subtitle: "از دوره جامع ۱۲‌جلدی حریم خصوصی و امنیت AI و تریاژ چندوجهی HAM10000 تا ممیزی مقاومت خصمانه و پژوهش زیست‌محیطی برگزیده.",
      notes_kicker: "یادداشت‌های تخصصی",
      notes_title: "یادداشت‌های پژوهشی کوتاه",
      notes_subtitle: "تحلیل‌های مختصر درباره امنیت هوش مصنوعی، کالیبراسیون عدم‌قطعیت در MRI مغز، مهندسی داده رابطه‌ای و جلوگیری از نشت داده.",
      now_kicker: "وضعیت فعلی",
      now_title: "اکنون روی چه چیزی کار می‌کنم؟",
      now_subtitle: "مرور کوتاه و واقعی فعالیت‌های جاری پژوهشی، مطالعاتی و دانشگاهی (دی ۱۴۰۵ / دسامبر 2026).",
      edu_kicker: "مسیر آکادمیک",
      edu_title: "سوابق تحصیلی و خط زمانی رشد علمی",
      edu_subtitle: "سیر رشد علمی و فنی از دبیرستان فرزانگان ۱ (سمپاد) تا پژوهش در هوش مصنوعی پزشکی و امنیت هوش مصنوعی.",
      timeline_title: "خط زمانی دستاوردها (۱۳۹۷ تا ۱۴۰۵ / 2018-2026)",
      cert_kicker: "مستندات رسمی",
      cert_title: "گواهینامه‌های تخصصی، اجلاس‌ها و افتخارات",
      cert_subtitle: "۱۳ مدرک پیوست‌شده با فایل PDF و پیش‌نمایش پاک‌سازی‌شده. کد ملی، شماره‌های اداری و عکس پرسنلی مدارک ایرانی در هر دو نسخه فارسی و انگلیسی حذف و پوشانده شده‌اند.",
      filter_all: "همه",
      filter_ai: "هوش مصنوعی و یادگیری ماشین",
      filter_medical: "پزشکی و علم",
      filter_tech: "فنی و نرم‌افزار",
      cert_verify_note: "نکته حریم خصوصی و تطبیق مدارک: کد ملی، شماره‌های اداری و عکس پرسنلی مدارک ایرانی در تمام پیش‌نمایش‌ها و فایل‌های PDF این وب‌سایت به‌صورت دائمی پوشانده و حذف شده‌اند. در نسخه انگلیسی سایت، برای ۶ مدرک فارسی نسخه ترجمه‌شده انگلیسی بدون عکس و شماره شناسه نمایش داده می‌شود. نام لاتین روی مدارک بین‌المللی به شکل‌های Masoome Abouie Mehrizi، Masoume Abouie Mehrizi و Masoumeh Abouie Mehrizi درج شده است.",
      skills_kicker: "توانمندی‌ها",
      skills_title: "مهارت‌های فنی، هوش مصنوعی و امنیت",
      skills_subtitle: "ترکیبی از ابزارهای یادگیری عمیق، تصویربرداری پزشکی، امنیت هوش مصنوعی، زیرساخت و مهارت‌های مدیریتی.",
      soft_skills_title: "مهارت‌های فردی و مدیریتی",
      languages_title: "مهارت‌های زبانی",
      honors_kicker: "دستاوردها",
      honors_title: "افتخارات علمی، پژوهشی و سوابق اجرایی",
      honors_subtitle: "رتبه‌ها و تقدیرنامه‌های ثبت‌شده در مسابقات ریاضی، جشنواره‌های پژوهش و فعالیت‌های اجرایی سمپاد.",
      cv_hub_kicker: "نسخه رسمی قابل چاپ",
      cv_hub_title: "مرکز دانلود رزومه (فارسی و انگلیسی)",
      cv_hub_subtitle: "فایل‌های رسمی دوصفحه‌ای A4 به دو زبان فارسی و انگلیسی همراه با لینک مستقیم انگلیسی برای مکاتبات بین‌المللی.",
      contact_kicker: "ارتباط مستقیم",
      contact_title: "تماس مستقیم و ارسال پیام",
      contact_subtitle: "راه‌های ارتباطی رسمی و فرم آماده‌سازی سریع ایمیل برای هماهنگی‌های علمی و پژوهشی.",
      cv_fa_badge: "نسخه فارسی · A4 (آپدیت دی ۱۴۰۵)",
      cv_fa_title: "رزومه کامل علمی و حرفه‌ای (فارسی)",
      cv_fa_desc: "نسخه رسمی و به‌روز دوصفحه‌ای راست‌به‌چپ شامل پالایش رابطه‌ای ۷۵۴ رادیوگرافی ایمپلنت، بخش‌بندی BraTS 2020 با برآورد عدم‌قطعیت، دوره ۱۲‌جلدی امنیت AI و بنچمارک چندوجهی HAM10000 (ROC-AUC = 0.9513).",
      cv_en_badge: "English Academic · A4 (Dec 2026)",
      cv_en_title: "رزومه آکادمیک انگلیسی (English CV)",
      cv_en_desc: "نسخه بین‌المللی و به‌روز دوصفحه‌ای چپ‌به‌راست همراه با شناسه ORCID، مخازن کد GitHub، نتایج کمی HAM10000 و جزئیات دو مقاله در حال تدوین برای مکاتبات با اساتید و اپلای.",
      btn_download_pdf: "دانلود PDF",
      btn_open_web: "مشاهده نسخه وب قابل چاپ",
      btn_copy_en_url: "کپی لینک انگلیسی (?lang=en)",
      direct_contact_title: "راه‌های ارتباطی مستقیم",
      label_email: "ایمیل",
      label_phone: "شماره تماس",
      label_telegram: "تلگرام",
      btn_copy: "کپی",
      btn_copy_id: "کپی شناسه",
      btn_copy_bibtex: "کپی BibTeX",
      btn_copy_apa: "کپی APA",
      btn_verify: "استعلام رسمی",
      btn_case_study: "جزئیات فنی و معماری",
      btn_cite: "ارجاع علمی / BibTeX",
      btn_arxiv_soon: "پیش‌چاپ arXiv (به‌زودی)",
      btn_arxiv_open: "مشاهده پیش‌چاپ arXiv",
      btn_github: "کد در GitHub",
      btn_read_note: "مطالعه یادداشت",
      composer_title: "ارسال پیام سریع (ایمیل)",
      form_name_label: "نام و نام خانوادگی",
      form_name_ph: "مثلاً: دکتر علی رضایی",
      form_subject_label: "موضوع پیام",
      form_subject_ph: "پیشنهاد همکاری پژوهشی در هوش مصنوعی پزشکی",
      form_body_label: "متن پیام",
      form_body_ph: "پیام خود را اینجا بنویسید...",
      form_submit: "آماده‌سازی و ارسال در برنامه ایمیل",
      form_note: "این فرم بدون نیاز به سرور کار می‌کند و ایمیل را به‌صورت پیش‌فرض در برنامه ایمیل دستگاه شما آماده می‌کند.",
      footer_copy: "© ۱۴۰۵ معصومه ابویی مهریزی: طراحی‌شده بر پایه مستندات واقعی رزومه آکادمیک.",
      footer_top: "بازگشت به بالا",
      supervisor_label: "استاد راهنما:",
      toast_copied: "در حافظه کپی شد:",
      toast_mail: "برنامه ایمیل با متن پیش‌نویس باز شد.",
      toast_copy_fail: "کپی انجام نشد؛ لطفاً به‌صورت دستی انتخاب کنید.",
      id_label: "شناسه:",
      modal_arch_kicker: "مطالعه موردی و معماری فنی",
      modal_cite_kicker: "ارجاع علمی و BibTeX",
      modal_note_kicker: "یادداشت پژوهشی",
      modal_pipeline_heading: "معماری پایپ‌لاین و جریان پردازش",
      modal_highlights_heading: "نکات کلیدی پیاده‌سازی و کنترل کیفیت",
      modal_challenges_heading: "چالش‌های فنی و رویکرد حل مسئله",
      modal_apa_heading: "ارجاع استاندارد (APA)",
      modal_bibtex_heading: "کد ارجاع BibTeX",
      modal_cite_note: "این مقاله در حال تکمیل زیر نظر دکتر فرهنگ حسینی است؛ به‌محض انتشار نسخه پیش‌چاپ روی arXiv، لینک مستقیم و DOI جایگزین خواهد شد.",
      modal_takeaways_heading: "جمع‌بندی کلیدی",
      model_col_name: "مدل / رویکرد",
      model_col_input: "نوع داده ورودی",
      model_col_nonlinear: "ظرفیت غیرخطی",
      model_col_explain: "تفسیرپذیری بالینی",
      model_col_role: "نقش در پایپ‌لاین"
    },
    en: {
      page_title: "Masoome Abouie Mehrizi | Computer Science Researcher: Medical AI & AI Security",
      skip_link: "Skip to main content",
      nav_brand: "Masoome Abouie Mehrizi",
      nav_home: "Home",
      nav_research: "Research",
      nav_certificates: "Certificates",
      nav_cv: "CV",
      nav_blog: "Blog",
      nav_now: "Now",
      nav_download_cv: "Download CV",
      cmd_btn: "Search",
      cmd_title: "Quick search and navigation",
      cmd_placeholder: "Search sections, research, certificates, or actions...",
      cmd_empty: "No matching items found.",
      cmd_hint_nav: "↑↓ Navigate",
      cmd_hint_enter: "Enter Run",
      cmd_hint_esc: "Esc Close",
      motion_pause: "Pause motion",
      motion_resume: "Resume motion",
      hero_availability: "Open to Research Collaborations & Graduate Opportunities",
      hero_name: "Masoome Abouie Mehrizi",
      hero_alt_name: "Certificate verification spellings: <em>Masoume Abouie Mehrizi</em> / <em>Masoumeh Abouie Mehrizi</em>",
      hero_role: "Computer Science Researcher | Privacy-Preserving Medical AI & AI Security",
      hero_summary: "Computer Science undergraduate at Islamic Azad University, Central Tehran Branch and SAMPAD alumna (Farzanegan 1 Tehran). Co-authoring two manuscripts under Dr. Farhang Hosseini (754-radiograph relational curation for dental implant identification; uncertainty-aware BraTS 2020 brain tumor MRI segmentation), builder of a multimodal HAM10000 triage pipeline (0.9513 Macro ROC-AUC), and author of a 12-volume, lab-based curriculum in Privacy-Preserving Medical AI & AI Security.",
      hero_location: "Tehran, Iran",
      hero_affiliation: "Islamic Azad University, Central Tehran Branch (IAUCTB)",
      hero_cta_cv_direct: "Download Updated CV (PDF)",
      hero_cta_cv_interactive: "Preview Interactive CV",
      hero_cta_certs: "Certificates archive (13)",
      hero_cta_cv_fa: "Persian CV (PDF)",
      hero_cta_cv_en: "English CV (PDF)",
      hero_cta_research: "Workbench & Research",
      hero_card_title: "Core Research Focus",
      profile_card_name: "Masoome Abouie Mehrizi",
      profile_card_affil: "Computer Science · IAUCTB Tehran",
      telemetry_repos: "GitHub: 2 Public Medical AI Repos",
      telemetry_orcid: "ORCID Verified · Updated Dec 2026",
      metric_1_label: "Macro ROC-AUC on Multimodal HAM10000 Triage (+13.2 pp Bal. Acc)",
      metric_2_label: "Verified Unique Dental Radiographs (2,491 Fixtures · Relational QA)",
      metric_3_label: "Volumes & Tested Labs in Privacy-Preserving Medical AI & Security",
      metric_4_label: "Active Medical AI Manuscripts + 13 Verified Credentials",
      ledger_kicker: "Featured Index",
      ledger_title: "Quick ledger of key tracks",
      showcase_kicker: "Interactive Credentials",
      showcase_title: "Four featured certificates in motion",
      home_certs_kicker: "Attached Credentials",
      home_certs_title: "Selected certificates and honors",
      home_certs_all: "Open all 13 & motion showcase",
      home_notes_title: "Latest research notes",
      home_notes_all: "Open Blog section",
      cert_stat_1: "Attached documents with PDF & archival preview",
      cert_stat_2: "International Stanford, DeepLearning.AI & MedAI credentials",
      cert_stat_3: "English archival translations (zero IDs, zero portrait photos)",
      cert_search_label: "Filter certificates",
      cert_search_ph: "Filter by title, issuer, or year...",
      cert_empty: "No certificates match your current filter.",
      filter_honors: "Honors & Festivals",
      btn_inspect: "Inspect",
      btn_open_pdf: "Open PDF",
      lb_prev: "Previous",
      lb_next: "Next",
      cv_page_kicker: "Academic Curriculum Vitae",
      cv_page_title: "Education, skills, and honors",
      cv_page_subtitle: "Academic trajectory, technical stack, verified awards, and print-ready A4 PDF downloads.",
      cv_jump_edu: "Education",
      cv_jump_skills: "Skills",
      cv_jump_honors: "Honors",
      cv_jump_downloads: "Preview & PDFs",
      cv_jump_certs: "13 Certificates",
      cv_quick_fa: "Persian CV (PDF)",
      cv_quick_en: "English CV (PDF)",
      cv_quick_preview: "Open A4 Preview",
      cv_preview_title: "Live Official A4 CV Preview",
      cv_preview_fa: "Persian CV (FA A4)",
      cv_preview_en: "English CV (EN A4)",
      cv_preview_open: "Open & Print",
      cv_preview_toggle_hide: "Hide Preview",
      cv_preview_toggle_show: "Show Preview",
      skill_filter_all: "All Domains",
      skill_filter_dl: "Deep Learning & Programming",
      skill_filter_sec: "AI Security & Privacy",
      skill_filter_vis: "Medical Vision & Data",
      skill_filter_sys: "Systems & Infrastructure",
      cred_strip_kicker: "Headline Credentials",
      cred_strip_title: "Core AI & Medical Credentials",
      wb_kicker: "Interactive Lab",
      wb_title: "AI Systems, Security & Calibration Workbench",
      wb_subtitle: "Explore the 12-volume Privacy-Preserving Medical AI & AI Security curriculum, verified multimodal HAM10000 ablations, and an interactive BraTS 2020 risk-coverage simulator.",
      wb_tab_curriculum: "12-Vol Privacy & Security Curriculum",
      wb_tab_ham: "HAM10000 Multimodal Benchmark",
      wb_tab_brats: "BraTS 2020 Uncertainty Simulator",
      about_kicker: "Profile & Research Vision",
      about_title: "About Me",
      about_subtitle: "Advancing research at the intersection of Medical AI, computer vision, and deep learning security.",
      about_p1: "Computer Science undergraduate (3rd semester) at Islamic Azad University, Central Tehran Branch and SAMPAD alumna (Farzanegan 1 Tehran), holding the Stanford Online & DeepLearning.AI Machine Learning Specialization, a 60-hour University of Tehran Python ML/DL certificate, and 2nd MedAI Summit credentials.",
      about_p2: "Experienced in PyTorch, MONAI, multimodal medical computer vision (EfficientNet-B0/Grad-CAM reaching 0.9513 Macro ROC-AUC on HAM10000), relational medical dataset curation (754 unique verified radiographs reconciled from 882 raw files), and CVAT Cloud annotation. Co-authoring two manuscripts under Dr. Farhang Hosseini and author of a 12-volume, lab-based curriculum in Privacy-Preserving Medical AI, AI Security, and healthcare cybersecurity.",
      pillar_1_title: "Privacy-Preserving Medical AI",
      pillar_1_desc: "Studying and implementing differential privacy (DP-SGD), federated learning, homomorphic encryption & SMPC alongside de-identified relational medical schemas and automated privacy CI guards.",
      pillar_2_title: "AI Security & Adversarial Robustness",
      pillar_2_desc: "Auditing deep vision models against adversarial attacks & defenses (FGSM/PGD, randomized smoothing), membership inference, IBM ART, Foolbox, and healthcare cybersecurity (IoMT, MITRE ATT&CK, NIST AI 100-2).",
      pillar_3_title: "Medical Vision, Uncertainty & XAI",
      pillar_3_desc: "Building leakage-free multimodal pipelines with PyTorch, MONAI, timm & OpenCV, probability calibration & uncertainty estimation (U-Net, Temperature Scaling, MC Dropout), and clinical explainability via Grad-CAM & SHAP.",
      research_kicker: "Scholarly Work",
      research_title: "Ongoing Research & Manuscripts in Preparation",
      research_subtitle: "Two active medical imaging research manuscripts supervised by Dr. Farhang Hosseini, complete with GitHub curation code, technical architecture modals, and BibTeX citations.",
      projects_kicker: "Applied Work",
      projects_title: "Selected Academic & Independent Projects",
      projects_subtitle: "From a 12-volume Privacy & AI Security mastery curriculum and multimodal HAM10000 triage to adversarial auditing and award-winning sustainability research.",
      notes_kicker: "Technical Notes",
      notes_title: "Short Research Notes",
      notes_subtitle: "Concise notes on adversarial robustness, uncertainty calibration in brain MRI, relational radiograph curation, and leakage-free multimodal triage.",
      now_kicker: "Current Focus",
      now_title: "What I am working on right now",
      now_subtitle: "A factual snapshot of active research, coursework, and academic availability (December 2026).",
      edu_kicker: "Academic Trajectory",
      edu_title: "Education & Academic Growth Timeline",
      edu_subtitle: "From SAMPAD Farzanegan 1 High School to specialized research in Medical AI and AI Security.",
      timeline_title: "Milestone Timeline (2018-2026 / 1397-1405)",
      cert_kicker: "Verified Credentials",
      cert_title: "Certificates, summits, and awards archive",
      cert_subtitle: "13 attached credentials with archival previews and downloadable PDFs. National ID numbers, Iranian document serial numbers, and portrait photos are permanently hidden in both English and Persian views.",
      filter_all: "All",
      filter_ai: "AI & Machine Learning",
      filter_medical: "Medical AI & Science",
      filter_tech: "Technical & Software",
      cert_verify_note: "Privacy & Spelling Note: National ID numbers, Iranian institutional serial numbers, and portrait photos have been permanently redacted across all previews and PDFs. In English view, the 6 originally Persian certificates render as clean English archival translations with no photo or ID numbers. International documents list name spellings as Masoome Abouie Mehrizi, Masoume Abouie Mehrizi, and Masoumeh Abouie Mehrizi.",
      skills_kicker: "Capabilities",
      skills_title: "Technical, AI & Security Skills",
      skills_subtitle: "A multidisciplinary stack spanning deep learning, medical vision, AI security, infrastructure, and leadership.",
      soft_skills_title: "Managerial & Core Competencies",
      languages_title: "Languages",
      honors_kicker: "Distinctions",
      honors_title: "Honors, Awards & Leadership",
      honors_subtitle: "Recognitions in mathematics competitions, national research festivals, and SAMPAD exhibition leadership.",
      cv_hub_kicker: "Print-Ready Editions",
      cv_hub_title: "CV Download Hub (Persian & English)",
      cv_hub_subtitle: "Official two-page A4 academic resumes plus a direct English link for international correspondence.",
      contact_kicker: "Direct Contact",
      contact_title: "Get in Touch & Send a Message",
      contact_subtitle: "Verified contact channels and a client-side email composer for research inquiries.",
      cv_fa_badge: "Persian Edition · A4 (Dec 2026)",
      cv_fa_title: "Full Academic & Professional CV (Persian)",
      cv_fa_desc: "Official two-page RTL resume covering 754-radiograph relational curation, BraTS 2020 uncertainty segmentation, 12-volume AI Security curriculum, and multimodal HAM10000 (0.9513 Macro ROC-AUC).",
      cv_en_badge: "English Academic · A4 (Dec 2026)",
      cv_en_title: "International Academic CV (English)",
      cv_en_desc: "Official two-page LTR academic CV with ORCID, live GitHub repositories, multimodal HAM10000 benchmarks, and manuscript details tailored for faculty inquiries and graduate applications.",
      btn_download_pdf: "Download PDF",
      btn_open_web: "Open Print-Ready Web CV",
      btn_copy_en_url: "Copy English Link (?lang=en)",
      direct_contact_title: "Direct Contact Channels",
      label_email: "Email",
      label_phone: "Phone",
      label_telegram: "Telegram",
      btn_copy: "Copy",
      btn_copy_id: "Copy ID",
      btn_copy_bibtex: "Copy BibTeX",
      btn_copy_apa: "Copy APA",
      btn_verify: "Verify Online",
      btn_case_study: "Technical Architecture",
      btn_cite: "Cite / BibTeX",
      btn_arxiv_soon: "arXiv Preprint (Forthcoming)",
      btn_arxiv_open: "View arXiv Preprint",
      btn_github: "Code on GitHub",
      btn_read_note: "Read Note",
      composer_title: "Quick Message Composer (Email)",
      form_name_label: "Full Name",
      form_name_ph: "e.g. Dr. Sarah Miller",
      form_subject_label: "Subject",
      form_subject_ph: "Research collaboration inquiry: Medical AI Security",
      form_body_label: "Message",
      form_body_ph: "Write your message here...",
      form_submit: "Open Pre-filled Email",
      form_note: "This form works completely client-side with no server. It opens a pre-filled draft in your default email app.",
      footer_copy: "© 2026 Masoome Abouie Mehrizi: Built strictly from verified academic CV records.",
      footer_top: "Back to top",
      supervisor_label: "Supervisor:",
      toast_copied: "Copied to clipboard:",
      toast_mail: "Opening your email client with the draft message.",
      toast_copy_fail: "Could not copy automatically. Please copy manually.",
      id_label: "ID:",
      modal_arch_kicker: "Technical Architecture & Case Study",
      modal_cite_kicker: "Citation & BibTeX",
      modal_note_kicker: "Technical Research Note",
      modal_pipeline_heading: "System Pipeline & Architecture",
      modal_highlights_heading: "Implementation & Quality Control Highlights",
      modal_challenges_heading: "Engineering Challenges & Mitigations",
      modal_apa_heading: "Formatted Reference (APA)",
      modal_bibtex_heading: "BibTeX Entry",
      modal_cite_note: "This manuscript is currently in preparation under Dr. Farhang Hosseini. Once released as an arXiv preprint, the direct URL and DOI will be linked here.",
      modal_takeaways_heading: "Key Takeaways",
      model_col_name: "Model / Approach",
      model_col_input: "Input Modality",
      model_col_nonlinear: "Non-Linear Capacity",
      model_col_explain: "Clinical Explainability",
      model_col_role: "Pipeline Role"
    }
  };

  /* --------------------------------------------------------------------------
     2. Factual Data Stores (100% Preserved, Zero GPA, Zero Em Dashes)
     -------------------------------------------------------------------------- */

  var researchData = [
    {
      id: "dental-implant",
      preprintUrl: "",
      repoUrl: "https://github.com/Abouie2006/dental-implant-radiograph-curation",
      badge: { fa: "مقاله علمی در حال تکمیل", en: "Manuscript in Preparation" },
      title: {
        fa: "۱. شناسایی برند ایمپلنت‌های دندانی با استفاده از هوش مصنوعی و بینایی ماشین",
        en: "1. AI-Based Dental Implant Brand Identification"
      },
      supervisor: { fa: "دکتر فرهنگ حسینی", en: "Dr. Farhang Hosseini" },
      supervisorEmail: "F.hosseini@FHIT.ir",
      bullets: {
        fa: [
          "سازماندهی، آماده‌سازی و استانداردسازی مجموعه‌داده رادیوگرافی دندانپزشکی شامل ۷۵۴ تصویر رادیوگرافی تاییدشده از نماهای پری‌آپیکال (PA) و پانورامیک (PANO) و مدیریت پروژه حاشیه‌نویسی در CVAT Cloud (ترسیم Bounding Box و کنترل سازگاری برچسب‌ها).",
          "طراحی مدل داده رابطه‌ای (بیمار / ایمپلنت / تصویر / پیوند / حاشیه‌نویسی) برای جلوگیری از شمارش تکراری فریم‌ها و تطبیق ۸۸۲ فایل خام به ۷۵۴ رادیوگرافی یکتای تاییدشده (۶۴۵ بیمار، ۲٬۴۹۱ ایمپلنت تاییدشده، ۷ برند).",
          "توسعه ابزار کنترل کیفیت خودکار و حفظ حریم خصوصی در پایتون (راستی‌آزمای ساختار پایگاه‌داده، بی‌هویت‌سازی مسیر فایل‌ها، تست واحد با گارد حریم خصوصی و CI)؛ فقط آمار تجمیعی منتشر می‌شود."
        ],
        en: [
          "Organized, curated, and standardized a dental radiograph dataset of 754 verified radiographs across periapical (PA) and panoramic (PANO) views, and managed the CVAT Cloud annotation project (structured Bounding Box localization and label-consistency audits).",
          "Designed a 5-entity relational data model (patient / implant / image / link / annotation) to eliminate duplicate-frame counting, reconciling 882 raw files into 754 unique verified radiographs (645 patients; 2,491 verified implant fixtures; 7 brands).",
          "Built automated QA and privacy tooling in Python (schema/referential-integrity verifier, file-path de-identification, unit tests with a privacy guard, CI); only aggregate statistics are published."
        ]
      },
      tools: ["Python", "CVAT Cloud", "PyTorch", "MONAI", "Relational Schema", "Privacy CI"],
      apa: "Abouie Mehrizi, M., & Hosseini, F. (2026). AI-Based Dental Implant Brand Identification: Relational Radiographic Curation, De-Identification QA, and Computer Vision [Manuscript in preparation]. Code: https://github.com/Abouie2006/dental-implant-radiograph-curation | ORCID: https://orcid.org/0009-0004-6214-1332",
      bibtex: "@unpublished{abouie2026implant,\n  author = {Abouie Mehrizi, Masoome and Hosseini, Farhang},\n  title  = {AI-Based Dental Implant Brand Identification: Relational Radiographic Curation, De-Identification QA, and Computer Vision},\n  year   = {2026},\n  note   = {Manuscript in preparation; 754 verified radiographs (645 patients, 2,491 fixtures, 7 brands); supervised by Dr. Farhang Hosseini (F.hosseini@FHIT.ir)},\n  orcid  = {0009-0004-6214-1332},\n  url    = {https://github.com/Abouie2006/dental-implant-radiograph-curation}\n}"
    },
    {
      id: "brain-mri",
      preprintUrl: "",
      repoUrl: "",
      badge: { fa: "مقاله علمی در حال تکمیل", en: "Manuscript in Preparation" },
      title: {
        fa: "۲. کالیبراسیون، عدم‌قطعیت و قابلیت اعتماد بخش‌بندی تومور مغزی در MRI",
        en: "2. Calibration, Uncertainty & Selective Reliability of Brain Tumor MRI Segmentation"
      },
      supervisor: { fa: "دکتر فرهنگ حسینی", en: "Dr. Farhang Hosseini" },
      supervisorEmail: "F.hosseini@FHIT.ir",
      bullets: {
        fa: [
          "ارزیابی بیمارمحور کالیبراسیون احتمال، برآورد عدم‌قطعیت و ارجاع انتخابی بخش‌بندی‌های نامطمئن در مجموعه‌داده BraTS 2020 تحت تخریب کنترل‌شده تصویر (نویز، تاری، افت کنتراست) با معماری U-Net، Temperature Scaling و Monte Carlo Dropout.",
          "پروتکل آزمایش شامل تقسیم داده در سطح بیمار (بدون نشت)، معیارهای Dice/HD95، کالیبراسیون ECE/NLL/Brier، توان شناسایی خطا (AUROC)، تحلیل ریسک–پوشش و فاصله اطمینان بوت‌استرپ است."
        ],
        en: [
          "Patient-level evaluation of probability calibration, uncertainty estimation, and selective referral of unreliable segmentations on BraTS 2020 under controlled image degradation (noise, blur, contrast loss) using U-Net, Temperature Scaling, and Monte Carlo Dropout.",
          "Evaluation protocol covers patient-level splits (zero data leakage), Dice/HD95, ECE/NLL/Brier calibration, error-detection AUROC, risk-coverage analysis, and bootstrap confidence intervals."
        ]
      },
      tools: ["BraTS 2020", "U-Net", "Monte Carlo Dropout", "Temperature Scaling", "ECE / Dice / HD95"],
      apa: "Abouie Mehrizi, M., & Hosseini, F. (2026). Calibration, Uncertainty & Selective Reliability of Brain Tumor MRI Segmentation on BraTS 2020 [Manuscript in preparation]. ORCID: https://orcid.org/0009-0004-6214-1332",
      bibtex: "@unpublished{abouie2026brainmri,\n  author = {Abouie Mehrizi, Masoome and Hosseini, Farhang},\n  title  = {Calibration, Uncertainty and Selective Reliability of Brain Tumor MRI Segmentation},\n  year   = {2026},\n  note   = {Manuscript in preparation on BraTS 2020 (U-Net, Temperature Scaling, Monte Carlo Dropout); supervised by Dr. Farhang Hosseini (F.hosseini@FHIT.ir)},\n  orcid  = {0009-0004-6214-1332},\n  url    = {https://abouie2006.github.io/?lang=en#research}\n}"
    }
  ];

  var projectsData = [
    {
      id: "privacy-curriculum",
      badge: { fa: "مجموعه ۱۲‌جلدی و ۱۲ آزمایشگاه", en: "12 Volumes · 12 Tested Labs" },
      date: { fa: "پروژه مستقل · ۱۴۰۵", en: "Self-directed · 2026" },
      title: {
        fa: "دوره جامع ۱۲‌جلدی و ۱۲ آزمایشگاه عملی Privacy-Preserving Medical AI & AI Security",
        en: "Privacy-Preserving Medical AI & AI Security Mastery Curriculum (12 Volumes, 12 Labs)"
      },
      bullets: {
        fa: [
          "تألیف و راستی‌آزمایی دوره‌ای آزمایشگاه‌محور از مهندسی داده پزشکی و یادگیری عمیق تا حریم خصوصی تفاضلی (DP-SGD)، یادگیری فدرال، رمزنگاری همومورفیک و SMPC، حملات و دفاع‌های خصمانه (FGSM/PGD، Randomized Smoothing)، استنتاج عضویت و امنیت سایبری سلامت (IoMT، MITRE ATT&CK).",
          "پیاده‌سازی ۱۲ آزمایشگاه اجرایی با تست خودکار شامل پیش‌بینی همدیس و کالیبراسیون، SHAP/Grad-CAM و پروژه جامع MediGuard AI (احراز هویت JWT/RBAC، دفتر ممیزی، پایش رانش)؛ هم‌راستا با NIST AI 100-2، MITRE ATLAS، OWASP LLM Top 10، HIPAA/GDPR و EU AI Act."
        ],
        en: [
          "Authored and verified a lab-based curriculum spanning medical-data engineering and deep learning to differential privacy (DP-SGD), federated learning, homomorphic encryption / SMPC, adversarial attacks & defenses (FGSM/PGD, randomized smoothing), membership inference, and healthcare cybersecurity (IoMT, MITRE ATT&CK).",
          "Implemented 12 runnable, assert-tested labs including conformal prediction/calibration, SHAP/Grad-CAM, and the secured MediGuard AI capstone (JWT/RBAC, audit ledger, drift monitoring); aligned with NIST AI 100-2, MITRE ATLAS, OWASP LLM Top 10, HIPAA/GDPR, and FDA/EU AI Act."
        ]
      },
      tools: ["Python", "PyTorch", "MONAI", "DP-SGD / FL", "HE / SMPC", "NIST / ATLAS"],
      repoUrl: "https://github.com/Abouie2006"
    },
    {
      id: "ham10000",
      badge: { fa: "بنچمارک چندوجهی · 0.9513 AUC", en: "Multimodal Benchmark · 0.9513 AUC" },
      date: { fa: "اسفند ۱۴۰۴ – دی ۱۴۰۵ (Mar-Dec 2026)", en: "Mar - Dec 2026" },
      title: {
        fa: "تریاژ چندوجهی ضایعات پوستی و هوش مصنوعی توضیح‌پذیر (HAM10000)",
        en: "Multimodal Skin Lesion Triage & Explainable AI (HAM10000)"
      },
      bullets: {
        fa: [
          "توسعه پایپ‌لاین چندوجهی بدون نشت داده روی HAM10000 (۱۰٬۰۱۵ تصویر از ۷٬۴۷۰ ضایعه یکتا با تفکیک StratifiedGroupKFold و حذف نشت dx_type)؛ ادغام ویژگی‌های EfficientNet-B0 با MLP داده‌های بالینی و کسب Macro ROC-AUC = 0.9513، Balanced Accuracy = 71.1% (بهبود ۱۳٫۲ واحدی) و Macro F1 = 0.6615 در آزمون (n=2,004).",
          "اجرای مطالعه تطبیقی سه‌گانه یادگیری ماشین کلاسیک (۲۱ ویژگی درموسکوپی OpenCV و ابرداده بالینی) و توسعه وب‌اپلیکیشن دوزبانه و داکرایزشده Streamlit مجهز به نقشه‌های حرارتی Grad-CAM، هشدار تریاژ ملانوما و تست‌های واحد صحت داده."
        ],
        en: [
          "Built a leakage-free multimodal pipeline on HAM10000 (10,015 images; 7,470 unique lesions grouped via StratifiedGroupKFold; dx_type target leakage excluded), fusing EfficientNet-B0 embeddings with a clinical metadata MLP under class-weighted loss to reach 0.9513 Macro ROC-AUC, 71.1% Balanced Accuracy (+13.2 pp vs. classical fusion), and 0.6615 Macro F1 on held-out lesions (n=2,004).",
          "Benchmarked 3-way classical ML ablations (21 OpenCV dermoscopic features + metadata) and deployed a Dockerized bilingual (EN/FA) Streamlit clinical triage demo with counterfactual Grad-CAM heatmaps and automated integrity unit tests."
        ]
      },
      tools: ["PyTorch", "timm (EfficientNet-B0)", "Grad-CAM", "OpenCV", "Streamlit", "Docker"],
      repoUrl: "https://github.com/Abouie2006/skin-lesion-multimodal-ai"
    },
    {
      id: "adversarial-lab",
      badge: { fa: "مطالعه و پیاده‌سازی تخصصی", en: "Applied Security Lab" },
      date: { fa: "۱۴۰۵ (2026 · فعال)", en: "2026 · Active" },
      title: {
        fa: "آزمایشگاه امنیت هوش مصنوعی و ممیزی مقاومت خصمانه (IBM ART & Foolbox)",
        en: "Adversarial ML & Clinical Vision Robustness Lab (IBM ART & Foolbox)"
      },
      bullets: {
        fa: [
          "ممیزی حساسیت مدل‌های بینایی ماشین پزشکی در برابر اغتشاشات محدود خصمانه (FGSM/PGD) و بررسی پایداری نقشه‌های توجه Grad-CAM تحت تغییر و نویز.",
          "پیاده‌سازی محیط آزمایش تکرارپذیر مبتنی بر Docker، Linux، IBM ART و Foolbox برای ارزیابی دفاعی مدل."
        ],
        en: [
          "Auditing clinical vision model sensitivity to norm-bounded perturbations (FGSM/PGD) and checking Grad-CAM attribution drift under perturbation and noise.",
          "Building reproducible defensive evaluation workflows with Docker, Linux, IBM ART, and Foolbox."
        ]
      },
      tools: ["AI Security", "IBM ART", "Foolbox", "Docker", "Linux"],
      repoUrl: "https://github.com/Abouie2006"
    },
    {
      id: "bioplastic",
      badge: { fa: "اثر شایسته تقدیر", en: "Commended Research Work" },
      date: { fa: "آذر ۱۳۹۸ (Dec 2019)", en: "December 2019" },
      title: {
        fa: "تولید پلاستیک سبز از شیر (پژوهش زیست‌محیطی)",
        en: "Production of Green Bioplastic from Milk"
      },
      bullets: {
        fa: [
          "کسب عنوان «اثر شایسته تقدیر» کمیته داوران علمی در یازدهمین جشنواره پژوهش و نوآوری در مدیریت شهری (برج میلاد تهران).",
          "همراه با حضور در کارگاه تخصصی شیمی سبز هجدهمین نمایشگاه علمی-پژوهشی «آفتاب» دبیرستان فرزانگان ۱ تهران."
        ],
        en: [
          "Awarded \"Commended Research Work\" by the Scientific Jury at the 11th Tehran Urban Management Research & Innovation Festival (Milad Tower).",
          "Complemented by the Green Chemistry Workshop at the 18th Aftab Scientific-Research Exhibition, Farzanegan 1 Tehran."
        ]
      },
      tools: ["Green Chemistry", "Sustainability", "Milad Tower"],
      repoUrl: ""
    }
  ];

  var curriculumData = [
    { vol: "01", domain: "foundations", lab: "lab_01_clinical_ehr_engine.py", std: "HIPAA De-ID · Pytest",
      title: { fa: "مهندسی نرم‌افزار پایتون برای AI پزشکی", en: "Python Software Engineering for Medical AI" },
      desc: { fa: "طراحی پایپ‌لاین‌های پاک، ماژولار، تایپ‌شده و تست‌پذیر برای داده‌های بالینی و EHR همراه با لاگ‌گیری و اعتبارسنجی اسکیما.", en: "Type-safe, modular, assert-tested Python engineering for clinical EHR ingestion, schema checks, and audit logging." } },
    { vol: "02", domain: "foundations", lab: "lab_02_biostatistics_survival_trial.py", std: "TRIPOD · Bootstrap CI",
      title: { fa: "مبانی ریاضی، بهینه‌سازی و آمار زیستی", en: "Math, Optimization & Biostatistical Foundations" },
      desc: { fa: "آمار استنباطی، فاصله اطمینان بوت‌استرپ، تحلیل بقا، آزمون‌های فرضیه بالینی و محاسبه توان آماری.", en: "Biostatistics, survival analysis, bootstrap confidence intervals, optimization, and clinical trial hypothesis testing." } },
    { vol: "03", domain: "foundations", lab: "lab_03_clinical_scoring_and_pipeline.py", std: "FHIR · HL7 · Leakage Guard",
      title: { fa: "پزشکی بالینی و مهندسی داده‌های سلامت", en: "Clinical Medicine & Healthcare Data Engineering" },
      desc: { fa: "مدل‌سازی داده‌های بالینی، کنترل نشت داده در سطح بیمار، استانداردسازی کدهای پزشکی و امتیازدهی ریسک.", en: "Clinical scoring, patient-level leakage prevention, missingness handling, and interoperable healthcare schemas." } },
    { vol: "04", domain: "foundations", lab: "lab_04_clinical_ml_benchmark.py", std: "scikit-learn · StratifiedGroupKFold",
      title: { fa: "یادگیری ماشین کلاسیک در پزشکی", en: "Classical Machine Learning in Medicine" },
      desc: { fa: "بنچمارک الگوریتم‌های خطی، درختی و Ensemble، کالیبراسیون احتمال، منحنی‌های ROC/PR و ارزیابی گروهی.", en: "Classical ML benchmarking, ensemble baselines, probability calibration, imbalanced metrics, and group-aware CV." } },
    { vol: "05", domain: "foundations", lab: "lab_05_deep_learning_clinical_models.py", std: "PyTorch · Loss Weighting",
      title: { fa: "معماری‌های یادگیری عمیق برای سلامت", en: "Deep Learning Architectures for Healthcare" },
      desc: { fa: "شبکه‌های عصبی عمیق، انتقال یادگیری، تابع زیان وزن‌دار کلاس، ادغام چندوجهی و منظم‌سازی.", en: "Deep clinical neural networks, transfer learning, class-weighted losses, regularization, and multimodal fusion." } },
    { vol: "06", domain: "foundations", lab: "lab_06_imaging_biosignals_genomics.py", std: "MONAI · DICOM · Multi-Omics",
      title: { fa: "تصویربرداری پزشکی، بیوسیگنال و چند-اومیکس", en: "Medical Imaging, Biosignals & Multi-Omics" },
      desc: { fa: "پیش‌پردازش تصاویر پزشکی، سیگنال‌های ECG/EEG، تلفیق ویژگی و ملاحظات خصوصی‌سازی متادیتای DICOM.", en: "Imaging preprocessing, biosignal feature pipelines, multi-omics integration, and DICOM metadata scrubbing." } },
    { vol: "07", domain: "security", lab: "lab_07_clinical_nlp_rag_guardrails.py", std: "OWASP LLM Top 10",
      title: { fa: "پردازش زبان بالینی و امنیت LLM پزشکی", en: "Clinical NLP & Medical LLMs with Guardrails" },
      desc: { fa: "ارزیابی RAG بالینی، محافظت در برابر تزریق پرامپت (Prompt Injection)، کنترل توهم و جلوگیری از افشای PHI.", en: "Clinical NLP/RAG pipelines with OWASP LLM Top 10 guardrails against prompt injection, hallucination, and PHI leakage." } },
    { vol: "08", domain: "privacy", lab: "lab_08_differential_privacy_fl_he_smpc.py", std: "DP-SGD · FL · HE · SMPC",
      title: { fa: "هوش مصنوعی پزشکی حافظ حریم خصوصی", en: "Privacy-Preserving Medical AI (DP, FL, HE, SMPC)" },
      desc: { fa: "پیاده‌سازی عملی حریم خصوصی تفاضلی (DP-SGD)، تجمیع فدرال، رمزنگاری همومورفیک و محاسبات چندطرفه امن (SMPC).", en: "Hands-on differential privacy (DP-SGD), federated learning aggregation, homomorphic encryption, and SMPC protocols." } },
    { vol: "09", domain: "security", lab: "lab_09_adversarial_privacy_attacks_defenses.py", std: "NIST AI 100-2 · MITRE ATLAS",
      title: { fa: "امنیت AI، حملات خصمانه و استنتاج عضویت", en: "AI Security, Adversarial ML & Privacy Attacks" },
      desc: { fa: "ارزیابی حملات FGSM/PGD، دفاع با Randomized Smoothing، حملات استنتاج عضویت (MIA) و نگاشت به MITRE ATLAS.", en: "FGSM/PGD adversarial audits, randomized smoothing defenses, membership inference testing, and ATLAS threat modeling." } },
    { vol: "10", domain: "security", lab: "lab_10_iomt_hospital_cyber_defense.py", std: "MITRE ATT&CK · Zero Trust",
      title: { fa: "امنیت سایبری سلامت، IoMT و دفاع بیمارستانی", en: "Healthcare Cybersecurity, IoMT & Hospital Defense" },
      desc: { fa: "تحلیل تهدید تجهیزات پزشکی متصل (IoMT)، تقسیم‌بندی شبکه بیمارستانی، کشف ناهنجاری و ماتریس MITRE ATT&CK.", en: "IoMT threat defense, hospital network segmentation, anomaly telemetry, and MITRE ATT&CK incident mapping." } },
    { vol: "11", domain: "mlops", lab: "lab_11_xai_causal_fairness_conformal.py", std: "EU AI Act · FDA · Conformal",
      title: { fa: "عدم‌قطعیت، XAI، علیت، انصاف و رگولاتوری", en: "Trustworthy AI: XAI, Uncertainty, Fairness & Regulation" },
      desc: { fa: "پیش‌بینی همدیس (Conformal Prediction)، کالیبراسیون، SHAP/Grad-CAM، بررسی انصاف زیرگروه‌ها و انطباق قانونی.", en: "Conformal prediction sets, calibration checks, SHAP/Grad-CAM explainability, subgroup fairness, and FDA/EU AI Act readiness." } },
    { vol: "12", domain: "mlops", lab: "lab_12_mediguard_capstone.py", std: "JWT/RBAC · Audit Ledger · Drift",
      title: { fa: "پروژه جامع MediGuard AI و MLOps امن", en: "MediGuard AI Capstone & Regulated Medical MLOps" },
      desc: { fa: "یکپارچه‌سازی احراز هویت JWT/RBAC، دفتر ممیزی تغییرناپذیر، پایش رانش داده و انتشار امن مدل پزشکی.", en: "End-to-end secured clinical AI capstone combining JWT/RBAC access control, tamper-evident audit ledger, and drift monitoring." } }
  ];

  var coreCredsData = [
    {
      badge: { fa: "استنفورد و DeepLearning.AI", en: "Stanford & DeepLearning.AI" },
      title: { fa: "Machine Learning Specialization (تخصص ۳گانه)", en: "Machine Learning Specialization (3-Course)" },
      meta: { fa: "آذر ۱۴۰۵ (Dec 2026) · مدرس: Andrew Ng", en: "Dec 9, 2026 · Instructor: Andrew Ng" },
      idText: "ID: JFWPA4PKE8FV",
      verifyUrl: "https://coursera.org/verify/specialization/JFWPA4PKE8FV",
      inspectSlug: "cert-stanford-ml-specialization"
    },
    {
      badge: { fa: "دانشگاه تهران · ۶۰ ساعت", en: "University of Tehran · 60 Hours" },
      title: { fa: "برنامه‌نویسی پایتون با رویکرد یادگیری ماشین و عمیق", en: "Python Programming with ML & DL (Hybrid)" },
      meta: { fa: "اردیبهشت ۱۴۰۵ (May 2026) · دانشکدگان میان‌رشته‌ای", en: "May 2026 · Interdisciplinary Science & Tech" },
      idText: "License: 813-41048 · Serial: 0415364",
      verifyUrl: "",
      inspectSlug: ""
    },
    {
      badge: { fa: "اجلاس بین‌المللی سلامت", en: "International Healthcare Summit" },
      title: { fa: "دومین اجلاس بین‌المللی هوش مصنوعی در سلامت (2nd MedAI Summit)", en: "2nd MedAI Summit: AI in Healthcare" },
      meta: { fa: "آبان ۱۴۰۵ (Oct 28-30, 2026) · مجازی", en: "Oct 28-30, 2026 · Virtual" },
      idText: "ID: MEDAI26-40D7AC",
      verifyUrl: "https://medaisummit.ir/verify",
      inspectSlug: "cert-medai-summit-2026"
    }
  ];

  /* All 13 certificates populate the Certificates motion scrolling showcase dynamically from certificationsData */

  var ledgerData = [
    {
      num: "01",
      title: { fa: "شناسایی برند ایمپلنت دندانی (مدل داده رابطه‌ای)", en: "Dental Implant Brand Identification (Relational QA)" },
      sub: { fa: "۷۵۴ رادیوگرافی تاییدشده از ۸۸۲ خام · ۲٬۴۹۱ ایمپلنت · ۷ برند · Privacy CI", en: "754 verified from 882 raw · 2,491 fixtures · 7 brands · Privacy CI" },
      meta: { fa: "مقاله + GitHub", en: "Manuscript + Repo" },
      action: "case",
      target: "dental-implant",
      color: "#76b2fa"
    },
    {
      num: "02",
      title: { fa: "کالیبراسیون و عدم‌قطعیت بخش‌بندی تومور مغزی", en: "Brain Tumor MRI Calibration & Uncertainty" },
      sub: { fa: "BraTS 2020 · U-Net · Temperature Scaling · MC Dropout · Dice/HD95/ECE", en: "BraTS 2020 · U-Net · Temperature Scaling · MC Dropout · Dice/HD95/ECE" },
      meta: { fa: "مقاله فعال", en: "Manuscript" },
      action: "case",
      target: "brain-mri",
      color: "#66ceca"
    },
    {
      num: "03",
      title: { fa: "تریاژ چندوجهی ضایعات پوستی HAM10000", en: "Multimodal Skin Lesion Triage (HAM10000)" },
      sub: { fa: "EfficientNet-B0 + MLP · Macro ROC-AUC 0.9513 · +13.2 pp Bal. Acc · Docker", en: "EfficientNet-B0 + MLP · Macro ROC-AUC 0.9513 · +13.2 pp Bal. Acc · Docker" },
      meta: { fa: "بنچمارک + GitHub", en: "Benchmark + Repo" },
      action: "case",
      target: "ham10000",
      color: "#66d0a2"
    },
    {
      num: "04",
      title: { fa: "دوره ۱۲‌جلدی حریم خصوصی و امنیت هوش مصنوعی پزشکی", en: "12-Volume Privacy & AI Security Curriculum" },
      sub: { fa: "DP-SGD · FL · HE/SMPC · FGSM/PGD · IoMT · MediGuard AI Capstone", en: "DP-SGD · FL · HE/SMPC · FGSM/PGD · IoMT · MediGuard AI Capstone" },
      meta: { fa: "۱۲ آزمایشگاه", en: "12 Labs" },
      action: "case",
      target: "privacy-curriculum",
      color: "#c498f2"
    },
    {
      num: "05",
      title: { fa: "تخصص استنفورد، دانشگاه تهران (۶۰ ساعت) و MedAI Summit", en: "Stanford ML, UT (60h) & 2nd MedAI Summit" },
      sub: { fa: "Andrew Ng · آرشیو ۱۳ مدرک پاک‌سازی‌شده و نسخه انگلیسی", en: "Andrew Ng · 13-certificate redacted archive" },
      meta: { fa: "مستندات رسمی", en: "Credentials" },
      action: "view",
      target: "certificates",
      color: "#dec686"
    }
  ];

  var nowData = [
    {
      num: "01",
      tag: { fa: "نگارش مقاله", en: "Manuscripts" },
      title: {
        fa: "تکمیل دو مقاله تصویربرداری پزشکی زیر نظر دکتر فرهنگ حسینی",
        en: "Advancing two medical imaging manuscripts under Dr. Farhang Hosseini"
      },
      desc: {
        fa: "تکمیل تحلیل و مستندسازی پالایش رابطه‌ای ۷۵۴ رادیوگرافی ایمپلنت دندانی (۶۴۵ بیمار، ۲٬۴۹۱ ایمپلنت) و اجرای پروتکل کالیبراسیون و عدم‌قطعیت روی BraTS 2020 با U-Net، Temperature Scaling و MC Dropout.",
        en: "Completing manuscript drafts for the 754-radiograph relational dental implant dataset (645 patients, 2,491 fixtures) and running the BraTS 2020 calibration & selective reliability protocol (U-Net, Temperature Scaling, MC Dropout)."
      }
    },
    {
      num: "02",
      tag: { fa: "امنیت AI و حریم خصوصی", en: "AI Security & Privacy" },
      title: {
        fa: "توسعه آزمایشگاه‌های ۱۲‌جلدی و MediGuard AI",
        en: "Refining the 12-volume Privacy & AI Security curriculum and MediGuard AI"
      },
      desc: {
        fa: "تکمیل سناریوهای DP-SGD، یادگیری فدرال، حملات خصمانه (FGSM/PGD)، دفاع IoMT و هم‌راستاسازی با چارچوب‌های NIST AI 100-2، MITRE ATLAS، OWASP LLM Top 10 و EU AI Act.",
        en: "Expanding runnable tests for DP-SGD, federated learning, adversarial audits (FGSM/PGD), IoMT defense, and alignment with NIST AI 100-2, MITRE ATLAS, OWASP LLM Top 10, and EU AI Act."
      }
    },
    {
      num: "03",
      tag: { fa: "تحصیل دانشگاهی", en: "University" },
      title: {
        fa: "نیمسال سوم کارشناسی علوم کامپیوتر (IAUCTB)",
        en: "3rd Semester B.Sc. Computer Science at IAUCTB"
      },
      desc: {
        fa: "ادامه دروس پایه علوم کامپیوتر پس از تکمیل گواهی سه‌گانه Machine Learning Specialization استنفورد (آذر ۱۴۰۵)، دوره ۶۰ ساعته پایتون و یادگیری عمیق دانشگاه تهران و حضور در دومین اجلاس بین‌المللی 2nd MedAI Summit.",
        en: "Advancing core CS coursework after completing the Stanford & DeepLearning.AI ML Specialization (Dec 2026), UT 60h Python ML/DL course, and 2nd MedAI Summit."
      }
    },
    {
      num: "04",
      tag: { fa: "همکاری علمی", en: "Collaboration" },
      title: {
        fa: "آمادگی برای پروژه‌های بین‌المللی و فرصت‌های پژوهشی",
        en: "Open to international research collaborations"
      },
      desc: {
        fa: "استقبال از پروژه‌ها و گفتگوهای علمی در محورهای Privacy-Preserving Medical AI، AI Security، کالیبراسیون عدم‌قطعیت و تصویربرداری پزشکی قابل اعتماد.",
        en: "Welcoming scholarly collaborations centered on Privacy-Preserving Medical AI, AI Security, uncertainty calibration, and trustworthy healthcare imaging."
      }
    }
  ];

  /* --------------------------------------------------------------------------
     3. Gradient-Free SVG Builders (Solid Colors + feGaussianBlur Discs)
     -------------------------------------------------------------------------- */

  function buildFlowSvg(steps) {
    var boxW = 148;
    var boxH = 86;
    var gap = 36;
    var padX = 18;
    var totalW = padX * 2 + steps.length * boxW + (steps.length - 1) * gap;
    var totalH = 128;

    var parts = [];
    parts.push("<svg viewBox=\"0 0 " + totalW + " " + totalH + "\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pipeline architecture diagram\">");

    for (var i = 0; i < steps.length; i++) {
      var x = padX + i * (boxW + gap);
      var y = 20;
      var s = steps[i];

      parts.push("<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + boxW + "\" height=\"" + boxH + "\" rx=\"14\" fill=\"#0f1f38\" stroke=\"" + s.color + "\" stroke-width=\"1.8\"/>");
      parts.push("<circle cx=\"" + (x + 20) + "\" cy=\"" + (y + 20) + "\" r=\"10\" fill=\"" + s.color + "\" opacity=\"0.2\"/>");
      parts.push("<text x=\"" + (x + 20) + "\" y=\"" + (y + 24) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, Segoe UI, sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"" + s.color + "\">" + (i + 1) + "</text>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 49) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, Segoe UI, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f0f4fa\">" + escapeHtml(s.title) + "</text>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 68) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, Segoe UI, sans-serif\" font-size=\"9.8\" fill=\"#a8b8d0\">" + escapeHtml(s.sub) + "</text>");

      if (i < steps.length - 1) {
        var ax1 = x + boxW + 4;
        var ax2 = x + boxW + gap - 6;
        var ay = y + boxH / 2;
        parts.push("<line x1=\"" + ax1 + "\" y1=\"" + ay + "\" x2=\"" + ax2 + "\" y2=\"" + ay + "\" stroke=\"" + s.color + "\" stroke-width=\"2\"/>");
        parts.push("<polygon points=\"" + (ax2 + 3) + "," + ay + " " + (ax2 - 4) + "," + (ay - 4.5) + " " + (ax2 - 4) + "," + (ay + 4.5) + "\" fill=\"" + steps[i + 1].color + "\"/>");
      }
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function buildPlateSvg(steps) {
    var boxW = 128;
    var boxH = 108;
    var gap = 28;
    var padX = 16;
    var totalW = padX * 2 + steps.length * boxW + (steps.length - 1) * gap;
    var totalH = 152;
    var parts = [];
    parts.push("<svg viewBox=\"0 0 " + totalW + " " + totalH + "\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">");
    parts.push("<rect x=\"0\" y=\"0\" width=\"" + totalW + "\" height=\"" + totalH + "\" rx=\"14\" fill=\"#071022\"/>");

    for (var i = 0; i < steps.length; i++) {
      var x = padX + i * (boxW + gap);
      var y = 22;
      var s = steps[i];
      parts.push("<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + boxW + "\" height=\"" + boxH + "\" rx=\"14\" fill=\"#101f3a\" stroke=\"" + s.color + "\" stroke-width=\"1.6\"/>");
      parts.push("<circle cx=\"" + (x + boxW / 2) + "\" cy=\"" + (y + 34) + "\" r=\"16\" fill=\"" + s.color + "\" opacity=\"0.2\"/>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 38) + "\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"" + s.color + "\">0" + (i + 1) + "</text>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 70) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#f0f4fa\">" + escapeHtml(s.label) + "</text>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 90) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, sans-serif\" font-size=\"10\" fill=\"#a8b8d0\">" + escapeHtml(s.sub) + "</text>");

      if (i < steps.length - 1) {
        var ax1 = x + boxW + 4;
        var ax2 = x + boxW + gap - 6;
        var ay = y + boxH / 2;
        parts.push("<line x1=\"" + ax1 + "\" y1=\"" + ay + "\" x2=\"" + ax2 + "\" y2=\"" + ay + "\" stroke=\"" + s.color + "\" stroke-width=\"1.8\"/>");
        parts.push("<polygon points=\"" + (ax2 + 3) + "," + ay + " " + (ax2 - 4) + "," + (ay - 4) + " " + (ax2 - 4) + "," + (ay + 4) + "\" fill=\"" + steps[i + 1].color + "\"/>");
      }
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function buildLedgerThumbSvg(color, num) {
    return (
      "<svg viewBox=\"0 0 240 112\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">" +
        "<rect width=\"240\" height=\"112\" rx=\"12\" fill=\"#0b162c\"/>" +
        "<rect x=\"16\" y=\"20\" width=\"64\" height=\"72\" rx=\"10\" fill=\"#132340\" stroke=\"" + color + "\" stroke-width=\"1.5\"/>" +
        "<circle cx=\"48\" cy=\"56\" r=\"16\" fill=\"" + color + "\" opacity=\"0.22\"/>" +
        "<text x=\"48\" y=\"60\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12\" font-weight=\"700\" fill=\"" + color + "\">" + escapeHtml(num) + "</text>" +
        "<rect x=\"96\" y=\"26\" width=\"124\" height=\"10\" rx=\"5\" fill=\"" + color + "\" opacity=\"0.85\"/>" +
        "<rect x=\"96\" y=\"46\" width=\"96\" height=\"8\" rx=\"4\" fill=\"#33486d\"/>" +
        "<rect x=\"96\" y=\"62\" width=\"112\" height=\"8\" rx=\"4\" fill=\"#263857\"/>" +
        "<rect x=\"96\" y=\"78\" width=\"72\" height=\"8\" rx=\"4\" fill=\"" + color + "\" opacity=\"0.4\"/>" +
      "</svg>"
    );
  }

  /* Blurred solid discs replace SVG radial fill for Grad-CAM schematic */
  function buildGradCamSchematicSvg(lang) {
    var l1 = lang === "fa" ? "تصویر ورودی (شماتیک)" : "Input Lesion (Schematic)";
    var l2 = lang === "fa" ? "ویژگی‌های CNN" : "CNN Feature Maps";
    var l3 = lang === "fa" ? "نقشه توجه Grad-CAM" : "Grad-CAM Saliency Map";
    return (
      "<svg viewBox=\"0 0 660 156\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schematic Grad-CAM explainability workflow\">" +
        "<defs>" +
          "<filter id=\"gcBlurOuter\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"11\"/></filter>" +
          "<filter id=\"gcBlurInner\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"6\"/></filter>" +
        "</defs>" +
        "<rect x=\"24\" y=\"18\" width=\"170\" height=\"102\" rx=\"14\" fill=\"#0f1f38\" stroke=\"#76b2fa\" stroke-width=\"1.5\"/>" +
        "<ellipse cx=\"109\" cy=\"69\" rx=\"34\" ry=\"24\" fill=\"#334155\" opacity=\"0.85\"/>" +
        "<ellipse cx=\"113\" cy=\"67\" rx=\"18\" ry=\"12\" fill=\"#64748b\" opacity=\"0.72\"/>" +
        "<text x=\"109\" y=\"142\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#a8b8d0\">" + escapeHtml(l1) + "</text>" +
        "<line x1=\"204\" y1=\"69\" x2=\"234\" y2=\"69\" stroke=\"#76b2fa\" stroke-width=\"2\"/>" +
        "<polygon points=\"240,69 232,64 232,74\" fill=\"#76b2fa\"/>" +
        "<rect x=\"245\" y=\"18\" width=\"170\" height=\"102\" rx=\"14\" fill=\"#0f1f38\" stroke=\"#c498f2\" stroke-width=\"1.5\"/>" +
        "<rect x=\"272\" y=\"38\" width=\"20\" height=\"62\" rx=\"5\" fill=\"#c498f2\" opacity=\"0.35\" stroke=\"#c498f2\"/>" +
        "<rect x=\"302\" y=\"46\" width=\"18\" height=\"46\" rx=\"5\" fill=\"#76b2fa\" opacity=\"0.35\" stroke=\"#76b2fa\"/>" +
        "<rect x=\"330\" y=\"52\" width=\"16\" height=\"34\" rx=\"5\" fill=\"#66d0a2\" opacity=\"0.4\" stroke=\"#66d0a2\"/>" +
        "<rect x=\"356\" y=\"58\" width=\"30\" height=\"22\" rx=\"5\" fill=\"#76b2fa\" opacity=\"0.22\" stroke=\"#76b2fa\"/>" +
        "<text x=\"330\" y=\"142\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#a8b8d0\">" + escapeHtml(l2) + "</text>" +
        "<line x1=\"425\" y1=\"69\" x2=\"455\" y2=\"69\" stroke=\"#66d0a2\" stroke-width=\"2\"/>" +
        "<polygon points=\"461,69 453,64 453,74\" fill=\"#66d0a2\"/>" +
        "<rect x=\"466\" y=\"18\" width=\"170\" height=\"102\" rx=\"14\" fill=\"#0f1f38\" stroke=\"#66d0a2\" stroke-width=\"1.5\"/>" +
        "<ellipse cx=\"551\" cy=\"69\" rx=\"34\" ry=\"24\" fill=\"#334155\" opacity=\"0.72\"/>" +
        "<circle cx=\"553\" cy=\"68\" r=\"28\" fill=\"#38bdf8\" opacity=\"0.42\" filter=\"url(#gcBlurOuter)\"/>" +
        "<circle cx=\"553\" cy=\"68\" r=\"18\" fill=\"#f59e0b\" opacity=\"0.68\" filter=\"url(#gcBlurInner)\"/>" +
        "<circle cx=\"553\" cy=\"68\" r=\"9\" fill=\"#ef4444\" opacity=\"0.88\" filter=\"url(#gcBlurInner)\"/>" +
        "<text x=\"551\" y=\"142\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#a8b8d0\">" + escapeHtml(l3) + "</text>" +
      "</svg>"
    );
  }

  var caseStudies = {
    "dental-implant": {
      title: {
        fa: "شناسایی برند ایمپلنت‌های دندانی (پالایش رابطه‌ای ۷۵۴ رادیوگرافی)",
        en: "AI-Based Dental Implant Brand Identification (754 Verified Radiographs)"
      },
      svgSteps: [
        { title: "882 Raw Files", sub: "PA & PANO Intake", color: "#76b2fa" },
        { title: "5-Table Schema", sub: "754 Unique · 645 Pt", color: "#c498f2" },
        { title: "CVAT Cloud QA", sub: "2,491 Fixtures · 7 Br", color: "#dec686" },
        { title: "Privacy CI", sub: "De-ID + Unit Tests", color: "#66d0a2" }
      ],
      stats: {
        fa: [
          { val: "754 / 882", lbl: "رادیوگرافی یکتای تاییدشده از فایل‌های خام" },
          { val: "645", lbl: "بیمار یکتا در مدل داده رابطه‌ای" },
          { val: "2,491", lbl: "فیکسچر ایمپلنت تاییدشده (۷ برند)" },
          { val: "CI Guard", lbl: "تست خودکار حریم خصوصی و یکپارچگی" }
        ],
        en: [
          { val: "754 / 882", lbl: "Unique Verified from Raw Files" },
          { val: "645", lbl: "Patients in Relational Schema" },
          { val: "2,491", lbl: "Verified Implant Fixtures (7 Brands)" },
          { val: "CI Guard", lbl: "Automated Privacy & Integrity Tests" }
        ]
      },
      highlights: {
        fa: [
          "طراحی مدل داده رابطه‌ای پنج‌جدولی (بیمار / ایمپلنت / تصویر / پیوند / حاشیه‌نویسی) برای حذف شمارش تکراری فریم‌ها و تطبیق ۸۸۲ فایل خام به ۷۵۴ رادیوگرافی یکتا.",
          "مدیریت پروژه حاشیه‌نویسی در CVAT Cloud برای ترسیم دقیق Bounding Box روی ۲٬۴۹۱ ایمپلنت از ۷ برند در نماهای پری‌آپیکال (PA) و پانورامیک (PANO).",
          "توسعه ابزار کنترل کیفیت و حفظ حریم خصوصی در پایتون شامل راستی‌آزمای ارجاعی، بی‌هویت‌سازی مسیر فایل‌ها، تست واحد و CI؛ تنها آمار تجمیعی منتشر می‌شود."
        ],
        en: [
          "Designed a 5-entity relational data model (patient / implant / image / link / annotation) reconciling 882 raw files into 754 unique verified radiographs without duplicate-frame inflation.",
          "Managed structured Bounding Box annotation in CVAT Cloud covering 2,491 verified implant fixtures across 7 brands and PA/PANO views.",
          "Built automated Python QA and privacy tooling (referential-integrity verifier, file-path de-identification, unit tests with privacy guard, CI); aggregate statistics only."
        ]
      },
      challenges: {
        fa: [
          "جلوگیری از نشت داده و شمارش تکراری زمانی که یک بیمار در چندین فایل رادیوگرافی خام تکرار می‌شود.",
          "حفظ کامل حریم خصوصی بیماران: هیچ تصویر واقعی بالینی یا مسیر فایل حاوی اطلاعات هویتی در مخزن عمومی قرار نمی‌گیرد."
        ],
        en: [
          "Preventing patient-level leakage and duplicate-frame inflation across multi-frame raw dental radiograph archives.",
          "Strict privacy guardrails: zero real patient scans or identifying file paths are published; only verified aggregate counts and tooling are public."
        ]
      }
    },
    "brain-mri": {
      title: {
        fa: "کالیبراسیون، عدم‌قطعیت و قابلیت اعتماد بخش‌بندی تومور مغزی (BraTS 2020)",
        en: "Calibration, Uncertainty & Selective Reliability of Brain Tumor MRI Segmentation"
      },
      svgSteps: [
        { title: "BraTS 2020", sub: "Patient-Level Split", color: "#66ceca" },
        { title: "U-Net + MC Drop", sub: "Stochastic Passes", color: "#76b2fa" },
        { title: "Temp. Scaling", sub: "ECE / NLL / Brier", color: "#dec686" },
        { title: "Selective Refer", sub: "Risk-Coverage Curve", color: "#66d0a2" }
      ],
      stats: {
        fa: [
          { val: "BraTS 2020", lbl: "مجموعه‌داده بخش‌بندی تومور مغزی" },
          { val: "U-Net", lbl: "معماری بخش‌بندی + MC Dropout" },
          { val: "ECE/NLL/Brier", lbl: "معیارهای کالیبراسیون احتمال" },
          { val: "Dice / HD95", lbl: "دقت هندسی و ارجاع انتخابی" }
        ],
        en: [
          { val: "BraTS 2020", lbl: "Brain Tumor MRI Dataset" },
          { val: "U-Net", lbl: "Segmentation + MC Dropout" },
          { val: "ECE/NLL/Brier", lbl: "Probability Calibration Metrics" },
          { val: "Dice / HD95", lbl: "Overlap & Boundary Reliability" }
        ]
      },
      highlights: {
        fa: [
          "تقسیم داده در سطح بیمار (بدون نشت داده) و ارزیابی عملکرد مدل تحت تخریب کنترل‌شده تصویر شامل نویز، تاری و افت کنتراست.",
          "استفاده از Temperature Scaling برای کالیبراسیون احتمال و Monte Carlo Dropout برای برآورد عدم‌قطعیت و شناسایی بخش‌بندی‌های نامطمئن.",
          "گزارش‌دهی کامل شامل Dice/HD95، معیارهای کالیبراسیون ECE/NLL/Brier، توان شناسایی خطا (AUROC)، تحلیل ریسک–پوشش و فاصله اطمینان بوت‌استرپ."
        ],
        en: [
          "Strict patient-level splitting (zero leakage) paired with stress testing under controlled image degradation (noise, blur, contrast loss).",
          "Applies Temperature Scaling for probability calibration and Monte Carlo Dropout for epistemic uncertainty estimation and selective referral.",
          "Reports Dice/HD95, ECE/NLL/Brier, error-detection AUROC, risk-coverage curves, and bootstrap confidence intervals."
        ]
      },
      challenges: {
        fa: [
          "اطمینان بیش‌ازحد (Overconfidence) شبکه‌های عصبی عمیق هنگام مواجهه با تصاویر MRI تخریب‌شده یا نویزی.",
          "ایجاد تعادل عملی بین نرخ پوشش خودکار و کاهش خطای بالینی از طریق ارجاع انتخابی موارد نامطمئن به متخصص."
        ],
        en: [
          "Preventing overconfident tumor segmentation masks under scanner noise, motion blur, or contrast shifts.",
          "Balancing automated coverage against clinical risk reduction via uncertainty-based selective referral to clinicians."
        ]
      }
    },
    "privacy-curriculum": {
      title: {
        fa: "دوره جامع ۱۲‌جلدی و ۱۲ آزمایشگاه عملی Privacy-Preserving Medical AI & AI Security",
        en: "Privacy-Preserving Medical AI & AI Security Mastery Curriculum (12 Volumes, 12 Labs)"
      },
      svgSteps: [
        { title: "Vol 01 - 06", sub: "Data, Math & DL", color: "#76b2fa" },
        { title: "Vol 07 - 08", sub: "LLM, DP, FL, HE", color: "#66ceca" },
        { title: "Vol 09 - 10", sub: "Adversarial & IoMT", color: "#ee969e" },
        { title: "Vol 11 - 12", sub: "XAI & MediGuard AI", color: "#66d0a2" }
      ],
      stats: {
        fa: [
          { val: "12 Vols", lbl: "جلد آموزشی از پایه تا تولید" },
          { val: "12 Labs", lbl: "آزمایشگاه اجرایی با تست assert" },
          { val: "MediGuard AI", lbl: "پروژه جامع با JWT/RBAC و Ledger" },
          { val: "5 Standards", lbl: "NIST / ATLAS / OWASP / HIPAA / EU" }
        ],
        en: [
          { val: "12 Vols", lbl: "End-to-End Curriculum Modules" },
          { val: "12 Labs", lbl: "Runnable Assert-Tested Python Labs" },
          { val: "MediGuard AI", lbl: "Capstone (JWT/RBAC & Audit Ledger)" },
          { val: "5 Standards", lbl: "NIST / ATLAS / OWASP / HIPAA / EU" }
        ]
      },
      highlights: {
        fa: [
          "پوشش کامل فناوری‌های حفاظت از حریم خصوصی شامل حریم خصوصی تفاضلی (DP-SGD)، یادگیری فدرال (FL)، رمزنگاری همومورفیک و محاسبات چندطرفه امن (SMPC).",
          "ممیزی حملات و دفاع‌های خصمانه (FGSM/PGD، Randomized Smoothing)، حملات استنتاج عضویت و دفاع سایبری تجهیزات پزشکی متصل (IoMT و MITRE ATT&CK).",
          "پیاده‌سازی پروژه جامع MediGuard AI با احراز هویت JWT/RBAC، دفتر ممیزی و پایش رانش مدل هم‌راستا با NIST AI 100-2، MITRE ATLAS، OWASP LLM Top 10، HIPAA/GDPR و FDA/EU AI Act."
        ],
        en: [
          "Comprehensive implementations of Differential Privacy (DP-SGD), Federated Learning, Homomorphic Encryption, and SMPC.",
          "Hands-on adversarial attack/defense labs (FGSM/PGD, randomized smoothing), membership inference testing, and IoMT hospital cyber defense (MITRE ATT&CK).",
          "MediGuard AI capstone integrating JWT/RBAC, tamper-evident audit ledger, and drift monitoring aligned with NIST AI 100-2, MITRE ATLAS, OWASP LLM Top 10, HIPAA/GDPR, and FDA/EU AI Act."
        ]
      },
      challenges: {
        fa: [
          "تلفیق موازنه حریم خصوصی–دقت (Privacy-Utility Trade-off) در DP-SGD با مقاومت خصمانه بدون افت نامقبول عملکرد بالینی.",
          "راستی‌آزمایی تمام ۱۲ آزمایشگاه به شکل تکرارپذیر و مجهز به تست‌های خودکار assert."
        ],
        en: [
          "Balancing DP-SGD privacy-utility trade-offs alongside adversarial robustness on clinically meaningful metrics.",
          "Verifying every single one of the 12 Python labs end-to-end with deterministic assert-based test checks."
        ]
      }
    },
    "ham10000": {
      title: {
        fa: "تریاژ چندوجهی ضایعات پوستی HAM10000: نتایج کمی و تفسیرپذیری Grad-CAM",
        en: "HAM10000 Multimodal Triage: Verified Ablations & Counterfactual Grad-CAM"
      },
      svgSteps: [
        { title: "10,015 Images", sub: "7,470 Unique Lesions", color: "#76b2fa" },
        { title: "No-Leak Split", sub: "GroupKFold · -dx_type", color: "#c498f2" },
        { title: "Multimodal Net", sub: "EffNet-B0 + Meta MLP", color: "#dec686" },
        { title: "0.9513 AUC", sub: "Grad-CAM + Docker UI", color: "#66d0a2" }
      ],
      showHam10000Matrix: true,
      stats: {
        fa: [
          { val: "0.9513", lbl: "Macro ROC-AUC روی آزمون (n=2,004)" },
          { val: "71.1%", lbl: "Balanced Accuracy (+13.2 pp)" },
          { val: "0.6615", lbl: "Macro F1 با تابع زیان وزن‌دار" },
          { val: "7,470", lbl: "ضایعه یکتا (StratifiedGroupKFold)" }
        ],
        en: [
          { val: "0.9513", lbl: "Macro ROC-AUC (n=2,004 Held-Out)" },
          { val: "71.1%", lbl: "Balanced Accuracy (+13.2 pp)" },
          { val: "0.6615", lbl: "Macro F1 (Class-Weighted Loss)" },
          { val: "7,470", lbl: "Unique Lesions (StratifiedGroupKFold)" }
        ]
      },
      highlights: {
        fa: [
          "حذف کامل نشت داده: تفکیک ۱۰٬۰۱۵ تصویر بر اساس ۷٬۴۷۰ ضایعه یکتا با StratifiedGroupKFold و حذف ستون نشتی dx_type.",
          "ادغام ویژگی‌های بصری EfficientNet-B0 (timm) با MLP ابرداده‌های بالینی و کسب جهش +13.2 pp در Balanced Accuracy نسبت به فیوژن کلاسیک.",
          "اجرای مطالعه تطبیقی سه‌گانه یادگیری ماشین کلاسیک (۲۱ ویژگی درموسکوپی OpenCV + ابرداده) و استقرار وب‌اپ دوزبانه Streamlit در Docker همراه با نقشه‌های Grad-CAM خلاف‌واقع و تست‌های واحد."
        ],
        en: [
          "Leakage-free grouping: 10,015 images partitioned by 7,470 unique lesions via StratifiedGroupKFold with dx_type target leakage strictly excluded.",
          "Fusing EfficientNet-B0 (timm) embeddings with a clinical metadata MLP under class-weighted loss achieved 0.9513 Macro ROC-AUC, 71.1% Balanced Accuracy (+13.2 pp vs. classical fusion), and 0.6615 Macro F1 on held-out lesions (n=2,004).",
          "Benchmarked 3-way classical ML ablations (21 OpenCV dermoscopic features + metadata) and deployed a Dockerized bilingual (EN/FA) Streamlit clinical triage demo with counterfactual Grad-CAM heatmaps and unit tests."
        ]
      },
      challenges: {
        fa: [
          "عدم تعادل شدید کلاس‌ها بین ضایعات خوش‌خیم و ملانوما که استفاده از تابع زیان وزن‌دار و معیارهای Balanced Accuracy و Macro F1 را ضروری کرد.",
          "حذف ویژگی‌های نشتی مانند dx_type (روش تایید تشخیص) و جلوگیری از حضور تصاویر هم‌ضایعه در آموزش و آزمون."
        ],
        en: [
          "Severe class imbalance between benign nevi and melanoma, addressed via class-weighted loss and evaluating Balanced Accuracy & Macro F1.",
          "Eliminating target leakage (excluding dx_type) and ensuring zero cross-split lesion overlap."
        ]
      }
    },
    "adversarial-lab": {
      title: {
        fa: "معماری ممیزی امنیت هوش مصنوعی (IBM ART & Foolbox)",
        en: "Adversarial ML Security Audit Architecture (IBM ART & Foolbox)"
      },
      svgSteps: [
        { title: "Clean Input x", sub: "Clinical Image", color: "#76b2fa" },
        { title: "Perturbation δ", sub: "FGSM / PGD Audit", color: "#ee969e" },
        { title: "ART / Foolbox", sub: "Robustness Test", color: "#c498f2" },
        { title: "Defense & XAI", sub: "Smoothing + CAM", color: "#66d0a2" }
      ],
      stats: {
        fa: [
          { val: "IBM ART", lbl: "چارچوب ارزیابی مقاومت خصمانه" },
          { val: "Foolbox", lbl: "ممیزی اغتشاشات محدود" },
          { val: "Docker", lbl: "ایزوله‌سازی محیط آزمایش" },
          { val: "Defensive", lbl: "رویکرد کاملاً دفاعی و آموزشی" }
        ],
        en: [
          { val: "IBM ART", lbl: "Robustness Evaluation Toolkit" },
          { val: "Foolbox", lbl: "Norm-Bounded Perturbation Audits" },
          { val: "Docker", lbl: "Reproducible Isolated Runtime" },
          { val: "Defensive", lbl: "Strictly Ethical & Defensive Scope" }
        ]
      },
      highlights: {
        fa: [
          "ممیزی حملات فرار (FGSM/PGD) برای شناسایی نقاط شکننده مدل‌های بینایی ماشین پزشکی و بررسی Randomized Smoothing.",
          "استفاده از محیط‌های کانتینری Docker و Linux جهت تکرارپذیری کامل آزمایش‌های امنیتی.",
          "ترکیب ارزیابی امنیتی با تفسیرپذیری (Grad-CAM) برای مقایسه تغییر تمرکز مدل پیش و پس از اعمال اغتشاش."
        ],
        en: [
          "Auditing norm-bounded evasion attacks (FGSM/PGD) and studying randomized smoothing defenses in clinical vision.",
          "Leveraging Docker and Linux containers to keep security experiments reproducible and isolated.",
          "Pairing robustness auditing with Grad-CAM checks to compare attribution drift under small perturbations."
        ]
      },
      challenges: {
        fa: [
          "ایجاد تعادل میان دقت روی داده‌های عادی (Clean Accuracy) و پایداری در برابر اغتشاشات خصمانه.",
          "تمامی آزمایش‌ها صرفاً با هدف دفاعی و روی داده‌های عمومی یا شبیه‌سازی‌شده انجام می‌شوند."
        ],
        en: [
          "Balancing standard predictive utility against adversarial robustness in sensitive clinical tasks.",
          "All explorations are strictly defensive and limited to public or synthetic academic datasets."
        ]
      }
    },
    "bioplastic": {
      title: {
        fa: "تولید پلاستیک سبز از شیر: فرآیند پژوهش زیست‌محیطی",
        en: "Production of Green Bioplastic from Milk: Sustainability Workflow"
      },
      svgSteps: [
        { title: "Casein Source", sub: "Milk Biopolymer", color: "#76b2fa" },
        { title: "Coagulation", sub: "Acid Separation", color: "#c498f2" },
        { title: "Molding & Cure", sub: "Eco Bioplastic", color: "#dec686" },
        { title: "Jury Award", sub: "Milad Tower 2019", color: "#66d0a2" }
      ],
      stats: {
        fa: [
          { val: "آذر ۱۳۹۸", lbl: "تاریخ ارائه در برج میلاد" },
          { val: "شایسته تقدیر", lbl: "داوری یازدهمین جشنواره مدیریت شهری" },
          { val: "شیمی سبز", lbl: "کارگاه هجدهمین نمایشگاه آفتاب" },
          { val: "سمپاد", lbl: "فرزانگان ۱ تهران" }
        ],
        en: [
          { val: "Dec 2019", lbl: "Milad Tower Presentation" },
          { val: "Commended", lbl: "11th Urban Management Jury Award" },
          { val: "Green Chem", lbl: "18th Aftab Workshop" },
          { val: "SAMPAD", lbl: "Farzanegan 1 Tehran" }
        ]
      },
      highlights: {
        fa: [
          "استفاده از پروتئین طبیعی شیر (کازئین) جهت تولید پلیمر زیست‌تخریب‌پذیر با هدف کاهش زباله‌های پلاستیکی شهری.",
          "دریافت لوح تقدیر رسمی «اثر شایسته تقدیر» کمیته داوران علمی یازدهمین جشنواره پژوهش و نوآوری در مدیریت شهری."
        ],
        en: [
          "Investigated casein-based biodegradable polymer synthesis as an eco-friendly alternative to persistent urban plastics.",
          "Received the official \"Commended Research Work\" award from the scientific jury at the 11th Tehran Urban Management Festival."
        ]
      },
      challenges: {
        fa: [
          "مدیریت رطوبت، استحکام مکانیکی و تکرارپذیری بافت در نمونه‌های آزمایشگاهی زیست‌پلیمر."
        ],
        en: [
          "Controlling moisture sensitivity, structural strength, and reproducibility in lab-scale biopolymer samples."
        ]
      }
    }
  };

  var notesData = [
    {
      id: "note-adversarial-medai",
      category: { fa: "امنیت هوش مصنوعی", en: "AI Security" },
      readTime: { fa: "۳ دقیقه مطالعه", en: "3 min read" },
      date: { fa: "آذر ۱۴۰۵", en: "Dec 2026" },
      title: {
        fa: "چرا مدل‌های تصویربرداری پزشکی در برابر حملات خصمانه آسیب‌پذیرند؟",
        en: "Why Medical Imaging Models Are Vulnerable to Adversarial Attacks"
      },
      excerpt: {
        fa: "نگاهی کوتاه به نقش اغتشاشات نامرئی، فضای ابعاد بالا و ضرورت ممیزی پایداری با ابزارهایی مثل IBM ART و Foolbox در سلامت.",
        en: "A concise look at imperceptible perturbations, high-dimensional fragility, and why robustness auditing with IBM ART and Foolbox matters in healthcare."
      },
      tags: ["AI Security", "Adversarial ML", "IBM ART", "Foolbox"],
      body: {
        fa: [
          "<p>مدل‌های یادگیری عمیق در تحلیل تصاویر پزشکی (مانند رادیوگرافی، درموسکوپی و <code>MRI</code>) به دقت‌های چشمگیری رسیده‌اند؛ اما همان ویژگی‌ای که باعث قدرت بالای آن‌ها می‌شود (یعنی حساسیت به الگوهای آماری ظریف در فضای با ابعاد بالا) می‌تواند آن‌ها را در برابر تغییرات بسیار کوچک و نامرئی (<strong>Adversarial Perturbations</strong>) آسیب‌پذیر کند.</p>",
          "<h4>۱. اغتشاش کوچک، خطای بزرگ تشخیصی</h4>",
          "<p>اگر یک تصویر پزشکی <code>x</code> با یک نویز محدود <code>δ</code> (به طوری که <code>||δ||∞ ≤ ε</code>) ترکیب شود، تصویر حاصل برای چشم پزشک کاملاً یکسان به نظر می‌رسد؛ اما یک طبقه‌بند غیرمقاوم ممکن است خروجی خود را با اطمینان بالا از «سالم» به «مشکوک» یا برعکس تغییر دهد.</p>",
          "<h4>۲. چرا حوزه سلامت حساس‌تر است؟</h4>",
          "<p>در کاربردهای معمولی، خطای یک مدل تصویر نهایتاً باعث آزار کاربر می‌شود؛ اما در تصویربرداری پزشکی، حتی تغییر کوچک در مرز تصمیم مدل می‌تواند مستقیماً روی اولویت‌بندی بیمار، تشخیص زودهنگام ضایعه یا اعتماد پزشک به سیستم هوش مصنوعی اثر بگذارد. علاوه بر حملات خصمانه عمدی، تغییرات طبیعی بین دستگاه‌های اسکنر مختلف نیز رفتاری شبیه جابه‌جایی توزیع (Distribution Shift) ایجاد می‌کنند.</p>",
          "<h4>۳. گام‌های عملی برای ممیزی مقاومت مدل</h4>",
          "<p>پیش از استقرار هر مدل بالینی، باید علاوه بر معیارهای معمول مثل دقت و حساسیت، مقاومت آن را در برابر اغتشاشات کنترل‌شده با ابزارهای استاندارد متن‌باز مانند <code>IBM ART</code> و <code>Foolbox</code> بررسی کرد و رفتار نقشه توجه مدل را پیش و پس از اغتشاش مقایسه نمود.</p>"
        ],
        en: [
          "<p>Deep neural networks achieve strong results across medical imaging modalities (radiographs, dermoscopy, and <code>MRI</code>). Yet the very sensitivity to fine-grained high-dimensional features that drives their accuracy also exposes them to imperceptible <strong>adversarial perturbations</strong>.</p>",
          "<h4>1. Tiny Perturbations, Major Diagnostic Flips</h4>",
          "<p>Adding a carefully crafted, norm-bounded noise tensor <code>δ</code> (with <code>||δ||∞ ≤ ε</code>) to an input scan <code>x</code> leaves the image visually unchanged to a clinician, while pushing an undefended classifier across a brittle decision boundary with high confidence.</p>",
          "<h4>2. Why Healthcare Raises the Stakes</h4>",
          "<p>Unlike consumer vision apps, clinical misclassifications directly impact triage ordering, screening recall, and physician trust. Beyond intentional attacks, real-world variations across hospital scanners often trigger similar failure modes via distribution shift.</p>",
          "<h4>3. Practical Robustness Auditing</h4>",
          "<p>Before clinical translation, evaluation should go beyond clean test metrics. Running reproducible audits using open-source toolkits such as <code>IBM ART</code> and <code>Foolbox</code>, and inspecting attribution drift under perturbation, builds a stronger empirical foundation for trustworthy medical AI.</p>"
        ]
      },
      takeaways: {
        fa: [
          "دقت بالا روی داده‌های استاندارد تضمینی برای پایداری مدل در برابر نویز یا اغتشاشات هدفمند نیست.",
          "ممیزی مقاومت خصمانه با IBM ART و Foolbox یک گام ضروری در ارزیابی هوش مصنوعی پزشکی قابل اعتماد است."
        ],
        en: [
          "High clean accuracy does not guarantee stability under bounded perturbations or scanner shifts.",
          "Adversarial robustness auditing with IBM ART and Foolbox is essential for trustworthy clinical AI."
        ]
      }
    },
    {
      id: "note-cvat-annotation",
      category: { fa: "بینایی ماشین پزشکی", en: "Medical Vision" },
      readTime: { fa: "۳ دقیقه مطالعه", en: "3 min read" },
      date: { fa: "آبان ۱۴۰۵", en: "Nov 2026" },
      title: {
        fa: "اصول و چالش‌های پالایش رابطه‌ای و برچسب‌گذاری رادیوگرافی در CVAT Cloud",
        en: "Relational Curation & Standardized Radiograph Annotation in CVAT Cloud"
      },
      excerpt: {
        fa: "تجربه‌های عملی حاصل از پالایش ۸۸۲ فایل خام به ۷۵۴ رادیوگرافی دندانی یکتا (۶۴۵ بیمار، ۲٬۴۹۱ ایمپلنت) همراه با گارد حریم خصوصی و CI.",
        en: "Practical lessons from reconciling 882 raw dental files into 754 unique verified radiographs (645 patients, 2,491 fixtures) with automated privacy CI."
      },
      tags: ["CVAT Cloud", "Relational QA", "MONAI", "Privacy CI"],
      body: {
        fa: [
          "<p>در پروژه‌های هوش مصنوعی پزشکی، کیفیت مدل هرگز از کیفیت داده‌های پالایش‌شده فراتر نمی‌رود. در پژوهش شناسایی برند ایمپلنت‌های دندانی، طراحی یک <strong>مدل داده رابطه‌ای ۵ جدولی</strong> (بیمار / ایمپلنت / تصویر / پیوند / حاشیه‌نویسی) کمک کرد تا <strong>۸۸۲ فایل خام</strong> بدون شمارش تکراری به <strong>۷۵۴ تصویر رادیوگرافی یکتای تاییدشده</strong> (۶۴۵ بیمار، ۲٬۴۹۱ ایمپلنت، ۷ برند) تبدیل شوند.</p>",
          "<h4>۱. تفکیک واضح نماهای تصویربرداری</h4>",
          "<p>تصاویر <code>PA</code> جزئیات رزوه و هندسه ایمپلنت را با وضوح موضعی بیشتری نشان می‌دهند، در حالی که تصاویر <code>PANO</code> زمینه کامل فک را پوشش می‌دهند اما ممکن است دچار بزرگ‌نمایی یا هم‌پوشانی شوند. استانداردسازی ساختار نام‌گذاری و برچسب‌ها از ابتدا جلوی اختلاط داده در مرحله اعتبارسنجی (Data Leakage) را می‌گیرد.</p>",
          "<h4>۲. یکپارچگی حاشیه‌های Bounding Box</h4>",
          "<p>در <code>CVAT Cloud</code> حتی چند پیکسل حاشیه اضافه یا بریده شدن بخش گردن ایمپلنت می‌تواند هنگام کراپ کردن ناحیه (ROI) برای مدل <code>PyTorch/MONAI</code> ویژگی‌های متمایزکننده برند را حذف کند. تدوین دستورالعمل دقیق برای نقطه شروع و پایان کادر، سازگاری کل دیتاست را به‌طور چشمگیری افزایش می‌دهد.</p>",
          "<h4>۳. ابزار خودکار کنترل کیفیت و حریم خصوصی در CI</h4>",
          "<p>راستی‌آزمایی یکپارچگی ارجاعی (Referential Integrity)، بی‌هویت‌سازی مسیر فایل‌ها و اجرای تست‌های واحد با گارد حریم خصوصی در <code>CI</code> باعث می‌شود تنها آمار تجمیعی امن منتشر شود و هیچ داده قابل شناسایی به مخزن عمومی راه نیابد.</p>"
        ],
        en: [
          "<p>In medical AI, model reliability is strictly bounded by dataset curation quality. For dental implant brand identification, designing a <strong>5-entity relational schema</strong> (patient / implant / image / link / annotation) reconciled <strong>882 raw files</strong> into <strong>754 unique verified radiographs</strong> (645 patients, 2,491 fixtures, 7 brands) with zero duplicate-frame inflation.</p>",
          "<h4>1. Stratify Radiographic Views Early</h4>",
          "<p><code>PA</code> views expose fine thread geometry at local resolution, whereas <code>PANO</code> scans capture global arch context with occasional projection distortion. Clean view tagging and naming conventions prevent unintended leakage across train/validation splits.</p>",
          "<h4>2. Tighten Bounding Box Consistency</h4>",
          "<p>In <code>CVAT Cloud</code>, inconsistent padding or accidentally cropping the implant collar removes crucial brand-discriminating features when feeding ROIs into <code>PyTorch</code> and <code>MONAI</code> classifiers. A written box-boundary rule keeps annotations uniform across hundreds of scans.</p>",
          "<h4>3. Automated QA & Privacy Guard in CI</h4>",
          "<p>Running Python schema/referential-integrity verifiers, file-path de-identification, and CI unit tests with an automated privacy guard guarantees that only verified aggregate statistics are ever published.</p>"
        ]
      },
      takeaways: {
        fa: [
          "طراحی مدل داده رابطه‌ای از شمارش تکراری فریم‌ها و نشت داده در سطح بیمار جلوگیری می‌کند.",
          "اجرای خودکار تست واحد با گارد حریم خصوصی در CI شرط ضروری انتشار ابزارهای پژوهشی است."
        ],
        en: [
          "A relational schema prevents duplicate-frame inflation and patient-level train/test leakage.",
          "Automated CI privacy guards ensure public research repos expose only safe aggregate metrics."
        ]
      }
    },
    {
      id: "note-uncertainty-mri",
      category: { fa: "عدم‌قطعیت و قابلیت اعتماد", en: "Uncertainty & Calibration" },
      readTime: { fa: "۳ دقیقه مطالعه", en: "3 min read" },
      date: { fa: "دی ۱۴۰۵", en: "Dec 2026" },
      title: {
        fa: "چرا کالیبراسیون احتمال و ارجاع انتخابی در بخش‌بندی MRI مغز حیاتی است؟",
        en: "Why Probability Calibration & Selective Referral Matter in Brain Tumor MRI"
      },
      excerpt: {
        fa: "مروری بر پروتکل BraTS 2020 با U-Net، Temperature Scaling و Monte Carlo Dropout برای شناسایی خطاهای پنهان زیر تخریب تصویر.",
        en: "Overview of the BraTS 2020 protocol combining U-Net, Temperature Scaling, and Monte Carlo Dropout for safe error detection under image degradation."
      },
      tags: ["BraTS 2020", "U-Net", "MC Dropout", "Calibration"],
      body: {
        fa: [
          "<p>معیار <code>Dice</code> بالا به‌تنهایی نشان نمی‌دهد که خروجی بخش‌بندی تومور مغزی در یک بیمار خاص قابل اعتماد است یا خیر. در عمل، نویز اسکنر، تاری حرکتی یا افت کنتراست می‌تواند باعث شود یک شبکه <code>U-Net</code> با اعتمادبه‌نفس کاذب (Overconfidence) مرز غلطی ترسیم کند.</p>",
          "<h4>۱. کالیبراسیون با Temperature Scaling</h4>",
          "<p>با تنظیم یک پارامتر مقیاس دمایی پس از آموزش، احتمال‌های خروجی مدل با نرخ واقعی درستی هم‌تراز می‌شوند و خطای کالیبراسیون مورد انتظار (<code>ECE</code>)، <code>NLL</code> و امتیاز <code>Brier</code> کاهش می‌یابد.</p>",
          "<h4>۲. برآورد عدم‌قطعیت با Monte Carlo Dropout</h4>",
          "<p>اجرای چندین گذر تصادفی (Stochastic Passes) روی تصویر واحد به ما اجازه می‌دهد واریانس پیش‌بینی را در هر ناحیه بسنجیم و موارد پرعدم‌قطعیت را به‌صورت هوشمند شناسایی کنیم.</p>",
          "<h4>۳. تحلیل ریسک–پوشش و ارجاع انتخابی</h4>",
          "<p>به‌جای اجبار مدل به تصمیم‌گیری روی ۱۰۰٪ موارد، در پروتکل ارجاع انتخابی (Selective Referral) بخش‌بندی‌های پرریسک به متخصص رادیولوژی ارجاع داده می‌شوند تا خطای بالینی تحت پوشش مشخص به حداقل برسد.</p>"
        ],
        en: [
          "<p>A high average <code>Dice</code> score alone cannot guarantee whether a single patient's brain tumor segmentation mask is trustworthy. Scanner noise, motion blur, or contrast loss often cause an uncalibrated <code>U-Net</code> to fail with high confidence.</p>",
          "<h4>1. Post-Hoc Temperature Scaling</h4>",
          "<p>Scaling logits by a learned temperature parameter aligns predicted probabilities with empirical accuracy, lowering calibration errors measured by <code>ECE</code>, <code>NLL</code>, and <code>Brier</code> score without hurting overlap metrics.</p>",
          "<h4>2. Epistemic Uncertainty via MC Dropout</h4>",
          "<p>Sampling multiple stochastic forward passes highlights regions where the model is uncertain, powering downstream error-detection <code>AUROC</code> evaluation under controlled degradation regimes.</p>",
          "<h4>3. Risk-Coverage & Selective Referral</h4>",
          "<p>Instead of forcing 100% blind automation, selective referral routes the most uncertain predictions to a radiologist, yielding measurable reductions in residual segmentation error per coverage target.</p>"
        ]
      },
      takeaways: {
        fa: [
          "تقسیم داده در سطح بیمار و بررسی معیارهای ECE/NLL/Brier مکمل ضروری Dice/HD95 است.",
          "ارجاع انتخابی موارد پرعدم‌قطعیت پل عملی میان یادگیری عمیق و ایمنی بیمار است."
        ],
        en: [
          "Patient-level splits paired with ECE/NLL/Brier metrics are essential complements to Dice/HD95.",
          "Selective referral turns uncertainty scores into actionable clinical safety guardrails."
        ]
      }
    },
    {
      id: "note-privacy-xai",
      category: { fa: "حریم خصوصی و تفسیرپذیری", en: "Privacy & XAI" },
      readTime: { fa: "۳ دقیقه مطالعه", en: "3 min read" },
      date: { fa: "مهر ۱۴۰۵", en: "Oct 2026" },
      title: {
        fa: "چرا هوش مصنوعی بالینی هم به حفظ حریم خصوصی نیاز دارد و هم به توضیح‌پذیری؟",
        en: "Why Clinical AI Demands Both Privacy Preservation and Visual Explainability"
      },
      excerpt: {
        fa: "ترکیب جلوگیری از نشت داده (StratifiedGroupKFold)، حذف dx_type و نقشه‌های Grad-CAM خلاف‌واقع در تریاژ چندوجهی HAM10000.",
        en: "Combining leakage-free StratifiedGroupKFold splits, dx_type exclusion, and counterfactual Grad-CAM maps in multimodal HAM10000 triage."
      },
      tags: ["Privacy-Preserving AI", "Explainable AI", "Grad-CAM", "HAM10000"],
      body: {
        fa: [
          "<p>وقتی از سیستم‌های هوشمند در پزشکی صحبت می‌شود، بسیاری از پروژه‌ها صرفاً روی یک عدد تمرکز می‌کنند: بیشترین دقت ممکن. اما یک مدل قابل اعتماد بالینی باید سه آزمون اساسی را پشت سر بگذارد: <strong>صحت ارزیابی بدون نشت داده</strong>، <strong>حفاظت از حریم خصوصی بیمار</strong> و <strong>توضیح‌پذیری قابل راستی‌آزمایی</strong>.</p>",
          "<h4>۱. جلوگیری از نشت هدف و هم‌پوشانی ضایعه</h4>",
          "<p>در پایپ‌لاین چندوجهی <code>HAM10000</code>، تفکیک ۱۰٬۰۱۵ تصویر بر اساس ۷٬۴۷۰ ضایعه یکتا با <code>StratifiedGroupKFold</code> و حذف ستون نشتی <code>dx_type</code> باعث شد معیار <strong>Macro ROC-AUC = 0.9513</strong> روی ۲٬۰۰۴ ضایعه کاملاً نادیده کاملاً صادقانه و قابل اتکا باشد.</p>",
          "<h4>۲. کشف یادگیری میان‌بُر با Grad-CAM</h4>",
          "<p>بررسی بصری خروجی مدل‌های <code>EfficientNet-B0</code> با نقشه‌های حرارتی خلاف‌واقع <code>Grad-CAM</code> نشان می‌دهد که آیا شبکه واقعاً به ویژگی‌های ضایعه پوستی توجه کرده یا به نشانه‌های نامربوط مثل خط‌کش، سایه یا گوشه تصویر وابسته شده است.</p>",
          "<h4>۳. تلاقی امنیت، حریم خصوصی و اعتماد</h4>",
          "<p>زمانی که حریم خصوصی داده‌ها رعایت شود، تصمیم مدل توضیح‌پذیر باشد و مقاومت آن در برابر اغتشاشات ارزیابی شود، هوش مصنوعی از یک «جعبه سیاه پژوهشی» به یک ابزار علمی قابل اتکا تبدیل می‌شود.</p>"
        ],
        en: [
          "<p>Many academic benchmarks judge healthcare models by a single number. Yet a trustworthy clinical AI system must pass three gates: <strong>leakage-free validation</strong>, <strong>patient privacy preservation</strong>, and <strong>verifiable explainability</strong>.</p>",
          "<h4>1. Eliminating Target & Lesion Leakage</h4>",
          "<p>In our multimodal <code>HAM10000</code> pipeline, grouping 10,015 images across 7,470 unique lesions via <code>StratifiedGroupKFold</code> and excluding the leaky <code>dx_type</code> column ensured our <strong>0.9513 Macro ROC-AUC</strong> on 2,004 held-out lesions reflects true generalization.</p>",
          "<h4>2. Catching Shortcut Learning with Grad-CAM</h4>",
          "<p>Inspecting <code>EfficientNet-B0</code> predictions with counterfactual <code>Grad-CAM</code> heatmaps reveals whether the network attends to real lesion morphology rather than spurious cues such as rulers, shadows, or image borders.</p>",
          "<h4>3. Aligning Privacy, Security & Trust</h4>",
          "<p>Combining privacy-preserving curation, visual explainability, and adversarial robustness turns deep learning from an opaque black box into a transparent, auditable scientific instrument.</p>"
        ]
      },
      takeaways: {
        fa: [
          "تفکیک در سطح ضایعه/بیمار و حذف ستون‌های نشتی پیش‌شرط گزارش اعداد معتبر علمی است.",
          "نقشه‌های توجه Grad-CAM به کشف وابستگی اشتباه مدل به نویزهای حاشیه‌ای کمک می‌کنند."
        ],
        en: [
          "Lesion-level grouping and removing leaky columns are prerequisites for honest metrics.",
          "Counterfactual Grad-CAM maps expose spurious shortcut cues before clinical deployment."
        ]
      }
    }
  ];

  var educationData = [
    {
      title: {
        fa: "کارشناسی علوم کامپیوتر (نیمسال سوم)",
        en: "B.Sc. in Computer Science (3rd Semester)"
      },
      badge: { fa: "در حال تحصیل · نیمسال سوم", en: "Active Undergraduate · Sem 3" },
      inst: {
        fa: "دانشگاه آزاد اسلامی واحد تهران مرکزی | تهران، ایران",
        en: "Islamic Azad University, Central Tehran Branch (IAUCTB)"
      },
      desc: {
        fa: "مسیر تخصصی فعلی و آینده: هوش مصنوعی پزشکی حافظ حریم خصوصی (Privacy-Preserving Medical AI)، امنیت هوش مصنوعی (AI Security) و یادگیری ماشین قابل اعتماد در سلامت.",
        en: "Research Trajectory: Privacy-Preserving Medical AI, AI Security, and robust healthcare machine learning."
      }
    },
    {
      title: {
        fa: "دیپلم متوسطه: سمپاد (فرزانگان ۱ تهران)",
        en: "High School Diploma: SAMPAD (Farzanegan 1)"
      },
      badge: { fa: "تهران، ایران", en: "Tehran, Iran" },
      inst: {
        fa: "سازمان ملی پرورش استعدادهای درخشان (سمپاد)",
        en: "National Organization for Development of Exceptional Talents"
      },
      desc: {
        fa: "همراه با رتبه‌های برگزیده مسابقات جهانی ریاضی (IMC)، جشنواره‌های علمی-پژوهشی ابن‌سینا و مدیریت شهری، و فعالیت اجرایی در نمایشگاه پژوهشی آفتاب.",
        en: "Honors in IMC International Mathematics Competition, Ibn Sina & Tehran Urban Innovation Festivals, and Aftab exhibition leadership."
      }
    }
  ];

  var timelineData = [
    {
      date: { fa: "دی ۱۴۰۵ (Dec 2026)", en: "Dec 2026 (Dey 1405)" },
      title: {
        fa: "بنچمارک چندوجهی HAM10000، دوره ۱۲‌جلدی امنیت AI و دو مقاله فعال",
        en: "Multimodal HAM10000 (0.9513 AUC), 12-Vol AI Security Curriculum & Two Manuscripts"
      },
      desc: {
        fa: "توسعه تریاژ چندوجهی EfficientNet-B0/MLP با ROC-AUC = 0.9513، تکمیل دوره ۱۲ آزمایشگاهی MediGuard AI، پالایش رابطه‌ای ۷۵۴ رادیوگرافی دندانی (۶۴۵ بیمار، ۲٬۴۹۱ ایمپلنت) و پروتکل BraTS 2020.",
        en: "Released multimodal HAM10000 triage (0.9513 Macro ROC-AUC, +13.2 pp Bal. Acc), verified 12-volume Privacy & AI Security labs (MediGuard AI), 754-radiograph relational QA repo, and BraTS 2020 uncertainty protocol."
      }
    },
    {
      date: { fa: "آذر ۱۴۰۵ (Dec 2026)", en: "Dec 2026 (Azar 1405)" },
      title: {
        fa: "تکمیل Machine Learning Specialization (استنفورد و DeepLearning.AI)",
        en: "Completed Stanford & DeepLearning.AI Machine Learning Specialization"
      },
      desc: {
        fa: "دریافت گواهی سه‌گانه تخصصی زیر نظر Andrew Ng (شناسه: JFWPA4PKE8FV) در رگرسیون و طبقه‌بندی، الگوریتم‌های پیشرفته، خوشه‌بندی، سیستم‌های پیشنهاددهنده و RL.",
        en: "Earned the 3-course specialization under Andrew Ng (ID: JFWPA4PKE8FV) covering supervised ML, neural networks, ensembles, anomaly detection, recommenders, and RL."
      }
    },
    {
      date: { fa: "آبان ۱۴۰۵ (Oct 2026)", en: "Oct 2026 (Aban 1405)" },
      title: {
        fa: "حضور در دومین اجلاس بین‌المللی هوش مصنوعی در سلامت (2nd MedAI Summit)",
        en: "2nd MedAI Summit: AI in Healthcare"
      },
      desc: {
        fa: "دریافت گواهی رسمی حضور (MEDAI26-40D7AC) در رویداد بین‌المللی هوش مصنوعی پزشکی.",
        en: "Earned verified participation credential (MEDAI26-40D7AC) at the international healthcare AI summit."
      }
    },
    {
      date: { fa: "اردیبهشت ۱۴۰۵ (May 2026)", en: "May 2026 (Ordibehesht 1405)" },
      title: {
        fa: "دوره ۶۰ ساعته پایتون با رویکرد ML و DL (دانشگاه تهران)",
        en: "60-Hour Python Programming with ML & DL (University of Tehran)"
      },
      desc: {
        fa: "گذراندن دوره نیمه‌حضوری دانشکدگان علوم و فناوری‌های میان‌رشته‌ای دانشگاه تهران (مجوز: ۸۱۳-۴۱۰۴۸).",
        en: "Completed the hybrid practical course at the College of Interdisciplinary Science & Technology, University of Tehran (License: 813-41048)."
      }
    },
    {
      date: { fa: "اسفند ۱۴۰۴ (Mar 2026)", en: "March 2026 (Esfand 1404)" },
      title: {
        fa: "پروژه داده‌کاوی و طبقه‌بندی سرطان پوست (HAM10000)",
        en: "Skin Cancer Data Mining & Classification (HAM10000)"
      },
      desc: {
        fa: "پیاده‌سازی پایپ‌لاین KDD، مقایسه الگوریتم‌های کلاسیک ML و بررسی CNN، Grad-CAM و Streamlit.",
        en: "End-to-end KDD pipeline, classical ML benchmarking, CNN exploration, Grad-CAM explainability, and Streamlit interface."
      }
    },
    {
      date: { fa: "خرداد ۱۴۰۲ (Jun 2023)", en: "June 2023 (Khordad 1402)" },
      title: {
        fa: "وبینار علمی نانوفناوری در تصفیه آب (دانشگاه تهران)",
        en: "Nanotechnology in Water Purification Webinar (University of Tehran)"
      },
      desc: {
        fa: "حضور در وبینار ۲ ساعته انجمن علمی دانشجویی نانوفناوری دانشگاه تهران.",
        en: "Participated in the 2-hour webinar hosted by the UT Nanotechnology Student Scientific Association."
      }
    },
    {
      date: { fa: "اسفند ۱۳۹۹ (Mar 2021)", en: "March 2021 (Esfand 1399)" },
      title: {
        fa: "گواهینامه‌های پایتون مقدماتی (۲۰ ساعت) و Photoshop (۱۸ ساعت) و بیستمین نمایشگاه آفتاب",
        en: "TVTO Python (20h) & Photoshop (18h) Credentials + 20th Aftab Exhibition"
      },
      desc: {
        fa: "دریافت دو گواهی فنی و حرفه‌ای در فرزانگان ۱ تهران و تقدیرنامه برگزاری بیستمین نمایشگاه پژوهشی آفتاب.",
        en: "Earned Iran TVTO certifications at Farzanegan 1 Tehran and official commendation for organizing the 20th Aftab Exhibition."
      }
    },
    {
      date: { fa: "۱۳۹۷ تا ۱۳۹۸ (2018-2019)", en: "2018-2019 (1397-1398)" },
      title: {
        fa: "مسابقات جهانی ریاضی IMC، جشنواره ملی ابن‌سینا و برج میلاد",
        en: "IMC Math Competition, Ibn Sina Festival & Milad Tower Award"
      },
      desc: {
        fa: "برگزیده مرحله اول مسابقات جهانی ریاضی IMC، حضور در چهارمین جشنواره ابن‌سینا و کسب عنوان اثر شایسته تقدیر در یازدهمین جشنواره پژوهش مدیریت شهری.",
        en: "First-stage IMC qualifier, 4th Ibn Sina National Scholastic Festival participant, and Commended Research Work award at Milad Tower."
      }
    }
  ];

  /* All 13 attached certificates (redacted previews & PDFs; English translations for the 6 Persian originals) */
  var certificationsData = [
    {
      slug: "cert-stanford-ml-specialization",
      category: "ai",
      badge: { fa: "تخصص ۳گانه", en: "3-Course Specialization" },
      title: {
        fa: "Machine Learning Specialization (تکمیل‌شده)",
        en: "Machine Learning Specialization (Completed)"
      },
      issuer: {
        fa: "Stanford Online & DeepLearning.AI (Coursera), مدرس: Andrew Ng",
        en: "Stanford Online & DeepLearning.AI (Coursera), Instructor: Andrew Ng"
      },
      date: { fa: "آذر ۱۴۰۵ (Dec 9, 2026)", en: "Dec 9, 2026" },
      detail: {
        fa: "شامل ۳ دوره مستقل: رگرسیون و طبقه‌بندی، الگوریتم‌های پیشرفته، و یادگیری بدون نظارت، پیشنهاددهنده و RL.",
        en: "Includes all 3 verified courses: Supervised ML, Advanced Learning Algorithms, and Unsupervised Learning, Recommenders & RL."
      },
      privacyNote: { fa: "مدرک اصلی انگلیسی بدون داده شخصی", en: "Official English record (no personal IDs)" },
      preview: {
        fa: "./assets/certificates/previews/cert-stanford-ml-specialization.png",
        en: "./assets/certificates/previews/cert-stanford-ml-specialization.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-stanford-ml-specialization.pdf",
        en: "./assets/certificates/files/cert-stanford-ml-specialization.pdf"
      },
      verifyUrl: "https://coursera.org/verify/specialization/JFWPA4PKE8FV"
    },
    {
      slug: "cert-stanford-supervised-ml",
      category: "ai",
      badge: { fa: "دوره ۱ از ۳", en: "Course 1 of 3" },
      title: {
        fa: "Supervised Machine Learning: Regression and Classification",
        en: "Supervised Machine Learning: Regression and Classification"
      },
      issuer: {
        fa: "Stanford Online & DeepLearning.AI (Coursera)",
        en: "Stanford Online & DeepLearning.AI (Coursera)"
      },
      date: { fa: "مهر ۱۴۰۵ (Sep 25, 2026)", en: "Sep 25, 2026" },
      detail: {
        fa: "رگرسیون خطی و لجستیک، گرادیان کاهشی، منظم‌سازی و ارزیابی مدل‌های طبقه‌بندی.",
        en: "Linear & logistic regression, gradient descent, regularization, and classification fundamentals."
      },
      privacyNote: { fa: "مدرک اصلی انگلیسی بدون داده شخصی", en: "Official English record (no personal IDs)" },
      preview: {
        fa: "./assets/certificates/previews/cert-stanford-supervised-ml.png",
        en: "./assets/certificates/previews/cert-stanford-supervised-ml.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-stanford-supervised-ml.pdf",
        en: "./assets/certificates/files/cert-stanford-supervised-ml.pdf"
      },
      verifyUrl: "https://coursera.org/verify/F8AB3AFC7KFZ"
    },
    {
      slug: "cert-stanford-advanced-algorithms",
      category: "ai",
      badge: { fa: "دوره ۲ از ۳", en: "Course 2 of 3" },
      title: {
        fa: "Advanced Learning Algorithms",
        en: "Advanced Learning Algorithms"
      },
      issuer: {
        fa: "Stanford Online & DeepLearning.AI (Coursera)",
        en: "Stanford Online & DeepLearning.AI (Coursera)"
      },
      date: { fa: "آبان ۱۴۰۵ (Nov 14, 2026)", en: "Nov 14, 2026" },
      detail: {
        fa: "شبکه‌های عصبی، پیاده‌سازی و بهینه‌سازی مدل، درخت تصمیم و روش‌های Ensemble.",
        en: "Neural networks, model tuning and bias-variance analysis, decision trees, and ensemble methods."
      },
      privacyNote: { fa: "مدرک اصلی انگلیسی بدون داده شخصی", en: "Official English record (no personal IDs)" },
      preview: {
        fa: "./assets/certificates/previews/cert-stanford-advanced-algorithms.png",
        en: "./assets/certificates/previews/cert-stanford-advanced-algorithms.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-stanford-advanced-algorithms.pdf",
        en: "./assets/certificates/files/cert-stanford-advanced-algorithms.pdf"
      },
      verifyUrl: "https://coursera.org/verify/B8DWGWTVGC8G"
    },
    {
      slug: "cert-stanford-unsupervised-rl",
      category: "ai",
      badge: { fa: "دوره ۳ از ۳", en: "Course 3 of 3" },
      title: {
        fa: "Unsupervised Learning, Recommenders, Reinforcement Learning",
        en: "Unsupervised Learning, Recommenders, Reinforcement Learning"
      },
      issuer: {
        fa: "Stanford Online & DeepLearning.AI (Coursera)",
        en: "Stanford Online & DeepLearning.AI (Coursera)"
      },
      date: { fa: "آذر ۱۴۰۵ (Dec 9, 2026)", en: "Dec 9, 2026" },
      detail: {
        fa: "خوشه‌بندی، تشخیص ناهنجاری، سیستم‌های پیشنهاددهنده و مبانی یادگیری تقویتی.",
        en: "Clustering, anomaly detection, collaborative filtering recommenders, and reinforcement learning."
      },
      privacyNote: { fa: "مدرک اصلی انگلیسی بدون داده شخصی", en: "Official English record (no personal IDs)" },
      preview: {
        fa: "./assets/certificates/previews/cert-stanford-unsupervised-rl.png",
        en: "./assets/certificates/previews/cert-stanford-unsupervised-rl.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-stanford-unsupervised-rl.pdf",
        en: "./assets/certificates/files/cert-stanford-unsupervised-rl.pdf"
      },
      verifyUrl: "https://coursera.org/verify/1PXJ8Y7RW19Q"
    },
    {
      slug: "cert-medai-summit-2026",
      category: "medical",
      badge: { fa: "اجلاس بین‌المللی", en: "International Summit" },
      title: {
        fa: "دومین اجلاس بین‌المللی هوش مصنوعی در سلامت (2nd MedAI Summit)",
        en: "2nd MedAI Summit: AI in Healthcare"
      },
      issuer: {
        fa: "دبیرخانه MedAI Summit (برگزاری مجازی)",
        en: "MedAI Summit Secretariat (Virtual)"
      },
      date: { fa: "آبان ۱۴۰۵ (Oct 28-30, 2026)", en: "Oct 28-30, 2026" },
      detail: {
        fa: "مرتبط با پژوهش‌های کاربردی هوش مصنوعی در پزشکی و تصویربرداری بالینی.",
        en: "International conference bridging machine learning and clinical healthcare applications."
      },
      privacyNote: { fa: "مدرک اصلی انگلیسی بدون کد ملی یا عکس", en: "Official English record (no national ID or photo)" },
      preview: {
        fa: "./assets/certificates/previews/cert-medai-summit-2026.png",
        en: "./assets/certificates/previews/cert-medai-summit-2026.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-medai-summit-2026.pdf",
        en: "./assets/certificates/files/cert-medai-summit-2026.pdf"
      },
      verifyUrl: "https://medaisummit.ir/verify"
    },
    {
      slug: "cert-ut-nanotechnology-water",
      category: "medical",
      badge: { fa: "وبینار علمی · ۲ ساعت", en: "Webinar · 2 Hours" },
      title: {
        fa: "کاربرد نانوفناوری در تصفیه آب",
        en: "Application of Nanotechnology in Water Purification"
      },
      issuer: {
        fa: "انجمن علمی دانشجویی نانوفناوری دانشگاه تهران",
        en: "University of Tehran Nanotechnology Student Scientific Association"
      },
      date: { fa: "خرداد ۱۴۰۲ (June 2, 2023)", en: "June 2, 2023" },
      detail: {
        fa: "گواهی حضور رسمی در وبینار علمی تخصصی فناوری نانو و محیط زیست.",
        en: "Verified participation certificate in applied nanotechnology and environmental science."
      },
      privacyNote: { fa: "کد ملی به‌صورت دائمی پوشانده شده است", en: "National ID permanently redacted" },
      preview: {
        fa: "./assets/certificates/previews/cert-ut-nanotechnology-water.png",
        en: "./assets/certificates/previews/cert-ut-nanotechnology-water.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-ut-nanotechnology-water.pdf",
        en: "./assets/certificates/files/cert-ut-nanotechnology-water.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-tvto-python-2021",
      category: "tech",
      badge: { fa: "ایران مهارت · ۲۰ ساعت", en: "Iran TVTO · 20 Hours" },
      title: {
        fa: "برنامه‌نویسی پایتون مقدماتی (سازمان آموزش فنی و حرفه‌ای)",
        en: "Introductory Python Programming (20 Hours)"
      },
      issuer: {
        fa: "سازمان آموزش فنی و حرفه‌ای کشور · دبیرستان فرزانگان ۱ تهران",
        en: "Iran TVTO (Tehran Province) · Farzanegan 1 High School (SAMPAD)"
      },
      date: { fa: "اسفند ۱۳۹۹ (Mar 9, 2021)", en: "Mar 9, 2021" },
      detail: {
        fa: "گواهی دوره آموزشی کوتاه‌مدت مهارت‌آموزی طرح ایران مهارت (۷ تا ۱۷ اسفند ۱۳۹۹).",
        en: "Short-term Iran Maharat vocational training course (Feb 25 to Mar 7, 2021)."
      },
      privacyNote: { fa: "کد ملی، شماره گواهی و عکس پرسنلی پوشانده شده‌اند", en: "English archival translation (IDs & portrait photo omitted)" },
      preview: {
        fa: "./assets/certificates/previews/cert-tvto-python-2021-fa.png",
        en: "./assets/certificates/previews/cert-tvto-python-2021-en.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-tvto-python-2021-fa.pdf",
        en: "./assets/certificates/files/cert-tvto-python-2021-en.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-tvto-photoshop-2021",
      category: "tech",
      badge: { fa: "ایران مهارت · ۱۸ ساعت", en: "Iran TVTO · 18 Hours" },
      title: {
        fa: "کار با تصاویر در Photoshop (سازمان آموزش فنی و حرفه‌ای)",
        en: "Image Processing with Adobe Photoshop (18 Hours)"
      },
      issuer: {
        fa: "سازمان آموزش فنی و حرفه‌ای کشور · دبیرستان فرزانگان ۱ تهران",
        en: "Iran TVTO (Tehran Province) · Farzanegan 1 High School (SAMPAD)"
      },
      date: { fa: "اسفند ۱۳۹۹ (Mar 9, 2021)", en: "Mar 9, 2021" },
      detail: {
        fa: "گواهی دوره آموزشی کوتاه‌مدت مهارت‌آموزی طرح ایران مهارت (۹ تا ۱۸ اسفند ۱۳۹۹).",
        en: "Short-term Iran Maharat vocational training course (Feb 27 to Mar 8, 2021)."
      },
      privacyNote: { fa: "کد ملی، شماره گواهی و عکس پرسنلی پوشانده شده‌اند", en: "English archival translation (IDs & portrait photo omitted)" },
      preview: {
        fa: "./assets/certificates/previews/cert-tvto-photoshop-2021-fa.png",
        en: "./assets/certificates/previews/cert-tvto-photoshop-2021-en.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-tvto-photoshop-2021-fa.pdf",
        en: "./assets/certificates/files/cert-tvto-photoshop-2021-en.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-tehran-urban-bioplastic-2019",
      category: "honors",
      badge: { fa: "اثر شایسته تقدیر", en: "Commended Research" },
      title: {
        fa: "یازدهمین جشنواره پژوهش و نوآوری در مدیریت شهری (پلاستیک سبز از شیر)",
        en: "11th Tehran Urban Management Festival (Green Bioplastic)"
      },
      issuer: {
        fa: "مرکز مطالعات و برنامه‌ریزی شهر تهران و وزارت کشور (برج میلاد)",
        en: "Tehran Urban Research & Planning Center · Ministry of Interior"
      },
      date: { fa: "آذر ۱۳۹۸ (Dec 14, 2019)", en: "Dec 14, 2019" },
      detail: {
        fa: "کسب عنوان «اثر شایسته تقدیر» کمیته داوران علمی برای طرح زیست‌محیطی «تولید پلاستیک سبز از شیر».",
        en: "Scientific Jury award for the sustainability project \"Production of Green Bioplastic from Milk\" at Milad Tower Hall."
      },
      privacyNote: { fa: "شماره اداری نامه پوشانده شده است", en: "English archival translation (archive ref ID omitted)" },
      preview: {
        fa: "./assets/certificates/previews/cert-tehran-urban-bioplastic-2019-fa.png",
        en: "./assets/certificates/previews/cert-tehran-urban-bioplastic-2019-en.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-tehran-urban-bioplastic-2019-fa.pdf",
        en: "./assets/certificates/files/cert-tehran-urban-bioplastic-2019-en.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-ibn-sina-festival-2019",
      category: "honors",
      badge: { fa: "جشنواره ملی", en: "National Festival" },
      title: {
        fa: "چهارمین جشنواره ملی علمی-پژوهشی دانش‌آموزی ابن‌سینا",
        en: "4th National Scholastic Festival of Ibn Sina"
      },
      issuer: {
        fa: "وزارت آموزش و پرورش، معاونت علمی ریاست‌جمهوری، IARC و IFIA",
        en: "Ministry of Education, Vice-Presidency for Science & Technology, IARC & IFIA"
      },
      date: { fa: "اردیبهشت ۱۳۹۸ (May 2-3, 2019)", en: "May 2-3, 2019" },
      detail: {
        fa: "گواهی حضور رسمی در چهارمین جشنواره ملی علمی-پژوهشی دانش‌آموزی ابن‌سینا در تهران.",
        en: "Official certificate of attendance for the 4th National Scholastic Festival of Ibn Sina in Tehran."
      },
      privacyNote: { fa: "مدرک اصلی انگلیسی بدون داده شخصی", en: "Official English certificate (no personal IDs)" },
      preview: {
        fa: "./assets/certificates/previews/cert-ibn-sina-festival-2019.png",
        en: "./assets/certificates/previews/cert-ibn-sina-festival-2019.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-ibn-sina-festival-2019.pdf",
        en: "./assets/certificates/files/cert-ibn-sina-festival-2019.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-imc-math-2019",
      category: "honors",
      badge: { fa: "ریاضی · IMC", en: "Mathematics · IMC" },
      title: {
        fa: "برگزیده مرحله اول مسابقات جهانی ریاضی IMC",
        en: "First-Stage Selected Rank: IMC International Math Competition"
      },
      issuer: {
        fa: "اداره آموزش و پرورش منطقه ۶ تهران · دبیرستان فرزانگان ۱ (سمپاد)",
        en: "District 6 Education Office, Tehran · Farzanegan 1 (SAMPAD)"
      },
      date: { fa: "سال تحصیلی ۱۳۹۸-۱۳۹۷ (2018-2019)", en: "2018-2019" },
      detail: {
        fa: "تقدیرنامه کسب رتبه برگزیده مرحله اول در محور ریاضی مسابقات جهانی IMC.",
        en: "Certificate of appreciation recognizing selected first-stage performance in Mathematics."
      },
      privacyNote: { fa: "بدون کد ملی یا عکس پرسنلی", en: "English archival translation (no IDs or photo)" },
      preview: {
        fa: "./assets/certificates/previews/cert-imc-math-2019-fa.png",
        en: "./assets/certificates/previews/cert-imc-math-2019-en.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-imc-math-2019-fa.pdf",
        en: "./assets/certificates/files/cert-imc-math-2019-en.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-aftab-exhibition-2021",
      category: "honors",
      badge: { fa: "اجرایی و پژوهشی", en: "Leadership" },
      title: {
        fa: "لوح تقدیر برگزاری برنامه‌های پژوهشی و بیستمین نمایشگاه آفتاب",
        en: "20th Aftab Scientific-Research Exhibition Organization"
      },
      issuer: {
        fa: "مدیریت دبیرستان فرزانگان ۱ تهران (سمپاد)",
        en: "Farzanegan 1 High School (SAMPAD), Tehran"
      },
      date: { fa: "سال تحصیلی ۱۴۰۰-۱۳۹۹ (2020-2021)", en: "2020-2021" },
      detail: {
        fa: "تقدیر از همکاری و نقش اجرایی در برگزاری بیستمین نمایشگاه پژوهشی آفتاب.",
        en: "Formal recognition for leadership and collaboration in organizing the 20th Aftab Exhibition."
      },
      privacyNote: { fa: "بدون کد ملی یا عکس پرسنلی", en: "English archival translation (no IDs or photo)" },
      preview: {
        fa: "./assets/certificates/previews/cert-aftab-exhibition-2021-fa.png",
        en: "./assets/certificates/previews/cert-aftab-exhibition-2021-en.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-aftab-exhibition-2021-fa.pdf",
        en: "./assets/certificates/files/cert-aftab-exhibition-2021-en.pdf"
      },
      verifyUrl: ""
    },
    {
      slug: "cert-farda-illustration-2021",
      category: "honors",
      badge: { fa: "فرهنگی و هنری", en: "Arts & Illustration" },
      title: {
        fa: "رتبه قابل تقدیر منطقه ۶ در رشته تصویرسازی (جشنواره فردا)",
        en: "Farda Cultural-Artistic Festival: Illustration (District Rank)"
      },
      issuer: {
        fa: "اداره آموزش و پرورش منطقه ۶ · دبیرستان فرزانگان ۱ تهران",
        en: "District 6 Tehran · Farzanegan 1 High School (SAMPAD)"
      },
      date: { fa: "سال تحصیلی ۱۴۰۰-۱۳۹۹ (2020-2021)", en: "2020-2021" },
      detail: {
        fa: "کسب رتبه قابل تقدیر منطقه در محور تصویرسازی جشنواره فرهنگی-هنری فردا.",
        en: "District commended rank in visual illustration during the 2020-2021 academic year."
      },
      privacyNote: { fa: "بدون کد ملی یا عکس پرسنلی", en: "English archival translation (no IDs or photo)" },
      preview: {
        fa: "./assets/certificates/previews/cert-farda-illustration-2021-fa.png",
        en: "./assets/certificates/previews/cert-farda-illustration-2021-en.png"
      },
      pdf: {
        fa: "./assets/certificates/files/cert-farda-illustration-2021-fa.pdf",
        en: "./assets/certificates/files/cert-farda-illustration-2021-en.pdf"
      },
      verifyUrl: ""
    }
  ];

  var skillsData = [
    {
      category: "dl",
      title: {
        fa: "۱. چارچوب‌های یادگیری عمیق، پزشکی و برنامه‌نویسی",
        en: "1. Deep Learning, Medical AI & Programming"
      },
      items: [
        { name: "Python", primary: true },
        { name: "PyTorch", primary: true },
        { name: "MONAI", primary: true },
        { name: "TensorFlow", primary: true },
        { name: "Scikit-learn", primary: true },
        { name: "NumPy", primary: false },
        { name: "Pandas", primary: false },
        { name: "Matplotlib", primary: false },
        { name: "Jupyter Notebook", primary: false },
        { name: { fa: "ساختار داده‌ها و الگوریتم‌ها", en: "Data Structures & Algorithms" }, primary: false }
      ]
    },
    {
      category: "security",
      title: {
        fa: "۲. امنیت هوش مصنوعی و یادگیری ماشین خصمانه",
        en: "2. AI Security, Adversarial ML & Privacy"
      },
      items: [
        { name: "AI Security", primary: true },
        { name: "Privacy-Preserving Medical AI", primary: true },
        { name: { fa: "اصول Adversarial ML", en: "Adversarial ML Principles" }, primary: true },
        { name: "IBM ART", primary: true },
        { name: "Foolbox", primary: true },
        { name: "Differential Privacy (DP-SGD)", primary: true },
        { name: "Federated Learning", primary: true },
        { name: "Homomorphic Encryption & SMPC", primary: false },
        { name: "Uncertainty & Calibration", primary: false },
        { name: "Explainable AI & Grad-CAM", primary: false },
        { name: "Cybersecurity", primary: false }
      ]
    },
    {
      category: "vision",
      title: {
        fa: "۳. بینایی ماشین پزشکی و علم داده",
        en: "3. Medical Computer Vision & Data Science"
      },
      items: [
        { name: "CVAT Cloud", primary: true },
        { name: "Image Annotation & Bounding Box", primary: false },
        { name: { fa: "آماده‌سازی دیتاست تصاویر پزشکی", en: "Medical Dataset Curation" }, primary: false },
        { name: "CNN", primary: false },
        { name: "OpenCV & timm", primary: true },
        { name: "Multimodal Fusion", primary: true },
        { name: "U-Net", primary: true },
        { name: "Supervised & Unsupervised ML", primary: false },
        { name: "Decision Tree & Random Forest", primary: false },
        { name: "SVM & Neural Networks", primary: false },
        { name: "PCA, KDD & EDA", primary: false },
        { name: "Recommender Systems & RL", primary: false }
      ]
    },
    {
      category: "systems",
      title: {
        fa: "۴. سیستم‌ها، زیرساخت، مهندسی و نرم‌افزار",
        en: "4. Systems, Infrastructure, Engineering & Software"
      },
      items: [
        { name: "Docker", primary: true },
        { name: "Linux", primary: true },
        { name: "Altium Designer", primary: true },
        { name: "Git & GitHub", primary: false },
        { name: "Git Bash", primary: false },
        { name: "VS Code", primary: false },
        { name: "Virtual Environments", primary: false },
        { name: "Streamlit", primary: false },
        { name: "Adobe Photoshop", primary: false },
        { name: "Python/Pygame", primary: false },
        { name: "MS Excel / PowerPoint / Word", primary: false }
      ]
    }
  ];

  var softSkillsData = {
    fa: [
      "مدیریت پروژه",
      "مدیریت و برنامه‌ریزی استراتژیک",
      "برگزاری موفق همایش و نمایشگاه",
      "تفکر تحلیلی و انتقادی",
      "حل مسئله",
      "دقت به جزئیات",
      "مستندسازی فنی",
      "کنجکاوی علمی",
      "ارتباط‌گیری مؤثر",
      "کار گروهی",
      "یادگیری مستقل و مستمر"
    ],
    en: [
      "Project Management",
      "Strategic Planning",
      "Conference & Exhibition Organization",
      "Analytical & Critical Thinking",
      "Problem Solving",
      "Attention to Detail",
      "Technical Documentation",
      "Scientific Curiosity",
      "Effective Communication",
      "Teamwork",
      "Continuous Self-Learning"
    ]
  };

  var languagesData = [
    {
      name: { fa: "فارسی", en: "Persian" },
      level: { fa: "زبان مادری", en: "Native" },
      percent: 100
    },
    {
      name: { fa: "انگلیسی", en: "English" },
      level: { fa: "Working Proficiency / Academic Reading & Writing", en: "Working Proficiency / Academic Reading & Writing" },
      percent: 62
    }
  ];

  var honorsData = [
    {
      badge: { fa: "۱۳۹۸-۱۳۹۷ · ریاضی", en: "2018-2019 · Mathematics" },
      title: {
        fa: "برگزیده مرحله اول مسابقات جهانی ریاضی IMC",
        en: "Selected First-Stage Rank: International Mathematics Competition (IMC)"
      },
      desc: {
        fa: "اداره آموزش و پرورش منطقه ۶ تهران / سازمان ملی پرورش استعدادهای درخشان (دبیرستان فرزانگان ۱ تهران).",
        en: "District 6 Tehran Education Office / SAMPAD (Farzanegan 1 High School, Tehran)."
      }
    },
    {
      badge: { fa: "آذر ۱۳۹۸ · برج میلاد", en: "Dec 2019 · Milad Tower" },
      title: {
        fa: "عنوان «اثر شایسته تقدیر» یازدهمین جشنواره پژوهش مدیریت شهری",
        en: "\"Commended Research Work\": 11th Tehran Urban Management Festival"
      },
      desc: {
        fa: "تقدیر کمیته داوران علمی برای طرح زیست‌محیطی «تولید پلاستیک سبز از شیر» و حضور در کارگاه شیمی سبز هجدهمین نمایشگاه آفتاب.",
        en: "Scientific Jury award for the sustainability project \"Production of Green Bioplastic from Milk\", plus Green Chemistry Workshop at the 18th Aftab Exhibition."
      }
    },
    {
      badge: { fa: "اردیبهشت ۱۳۹۸ · ملی", en: "May 2019 · National" },
      title: {
        fa: "چهارمین جشنواره ملی علمی-پژوهشی دانش‌آموزی ابن‌سینا",
        en: "4th National Scholastic Festival of Ibn Sina"
      },
      desc: {
        fa: "گواهی حضور رسمی در تهران با حمایت وزارت آموزش و پرورش، معاونت علمی و فناوری ریاست‌جمهوری، مرکز تحقیقات بین‌المللی ابن‌سینا (IARC) و IFIA.",
        en: "Official participant in Tehran, supported by the Ministry of Education, Vice-Presidency for Science & Technology, IARC, and IFIA."
      }
    },
    {
      badge: { fa: "۱۴۰۰-۱۳۹۹ · اجرایی و هنری", en: "2020-2021 · Leadership & Arts" },
      title: {
        fa: "برگزاری بیستمین نمایشگاه آفتاب و افتخارات جشنواره رویش هنر سمپاد",
        en: "20th Aftab Exhibition Leadership & SAMPAD Arts Distinctions"
      },
      desc: {
        fa: "لوح تقدیر برگزاری موفق بیستمین نمایشگاه پژوهشی «آفتاب» و برنامه‌های فرهنگی فرزانگان ۱؛ دو عنوان رتبه قابل تقدیر منطقه ۶ در رشته تصویرسازی و رتبه دوم مشترک مدرسه در زیرلاکی.",
        en: "Commendations for organizing the 20th Aftab Scientific-Research Exhibition and cultural events at Farzanegan 1; two-time District 6 Commended Rank in Illustration and 2nd Shared School Rank in Lacquer Art."
      }
    }
  ];

  /* --------------------------------------------------------------------------
     4. State & Utilities
     -------------------------------------------------------------------------- */

  var state = {
    lang: "fa",
    theme: "dark",
    motion: "active",
    view: "home",
    certFilter: "all",
    certSearch: "",
    skillFilter: "all",
    wbTab: "curriculum",
    wbVol: "08",
    wbDomainFilter: "all",
    wbHamMetric: "auc",
    wbSimCoverage: 85,
    wbSimDegrade: "noise",
    cvPreviewLang: "fa",
    cvPreviewOpen: true
  };

  function isMotionPaused() {
    return state.motion === "paused";
  }

  function supportsNativeScrollTimeline() {
    return Boolean(
      window.CSS &&
      CSS.supports &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)")
    );
  }

  function isFinePointer() {
    return window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }

  function loadPref(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function savePref(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {}
  }

  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var l = (params.get("lang") || "").toLowerCase();
      if (l === "en" || l === "fa") return l;
    } catch (e) {
      var match = window.location.search.match(/[?&]lang=(en|fa)(&|$)/i);
      if (match) return match[1].toLowerCase();
    }
    return null;
  }

  function updateUrlLang(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2800);
  }

  function copyText(text) {
    var t = uiText[state.lang];
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(t.toast_copied + " " + (text.length > 48 ? text.slice(0, 48) + "..." : text));
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var t = uiText[state.lang];
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      showToast(t.toast_copied + " " + (text.length > 48 ? text.slice(0, 48) + "..." : text));
    } catch (e) {
      showToast(t.toast_copy_fail);
    }
    document.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
     5. Floating Neural-Constellation Dot Canvas (MutationObserver synced)
        STRICT RULE: NEVER draw a circle/ring reticle around the mouse cursor
     -------------------------------------------------------------------------- */

  var canvasController = null;

  function initMotionCanvas() {
    var canvas = document.getElementById("motion-canvas");
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rafId = 0;
    var running = false;
    var nodes = [];
    var ripples = [];
    var pointer = { x: vw * 0.5, y: vh * 0.4, active: false };
    var canvasRgb = "222, 192, 134";
    var canvasNodeRgb = "232, 224, 204";

    function isDarkMode() {
      return document.documentElement.getAttribute("data-theme") !== "light";
    }

    function syncCanvasColors() {
      var cs = getComputedStyle(document.documentElement);
      var nextRgb = cs.getPropertyValue("--canvas-rgb").trim();
      var nextNode = cs.getPropertyValue("--canvas-node-rgb").trim();
      var dark = isDarkMode();
      canvasRgb = nextRgb || (dark ? "222, 192, 134" : "34, 82, 184");
      canvasNodeRgb = nextNode || (dark ? "232, 224, 204" : "54, 94, 168");
    }

    function seedNodes() {
      var target = Math.min(62, Math.max(26, Math.floor((vw * vh) / 25000)));
      nodes = [];
      for (var i = 0; i < target; i++) {
        nodes.push({
          x: Math.random() * vw,
          y: Math.random() * vh,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          r: 1.15 + Math.random() * 1.45,
          pulse: Math.random() * Math.PI * 2
        });
      }
    }

    function resize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) {
        seedNodes();
      } else {
        for (var i = 0; i < nodes.length; i++) {
          nodes[i].x = Math.min(vw, Math.max(0, nodes[i].x));
          nodes[i].y = Math.min(vh, Math.max(0, nodes[i].y));
        }
      }
      if (!running) drawFrame(false);
    }

    function drawFrame(advance) {
      ctx.clearRect(0, 0, vw, vh);

      var dark = isDarkMode();
      var rgb = canvasRgb;
      var nodeRgb = canvasNodeRgb;

      // Soft ambient canvas cursor aura (zero CSS gradients, zero ring reticle)
      if (advance && pointer.active) {
        var aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 200);
        aura.addColorStop(0, "rgba(" + rgb + ", " + (dark ? 0.095 : 0.04) + ")");
        aura.addColorStop(0.55, "rgba(" + rgb + ", " + (dark ? 0.03 : 0.012) + ")");
        aura.addColorStop(1, "rgba(" + rgb + ", 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 200, 0, Math.PI * 2);
        ctx.fill();
      }

      var maxLink = 128;
      var maxPointerLink = 175;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (advance) {
          n.pulse += 0.018;
          if (pointer.active) {
            var dx = pointer.x - n.x;
            var dy = pointer.y - n.y;
            var dist = Math.hypot(dx, dy);
            if (dist > 14 && dist < maxPointerLink) {
              var pull = (1 - dist / maxPointerLink) * 0.024;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }
          n.vx *= 0.992;
          n.vy *= 0.992;
          var spd = Math.hypot(n.vx, n.vy);
          if (spd < 0.12) {
            n.vx += (Math.random() - 0.5) * 0.04;
            n.vy += (Math.random() - 0.5) * 0.04;
          } else if (spd > 1.15) {
            n.vx = (n.vx / spd) * 1.15;
            n.vy = (n.vy / spd) * 1.15;
          }
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = vw + 20;
          if (n.x > vw + 20) n.x = -20;
          if (n.y < -20) n.y = vh + 20;
          if (n.y > vh + 20) n.y = -20;
        }

        // Node-to-node hairline filaments
        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var d = Math.hypot(m.x - n.x, m.y - n.y);
          if (d < maxLink) {
            var t = 1 - d / maxLink;
            ctx.strokeStyle = "rgba(" + rgb + ", " + (t * (dark ? 0.24 : 0.095)).toFixed(4) + ")";
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Cursor-to-node luminous filaments
        if (advance && pointer.active) {
          var dp = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dp < maxPointerLink) {
            var tp = 1 - dp / maxPointerLink;
            ctx.strokeStyle = "rgba(" + rgb + ", " + (tp * (dark ? 0.54 : 0.24)).toFixed(4) + ")";
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Breathing pulsing dot core
        var radius = Math.max(0.6, n.r + Math.sin(n.pulse) * 0.28);
        ctx.fillStyle = "rgba(" + nodeRgb + ", " + (dark ? 0.58 : 0.28) + ")";
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding eased sonar ripple on click (max 6)
      if (advance) {
        for (var r = ripples.length - 1; r >= 0; r--) {
          var rp = ripples[r];
          rp.r += (rp.maxR - rp.r) * 0.095 + 0.9;
          rp.alpha *= 0.92;
          if (rp.alpha < 0.015 || rp.r >= rp.maxR) {
            ripples.splice(r, 1);
            continue;
          }
          ctx.strokeStyle = "rgba(" + rgb + ", " + (dark ? rp.alpha : rp.alpha * 0.55).toFixed(4) + ")";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }

    function loop() {
      if (!running) return;
      drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    function syncRunning() {
      var shouldRun = !isMotionPaused() && !document.hidden;
      syncCanvasColors();
      if (shouldRun && !running) {
        running = true;
        loop();
      } else if (!shouldRun && running) {
        running = false;
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
        ripples.length = 0;
        drawFrame(false);
      } else if (!shouldRun) {
        ripples.length = 0;
        drawFrame(false);
      }
    }

    // MutationObserver syncs --canvas-rgb & --canvas-node-rgb across data-section & data-theme changes
    var observer = new MutationObserver(function () {
      syncCanvasColors();
      if (!running) drawFrame(false);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-section", "data-theme", "data-motion"]
    });

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("pointermove", function (e) {
      if (isMotionPaused()) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (!running && !document.hidden) syncRunning();
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      pointer.active = false;
    }, { passive: true });
    document.addEventListener("pointerdown", function (e) {
      if (isMotionPaused()) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (ripples.length < 6) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 6, maxR: 132, alpha: 0.46 });
      }
      if (!running && !document.hidden) syncRunning();
    }, { passive: true });
    document.addEventListener("visibilitychange", syncRunning);

    syncCanvasColors();
    resize();
    syncRunning();

    return { sync: syncRunning };
  }

  /* --------------------------------------------------------------------------
     6. Native <dialog> Modals (Case Study, BibTeX, Research Note)
     -------------------------------------------------------------------------- */

  function openModal(kicker, title, bodyHtml) {
    var modal = document.getElementById("appModal");
    var kickerEl = document.getElementById("modalKicker");
    var titleEl = document.getElementById("modalTitle");
    var bodyEl = document.getElementById("modalBody");
    if (!modal || !kickerEl || !titleEl || !bodyEl) return;

    kickerEl.textContent = kicker;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;

    if (!modal.open) {
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    }
  }

  function closeModal() {
    var modal = document.getElementById("appModal");
    if (!modal || !modal.open) return;
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  function installClosedByFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    var outside = function (e, dialog) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    var dialogs = document.querySelectorAll('dialog[closedby="any"]');
    for (var i = 0; i < dialogs.length; i++) {
      (function (dialog) {
        var pressedOutside = false;
        dialog.addEventListener("pointerdown", function (e) {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener("pointerup", function (e) {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      })(dialogs[i]);
    }
  }

  function openCaseStudyModal(caseId) {
    var data = caseStudies[caseId];
    if (!data) return;
    var lang = state.lang;
    var t = uiText[lang];

    var statsHtml = data.stats[lang].map(function (s) {
      return (
        "<div class=\"modal-stat-item\">" +
          "<strong><span class=\"ltr\">" + escapeHtml(s.val) + "</span></strong>" +
          "<span>" + escapeHtml(s.lbl) + "</span>" +
        "</div>"
      );
    }).join("");

    var highlightsHtml = data.highlights[lang].map(function (h) {
      return "<li>" + escapeHtml(h) + "</li>";
    }).join("");

    var challengesHtml = data.challenges[lang].map(function (c) {
      return "<li>" + escapeHtml(c) + "</li>";
    }).join("");

    var extraHtml = "";
    if (data.showHam10000Matrix) {
      var rows = [
        { name: "Classical Metadata Baseline", input: lang === "fa" ? "ابرداده بالینی" : "Clinical Metadata", metricA: lang === "fa" ? "بنچمارک ۳گانه کلاسیک" : "3-way classical baseline", metricB: "57.9% Bal. Acc*", role: lang === "fa" ? "خط مبنای مقایسه‌ای" : "Baseline reference" },
        { name: "Classical Fusion (21 OpenCV + Meta)", input: lang === "fa" ? "۲۱ ویژگی درموسکوپی + ابرداده" : "21 OpenCV + Metadata", metricA: lang === "fa" ? "مجموعه کلاسیک بدون نشت" : "Leakage-free classical", metricB: "57.9% Bal. Acc (ref)", role: lang === "fa" ? "مرجع مطالعه تطبیقی" : "Ablation reference" },
        { name: "EfficientNet-B0 + Metadata MLP", input: lang === "fa" ? "تصویر + ابرداده (چندوجهی)" : "Image + Metadata (Fusion)", metricA: "0.9513 Macro ROC-AUC", metricB: "71.1% Bal. Acc (+13.2 pp) · 0.6615 F1", role: lang === "fa" ? "مدل نهایی (n=2,004)" : "Final model (n=2,004)" }
      ];

      var matrixRows = rows.map(function (r) {
        return (
          "<tr>" +
            "<td><strong class=\"ltr\">" + escapeHtml(r.name) + "</strong></td>" +
            "<td>" + escapeHtml(r.input) + "</td>" +
            "<td><span class=\"mono ltr\">" + escapeHtml(r.metricA) + "</span></td>" +
            "<td><span class=\"mono ltr\">" + escapeHtml(r.metricB) + "</span></td>" +
            "<td>" + escapeHtml(r.role) + "</td>" +
          "</tr>"
        );
      }).join("");

      extraHtml =
        "<div>" +
          "<h4 class=\"modal-section-title\">" + (lang === "fa" ? "نتایج تاییدشده بنچمارک چندوجهی HAM10000 (n=2,004 ضایعه یکتا)" : "Verified Multimodal HAM10000 Ablation Summary (n=2,004 Held-Out Lesions)") + "</h4>" +
          "<div class=\"matrix-table-wrap\">" +
            "<table class=\"matrix-table\">" +
              "<thead><tr>" +
                "<th>" + escapeHtml(t.model_col_name) + "</th>" +
                "<th>" + escapeHtml(t.model_col_input) + "</th>" +
                "<th>" + (lang === "fa" ? "شاخص ROC-AUC / وضعیت" : "ROC-AUC / Status") + "</th>" +
                "<th>" + (lang === "fa" ? "Balanced Acc / Macro F1" : "Balanced Acc / Macro F1") + "</th>" +
                "<th>" + escapeHtml(t.model_col_role) + "</th>" +
              "</tr></thead>" +
              "<tbody>" + matrixRows + "</tbody>" +
            "</table>" +
          "</div>" +
          "<p class=\"form-note\" style=\"margin-top:6px;\">" + (lang === "fa" ? "* اختلاف گزارش‌شده در رزومه: مدل چندوجهی EfficientNet-B0 + MLP به 71.1% Balanced Accuracy (+13.2 واحد درصد نسبت به فیوژن کلاسیک)، 0.9513 Macro ROC-AUC و 0.6615 Macro F1 رسیده است." : "* Derived strictly from CV record: Multimodal EfficientNet-B0 + MLP reached 71.1% Balanced Accuracy (+13.2 pp vs. classical fusion), 0.9513 Macro ROC-AUC, and 0.6615 Macro F1.") + "</p>" +
        "</div>" +
        "<div>" +
          "<h4 class=\"modal-section-title\">" + (lang === "fa" ? "دیاگرام شماتیک تفسیرپذیری بصری (Counterfactual Grad-CAM)" : "Schematic Counterfactual Grad-CAM Explainability Flow") + "</h4>" +
          "<div class=\"diagram-box\">" + buildGradCamSchematicSvg(lang) + "</div>" +
        "</div>";
    }

    var bodyHtml =
      "<div class=\"modal-stat-grid\">" + statsHtml + "</div>" +
      "<div>" +
        "<h4 class=\"modal-section-title\">" + escapeHtml(t.modal_pipeline_heading) + "</h4>" +
        "<div class=\"diagram-box\">" + buildFlowSvg(data.svgSteps) + "</div>" +
      "</div>" +
      extraHtml +
      "<div>" +
        "<h4 class=\"modal-section-title\">" + escapeHtml(t.modal_highlights_heading) + "</h4>" +
        "<ul class=\"clean-list\">" + highlightsHtml + "</ul>" +
      "</div>" +
      "<div class=\"modal-note-callout\">" +
        "<h4 class=\"modal-section-title\" style=\"margin-bottom:6px;\">" + escapeHtml(t.modal_challenges_heading) + "</h4>" +
        "<ul class=\"clean-list\">" + challengesHtml + "</ul>" +
      "</div>";

    openModal(t.modal_arch_kicker, data.title[lang], bodyHtml);
  }

  function openCiteModal(researchId) {
    var item = researchData.find(function (r) { return r.id === researchId; });
    if (!item) return;
    var lang = state.lang;
    var t = uiText[lang];

    var bodyHtml =
      "<div>" +
        "<h4 class=\"modal-section-title\">" + escapeHtml(t.modal_apa_heading) + "</h4>" +
        "<div class=\"apa-box ltr\" style=\"text-align:left;\">" + escapeHtml(item.apa) + "</div>" +
      "</div>" +
      "<div>" +
        "<h4 class=\"modal-section-title\">" + escapeHtml(t.modal_bibtex_heading) + "</h4>" +
        "<pre class=\"bibtex-box\">" + escapeHtml(item.bibtex) + "</pre>" +
      "</div>" +
      "<div class=\"modal-note-callout\">" + escapeHtml(t.modal_cite_note) + "</div>" +
      "<div class=\"modal-actions-row\">" +
        "<button type=\"button\" class=\"btn btn-secondary btn-sm\" id=\"copyApaBtn\">" + escapeHtml(t.btn_copy_apa) + "</button>" +
        "<button type=\"button\" class=\"btn btn-primary btn-sm\" id=\"copyBibtexBtn\">" + escapeHtml(t.btn_copy_bibtex) + "</button>" +
      "</div>";

    openModal(t.modal_cite_kicker, item.title[lang], bodyHtml);

    var bibBtn = document.getElementById("copyBibtexBtn");
    var apaBtn = document.getElementById("copyApaBtn");
    if (bibBtn) bibBtn.addEventListener("click", function () { copyText(item.bibtex); });
    if (apaBtn) apaBtn.addEventListener("click", function () { copyText(item.apa); });
  }

  function openNoteModal(noteId) {
    var note = notesData.find(function (n) { return n.id === noteId; });
    if (!note) return;
    var lang = state.lang;
    var t = uiText[lang];

    var takeawaysHtml = note.takeaways[lang].map(function (k) {
      return "<li>" + escapeHtml(k) + "</li>";
    }).join("");

    var tagsHtml = note.tags.map(function (tag) {
      return "<span class=\"tech-tag primary\"><span class=\"ltr\">" + escapeHtml(tag) + "</span></span>";
    }).join("");

    var bodyHtml =
      "<div class=\"meta-line\">" +
        "<span class=\"pill pill-accent\">" + escapeHtml(note.category[lang]) + "</span>" +
        "<span>" + escapeHtml(note.date[lang]) + "</span>" +
        "<span>·</span>" +
        "<span>" + escapeHtml(note.readTime[lang]) + "</span>" +
      "</div>" +
      "<article class=\"article-prose\">" +
        note.body[lang].join("") +
        "<div class=\"key-takeaways\">" +
          "<h4>" + escapeHtml(t.modal_takeaways_heading) + "</h4>" +
          "<ul class=\"clean-list\">" + takeawaysHtml + "</ul>" +
        "</div>" +
      "</article>" +
      "<div class=\"tag-row\">" + tagsHtml + "</div>";

    openModal(t.modal_note_kicker, note.title[lang], bodyHtml);
  }

  /* --------------------------------------------------------------------------
     7. Section Renderers
     -------------------------------------------------------------------------- */

  function renderLedger() {
    var container = document.getElementById("ledgerContainer");
    if (!container) return;
    var lang = state.lang;
    var arrow = lang === "fa" ? "←" : "→";

    container.innerHTML = ledgerData.map(function (row, idx) {
      return (
        "<button type=\"button\" class=\"ledger-row\" data-ledger-idx=\"" + idx + "\">" +
          "<span class=\"ledger-idx\">" + escapeHtml(row.num) + "</span>" +
          "<span class=\"ledger-main\">" +
            "<span class=\"ledger-row-title\">" + escapeHtml(row.title[lang]) + "</span>" +
            "<span class=\"ledger-row-sub\">" + escapeHtml(row.sub[lang]) + "</span>" +
          "</span>" +
          "<span class=\"ledger-meta\">" +
            "<span>" + escapeHtml(row.meta[lang]) + "</span>" +
            "<span class=\"ledger-arrow\" aria-hidden=\"true\">" + arrow + "</span>" +
          "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderShowcase() {
    var viewport = document.getElementById("showcaseViewport");
    var bgStack = document.getElementById("showcaseBgStack");
    var triggersWrap = document.getElementById("showcaseTriggers");
    var section = document.getElementById("showcase");
    if (!viewport || !section) return;
    var lang = state.lang;
    var t = uiText[lang];
    var activeTrack = section.getAttribute("data-active-track") || "1";

    if (bgStack) {
      bgStack.innerHTML = certificationsData.map(function (_, i) {
        var trackNum = String(i + 1);
        var paletteIdx = (i % 4) + 1;
        return (
          "<div class=\"showcase-bg-layer bg-palette-" + paletteIdx + "\" data-track=\"" + trackNum + "\">" +
            "<span class=\"ambient-disc disc-a\"></span>" +
            "<span class=\"ambient-disc disc-b\"></span>" +
          "</div>"
        );
      }).join("");
    }

    if (triggersWrap) {
      triggersWrap.innerHTML = certificationsData.map(function (_, i) {
        return "<div class=\"showcase-trigger\" data-track=\"" + (i + 1) + "\"></div>";
      }).join("");
    }

    viewport.innerHTML = certificationsData.map(function (cert, i) {
      var trackNum = String(i + 1);
      var isActive = trackNum === activeTrack;
      var verifyBtn = cert.verifyUrl
        ? "<a href=\"" + escapeHtml(cert.verifyUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-ghost btn-sm\">" + escapeHtml(t.btn_verify) + "</a>"
        : "";

      return (
        "<article class=\"showcase-track" + (isActive ? " is-active" : "") + "\" data-track=\"" + trackNum + "\">" +
          "<div class=\"showcase-plate\">" +
            "<div class=\"showcase-plate-meta\">" +
              "<span>" + escapeHtml(cert.badge[lang]) + "</span>" +
              "<span>" + escapeHtml(cert.date[lang]) + "</span>" +
            "</div>" +
            "<img class=\"showcase-plate-img\" src=\"" + escapeHtml(cert.preview[lang]) + "\" alt=\"" + escapeHtml(cert.title[lang]) + "\" loading=\"lazy\">" +
          "</div>" +
          "<div class=\"showcase-card\">" +
            "<div><span class=\"pill pill-accent\">" + escapeHtml(cert.badge[lang]) + "</span></div>" +
            "<h3>" + escapeHtml(cert.title[lang]) + "</h3>" +
            "<p class=\"cert-body-issuer\" style=\"font-size:0.86rem;\">" + escapeHtml(cert.issuer[lang]) + "</p>" +
            "<p>" + escapeHtml(cert.detail[lang]) + "</p>" +
            "<p class=\"cert-privacy-note\">" + escapeHtml(cert.privacyNote[lang]) + "</p>" +
            "<div class=\"showcase-card-actions\">" +
              "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-cert-inspect=\"" + escapeHtml(cert.slug) + "\">" + escapeHtml(t.btn_inspect) + "</button>" +
              "<a href=\"" + escapeHtml(cert.pdf[lang]) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">" + escapeHtml(t.btn_open_pdf) + "</a>" +
              verifyBtn +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderHomeCertsPreview() {
    var container = document.getElementById("homeCertsContainer");
    if (!container) return;
    var lang = state.lang;
    var featuredSlugs = [
      "cert-stanford-ml-specialization",
      "cert-medai-summit-2026",
      "cert-tehran-urban-bioplastic-2019",
      "cert-ut-nanotechnology-water"
    ];
    container.innerHTML = featuredSlugs.map(function (slug) {
      var c = certificationsData.find(function (item) { return item.slug === slug; });
      if (!c) return "";
      return (
        "<button type=\"button\" class=\"home-cert-card\" data-cert-inspect=\"" + escapeHtml(c.slug) + "\">" +
          "<img class=\"home-cert-thumb\" src=\"" + escapeHtml(c.preview[lang]) + "\" alt=\"" + escapeHtml(c.title[lang]) + "\" loading=\"lazy\">" +
          "<span class=\"home-cert-title\">" + escapeHtml(c.title[lang]) + "</span>" +
          "<span class=\"home-cert-meta\">" + escapeHtml(c.date[lang]) + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderHomeNotesPreview() {
    var container = document.getElementById("homeNotesContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];
    var clockIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/></svg>";

    container.innerHTML = notesData.slice(0, 3).map(function (note) {
      return (
        "<article class=\"card note-card\">" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill pill-accent\">" + escapeHtml(note.category[lang]) + "</span>" +
            "<span class=\"note-meta\">" + clockIcon + "<span>" + escapeHtml(note.readTime[lang]) + "</span></span>" +
          "</div>" +
          "<h3>" + escapeHtml(note.title[lang]) + "</h3>" +
          "<p class=\"note-excerpt\">" + escapeHtml(note.excerpt[lang]) + "</p>" +
          "<div class=\"note-footer\">" +
            "<span style=\"font-size:0.8rem; color:var(--text-muted);\">" + escapeHtml(note.date[lang]) + "</span>" +
            "<button type=\"button\" class=\"btn btn-secondary btn-sm\" data-note-id=\"" + escapeHtml(note.id) + "\">" + escapeHtml(t.btn_read_note) + "</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderResearch() {
    var container = document.getElementById("researchContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    var archIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M10 6.5h4M17.5 10v4\"/></svg>";
    var citeIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z\"/><path d=\"M15 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z\"/></svg>";
    var ghIcon = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z\"/></svg>";

    container.innerHTML = researchData.map(function (item) {
      var bulletsHtml = item.bullets[lang].map(function (b) {
        return "<li>" + escapeHtml(b) + "</li>";
      }).join("");
      var tagsHtml = item.tools.map(function (tool) {
        return "<span class=\"tech-tag primary\"><span class=\"ltr\">" + escapeHtml(tool) + "</span></span>";
      }).join("");
      var preprintEl = item.preprintUrl
        ? "<a href=\"" + escapeHtml(item.preprintUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-ghost btn-sm\">" + escapeHtml(t.btn_arxiv_open) + "</a>"
        : "<span class=\"pill pill-subtle\">" + escapeHtml(t.btn_arxiv_soon) + "</span>";
      var ghBtn = item.repoUrl
        ? "<a href=\"" + escapeHtml(item.repoUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-ghost btn-sm\">" + ghIcon + "<span>" + escapeHtml(t.btn_github) + "</span></a>"
        : "";

      return (
        "<article class=\"card research-card tilt-card\" data-tilt>" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill pill-accent\">" + escapeHtml(item.badge[lang]) + "</span>" +
            preprintEl +
          "</div>" +
          "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
          "<div class=\"meta-line\">" +
            "<span>" + escapeHtml(t.supervisor_label) + " <strong>" + escapeHtml(item.supervisor[lang]) + "</strong></span>" +
            "<a class=\"ltr\" href=\"mailto:" + escapeHtml(item.supervisorEmail) + "\">" + escapeHtml(item.supervisorEmail) + "</a>" +
          "</div>" +
          "<ul class=\"clean-list\">" + bulletsHtml + "</ul>" +
          "<div class=\"tag-row\">" + tagsHtml + "</div>" +
          "<div class=\"card-actions\">" +
            "<button type=\"button\" class=\"btn btn-primary btn-sm btn-magnetic\" data-case-id=\"" + escapeHtml(item.id) + "\">" + archIcon + "<span>" + escapeHtml(t.btn_case_study) + "</span></button>" +
            "<button type=\"button\" class=\"btn btn-secondary btn-sm\" data-cite-id=\"" + escapeHtml(item.id) + "\">" + citeIcon + "<span>" + escapeHtml(t.btn_cite) + "</span></button>" +
            ghBtn +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderCoreCreds() {
    var container = document.getElementById("coreCredsContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    container.innerHTML = coreCredsData.map(function (c) {
      var actionBtn = c.verifyUrl
        ? "<a href=\"" + escapeHtml(c.verifyUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">" + escapeHtml(t.btn_verify) + "</a>"
        : "";
      var inspectBtn = c.inspectSlug
        ? "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-cert-inspect=\"" + escapeHtml(c.inspectSlug) + "\">" + escapeHtml(t.btn_inspect) + "</button>"
        : "<span class=\"pill pill-subtle\">" + (lang === "fa" ? "گواهی حضوری / رسمی" : "Official Hybrid Record") + "</span>";
      return (
        "<article class=\"card cred-highlight-card\">" +
          "<div><span class=\"pill pill-accent\">" + escapeHtml(c.badge[lang]) + "</span></div>" +
          "<h3>" + escapeHtml(c.title[lang]) + "</h3>" +
          "<p class=\"cred-highlight-meta\">" + escapeHtml(c.meta[lang]) + "</p>" +
          "<div class=\"mono ltr cred-highlight-id\">" + escapeHtml(c.idText) + "</div>" +
          "<div class=\"card-actions\" style=\"margin-top:auto;\">" + inspectBtn + actionBtn + "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* Interactive AI Systems & Security Workbench (3 Tabs) */
  function buildBratsRiskSvg(coverage, regime, lang) {
    var w = 640;
    var h = 216;
    var pl = 52;
    var pr = 22;
    var pt = 22;
    var pb = 38;
    var cw = w - pl - pr;
    var ch = h - pt - pb;

    var baseRisk = { clean: 0.04, noise: 0.14, blur: 0.17, contrast: 0.12 }[regime] || 0.14;
    var slope = { clean: 0.07, noise: 0.21, blur: 0.24, contrast: 0.18 }[regime] || 0.21;
    var pts = [];
    for (var c = 60; c <= 100; c += 2) {
      var u = (c - 60) / 40;
      var risk = baseRisk + slope * Math.pow(u, 1.55);
      var x = pl + u * cw;
      var y = pt + (1 - Math.min(0.45, risk) / 0.45) * ch;
      pts.push(x.toFixed(1) + "," + y.toFixed(1));
    }
    var selU = (coverage - 60) / 40;
    var selRisk = baseRisk + slope * Math.pow(selU, 1.55);
    var selX = pl + selU * cw;
    var selY = pt + (1 - Math.min(0.45, selRisk) / 0.45) * ch;

    var uncalPts = [];
    for (var c2 = 60; c2 <= 100; c2 += 2) {
      var u2 = (c2 - 60) / 40;
      var r2 = baseRisk + 0.055 + (slope + 0.04) * Math.pow(u2, 1.2);
      var x2 = pl + u2 * cw;
      var y2 = pt + (1 - Math.min(0.45, r2) / 0.45) * ch;
      uncalPts.push(x2.toFixed(1) + "," + y2.toFixed(1));
    }

    var lblX = lang === "fa" ? "پوشش خودکار (٪)" : "Automated Coverage (%)";
    var lblY = lang === "fa" ? "خطای باقیمانده" : "Residual Error";
    var lblCal = lang === "fa" ? "کالیبره‌شده (Temp. Scaling + MC Drop)" : "Calibrated (Temp. Scaling + MC Drop)";
    var lblUncal = lang === "fa" ? "بدون کالیبراسیون" : "Uncalibrated Baseline";

    return (
      "<svg viewBox=\"0 0 " + w + " " + h + "\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Illustrative BraTS 2020 risk-coverage curve\">" +
        "<rect x=\"0\" y=\"0\" width=\"" + w + "\" height=\"" + h + "\" rx=\"12\" fill=\"#0b162c\"/>" +
        "<line x1=\"" + pl + "\" y1=\"" + (pt + ch) + "\" x2=\"" + (pl + cw) + "\" y2=\"" + (pt + ch) + "\" stroke=\"#3f5477\" stroke-width=\"1.2\"/>" +
        "<line x1=\"" + pl + "\" y1=\"" + pt + "\" x2=\"" + pl + "\" y2=\"" + (pt + ch) + "\" stroke=\"#3f5477\" stroke-width=\"1.2\"/>" +
        "<line x1=\"" + pl + "\" y1=\"" + (pt + ch * 0.5) + "\" x2=\"" + (pl + cw) + "\" y2=\"" + (pt + ch * 0.5) + "\" stroke=\"#223554\" stroke-dasharray=\"4 4\"/>" +
        "<polyline fill=\"none\" stroke=\"#ee969e\" stroke-width=\"2\" stroke-dasharray=\"6 5\" points=\"" + uncalPts.join(" ") + "\"/>" +
        "<polyline fill=\"none\" stroke=\"#66d0a2\" stroke-width=\"2.6\" points=\"" + pts.join(" ") + "\"/>" +
        "<line x1=\"" + selX.toFixed(1) + "\" y1=\"" + pt + "\" x2=\"" + selX.toFixed(1) + "\" y2=\"" + (pt + ch) + "\" stroke=\"#dec686\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/>" +
        "<circle cx=\"" + selX.toFixed(1) + "\" cy=\"" + selY.toFixed(1) + "\" r=\"6\" fill=\"#dec686\" stroke=\"#0b162c\" stroke-width=\"2\"/>" +
        "<text x=\"" + pl + "\" y=\"" + (pt + ch + 18) + "\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#9cb0ce\">60%</text>" +
        "<text x=\"" + (pl + cw * 0.5 - 10) + "\" y=\"" + (pt + ch + 18) + "\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#9cb0ce\">80%</text>" +
        "<text x=\"" + (pl + cw - 24) + "\" y=\"" + (pt + ch + 18) + "\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#9cb0ce\">100%</text>" +
        "<text x=\"" + (pl + cw * 0.5) + "\" y=\"" + (h - 7) + "\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#c8d6ea\">" + escapeHtml(lblX) + "</text>" +
        "<text x=\"16\" y=\"" + (pt + ch * 0.5) + "\" text-anchor=\"middle\" transform=\"rotate(-90 16 " + (pt + ch * 0.5) + ")\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"10.5\" fill=\"#c8d6ea\">" + escapeHtml(lblY) + "</text>" +
        "<rect x=\"" + (pl + 12) + "\" y=\"10\" width=\"12\" height=\"3\" fill=\"#66d0a2\"/>" +
        "<text x=\"" + (pl + 30) + "\" y=\"15\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"10\" fill=\"#d6e4f7\">" + escapeHtml(lblCal) + "</text>" +
        "<rect x=\"" + (pl + 250) + "\" y=\"10\" width=\"12\" height=\"3\" fill=\"#ee969e\"/>" +
        "<text x=\"" + (pl + 268) + "\" y=\"15\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"10\" fill=\"#d6e4f7\">" + escapeHtml(lblUncal) + "</text>" +
      "</svg>"
    );
  }

  function renderWorkbench() {
    var lang = state.lang;
    var pCur = document.getElementById("wb-panel-curriculum");
    var pHam = document.getElementById("wb-panel-ham10000");
    var pBra = document.getElementById("wb-panel-brats");
    if (!pCur || !pHam || !pBra) return;

    // Update active tab state
    var tabs = document.querySelectorAll("[data-wb-tab]");
    for (var i = 0; i < tabs.length; i++) {
      var act = tabs[i].getAttribute("data-wb-tab") === state.wbTab;
      tabs[i].classList.toggle("is-active", act);
      tabs[i].setAttribute("aria-selected", String(act));
    }
    pCur.hidden = state.wbTab !== "curriculum";
    pCur.classList.toggle("is-active", state.wbTab === "curriculum");
    pHam.hidden = state.wbTab !== "ham10000";
    pHam.classList.toggle("is-active", state.wbTab === "ham10000");
    pBra.hidden = state.wbTab !== "brats";
    pBra.classList.toggle("is-active", state.wbTab === "brats");

    // 1. Curriculum Explorer
    var domLabels = {
      all: { fa: "همه (۱۲ جلد)", en: "All (12)" },
      foundations: { fa: "پایه و یادگیری عمیق", en: "Foundations & DL" },
      privacy: { fa: "حریم خصوصی (DP/FL/HE)", en: "Privacy (DP/FL/HE)" },
      security: { fa: "امنیت AI و سایبری", en: "Adversarial & Cyber" },
      mlops: { fa: "MLOps و رگولاتوری", en: "Trustworthy MLOps" }
    };
    var filteredVols = curriculumData.filter(function (v) {
      return state.wbDomainFilter === "all" || v.domain === state.wbDomainFilter;
    });
    var selectedVol = curriculumData.find(function (v) { return v.vol === state.wbVol; }) || curriculumData[0];

    var domBtns = ["all", "foundations", "privacy", "security", "mlops"].map(function (k) {
      var isSel = state.wbDomainFilter === k;
      return "<button type=\"button\" class=\"filter-btn" + (isSel ? " active" : "") + "\" data-wb-domain=\"" + k + "\">" + escapeHtml(domLabels[k][lang]) + "</button>";
    }).join("");

    var tilesHtml = filteredVols.map(function (v) {
      var isSel = v.vol === selectedVol.vol;
      return (
        "<button type=\"button\" class=\"curriculum-tile" + (isSel ? " is-active" : "") + "\" data-wb-vol=\"" + v.vol + "\">" +
          "<span class=\"mono curriculum-vol\">Vol " + v.vol + "</span>" +
          "<span class=\"curriculum-tile-title\">" + escapeHtml(v.title[lang]) + "</span>" +
        "</button>"
      );
    }).join("");

    pCur.innerHTML =
      "<div class=\"wb-inner\">" +
        "<div class=\"filter-bar\" style=\"margin-bottom:16px;\">" + domBtns + "</div>" +
        "<div class=\"curriculum-layout\">" +
          "<div class=\"curriculum-grid\">" + tilesHtml + "</div>" +
          "<aside class=\"curriculum-inspector\">" +
            "<div class=\"card-top-row\">" +
              "<span class=\"pill pill-accent mono ltr\">Vol " + selectedVol.vol + " / 12</span>" +
              "<span class=\"pill pill-subtle mono ltr\">" + escapeHtml(selectedVol.std) + "</span>" +
            "</div>" +
            "<h3>" + escapeHtml(selectedVol.title[lang]) + "</h3>" +
            "<p>" + escapeHtml(selectedVol.desc[lang]) + "</p>" +
            "<div class=\"lab-file-strip\">" +
              "<span class=\"muted-inline\">" + (lang === "fa" ? "آزمایشگاه اجرایی (تست assert):" : "Verified Lab Module:") + "</span>" +
              "<code class=\"mono ltr\">projects/" + escapeHtml(selectedVol.lab) + "</code>" +
            "</div>" +
            "<div class=\"card-actions\">" +
              "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-case-id=\"privacy-curriculum\">" + (lang === "fa" ? "معماری کامل ۱۲ جلد" : "Full 12-Vol Architecture") + "</button>" +
              "<a href=\"https://github.com/Abouie2006\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">GitHub</a>" +
            "</div>" +
          "</aside>" +
        "</div>" +
      "</div>";

    // 2. Multimodal HAM10000 Benchmark
    var metricsInfo = {
      auc: {
        label: { fa: "Macro ROC-AUC", en: "Macro ROC-AUC" },
        val: "0.9513",
        sub: { fa: "روی ۲٬۰۰۴ ضایعه یکتای آزمون (n=2,004)", en: "Evaluated on 2,004 held-out lesions (n=2,004)" },
        bars: [
          { name: "EfficientNet-B0 + Clinical Metadata MLP", pct: 95.13, txt: "0.9513", accent: true },
          { name: lang === "fa" ? "مرجع مقایسه (Balanced Acc فیوژن کلاسیک)" : "Reference (Classical Fusion Bal. Acc)", pct: 57.9, txt: "57.9% Bal. Acc", accent: false }
        ]
      },
      balacc: {
        label: { fa: "Balanced Accuracy", en: "Balanced Accuracy" },
        val: "71.1%",
        sub: { fa: "بهبود +۱۳٫۲ واحد درصد نسبت به فیوژن کلاسیک", en: "+13.2 pp gain over classical fusion (21 OpenCV + metadata)" },
        bars: [
          { name: "EfficientNet-B0 + Clinical Metadata MLP", pct: 71.1, txt: "71.1%", accent: true },
          { name: "Classical Fusion (21 OpenCV + Meta)", pct: 57.9, txt: "57.9% (Δ -13.2 pp)", accent: false }
        ]
      },
      f1: {
        label: { fa: "Macro F1", en: "Macro F1" },
        val: "0.6615",
        sub: { fa: "آموزش با تابع زیان وزن‌دار کلاس برای مقابله با عدم تعادل", en: "Class-weighted loss addressing severe melanoma class imbalance" },
        bars: [
          { name: "Multimodal Macro F1 (n=2,004)", pct: 66.15, txt: "0.6615", accent: true },
          { name: "Multimodal Macro ROC-AUC (ref)", pct: 95.13, txt: "0.9513", accent: false }
        ]
      },
      leak: {
        label: { fa: "پروتکل ضدنشت داده", en: "Leakage Guard" },
        val: "7,470",
        sub: { fa: "ضایعه یکتا از ۱۰٬۰۱۵ تصویر با StratifiedGroupKFold", en: "Unique lesions from 10,015 images via StratifiedGroupKFold" },
        bars: [
          { name: lang === "fa" ? "تصاویر آموزش + اعتبارسنجی" : "Grouped Train/Val Images", pct: 80.0, txt: "~8,011 imgs", accent: false },
          { name: lang === "fa" ? "آزمون کاملا نادیده (Held-out)" : "Held-Out Test Split (n=2,004)", pct: 20.0, txt: "2,004 imgs", accent: true }
        ]
      }
    };
    var activeM = metricsInfo[state.wbHamMetric] || metricsInfo.auc;
    var mBtns = ["auc", "balacc", "f1", "leak"].map(function (k) {
      return "<button type=\"button\" class=\"filter-btn" + (state.wbHamMetric === k ? " active" : "") + "\" data-wb-ham=\"" + k + "\">" + escapeHtml(metricsInfo[k].label[lang]) + "</button>";
    }).join("");

    var barsHtml = activeM.bars.map(function (b) {
      return (
        "<div class=\"ablation-row\">" +
          "<div class=\"ablation-row-head\">" +
            "<span class=\"ltr\">" + escapeHtml(b.name) + "</span>" +
            "<strong class=\"mono ltr\">" + escapeHtml(b.txt) + "</strong>" +
          "</div>" +
          "<div class=\"ablation-track\"><div class=\"ablation-fill" + (b.accent ? " is-accent" : "") + "\" style=\"width:" + b.pct + "%;\"></div></div>" +
        "</div>"
      );
    }).join("");

    pHam.innerHTML =
      "<div class=\"wb-inner\">" +
        "<div class=\"filter-bar\" style=\"margin-bottom:16px;\">" + mBtns + "</div>" +
        "<div class=\"ham-wb-grid\">" +
          "<div class=\"ham-wb-kpi\">" +
            "<div class=\"mono muted-inline\" style=\"font-size:0.8rem;\">" + escapeHtml(activeM.label[lang]) + "</div>" +
            "<div class=\"ham-wb-val mono ltr\">" + escapeHtml(activeM.val) + "</div>" +
            "<p>" + escapeHtml(activeM.sub[lang]) + "</p>" +
            "<div class=\"tag-row\" style=\"margin-top:8px;\">" +
              "<span class=\"tech-tag primary\"><span class=\"ltr\">EfficientNet-B0</span></span>" +
              "<span class=\"tech-tag\"><span class=\"ltr\">dx_type Excluded</span></span>" +
              "<span class=\"tech-tag\"><span class=\"ltr\">Docker + Streamlit</span></span>" +
            "</div>" +
          "</div>" +
          "<div class=\"ablation-bars\">" +
            barsHtml +
            "<div class=\"card-actions\" style=\"border-top:1px dashed var(--border); padding-top:12px; margin-top:6px;\">" +
              "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-case-id=\"ham10000\">" + (lang === "fa" ? "مشاهده مطالعه موردی و Grad-CAM" : "Case Study & Grad-CAM") + "</button>" +
              "<a href=\"https://github.com/Abouie2006/skin-lesion-multimodal-ai\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">GitHub Repo</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>";

    // 3. BraTS 2020 Selective Reliability Simulator
    var regLabels = {
      clean: { fa: "MRI استاندارد (Clean)", en: "Clean MRI" },
      noise: { fa: "نویز گاوسی (Noise)", en: "Gaussian Noise" },
      blur: { fa: "تاری حرکتی (Blur)", en: "Motion / Blur" },
      contrast: { fa: "افت کنتراست (Contrast)", en: "Contrast Loss" }
    };
    var regBtns = ["clean", "noise", "blur", "contrast"].map(function (k) {
      return "<button type=\"button\" class=\"filter-btn" + (state.wbSimDegrade === k ? " active" : "") + "\" data-wb-degrade=\"" + k + "\">" + escapeHtml(regLabels[k][lang]) + "</button>";
    }).join("");

    var cov = state.wbSimCoverage;
    var referred = 100 - cov;
    var baseR = { clean: 0.04, noise: 0.14, blur: 0.17, contrast: 0.12 }[state.wbSimDegrade] || 0.14;
    var slp = { clean: 0.07, noise: 0.21, blur: 0.24, contrast: 0.18 }[state.wbSimDegrade] || 0.21;
    var resErrPct = ((baseR + slp * Math.pow((cov - 60) / 40, 1.55)) * 100).toFixed(1);
    var fullErrPct = ((baseR + slp) * 100).toFixed(1);

    pBra.innerHTML =
      "<div class=\"wb-inner\">" +
        "<div class=\"sim-controls\">" +
          "<div class=\"filter-bar\" style=\"margin-bottom:0;\">" + regBtns + "</div>" +
          "<label class=\"sim-slider-wrap\" for=\"bratsCoverageSlider\">" +
            "<span>" + (lang === "fa" ? "نرخ پوشش خودکار:" : "Automated Coverage:") + " <strong class=\"mono ltr\">" + cov + "%</strong></span>" +
            "<input type=\"range\" id=\"bratsCoverageSlider\" min=\"60\" max=\"100\" step=\"5\" value=\"" + cov + "\">" +
          "</label>" +
        "</div>" +
        "<div class=\"sim-stats-row\">" +
          "<div class=\"modal-stat-item\"><strong class=\"mono ltr\">" + referred + "%</strong><span>" + (lang === "fa" ? "ارجاع انتخابی به متخصص" : "Referred to Clinician") + "</span></div>" +
          "<div class=\"modal-stat-item\"><strong class=\"mono ltr\">" + resErrPct + "%</strong><span>" + (lang === "fa" ? "خطای مفهومی در پوشش فعلی" : "Illustrative Risk @ " + cov + "%") + "</span></div>" +
          "<div class=\"modal-stat-item\"><strong class=\"mono ltr\">" + fullErrPct + "%</strong><span>" + (lang === "fa" ? "خطا بدون ارجاع (۱۰۰٪)" : "Risk @ 100% (No Defer)") + "</span></div>" +
        "</div>" +
        "<div class=\"sim-svg-wrap\">" + buildBratsRiskSvg(cov, state.wbSimDegrade, lang) + "</div>" +
        "<p class=\"form-note\">" + (lang === "fa" ? "توجه علمی: این منحنی یک شبیه‌ساز آموزشی و مفهومی برای نمایش پروتکل ریسک–پوشش مقاله BraTS 2020 (U-Net + Temperature Scaling + Monte Carlo Dropout) است و مقادیر تجربی نهایی مقاله پس از اتمام داوری منتشر می‌شوند." : "Scientific note: This curve is an illustrative pedagogical model of the BraTS 2020 manuscript's risk-coverage protocol (U-Net + Temperature Scaling + MC Dropout); final empirical values will be linked upon publication.") + "</p>" +
      "</div>";
  }

  function renderProjects() {
    var container = document.getElementById("projectsContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    var archIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M10 6.5h4M17.5 10v4\"/></svg>";
    var ghIcon = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z\"/></svg>";

    container.innerHTML = projectsData.map(function (item) {
      var bulletsHtml = item.bullets[lang].map(function (b) {
        return "<li>" + escapeHtml(b) + "</li>";
      }).join("");
      var tagsHtml = item.tools.map(function (tool, tIdx) {
        var cls = tIdx < 2 ? "tech-tag primary" : "tech-tag";
        return "<span class=\"" + cls + "\"><span class=\"ltr\">" + escapeHtml(tool) + "</span></span>";
      }).join("");
      var ghBtn = item.repoUrl
        ? "<a href=\"" + escapeHtml(item.repoUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">" + ghIcon + "<span>" + escapeHtml(t.btn_github) + "</span></a>"
        : "";

      return (
        "<article class=\"card research-card tilt-card\" data-tilt>" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill pill-accent\">" + escapeHtml(item.badge[lang]) + "</span>" +
            "<span style=\"font-size:0.8rem; color:var(--text-muted);\">" + escapeHtml(item.date[lang]) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
          "<ul class=\"clean-list\">" + bulletsHtml + "</ul>" +
          "<div class=\"tag-row\">" + tagsHtml + "</div>" +
          "<div class=\"card-actions\">" +
            "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-case-id=\"" + escapeHtml(item.id) + "\">" + archIcon + "<span>" + escapeHtml(t.btn_case_study) + "</span></button>" +
            ghBtn +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderNotes() {
    var container = document.getElementById("notesContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    var clockIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/></svg>";

    container.innerHTML = notesData.map(function (note) {
      var tagsHtml = note.tags.slice(0, 3).map(function (tag) {
        return "<span class=\"tech-tag\"><span class=\"ltr\">" + escapeHtml(tag) + "</span></span>";
      }).join("");

      return (
        "<article class=\"card note-card\">" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill pill-accent\">" + escapeHtml(note.category[lang]) + "</span>" +
            "<span class=\"note-meta\">" + clockIcon + "<span>" + escapeHtml(note.readTime[lang]) + "</span></span>" +
          "</div>" +
          "<h3>" + escapeHtml(note.title[lang]) + "</h3>" +
          "<p class=\"note-excerpt\">" + escapeHtml(note.excerpt[lang]) + "</p>" +
          "<div class=\"tag-row\" style=\"margin-top:0;\">" + tagsHtml + "</div>" +
          "<div class=\"note-footer\">" +
            "<span style=\"font-size:0.8rem; color:var(--text-muted);\">" + escapeHtml(note.date[lang]) + "</span>" +
            "<button type=\"button\" class=\"btn btn-secondary btn-sm\" data-note-id=\"" + escapeHtml(note.id) + "\">" + escapeHtml(t.btn_read_note) + "</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderNow() {
    var container = document.getElementById("nowContainer");
    if (!container) return;
    var lang = state.lang;

    container.innerHTML = nowData.map(function (item) {
      return (
        "<article class=\"card now-card\">" +
          "<div class=\"now-card-head\">" +
            "<span class=\"pill pill-accent\">" + escapeHtml(item.tag[lang]) + "</span>" +
            "<span class=\"now-card-idx\">" + escapeHtml(item.num) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
          "<p>" + escapeHtml(item.desc[lang]) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderEducation() {
    var container = document.getElementById("educationContainer");
    if (!container) return;
    var lang = state.lang;

    container.innerHTML = educationData.map(function (item) {
      return (
        "<article class=\"card edu-card\">" +
          "<div class=\"card-top-row\">" +
            "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
            "<span class=\"pill pill-accent\">" + escapeHtml(item.badge[lang]) + "</span>" +
          "</div>" +
          "<p class=\"edu-inst\">" + escapeHtml(item.inst[lang]) + "</p>" +
          "<p class=\"edu-desc\">" + escapeHtml(item.desc[lang]) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderTimeline() {
    var container = document.getElementById("timelineContainer");
    if (!container) return;
    var lang = state.lang;

    container.innerHTML = timelineData.map(function (item) {
      return (
        "<div class=\"timeline-item\">" +
          "<span class=\"timeline-dot\" aria-hidden=\"true\"></span>" +
          "<div class=\"timeline-date\">" + escapeHtml(item.date[lang]) + "</div>" +
          "<h4>" + escapeHtml(item.title[lang]) + "</h4>" +
          "<p>" + escapeHtml(item.desc[lang]) + "</p>" +
        "</div>"
      );
    }).join("");
  }

  function getFilteredCertificates() {
    var q = (state.certSearch || "").trim().toLowerCase();
    var lang = state.lang;
    return certificationsData.filter(function (c) {
      var catMatch = state.certFilter === "all" || c.category === state.certFilter;
      if (!catMatch) return false;
      if (!q) return true;
      var hay = (c.title.fa + " " + c.title.en + " " + c.issuer.fa + " " + c.issuer.en + " " + c.detail.fa + " " + c.detail.en + " " + c.date[lang]).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderCertifications() {
    var container = document.getElementById("certificationsContainer");
    var emptyMsg = document.getElementById("certEmptyMsg");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    var filtered = getFilteredCertificates();
    if (emptyMsg) emptyMsg.hidden = filtered.length > 0;

    container.innerHTML = filtered.map(function (c) {
      var verifyBtn = c.verifyUrl
        ? "<a href=\"" + escapeHtml(c.verifyUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-ghost btn-sm\">" + escapeHtml(t.btn_verify) + "</a>"
        : "";

      return (
        "<li class=\"cert-ledger-row\" id=\"" + escapeHtml(c.slug) + "\">" +
          "<div class=\"cert-preview-col\">" +
            "<button type=\"button\" class=\"cert-preview-trigger\" data-cert-inspect=\"" + escapeHtml(c.slug) + "\" aria-label=\"" + escapeHtml(t.btn_inspect + " " + c.title[lang]) + "\">" +
              "<img src=\"" + escapeHtml(c.preview[lang]) + "\" alt=\"" + escapeHtml(c.title[lang]) + "\" loading=\"lazy\">" +
              "<span class=\"cert-inspect-badge\" aria-hidden=\"true\">" + escapeHtml(t.btn_inspect) + "</span>" +
            "</button>" +
          "</div>" +
          "<div class=\"cert-body-col\">" +
            "<div><span class=\"pill pill-accent\">" + escapeHtml(c.badge[lang]) + "</span></div>" +
            "<h3>" + escapeHtml(c.title[lang]) + "</h3>" +
            "<p class=\"cert-body-issuer\">" + escapeHtml(c.issuer[lang]) + "</p>" +
            "<p class=\"cert-body-desc\">" + escapeHtml(c.detail[lang]) + "</p>" +
            "<p class=\"cert-privacy-note\">" + escapeHtml(c.privacyNote[lang]) + "</p>" +
          "</div>" +
          "<div class=\"cert-meta-col\">" +
            "<span class=\"cert-date-label\">" + escapeHtml(c.date[lang]) + "</span>" +
            "<div class=\"cert-meta-actions\">" +
              "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-cert-inspect=\"" + escapeHtml(c.slug) + "\">" + escapeHtml(t.btn_inspect) + "</button>" +
              "<a href=\"" + escapeHtml(c.pdf[lang]) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">" + escapeHtml(t.btn_open_pdf) + "</a>" +
              verifyBtn +
            "</div>" +
          "</div>" +
        "</li>"
      );
    }).join("");
  }

  /* Native Certificate Lightbox Controller */
  var currentLbSlug = "";

  function renderLightboxBySlug(slug) {
    var cert = certificationsData.find(function (c) { return c.slug === slug; });
    if (!cert) return;
    currentLbSlug = slug;
    var lang = state.lang;

    var titleEl = document.getElementById("certLbTitle");
    var subEl = document.getElementById("certLbSub");
    var imgEl = document.getElementById("certLbImg");
    var dateEl = document.getElementById("certLbDate");
    var privEl = document.getElementById("certLbPrivacy");
    var pdfEl = document.getElementById("certLbPdf");
    var verifyEl = document.getElementById("certLbVerify");

    if (titleEl) titleEl.textContent = cert.title[lang];
    if (subEl) subEl.textContent = cert.issuer[lang];
    if (imgEl) {
      imgEl.src = cert.preview[lang];
      imgEl.alt = cert.title[lang];
    }
    if (dateEl) dateEl.textContent = cert.date[lang];
    if (privEl) privEl.textContent = cert.privacyNote[lang];
    if (pdfEl) pdfEl.href = cert.pdf[lang];
    if (verifyEl) {
      if (cert.verifyUrl) {
        verifyEl.href = cert.verifyUrl;
        verifyEl.hidden = false;
      } else {
        verifyEl.hidden = true;
      }
    }
  }

  function openCertLightbox(slug) {
    var lb = document.getElementById("certLightbox");
    if (!lb) return;
    renderLightboxBySlug(slug);
    if (!lb.open) {
      if (typeof lb.showModal === "function") lb.showModal();
      else lb.setAttribute("open", "");
    }
  }

  function stepCertLightbox(delta) {
    var list = getFilteredCertificates();
    if (!list.length) list = certificationsData;
    var idx = list.findIndex(function (c) { return c.slug === currentLbSlug; });
    if (idx === -1) idx = 0;
    var next = list[(idx + delta + list.length) % list.length];
    renderLightboxBySlug(next.slug);
  }

  function closeCertLightbox() {
    var lb = document.getElementById("certLightbox");
    if (!lb || !lb.open) return;
    if (typeof lb.close === "function") lb.close();
    else lb.removeAttribute("open");
  }

  function renderSkills() {
    var container = document.getElementById("skillsContainer");
    var softContainer = document.getElementById("softSkillsContainer");
    var langContainer = document.getElementById("languagesContainer");
    var lang = state.lang;

    if (container) {
      var filteredSkills = skillsData.filter(function (g) {
        return state.skillFilter === "all" || g.category === state.skillFilter;
      });
      container.innerHTML = filteredSkills.map(function (group) {
        var tagsHtml = group.items.map(function (item) {
          var label = typeof item.name === "string" ? item.name : item.name[lang];
          var cls = item.primary ? "tech-tag primary" : "tech-tag";
          var inner = typeof item.name === "string"
            ? "<span class=\"ltr\">" + escapeHtml(label) + "</span>"
            : escapeHtml(label);
          return "<span class=\"" + cls + "\">" + inner + "</span>";
        }).join("");

        return (
          "<article class=\"card skill-card\">" +
            "<h3>" + escapeHtml(group.title[lang]) + "</h3>" +
            "<div class=\"tag-row\">" + tagsHtml + "</div>" +
          "</article>"
        );
      }).join("");
    }

    if (softContainer) {
      softContainer.innerHTML = softSkillsData[lang].map(function (skill) {
        return "<span class=\"tech-tag\">" + escapeHtml(skill) + "</span>";
      }).join("");
    }

    if (langContainer) {
      langContainer.innerHTML = languagesData.map(function (item) {
        return (
          "<div class=\"lang-item\">" +
            "<div class=\"lang-head\">" +
              "<strong>" + escapeHtml(item.name[lang]) + "</strong>" +
              "<span class=\"ltr\">" + escapeHtml(item.level[lang]) + "</span>" +
            "</div>" +
            "<div class=\"progress-track\"><div class=\"progress-fill\" style=\"width:" + item.percent + "%;\"></div></div>" +
          "</div>"
        );
      }).join("");
    }
  }

  function renderHonors() {
    var container = document.getElementById("honorsContainer");
    if (!container) return;
    var lang = state.lang;

    var trophySvg = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/></svg>";

    container.innerHTML = honorsData.map(function (item) {
      return (
        "<article class=\"card honor-card\">" +
          "<div class=\"card-top-row\">" +
            "<div class=\"honor-icon\" aria-hidden=\"true\">" + trophySvg + "</div>" +
            "<span class=\"pill pill-accent\">" + escapeHtml(item.badge[lang]) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
          "<p>" + escapeHtml(item.desc[lang]) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* --------------------------------------------------------------------------
     8. Pinned Scrollytelling Controller (Native View Timelines + iOS < 26 JS)
     -------------------------------------------------------------------------- */

  var showcaseController = null;

  function initShowcase() {
    var section = document.getElementById("showcase");
    if (!section) return null;
    var nativeTimeline = supportsNativeScrollTimeline();
    var ticking = false;

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function setActiveTrack(numStr) {
      if (section.getAttribute("data-active-track") === numStr) return;
      section.setAttribute("data-active-track", numStr);
      var tracks = section.querySelectorAll(".showcase-track");
      for (var i = 0; i < tracks.length; i++) {
        tracks[i].classList.toggle("is-active", tracks[i].getAttribute("data-track") === numStr);
      }
    }

    function updateFallbackStyles() {
      var triggers = section.querySelectorAll(".showcase-trigger");
      var useFallback = !nativeTimeline && !isMotionPaused();
      section.classList.toggle("js-scroll-fallback", useFallback);
      if (!useFallback) return;

      var vh = window.innerHeight || 800;
      var isMobile = window.innerWidth <= 960;
      var isRtl = document.documentElement.dir === "rtl";
      var shiftX = isRtl ? 26 : -26;
      var enterX = isRtl ? -28 : 28;
      var bgs = section.querySelectorAll(".showcase-bg-layer");
      var tracks = section.querySelectorAll(".showcase-track");

      for (var i = 0; i < triggers.length; i++) {
        var rect = triggers[i].getBoundingClientRect();
        // Map entry 48% .. exit 52% to p in [0, 1]
        var startY = vh * 0.52;
        var endY = -rect.height * 0.48;
        var rawP = (startY - rect.top) / Math.max(1, startY - endY);
        var p = clamp(rawP, 0, 1);

        var bgOp = 0;
        if (p < 0.16) bgOp = p / 0.16;
        else if (p <= 0.84) bgOp = 1;
        else bgOp = (1 - p) / 0.16;

        if (bgs[i]) bgs[i].style.setProperty("--bg-opacity", bgOp.toFixed(3));

        var plateOp = 0;
        var plateTf = "translate3d(0, 32px, 0) scale(0.94)";
        var cardOp = 0;
        var cardTf = "translate3d(0, 24px, 0)";

        if (!isMobile) {
          if (p <= 0.16) {
            var t1 = p / 0.16;
            plateOp = t1;
            plateTf = "translate3d(0, " + lerp(44, 0, t1).toFixed(1) + "px, 0) scale(" + lerp(0.92, 1.02, t1).toFixed(3) + ")";
          } else if (p <= 0.34) {
            plateOp = 1;
            plateTf = "translate3d(0, 0, 0) scale(1.02)";
          } else if (p <= 0.50) {
            var t2 = (p - 0.34) / 0.16;
            plateOp = 1;
            plateTf = "translate3d(" + lerp(0, shiftX, t2).toFixed(2) + "%, 0, 0) scale(" + lerp(1.02, 0.90, t2).toFixed(3) + ")";
          } else if (p <= 0.84) {
            plateOp = 1;
            plateTf = "translate3d(" + shiftX + "%, 0, 0) scale(0.90)";
          } else {
            var t3 = (p - 0.84) / 0.16;
            plateOp = 1 - t3;
            plateTf = "translate3d(" + shiftX + "%, " + lerp(0, -24, t3).toFixed(1) + "px, 0) scale(" + lerp(0.90, 0.88, t3).toFixed(3) + ")";
          }

          if (p > 0.34 && p <= 0.52) {
            var c1 = (p - 0.34) / 0.18;
            cardOp = c1;
            cardTf = "translate3d(" + lerp(enterX, 0, c1).toFixed(1) + "px, " + lerp(18, 0, c1).toFixed(1) + "px, 0)";
          } else if (p > 0.52 && p <= 0.82) {
            cardOp = 1;
            cardTf = "translate3d(0, 0, 0)";
          } else if (p > 0.82) {
            var c2 = (p - 0.82) / 0.18;
            cardOp = 1 - c2;
            cardTf = "translate3d(0, " + lerp(0, -18, c2).toFixed(1) + "px, 0)";
          }
        } else {
          if (p <= 0.16) {
            var m1 = p / 0.16;
            plateOp = m1;
            plateTf = "translate3d(0, " + lerp(26, 12, m1).toFixed(1) + "%, 0) scale(" + lerp(0.95, 1, m1).toFixed(3) + ")";
          } else if (p <= 0.32) {
            plateOp = 1;
            plateTf = "translate3d(0, 12%, 0) scale(1)";
          } else if (p <= 0.48) {
            var m2 = (p - 0.32) / 0.16;
            plateOp = 1;
            plateTf = "translate3d(0, " + lerp(12, -4, m2).toFixed(1) + "%, 0) scale(" + lerp(1, 0.88, m2).toFixed(3) + ")";
          } else if (p <= 0.84) {
            plateOp = 1;
            plateTf = "translate3d(0, -4%, 0) scale(0.88)";
          } else {
            var m3 = (p - 0.84) / 0.16;
            plateOp = 1 - m3;
            plateTf = "translate3d(0, " + lerp(-4, -14, m3).toFixed(1) + "%, 0) scale(" + lerp(0.88, 0.85, m3).toFixed(3) + ")";
          }

          if (p > 0.32 && p <= 0.48) {
            var mc1 = (p - 0.32) / 0.16;
            cardOp = mc1;
            cardTf = "translate3d(0, " + lerp(28, 0, mc1).toFixed(1) + "px, 0)";
          } else if (p > 0.48 && p <= 0.84) {
            cardOp = 1;
            cardTf = "translate3d(0, 0, 0)";
          } else if (p > 0.84) {
            var mc2 = (p - 0.84) / 0.16;
            cardOp = 1 - mc2;
            cardTf = "translate3d(0, " + lerp(0, -12, mc2).toFixed(1) + "px, 0)";
          }
        }

        if (tracks[i]) {
          var plate = tracks[i].querySelector(".showcase-plate");
          var card = tracks[i].querySelector(".showcase-card");
          if (plate) {
            plate.style.setProperty("--plate-opacity", plateOp.toFixed(3));
            plate.style.setProperty("--plate-transform", plateTf);
          }
          if (card) {
            card.style.setProperty("--card-opacity", cardOp.toFixed(3));
            card.style.setProperty("--card-transform", cardTf);
          }
        }
      }
    }

    function updateOnScroll() {
      ticking = false;
      var triggers = section.querySelectorAll(".showcase-trigger");
      if (!isMotionPaused() && triggers.length > 0) {
        var vh = window.innerHeight || 800;
        var mid = vh * 0.5;
        var bestIdx = 0;
        var bestScore = -Infinity;
        for (var i = 0; i < triggers.length; i++) {
          var r = triggers[i].getBoundingClientRect();
          var startY = vh * 0.52;
          var endY = -r.height * 0.48;
          var p = (startY - r.top) / Math.max(1, startY - endY);
          if (p >= 0 && p <= 1) {
            var score = 1 - Math.abs(p - 0.5);
            if (score > bestScore) {
              bestScore = score;
              bestIdx = i;
            }
          } else if (bestScore < 0) {
            var distScore = -Math.abs((r.top + r.height * 0.5) - mid) / 10000;
            if (distScore > bestScore) {
              bestScore = distScore;
              bestIdx = i;
            }
          }
        }
        setActiveTrack(String(bestIdx + 1));
      }
      updateFallbackStyles();
    }

    function requestTick() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    updateOnScroll();

    return { refresh: requestTick };
  }

  /* --------------------------------------------------------------------------
     9. Sectionized 6-Tab Router (Home, Research, Certificates, CV, Blog, Now)
     -------------------------------------------------------------------------- */

  var HASH_TO_VIEW = {
    home: "home", top: "home", about: "home",
    research: "research", projects: "research",
    certificates: "certificates", certifications: "certificates", showcase: "certificates",
    cv: "cv", education: "cv", skills: "cv", honors: "cv", "cv-downloads": "cv",
    blog: "blog", notes: "blog",
    now: "now", contact: "now"
  };

  function setActiveView(viewName, options) {
    var opts = options || {};
    var view = HASH_TO_VIEW[viewName] || "home";
    state.view = view;
    document.documentElement.setAttribute("data-section", view);

    var panels = document.querySelectorAll(".view-panel[data-view]");
    for (var i = 0; i < panels.length; i++) {
      panels[i].classList.toggle("is-active", panels[i].getAttribute("data-view") === view);
    }

    var navLinks = document.querySelectorAll(".nav-links a[data-nav-section]");
    for (var n = 0; n < navLinks.length; n++) {
      var match = navLinks[n].getAttribute("data-nav-section") === view;
      navLinks[n].classList.toggle("active", match);
      if (match) {
        navLinks[n].setAttribute("aria-current", "page");
        if (window.innerWidth <= 960 && typeof navLinks[n].scrollIntoView === "function") {
          try {
            navLinks[n].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
          } catch (e) {}
        }
      } else {
        navLinks[n].removeAttribute("aria-current");
      }
    }

    var railItems = document.querySelectorAll(".chapter-rail a[data-rail-section]");
    for (var r = 0; r < railItems.length; r++) {
      railItems[r].classList.toggle("is-active", railItems[r].getAttribute("data-rail-section") === view);
    }

    if (opts.updateHash !== false) {
      var targetHash = "#" + (opts.subHash || view);
      try {
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search + targetHash);
        }
      } catch (e) {}
    }

    if (opts.subHash && opts.subHash !== view) {
      setTimeout(function () {
        var el = document.getElementById(opts.subHash);
        if (el) el.scrollIntoView({ behavior: isMotionPaused() ? "auto" : "smooth", block: "start" });
      }, 20);
    } else if (opts.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    if (view === "certificates" && showcaseController) {
      requestAnimationFrame(function () {
        showcaseController.refresh();
      });
    }
  }

  function initSectionRouter() {
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;
      var link = e.target.closest("a[data-nav-section], a[data-rail-section]");
      if (link) {
        e.preventDefault();
        var sec = link.getAttribute("data-nav-section") || link.getAttribute("data-rail-section");
        setActiveView(sec, { updateHash: true, scrollTop: true });
        return;
      }
      var cvJump = e.target.closest("[data-cv-jump]");
      if (cvJump) {
        e.preventDefault();
        var targetId = cvJump.getAttribute("data-cv-jump");
        setActiveView("cv", { updateHash: true, subHash: targetId });
      }
    });

    window.addEventListener("hashchange", function () {
      var h = (window.location.hash || "").replace("#", "").toLowerCase();
      if (!h) return;
      var mapped = HASH_TO_VIEW[h];
      if (mapped) {
        setActiveView(mapped, { updateHash: false, subHash: h !== mapped ? h : "", scrollTop: h === mapped });
      }
    });

    var initHash = (window.location.hash || "").replace("#", "").toLowerCase();
    var startView = HASH_TO_VIEW[initHash] || "home";
    setActiveView(startView, {
      updateHash: false,
      subHash: initHash && initHash !== startView ? initHash : "",
      scrollTop: false
    });
  }

  /* --------------------------------------------------------------------------
     10. Restrained Motion: Count-Ups, Ledger Preview, Card Tilt, Magnetic Pills
     -------------------------------------------------------------------------- */

  function initCountUps() {
    var nodes = document.querySelectorAll("[data-count-target]");
    if (!nodes.length) return;

    function formatVal(num, decimals, suffix) {
      return (decimals > 0 ? num.toFixed(decimals) : String(Math.round(num))) + suffix;
    }

    function finishAll() {
      for (var i = 0; i < nodes.length; i++) {
        var target = parseFloat(nodes[i].getAttribute("data-count-target")) || 0;
        var decimals = parseInt(nodes[i].getAttribute("data-count-decimals"), 10) || 0;
        var suffix = nodes[i].getAttribute("data-count-suffix") || "";
        nodes[i].textContent = formatVal(target, decimals, suffix);
      }
    }

    if (isMotionPaused() || !("IntersectionObserver" in window)) {
      finishAll();
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        var target = parseFloat(el.getAttribute("data-count-target")) || 0;
        var decimals = parseInt(el.getAttribute("data-count-decimals"), 10) || 0;
        var suffix = el.getAttribute("data-count-suffix") || "";
        if (isMotionPaused()) {
          el.textContent = formatVal(target, decimals, suffix);
          return;
        }
        var start = performance.now();
        var dur = 860;
        function step(now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = formatVal(target * eased, decimals, p >= 1 ? suffix : "");
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.35 });

    for (var i = 0; i < nodes.length; i++) {
      obs.observe(nodes[i]);
    }
  }

  function initLedgerPreview() {
    var preview = document.getElementById("ledgerPreview");
    if (!preview) return;

    function hide() {
      preview.classList.remove("is-visible");
    }

    function showFor(row, clientX, clientY) {
      if (!isFinePointer() || isMotionPaused()) {
        hide();
        return;
      }
      var idx = parseInt(row.getAttribute("data-ledger-idx"), 10);
      var item = ledgerData[idx];
      if (!item) return;
      preview.innerHTML =
        buildLedgerThumbSvg(item.color, item.num) +
        "<div class=\"ledger-preview-cap\">" + escapeHtml(item.title[state.lang]) + "</div>";
      var px = Math.min(window.innerWidth - 300, Math.max(12, clientX + 20));
      var py = Math.min(window.innerHeight - 170, Math.max(12, clientY - 64));
      preview.style.transform = "translate3d(" + px + "px, " + py + "px, 0) scale(1)";
      preview.classList.add("is-visible");
    }

    document.addEventListener("pointermove", function (e) {
      if (!e.target.closest) return;
      var row = e.target.closest(".ledger-row");
      if (row) {
        showFor(row, e.clientX, e.clientY);
      } else {
        hide();
      }
    }, { passive: true });

    document.addEventListener("scroll", hide, { passive: true });
  }

  function initCardTilt() {
    var activeCard = null;

    function ensureGlint(card) {
      var glint = card.querySelector(".card-glint");
      if (!glint) {
        glint = document.createElement("span");
        glint.className = "card-glint";
        glint.setAttribute("aria-hidden", "true");
        card.insertBefore(glint, card.firstChild);
      }
      return glint;
    }

    function resetCard(card) {
      if (!card) return;
      card.style.transform = "";
      var glint = card.querySelector(".card-glint");
      if (glint) glint.style.opacity = "0";
    }

    document.addEventListener("pointermove", function (e) {
      if (!isFinePointer() || isMotionPaused() || !e.target.closest) {
        if (activeCard) {
          resetCard(activeCard);
          activeCard = null;
        }
        return;
      }
      var card = e.target.closest("[data-tilt]");
      if (activeCard && activeCard !== card) resetCard(activeCard);
      activeCard = card;
      if (!card) return;

      var r = card.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      var rx = ((y / r.height) - 0.5) * -5.2;
      var ry = ((x / r.width) - 0.5) * 5.2;
      card.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";

      var glint = ensureGlint(card);
      glint.style.opacity = "0.14";
      glint.style.transform = "translate3d(" + (x - 105).toFixed(1) + "px, " + (y - 105).toFixed(1) + "px, 0)";
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      if (activeCard) {
        resetCard(activeCard);
        activeCard = null;
      }
    });
  }

  function initMagneticButtons() {
    var activeBtn = null;

    document.addEventListener("pointermove", function (e) {
      if (!isFinePointer() || isMotionPaused() || !e.target.closest) {
        if (activeBtn) {
          activeBtn.style.transform = "";
          activeBtn = null;
        }
        return;
      }
      var btn = e.target.closest(".btn-magnetic");
      if (activeBtn && activeBtn !== btn) activeBtn.style.transform = "";
      activeBtn = btn;
      if (!btn) return;
      var r = btn.getBoundingClientRect();
      var dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4;
      var dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4;
      btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     11. Command Palette (Cmd+K / Ctrl+K / '/')
     -------------------------------------------------------------------------- */

  var cmdSelectedIdx = 0;
  var cmdFiltered = [];

  function buildCommandItems() {
    var lang = state.lang;
    var items = [
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].nav_home, sub: "#home", kw: "home top hero خانه", run: function () { setActiveView("home"); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].nav_research, sub: "#research", kw: "research papers manuscripts پژوهش", run: function () { setActiveView("research"); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].nav_certificates, sub: "#certificates", kw: "certificates showcase awards گواهینامه", run: function () { setActiveView("certificates"); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].nav_cv, sub: "#cv", kw: "cv education skills honors رزومه", run: function () { setActiveView("cv"); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].nav_blog, sub: "#blog", kw: "blog notes articles یادداشت", run: function () { setActiveView("blog"); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].nav_now, sub: "#now", kw: "now current contact اکنون تماس", run: function () { setActiveView("now"); } },
      { group: lang === "fa" ? "مطالعات موردی" : "Case Studies", label: caseStudies["dental-implant"].title[lang], sub: "Case Study", kw: "dental implant cvat 754 882 2491 pa pano ایمپلنت", run: function () { openCaseStudyModal("dental-implant"); } },
      { group: lang === "fa" ? "مطالعات موردی" : "Case Studies", label: caseStudies["brain-mri"].title[lang], sub: "Case Study", kw: "brain mri brats 2020 unet mc dropout مغز", run: function () { openCaseStudyModal("brain-mri"); } },
      { group: lang === "fa" ? "مطالعات موردی" : "Case Studies", label: caseStudies["privacy-curriculum"].title[lang], sub: "12 Labs", kw: "privacy dp-sgd fl he smpc mediguard ai security curriculum", run: function () { openCaseStudyModal("privacy-curriculum"); } },
      { group: lang === "fa" ? "مطالعات موردی" : "Case Studies", label: caseStudies["ham10000"].title[lang], sub: "0.9513 AUC", kw: "ham10000 skin cancer efficientnet grad-cam docker streamlit پوست", run: function () { openCaseStudyModal("ham10000"); } },
      { group: lang === "fa" ? "مطالعات موردی" : "Case Studies", label: caseStudies["adversarial-lab"].title[lang], sub: "Case Study", kw: "adversarial ibm art foolbox docker امنیت", run: function () { openCaseStudyModal("adversarial-lab"); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].wb_title, sub: "#ai-workbench", kw: "workbench simulator curriculum brats ham10000 میز کار", run: function () { setActiveView("research", { subHash: "ai-workbench" }); } },
      { group: lang === "fa" ? "بخش‌ها" : "Sections", label: uiText[lang].cv_preview_title, sub: "#cv-inline-viewer", kw: "cv preview pdf a4 resume رزومه پیش نمایش", run: function () { state.cvPreviewOpen = true; syncCvPreviewer(); setActiveView("cv", { subHash: "cv-inline-viewer" }); } }
    ];

    certificationsData.forEach(function (c) {
      items.push({
        group: lang === "fa" ? "گواهینامه‌ها (۱۳ مدرک)" : "Certificates (13)",
        label: c.title[lang],
        sub: c.date[lang],
        kw: (c.title.fa + " " + c.title.en + " " + c.issuer.fa + " " + c.issuer.en + " " + c.category).toLowerCase(),
        run: function () {
          setActiveView("certificates");
          openCertLightbox(c.slug);
        }
      });
    });

    items.push(
      { group: lang === "fa" ? "دستورات سریع" : "Actions", label: lang === "fa" ? "تغییر پوسته (تاریک / روشن)" : "Toggle color theme (Dark / Light)", sub: state.theme, kw: "theme dark light mode پوسته", run: function () { toggleThemeWithTransition(); } },
      { group: lang === "fa" ? "دستورات سریع" : "Actions", label: lang === "fa" ? "تغییر زبان (فارسی / انگلیسی)" : "Switch language (Persian / English)", sub: state.lang === "fa" ? "EN" : "فا", kw: "language rtl ltr persian english زبان", run: function () { applyLanguage(state.lang === "fa" ? "en" : "fa", true); } },
      { group: lang === "fa" ? "دستورات سریع" : "Actions", label: isMotionPaused() ? uiText[lang].motion_resume : uiText[lang].motion_pause, sub: "WCAG 2.2.2", kw: "motion pause resume animation حرکت", run: function () { toggleMotion(); } },
      { group: lang === "fa" ? "دستورات سریع" : "Actions", label: lang === "fa" ? "کپی شناسه ORCID" : "Copy ORCID iD", sub: "0009-0004-6214-1332", kw: "orcid copy id", run: function () { copyText("https://orcid.org/0009-0004-6214-1332"); } },
      { group: lang === "fa" ? "دستورات سریع" : "Actions", label: lang === "fa" ? "کپی لینک انگلیسی سایت" : "Copy English URL (?lang=en)", sub: "?lang=en", kw: "url link copy english", run: function () { copyText("https://abouie2006.github.io/?lang=en"); } }
    );
    return items;
  }

  function jumpTo(selector) {
    var el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: isMotionPaused() ? "auto" : "smooth", block: "start" });
  }

  function renderCmdList(query) {
    var list = document.getElementById("cmdList");
    if (!list) return;
    var q = (query || "").trim().toLowerCase();
    var all = buildCommandItems();
    cmdFiltered = all.filter(function (it) {
      if (!q) return true;
      return (it.label + " " + it.sub + " " + it.kw).toLowerCase().indexOf(q) !== -1;
    });
    cmdSelectedIdx = 0;

    if (!cmdFiltered.length) {
      list.innerHTML = "<div class=\"cmd-empty\">" + escapeHtml(uiText[state.lang].cmd_empty) + "</div>";
      return;
    }

    var lastGroup = "";
    var html = [];
    for (var i = 0; i < cmdFiltered.length; i++) {
      var it = cmdFiltered[i];
      if (it.group !== lastGroup) {
        lastGroup = it.group;
        html.push("<div class=\"cmd-group-label\">" + escapeHtml(it.group) + "</div>");
      }
      html.push(
        "<button type=\"button\" role=\"option\" class=\"cmd-item" + (i === 0 ? " is-selected" : "") + "\" data-cmd-idx=\"" + i + "\" aria-selected=\"" + (i === 0 ? "true" : "false") + "\">" +
          "<span>" + escapeHtml(it.label) + "</span>" +
          "<span class=\"cmd-item-sub ltr\">" + escapeHtml(it.sub) + "</span>" +
        "</button>"
      );
    }
    list.innerHTML = html.join("");
  }

  function openCmdPalette() {
    var dialog = document.getElementById("cmdDialog");
    var input = document.getElementById("cmdInput");
    if (!dialog) return;
    if (input) {
      input.placeholder = uiText[state.lang].cmd_placeholder;
      input.value = "";
    }
    renderCmdList("");
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    if (input) setTimeout(function () { input.focus(); }, 20);
  }

  function closeCmdPalette() {
    var dialog = document.getElementById("cmdDialog");
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function updateCmdHighlight() {
    var opts = document.querySelectorAll("#cmdList .cmd-item");
    for (var i = 0; i < opts.length; i++) {
      var sel = i === cmdSelectedIdx;
      opts[i].classList.toggle("is-selected", sel);
      opts[i].setAttribute("aria-selected", sel ? "true" : "false");
      if (sel && typeof opts[i].scrollIntoView === "function") {
        opts[i].scrollIntoView({ block: "nearest" });
      }
    }
  }

  function runCmdAt(idx) {
    var item = cmdFiltered[idx];
    if (!item) return;
    closeCmdPalette();
    item.run();
  }

  function initCommandPalette() {
    var trigger = document.getElementById("cmdTrigger");
    var closeBtn = document.getElementById("cmdCloseBtn");
    var input = document.getElementById("cmdInput");
    var list = document.getElementById("cmdList");

    if (trigger) trigger.addEventListener("click", openCmdPalette);
    if (closeBtn) closeBtn.addEventListener("click", closeCmdPalette);
    if (input) {
      input.addEventListener("input", function () {
        renderCmdList(input.value);
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (cmdFiltered.length) {
            cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdFiltered.length;
            updateCmdHighlight();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (cmdFiltered.length) {
            cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
            updateCmdHighlight();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          runCmdAt(cmdSelectedIdx);
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeCmdPalette();
        }
      });
    }
    if (list) {
      list.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-cmd-idx]") : null;
        if (btn) runCmdAt(parseInt(btn.getAttribute("data-cmd-idx"), 10));
      });
    }

    document.addEventListener("keydown", function (e) {
      var isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      var isSlash = e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && tag !== "input" && tag !== "textarea";
      if (isCmdK || isSlash) {
        e.preventDefault();
        var dialog = document.getElementById("cmdDialog");
        if (dialog && dialog.open) closeCmdPalette();
        else openCmdPalette();
      }
    });
  }

  /* --------------------------------------------------------------------------
     12. Language, Theme (Circular View Transition) & WCAG 2.2.2 Motion Toggle
     -------------------------------------------------------------------------- */

  function applyLanguage(lang, updateUrl) {
    state.lang = lang === "en" ? "en" : "fa";
    savePref("portfolio_lang", state.lang);
    if (updateUrl) updateUrlLang(state.lang);

    var htmlEl = document.documentElement;
    htmlEl.lang = state.lang;
    htmlEl.dir = state.lang === "fa" ? "rtl" : "ltr";

    var t = uiText[state.lang];
    document.title = t.page_title;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(t, key)) {
        if (key === "hero_alt_name") nodes[i].innerHTML = t[key];
        else nodes[i].textContent = t[key];
      }
    }

    var langLabel = document.getElementById("langToggleLabel");
    if (langLabel) langLabel.textContent = state.lang === "fa" ? "EN" : "فا";

    var navCvLink = document.getElementById("navCvLink");
    if (navCvLink) {
      navCvLink.setAttribute(
        "href",
        state.lang === "fa"
          ? "./assets/CV_Masoome_Abouie_Mehrizi_FA.pdf"
          : "./assets/CV_Masoome_Abouie_Mehrizi_EN.pdf"
      );
    }

    var heroCvDirectLink = document.getElementById("heroCvDirectLink");
    if (heroCvDirectLink) {
      heroCvDirectLink.setAttribute(
        "href",
        state.lang === "fa"
          ? "./assets/CV_Masoome_Abouie_Mehrizi_FA.pdf"
          : "./assets/CV_Masoome_Abouie_Mehrizi_EN.pdf"
      );
    }

    // Keep inline CV preview synced when switching language
    state.cvPreviewLang = state.lang;

    var senderName = document.getElementById("senderName");
    var msgSubject = document.getElementById("msgSubject");
    var msgBody = document.getElementById("msgBody");
    var cmdInput = document.getElementById("cmdInput");
    var certSearchInput = document.getElementById("certSearchInput");
    if (senderName) senderName.placeholder = t.form_name_ph;
    if (msgSubject) msgSubject.placeholder = t.form_subject_ph;
    if (msgBody) msgBody.placeholder = t.form_body_ph;
    if (cmdInput) cmdInput.placeholder = t.cmd_placeholder;
    if (certSearchInput) certSearchInput.placeholder = t.cert_search_ph;

    syncMotionButtonLabel();
    renderLedger();
    renderHomeCertsPreview();
    renderHomeNotesPreview();
    renderShowcase();
    renderResearch();
    renderWorkbench();
    renderProjects();
    renderCoreCreds();
    renderCertifications();
    renderEducation();
    renderTimeline();
    renderSkills();
    renderHonors();
    renderNotes();
    renderNow();
    syncCvPreviewer();

    var lb = document.getElementById("certLightbox");
    if (lb && lb.open && currentLbSlug) renderLightboxBySlug(currentLbSlug);

    if (showcaseController) showcaseController.refresh();
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    savePref("portfolio_theme", state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);

    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = state.theme;

    var sun = document.getElementById("themeIconSun");
    var moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      sun.style.display = state.theme === "dark" ? "block" : "none";
      moon.style.display = state.theme === "dark" ? "none" : "block";
    }
  }

  function toggleThemeWithTransition(event) {
    var nextTheme = state.theme === "dark" ? "light" : "dark";
    var btn = document.getElementById("themeToggle");
    var x = window.innerWidth / 2;
    var y = 36;
    if (event && typeof event.clientX === "number" && (event.clientX > 0 || event.clientY > 0)) {
      x = event.clientX;
      y = event.clientY;
    } else if (btn) {
      var r = btn.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }

    var maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (!document.startViewTransition || isMotionPaused()) {
      applyTheme(nextTheme);
      return;
    }

    var transition = document.startViewTransition(function () {
      applyTheme(nextTheme);
    });

    transition.ready.then(function () {
      document.documentElement.animate(
        {
          clipPath: [
            "circle(0px at " + x + "px " + y + "px)",
            "circle(" + maxRadius + "px at " + x + "px " + y + "px)"
          ]
        },
        {
          duration: 300,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(function () {});
  }

  function syncMotionButtonLabel() {
    var btn = document.getElementById("motionToggle");
    var pauseIcon = document.getElementById("motionIconPause");
    var playIcon = document.getElementById("motionIconPlay");
    var t = uiText[state.lang];
    var paused = isMotionPaused();
    if (pauseIcon) pauseIcon.style.display = paused ? "none" : "block";
    if (playIcon) playIcon.style.display = paused ? "block" : "none";
    if (btn) {
      var label = paused ? t.motion_resume : t.motion_pause;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  function applyMotion(mode) {
    state.motion = mode === "paused" ? "paused" : "active";
    document.documentElement.setAttribute("data-motion", state.motion);
    savePref("portfolio_motion", state.motion);
    syncMotionButtonLabel();
    if (canvasController) canvasController.sync();
    if (showcaseController) showcaseController.refresh();
  }

  function toggleMotion() {
    applyMotion(isMotionPaused() ? "active" : "paused");
  }

  /* --------------------------------------------------------------------------
     13. Initialization
     -------------------------------------------------------------------------- */

  /* Inline A4 Print-Ready CV Previewer (strictly src-only for file:// safety) */
  function syncCvPreviewer() {
    var frame = document.getElementById("cvInlineFrame");
    var wrap = document.getElementById("cvInlineFrameWrap");
    var lbl = document.getElementById("cvInlineCurrentLabel");
    var openBtn = document.getElementById("cvPreviewOpenBtn");
    var toggleBtn = document.getElementById("cvPreviewToggleBtn");
    var faBtn = document.getElementById("cvPreviewFaBtn");
    var enBtn = document.getElementById("cvPreviewEnBtn");
    var t = uiText[state.lang];

    var fileName = state.cvPreviewLang === "en"
      ? "CV_Masoome_Abouie_Mehrizi_EN.html"
      : "CV_Masoome_Abouie_Mehrizi_FA.html";
    var srcPath = "./assets/" + fileName;

    if (frame && frame.getAttribute("src") !== srcPath) {
      frame.setAttribute("src", srcPath);
    }
    if (lbl) lbl.textContent = fileName;
    if (openBtn) openBtn.setAttribute("href", srcPath);
    if (faBtn) faBtn.classList.toggle("active", state.cvPreviewLang === "fa");
    if (enBtn) enBtn.classList.toggle("active", state.cvPreviewLang === "en");
    if (wrap) wrap.hidden = !state.cvPreviewOpen;
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(state.cvPreviewOpen));
      toggleBtn.textContent = state.cvPreviewOpen ? t.cv_preview_toggle_hide : t.cv_preview_toggle_show;
    }
  }

  function initCvPreviewer() {
    var faBtn = document.getElementById("cvPreviewFaBtn");
    var enBtn = document.getElementById("cvPreviewEnBtn");
    var toggleBtn = document.getElementById("cvPreviewToggleBtn");
    if (faBtn) faBtn.addEventListener("click", function () {
      state.cvPreviewLang = "fa";
      state.cvPreviewOpen = true;
      syncCvPreviewer();
    });
    if (enBtn) enBtn.addEventListener("click", function () {
      state.cvPreviewLang = "en";
      state.cvPreviewOpen = true;
      syncCvPreviewer();
    });
    if (toggleBtn) toggleBtn.addEventListener("click", function () {
      state.cvPreviewOpen = !state.cvPreviewOpen;
      syncCvPreviewer();
    });
    syncCvPreviewer();
  }

  function init() {
    var rootTheme = document.documentElement.getAttribute("data-theme");
    var rootMotion = document.documentElement.getAttribute("data-motion");
    var urlLang = getUrlLang();

    state.theme = (rootTheme === "light" || rootTheme === "dark") ? rootTheme : loadPref("portfolio_theme", "dark");
    state.lang = urlLang || loadPref("portfolio_lang", "fa");
    state.motion = (rootMotion === "paused" || rootMotion === "active") ? rootMotion : "active";

    applyTheme(state.theme);
    applyMotion(state.motion);
    applyLanguage(state.lang, false);

    installClosedByFallback();

    // Controls
    var langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.addEventListener("click", function () { applyLanguage(state.lang === "fa" ? "en" : "fa", true); });

    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", function (e) { toggleThemeWithTransition(e); });

    var motionBtn = document.getElementById("motionToggle");
    if (motionBtn) motionBtn.addEventListener("click", toggleMotion);

    window.addEventListener("storage", function (e) {
      if (e.key === "portfolio_theme" && (e.newValue === "light" || e.newValue === "dark")) {
        applyTheme(e.newValue);
      }
    });

    // Certification filters
    var filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener("click", function () {
        state.certFilter = this.getAttribute("data-filter") || "all";
        for (var j = 0; j < filterBtns.length; j++) {
          var isAct = filterBtns[j] === this;
          filterBtns[j].classList.toggle("active", isAct);
          filterBtns[j].setAttribute("aria-selected", String(isAct));
        }
        renderCertifications();
      });
    }

    // Skill domain filters
    var skillFilterBtns = document.querySelectorAll(".skill-filter-btn[data-skill-filter]");
    for (var sf = 0; sf < skillFilterBtns.length; sf++) {
      skillFilterBtns[sf].addEventListener("click", function () {
        state.skillFilter = this.getAttribute("data-skill-filter") || "all";
        for (var sj = 0; sj < skillFilterBtns.length; sj++) {
          var isAct = skillFilterBtns[sj] === this;
          skillFilterBtns[sj].classList.toggle("active", isAct);
          skillFilterBtns[sj].setAttribute("aria-selected", String(isAct));
        }
        renderSkills();
      });
    }

    // AI Systems Workbench delegated events
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;
      var wbTab = e.target.closest("[data-wb-tab]");
      if (wbTab) {
        state.wbTab = wbTab.getAttribute("data-wb-tab") || "curriculum";
        renderWorkbench();
        return;
      }
      var wbDom = e.target.closest("[data-wb-domain]");
      if (wbDom) {
        state.wbDomainFilter = wbDom.getAttribute("data-wb-domain") || "all";
        renderWorkbench();
        return;
      }
      var wbVol = e.target.closest("[data-wb-vol]");
      if (wbVol) {
        state.wbVol = wbVol.getAttribute("data-wb-vol") || "08";
        renderWorkbench();
        return;
      }
      var wbHam = e.target.closest("[data-wb-ham]");
      if (wbHam) {
        state.wbHamMetric = wbHam.getAttribute("data-wb-ham") || "auc";
        renderWorkbench();
        return;
      }
      var wbDeg = e.target.closest("[data-wb-degrade]");
      if (wbDeg) {
        state.wbSimDegrade = wbDeg.getAttribute("data-wb-degrade") || "noise";
        renderWorkbench();
      }
    });
    document.addEventListener("input", function (e) {
      if (e.target && e.target.id === "bratsCoverageSlider") {
        state.wbSimCoverage = parseInt(e.target.value, 10) || 85;
        renderWorkbench();
      }
    });

    // Certificate live search
    var certSearch = document.getElementById("certSearchInput");
    if (certSearch) {
      certSearch.addEventListener("input", function () {
        state.certSearch = this.value || "";
        renderCertifications();
      });
    }

    // Lightbox controls & keyboard stepping
    var lb = document.getElementById("certLightbox");
    var lbPrev = document.getElementById("certLbPrev");
    var lbNext = document.getElementById("certLbNext");
    var lbClose = document.getElementById("certLbClose");
    if (lbPrev) lbPrev.addEventListener("click", function () { stepCertLightbox(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { stepCertLightbox(1); });
    if (lbClose) lbClose.addEventListener("click", closeCertLightbox);
    if (lb) {
      lb.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") stepCertLightbox(-1);
        else if (e.key === "ArrowRight") stepCertLightbox(1);
      });
    }

    // Delegated click handlers
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;

      var copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        var text = copyBtn.getAttribute("data-copy");
        if (text) copyText(text);
        return;
      }

      var inspectBtn = e.target.closest("[data-cert-inspect]");
      if (inspectBtn) {
        openCertLightbox(inspectBtn.getAttribute("data-cert-inspect"));
        return;
      }

      var ledgerRow = e.target.closest(".ledger-row");
      if (ledgerRow) {
        var item = ledgerData[parseInt(ledgerRow.getAttribute("data-ledger-idx"), 10)];
        if (item) {
          if (item.action === "case") openCaseStudyModal(item.target);
          else if (item.action === "view") setActiveView(item.target);
          else jumpTo(item.target);
        }
        return;
      }

      var caseBtn = e.target.closest("[data-case-id]");
      if (caseBtn) {
        openCaseStudyModal(caseBtn.getAttribute("data-case-id"));
        return;
      }

      var citeBtn = e.target.closest("[data-cite-id]");
      if (citeBtn) {
        openCiteModal(citeBtn.getAttribute("data-cite-id"));
        return;
      }

      var noteBtn = e.target.closest("[data-note-id]");
      if (noteBtn) {
        openNoteModal(noteBtn.getAttribute("data-note-id"));
      }
    });

    // Modal close button
    var modalCloseBtn = document.getElementById("modalCloseBtn");
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);

    // Mailto contact composer
    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = (document.getElementById("senderName").value || "").trim();
        var subject = (document.getElementById("msgSubject").value || "").trim();
        var body = (document.getElementById("msgBody").value || "").trim();

        var fullBody = body + "\n\n---\n" + (state.lang === "fa" ? "فرستنده: " : "From: ") + name;
        var mailto = "mailto:masoomeabouie2018@gmail.com" +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(fullBody);

        window.location.href = mailto;
        showToast(uiText[state.lang].toast_mail);
      });
    }

    // Sync dynamic sticky header offset on mobile so sticky showcase never clips
    var header = document.getElementById("siteHeader");
    function syncHeaderOffset() {
      if (!header) return;
      if (window.innerWidth > 960) {
        document.documentElement.style.removeProperty("--nav-h-sticky");
        return;
      }
      var h = Math.round(header.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--nav-h-sticky", h + "px");
      }
    }
    syncHeaderOffset();
    window.addEventListener("resize", syncHeaderOffset, { passive: true });

    // Shrinking header fallback & Back to Top
    var backBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (header && (!supportsNativeScrollTimeline() || window.innerWidth <= 960)) {
        header.classList.toggle("is-scrolled", y > 40);
      }
      if (backBtn) backBtn.classList.toggle("show", y > 420);
    }, { passive: true });
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: isMotionPaused() ? "auto" : "smooth" });
      });
    }

    // Scroll reveal
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !isMotionPaused()) {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      for (var r = 0; r < reveals.length; r++) {
        revealObs.observe(reveals[r]);
      }
    } else {
      for (var f = 0; f < reveals.length; f++) {
        reveals[f].classList.add("is-visible");
      }
    }

    // Motion & Interactive Engines
    canvasController = initMotionCanvas();
    showcaseController = initShowcase();
    initSectionRouter();
    initCvPreviewer();
    initCountUps();
    initLedgerPreview();
    initCardTilt();
    initMagneticButtons();
    initCommandPalette();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
