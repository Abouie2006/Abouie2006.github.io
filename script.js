/* ==========================================================================
   Interactive Logic, URL Routing, Case Studies, BibTeX & Research Notes
   Personal Academic Portfolio — Masoome Abouie Mehrizi
   Classic IIFE script (no ES modules, no fetch) for file:// & GitHub Pages
   ========================================================================== */

(function () {
  "use strict";

  var uiText = {
    fa: {
      page_title: "معصومه ابویی مهریزی | پژوهشگر علوم کامپیوتر، هوش مصنوعی پزشکی و امنیت AI",
      skip_link: "رفتن به محتوای اصلی",
      nav_brand: "معصومه ابویی مهریزی",
      nav_about: "درباره من",
      nav_research: "پژوهش‌ها",
      nav_projects: "پروژه‌ها",
      nav_notes: "یادداشت‌ها",
      nav_education: "تحصیلات",
      nav_certifications: "گواهینامه‌ها",
      nav_skills: "مهارت‌ها",
      nav_honors: "افتخارات",
      nav_contact: "رزومه و تماس",
      nav_download_cv: "دانلود رزومه",
      hero_availability: "آماده همکاری‌های پژوهشی و علمی بین‌المللی",
      hero_name: "معصومه ابویی مهریزی",
      hero_alt_name: "<span class=\"ltr\">Masoome Abouie Mehrizi</span> <span style=\"opacity:0.78;\">(ثبت گواهینامه‌ها: <span class=\"ltr\">Masoume / Masoumeh Abouie Mehrizi</span>)</span>",
      hero_role: "پژوهشگر علوم کامپیوتر | هوش مصنوعی پزشکی حافظ حریم خصوصی و امنیت هوش مصنوعی",
      hero_summary: "دانشجوی ترم ۳ کارشناسی علوم کامپیوتر در دانشگاه آزاد اسلامی واحد تهران مرکزی و فارغ‌التحصیل سمپاد (فرزانگان ۱ تهران). در حال تدوین دو مقاله علمی در حوزه بینایی ماشین پزشکی (ایمپلنت دندانی و MRI مغز) و تمرکز تخصصی بر امنیت هوش مصنوعی و حفاظت از حریم خصوصی داده‌های سلامت.",
      hero_location: "تهران، ایران",
      hero_affiliation: "دانشگاه آزاد اسلامی واحد تهران مرکزی (IAUCTB)",
      hero_cta_cv_fa: "دانلود رزومه فارسی (PDF)",
      hero_cta_cv_en: "دانلود رزومه انگلیسی (PDF)",
      hero_cta_research: "مشاهده پژوهش‌ها",
      hero_card_title: "محور پژوهشی",
      profile_card_name: "معصومه ابویی مهریزی",
      profile_card_affil: "علوم کامپیوتر • دانشگاه آزاد تهران مرکزی",
      metric_1_label: "مقاله علمی در دست تدوین",
      metric_2_label: "تصویر رادیوگرافی دندانی استانداردسازی‌شده",
      metric_3_label: "گواهی تخصصی استنفورد و DeepLearning.AI",
      metric_4_label: "گواهینامه، اجلاس علمی و جایزه پژوهشی",
      about_kicker: "معرفی و چشم‌انداز پژوهشی",
      about_title: "درباره من",
      about_subtitle: "پژوهش در تقاطع هوش مصنوعی پزشکی، بینایی ماشین و امنیت سیستم‌های یادگیری عمیق.",
      about_p1: "دانشجوی ترم ۳ کارشناسی علوم کامپیوتر در دانشگاه آزاد اسلامی واحد تهران مرکزی و فارغ‌التحصیل سمپاد (دبیرستان فرزانگان ۱ تهران)، دارای گواهی تخصصی Machine Learning Specialization از دانشگاه استنفورد و DeepLearning.AI، دوره ۶۰ ساعته پایتون و یادگیری عمیق دانشگاه تهران و گواهی دومین اجلاس بین‌المللی 2nd MedAI Summit.",
      about_p2: "دارای تجربه عملی در PyTorch، MONAI، داده‌کاوی پزشکی (HAM10000) و حاشیه‌نویسی تصاویر پزشکی در CVAT Cloud. در حال حاضر دو مقاله علمی در زمینه شناسایی ایمپلنت‌های دندانی و تحلیل تصاویر MRI مغز زیر نظر دکتر فرهنگ حسینی در دست تکمیل دارم و هدف حرفه‌ای من توسعه سیستم‌های امن و حافظ حریم خصوصی سلامت، مشارکت در پروژه‌های بین‌المللی و ادامه تحصیل در مقاطع تکمیلی دانشگاه‌های معتبر جهانی است.",
      pillar_1_title: "هوش مصنوعی پزشکی حافظ حریم خصوصی",
      pillar_1_desc: "طراحی و مطالعه رویکردهای یادگیری ماشین بالینی با محوریت حفظ محرمانگی داده‌های بیماران و استانداردسازی امن مجموعه‌داده‌های تصویربرداری پزشکی.",
      pillar_2_title: "امنیت هوش مصنوعی و مقاومت خصمانه",
      pillar_2_desc: "ارزیابی آسیب‌پذیری مدل‌های یادگیری عمیق در برابر حملات خصمانه و آشنایی با اصول Adversarial ML، کتابخانه‌های IBM ART، Foolbox و مبانی امنیت سایبری.",
      pillar_3_title: "بینایی ماشین پزشکی و هوش مصنوعی توضیح‌پذیر",
      pillar_3_desc: "تجربه عملی در آماده‌سازی و برچسب‌گذاری تصاویر پزشکی با CVAT Cloud، پیاده‌سازی با PyTorch و MONAI و تفسیرپذیری تصمیم مدل‌ها با Grad-CAM.",
      research_kicker: "فعالیت‌های علمی",
      research_title: "پژوهش‌های علمی و مقالات در دست تدوین",
      research_subtitle: "دو پژوهش فعال در حوزه تصویربرداری پزشکی زیر نظر دکتر فرهنگ حسینی — همراه با معماری فنی و دکمه ارجاع علمی BibTeX.",
      projects_kicker: "تجربه‌های عملی",
      projects_title: "پروژه‌های منتخب دانشگاهی و مطالعات فنی",
      projects_subtitle: "از داده‌کاوی و یادگیری عمیق در پزشکی و امنیت خصمانه تا پژوهش‌های زیست‌محیطی برگزیده در جشنواره‌های علمی.",
      notes_kicker: "یادداشت‌های تخصصی",
      notes_title: "یادداشت‌های پژوهشی کوتاه",
      notes_subtitle: "تحلیل‌های مختصر ۳ دقیقه‌ای درباره امنیت هوش مصنوعی، استانداردسازی دیتاست‌های پزشکی و تفسیرپذیری بالینی.",
      edu_kicker: "مسیر آکادمیک",
      edu_title: "سوابق تحصیلی و خط زمانی رشد علمی",
      edu_subtitle: "سیر رشد علمی و فنی از دبیرستان فرزانگان ۱ (سمپاد) تا پژوهش در هوش مصنوعی پزشکی و امنیت هوش مصنوعی.",
      timeline_title: "خط زمانی دستاوردها (۱۳۹۷ تا ۱۴۰۵ / 2018–2026)",
      cert_kicker: "مستندات رسمی",
      cert_title: "گواهینامه‌های تخصصی و مجامع علمی",
      cert_subtitle: "دوره‌ها و رویدادهای معتبر داخلی و بین‌المللی همراه با کد استعلام و لینک تأیید آنلاین.",
      filter_all: "همه",
      filter_ai: "هوش مصنوعی و یادگیری ماشین",
      filter_medical: "هوش مصنوعی پزشکی و علم",
      filter_tech: "فنی و نرم‌افزار",
      cert_verify_note: "نکته استعلام مدارک: برای تطبیق بدون ابهام گواهینامه‌های رسمی، نام لاتین روی مدارک به شکل‌های Masoome Abouie Mehrizi، Masoume Abouie Mehrizi (Coursera و نانوفناوری دانشگاه تهران) و Masoumeh Abouie Mehrizi (اجلاس 2nd MedAI Summit) درج شده است. به‌منظور حفظ حریم خصوصی، اسکن‌های خام مدارک روی وب‌سایت عمومی بارگذاری نشده‌اند و در صورت نیاز از طریق تماس مستقیم ارائه می‌شوند.",
      skills_kicker: "توانمندی‌ها",
      skills_title: "مهارت‌های فنی، هوش مصنوعی و امنیت",
      skills_subtitle: "ترکیبی از ابزارهای یادگیری عمیق، تصویربرداری پزشکی، امنیت هوش مصنوعی، زیرساخت و مهارت‌های مدیریتی.",
      soft_skills_title: "مهارت‌های فردی و مدیریتی",
      languages_title: "مهارت‌های زبانی",
      honors_kicker: "دستاوردها",
      honors_title: "افتخارات علمی، پژوهشی و سوابق اجرایی",
      honors_subtitle: "رتبه‌ها و تقدیرنامه‌های ثبت‌شده در مسابقات ریاضی، جشنواره‌های پژوهش و فعالیت‌های اجرایی سمپاد.",
      contact_kicker: "دریافت فایل و ارتباط",
      contact_title: "مرکز دانلود رزومه و تماس مستقیم",
      contact_subtitle: "فایل رسمی رزومه به دو زبان فارسی و انگلیسی، لینک مستقیم انگلیسی برای مکاتبات خارجی، و راه‌های ارتباطی مستقیم.",
      cv_fa_badge: "نسخه فارسی • A4",
      cv_fa_title: "رزومه کامل علمی و حرفه‌ای (فارسی)",
      cv_fa_desc: "نسخه رسمی دوصفحه‌ای راست‌به‌چپ شامل سوابق تحصیلی، پژوهش‌های در دست تدوین، گواهینامه‌ها و افتخارات علمی با قابلیت چاپ استاندارد.",
      cv_en_badge: "English Academic • A4",
      cv_en_title: "رزومه آکادمیک انگلیسی (English CV)",
      cv_en_desc: "نسخه بین‌المللی دوصفحه‌ای چپ‌به‌راست همراه با شناسه ORCID و لینک مستقیم انگلیسی سایت برای ایمیل به اساتید و اپلای.",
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
      footer_copy: "© ۱۴۰۵ معصومه ابویی مهریزی — طراحی شده بر پایه مستندات واقعی رزومه آکادمیک.",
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
      page_title: "Masoome Abouie Mehrizi | Computer Science Researcher — Medical AI & AI Security",
      skip_link: "Skip to main content",
      nav_brand: "Masoome Abouie Mehrizi",
      nav_about: "About",
      nav_research: "Research",
      nav_projects: "Projects",
      nav_notes: "Notes",
      nav_education: "Education",
      nav_certifications: "Certifications",
      nav_skills: "Skills",
      nav_honors: "Honors",
      nav_contact: "CV & Contact",
      nav_download_cv: "Download CV",
      hero_availability: "Open to Research Collaborations & Graduate Opportunities",
      hero_name: "Masoome Abouie Mehrizi",
      hero_alt_name: "Certificate verification spellings: <em>Masoume Abouie Mehrizi</em> / <em>Masoumeh Abouie Mehrizi</em>",
      hero_role: "Computer Science Researcher | Privacy-Preserving Medical AI & AI Security",
      hero_summary: "Computer Science undergraduate at Islamic Azad University, Central Tehran Branch and SAMPAD alumna (Farzanegan 1 Tehran). Currently co-authoring two manuscripts in medical imaging (dental implants & brain MRI) with a focused trajectory in Privacy-Preserving Medical AI and AI Security.",
      hero_location: "Tehran, Iran",
      hero_affiliation: "Islamic Azad University, Central Tehran Branch (IAUCTB)",
      hero_cta_cv_fa: "Persian CV (PDF)",
      hero_cta_cv_en: "English CV (PDF)",
      hero_cta_research: "Explore Research",
      hero_card_title: "Core Research Focus",
      profile_card_name: "Masoome Abouie Mehrizi",
      profile_card_affil: "Computer Science • IAUCTB Tehran",
      metric_1_label: "Ongoing Research Manuscripts",
      metric_2_label: "Curated Dental Radiographs",
      metric_3_label: "Stanford & DeepLearning.AI Certificates",
      metric_4_label: "Verified Credentials, Summits & Awards",
      about_kicker: "Profile & Research Vision",
      about_title: "About Me",
      about_subtitle: "Advancing research at the intersection of Medical AI, computer vision, and deep learning security.",
      about_p1: "Computer Science undergraduate (3rd semester) at Islamic Azad University, Central Tehran Branch and SAMPAD alumna (Farzanegan 1 High School, Tehran), holding the Stanford Online & DeepLearning.AI Machine Learning Specialization, a 60-hour University of Tehran Python ML/DL certificate, and 2nd MedAI Summit credentials.",
      about_p2: "Experienced with PyTorch, MONAI, medical data mining (HAM10000), and CVAT Cloud medical image annotation. Currently co-authoring two manuscripts on dental implant brand identification and brain MRI diagnosis under Dr. Farhang Hosseini, aiming to contribute to secure, privacy-preserving healthcare imaging systems and pursue graduate studies at leading international universities.",
      pillar_1_title: "Privacy-Preserving Medical AI",
      pillar_1_desc: "Developing and studying clinical machine learning workflows centered on patient data privacy and standardized, secure medical imaging datasets.",
      pillar_2_title: "AI Security & Adversarial Robustness",
      pillar_2_desc: "Exploring deep learning robustness against adversarial perturbations with Adversarial ML principles, IBM ART, Foolbox, and cybersecurity fundamentals.",
      pillar_3_title: "Medical Computer Vision & Explainable AI",
      pillar_3_desc: "Hands-on experience in medical dataset curation using CVAT Cloud, modeling with PyTorch and MONAI, and visual interpretability via Grad-CAM.",
      research_kicker: "Scholarly Work",
      research_title: "Ongoing Research & Manuscripts in Preparation",
      research_subtitle: "Two active medical imaging research projects supervised by Dr. Farhang Hosseini — with technical architecture modals and BibTeX citations.",
      projects_kicker: "Applied Work",
      projects_title: "Selected Academic Projects & Technical Studies",
      projects_subtitle: "Spanning clinical data mining, adversarial AI security exploration, and award-winning sustainability research.",
      notes_kicker: "Technical Notes",
      notes_title: "Short Research Notes",
      notes_subtitle: "Concise 3-minute notes on adversarial robustness, medical dataset annotation quality, and clinical explainability.",
      edu_kicker: "Academic Trajectory",
      edu_title: "Education & Academic Growth Timeline",
      edu_subtitle: "From SAMPAD Farzanegan 1 High School to specialized research in Medical AI and AI Security.",
      timeline_title: "Milestone Timeline (2018–2026 / 1397–1405)",
      cert_kicker: "Verified Credentials",
      cert_title: "Specialized Certifications & Scientific Events",
      cert_subtitle: "Domestic and international credentials with official license numbers and online verification links.",
      filter_all: "All",
      filter_ai: "AI & Machine Learning",
      filter_medical: "Medical AI & Science",
      filter_tech: "Technical & Software",
      cert_verify_note: "Certificate Verification Note: Official documents list name spelling variants as Masoome Abouie Mehrizi, Masoume Abouie Mehrizi (Coursera & UT Nanotechnology), and Masoumeh Abouie Mehrizi (2nd MedAI Summit). To protect personal privacy, raw certificate scans are omitted from the public website and are available upon direct request.",
      skills_kicker: "Capabilities",
      skills_title: "Technical, AI & Security Skills",
      skills_subtitle: "A multidisciplinary stack spanning deep learning, medical vision, AI security, infrastructure, and leadership.",
      soft_skills_title: "Managerial & Core Competencies",
      languages_title: "Languages",
      honors_kicker: "Distinctions",
      honors_title: "Honors, Awards & Leadership",
      honors_subtitle: "Recognitions in mathematics competitions, national research festivals, and SAMPAD exhibition leadership.",
      contact_kicker: "Downloads & Contact",
      contact_title: "CV Download Hub & Direct Contact",
      contact_subtitle: "Official two-page Persian and English CVs, direct English URL for international emails, and verified contact channels.",
      cv_fa_badge: "Persian Edition • A4",
      cv_fa_title: "Full Academic & Professional CV (Persian)",
      cv_fa_desc: "Official two-page RTL resume covering education, ongoing manuscripts, certifications, and honors — print-ready A4 format.",
      cv_en_badge: "English Academic • A4",
      cv_en_title: "International Academic CV (English)",
      cv_en_desc: "Official two-page LTR academic CV with ORCID and direct English portfolio link tailored for faculty inquiries and graduate applications.",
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
      form_subject_ph: "Research collaboration inquiry — Medical AI Security",
      form_body_label: "Message",
      form_body_ph: "Write your message here...",
      form_submit: "Open Pre-filled Email",
      form_note: "This form works completely client-side with no server — it opens a pre-filled draft in your default email app.",
      footer_copy: "© 2026 Masoome Abouie Mehrizi — Built strictly from verified academic CV records.",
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
     Data Stores (100% Factual — Zero GPA, Zero Fabricated Metrics)
     -------------------------------------------------------------------------- */

  var researchData = [
    {
      id: "dental-implant",
      preprintUrl: "", // Populate with arXiv URL once released
      badge: { fa: "مقاله علمی در حال تکمیل", en: "Manuscript in Preparation" },
      title: {
        fa: "۱. شناسایی برند ایمپلنت‌های دندانی با استفاده از هوش مصنوعی و بینایی ماشین",
        en: "1. AI-Based Dental Implant Brand Identification"
      },
      supervisor: { fa: "دکتر فرهنگ حسینی", en: "Dr. Farhang Hosseini" },
      supervisorEmail: "F.hosseini@FHIT.ir",
      bullets: {
        fa: [
          "سازماندهی، آماده‌سازی و استانداردسازی مجموعه‌داده رادیوگرافی دندانپزشکی شامل ۸۱۸ تصویر از نماهای پری‌آپیکال (PA) و پانورامیک (PANO).",
          "راه‌اندازی و مدیریت پروژه حاشیه‌نویسی تصاویر پزشکی در CVAT Cloud، ترسیم Bounding Box برای مکان‌یابی ایمپلنت‌ها و کنترل سازگاری و کیفیت برچسب‌ها جهت آموزش مدل‌های هوشمند تشخیص برند."
        ],
        en: [
          "Organized, curated, and standardized a dental radiograph dataset comprising 818 images across periapical (PA) and panoramic (PANO) radiographic views.",
          "Configured and managed the medical image annotation workflow in CVAT Cloud using structured Bounding Box localization, auditing label consistency and dataset quality to support AI-based implant brand recognition."
        ]
      },
      tools: ["CVAT Cloud", "PyTorch", "MONAI", "PA / PANO", "Bounding Box"],
      apa: "Abouie Mehrizi, M., & Hosseini, F. (2026). AI-Based Dental Implant Brand Identification Using Computer Vision and Standardized Radiographic Annotation [Manuscript in preparation]. ORCID: https://orcid.org/0009-0004-6214-1332",
      bibtex: "@unpublished{abouie2026implant,\n  author = {Abouie Mehrizi, Masoome and Hosseini, Farhang},\n  title  = {AI-Based Dental Implant Brand Identification Using Computer Vision and Standardized Radiographic Annotation},\n  year   = {2026},\n  note   = {Manuscript in preparation; supervised by Dr. Farhang Hosseini (F.hosseini@FHIT.ir)},\n  orcid  = {0009-0004-6214-1332},\n  url    = {https://abouie2006.github.io/?lang=en#research}\n}"
    },
    {
      id: "brain-mri",
      preprintUrl: "", // Populate with arXiv URL once released
      badge: { fa: "مقاله علمی در حال تکمیل", en: "Manuscript in Preparation" },
      title: {
        fa: "۲. تشخیص و تحلیل تصاویر MRI مغز با استفاده از هوش مصنوعی و یادگیری ماشین",
        en: "2. Brain MRI Diagnosis Using Artificial Intelligence and Machine Learning"
      },
      supervisor: { fa: "دکتر فرهنگ حسینی", en: "Dr. Farhang Hosseini" },
      supervisorEmail: "F.hosseini@FHIT.ir",
      bullets: {
        fa: [
          "پژوهش در حوزه هوش مصنوعی پزشکی و تصویربرداری عصبی با تمرکز بر پیش‌پردازش تصاویر MRI مغز.",
          "استخراج ویژگی و پیاده‌سازی پایپ‌لاین‌های یادگیری ماشین جهت کمک به تشخیص دقیق‌تر ضایعات مغزی."
        ],
        en: [
          "Neuroimaging research focused on medical image preprocessing pipelines for brain MRI scans.",
          "Feature extraction and machine learning classification pipelines aimed at computer-aided neurological lesion diagnosis."
        ]
      },
      tools: ["Brain MRI", "Neuroimaging", "Machine Learning", "Medical AI"],
      apa: "Abouie Mehrizi, M., & Hosseini, F. (2026). Brain MRI Diagnosis Using Artificial Intelligence and Machine Learning [Manuscript in preparation]. ORCID: https://orcid.org/0009-0004-6214-1332",
      bibtex: "@unpublished{abouie2026brainmri,\n  author = {Abouie Mehrizi, Masoome and Hosseini, Farhang},\n  title  = {Brain MRI Diagnosis Using Artificial Intelligence and Machine Learning},\n  year   = {2026},\n  note   = {Manuscript in preparation; supervised by Dr. Farhang Hosseini (F.hosseini@FHIT.ir)},\n  orcid  = {0009-0004-6214-1332},\n  url    = {https://abouie2006.github.io/?lang=en#research}\n}"
    }
  ];

  var projectsData = [
    {
      id: "ham10000",
      badge: { fa: "پروژه منتخب دانشگاهی", en: "Featured Academic Project" },
      badgeClass: "pill-accent",
      date: { fa: "اسفند ۱۴۰۴ (Mar 2026)", en: "March 2026" },
      title: {
        fa: "داده‌کاوی و طبقه‌بندی سرطان پوست (HAM10000)",
        en: "Skin Cancer Data Mining & Classification (HAM10000)"
      },
      bullets: {
        fa: [
          "اجرای کامل روش‌شناسی KDD روی داده‌های ساختاریافته HAM10000، پیش‌پردازش، EDA و تحلیل اهمیت ویژگی‌ها.",
          "ارزیابی مقایسه‌ای Decision Tree، Random Forest، Logistic Regression و SVM؛ بررسی CNN، تفسیرپذیری Grad-CAM و رابط کاربری تعاملی Streamlit."
        ],
        en: [
          "Executed an end-to-end KDD pipeline on structured HAM10000 skin cancer records including cleaning, preprocessing, EDA, and feature importance.",
          "Benchmarked Decision Tree, Random Forest, Logistic Regression, and SVM; explored CNNs with Grad-CAM explainability and interactive Streamlit UI."
        ]
      },
      tools: ["Python", "Scikit-learn", "CNN", "Grad-CAM", "Streamlit"],
      repoUrl: "https://github.com/Abouie2006" // Replace with exact sub-repo URL once uploaded
    },
    {
      id: "adversarial-lab",
      badge: { fa: "مطالعه و پیاده‌سازی تخصصی", en: "Applied Security Lab" },
      badgeClass: "pill-violet",
      date: { fa: "۱۴۰۵ (2026 • فعال)", en: "2026 • Active" },
      title: {
        fa: "آزمایشگاه امنیت هوش مصنوعی و حملات خصمانه (IBM ART & Foolbox)",
        en: "Adversarial ML & AI Security Lab (IBM ART & Foolbox)"
      },
      bullets: {
        fa: [
          "مطالعه اصول Adversarial ML و ممیزی حساسیت مدل‌های تصویربرداری پزشکی در برابر اغتشاشات محدود خصمانه.",
          "آماده‌سازی محیط آزمایش تکرارپذیر مبتنی بر Docker، Linux، IBM ART و Foolbox برای بررسی دفاع و پایداری مدل."
        ],
        en: [
          "Studying Adversarial ML principles and auditing deep vision sensitivity to norm-bounded perturbations in clinical imaging contexts.",
          "Configuring reproducible security evaluation environments with Docker, Linux, IBM ART, and Foolbox for robustness testing."
        ]
      },
      tools: ["AI Security", "IBM ART", "Foolbox", "Docker", "Linux"],
      repoUrl: "https://github.com/Abouie2006" // Replace with exact sub-repo URL once uploaded
    },
    {
      id: "bioplastic",
      badge: { fa: "اثر شایسته تقدیر", en: "Commended Research Work" },
      badgeClass: "pill-emerald",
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

  /* --------------------------------------------------------------------------
     Case Study Architecture Schematics (Pure SVG — Zero Patient Images!)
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
    parts.push("<defs><linearGradient id=\"flowAccent\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#38bdf8\"/><stop offset=\"100%\" stop-color=\"#10b981\"/></linearGradient></defs>");

    for (var i = 0; i < steps.length; i++) {
      var x = padX + i * (boxW + gap);
      var y = 20;
      var s = steps[i];

      parts.push("<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + boxW + "\" height=\"" + boxH + "\" rx=\"12\" fill=\"#0f1f38\" stroke=\"" + s.color + "\" stroke-width=\"1.8\"/>");
      parts.push("<circle cx=\"" + (x + 20) + "\" cy=\"" + (y + 20) + "\" r=\"10\" fill=\"" + s.color + "\" opacity=\"0.2\"/>");
      parts.push("<text x=\"" + (x + 20) + "\" y=\"" + (y + 24) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, Segoe UI, sans-serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"" + s.color + "\">" + (i + 1) + "</text>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 49) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, Segoe UI, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f8fafc\">" + escapeHtml(s.title) + "</text>");
      parts.push("<text x=\"" + (x + boxW / 2) + "\" y=\"" + (y + 68) + "\" text-anchor=\"middle\" font-family=\"Plus Jakarta Sans, Segoe UI, sans-serif\" font-size=\"9.8\" fill=\"#94a3b8\">" + escapeHtml(s.sub) + "</text>");

      if (i < steps.length - 1) {
        var ax1 = x + boxW + 4;
        var ax2 = x + boxW + gap - 6;
        var ay = y + boxH / 2;
        parts.push("<line x1=\"" + ax1 + "\" y1=\"" + ay + "\" x2=\"" + ax2 + "\" y2=\"" + ay + "\" stroke=\"url(#flowAccent)\" stroke-width=\"2\"/>");
        parts.push("<polygon points=\"" + (ax2 + 3) + "," + ay + " " + (ax2 - 4) + "," + (ay - 4.5) + " " + (ax2 - 4) + "," + (ay + 4.5) + "\" fill=\"#10b981\"/>");
      }
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function buildGradCamSchematicSvg(lang) {
    var l1 = lang === "fa" ? "تصویر ورودی (شماتیک)" : "Input Lesion (Schematic)";
    var l2 = lang === "fa" ? "ویژگی‌های CNN" : "CNN Feature Maps";
    var l3 = lang === "fa" ? "نقشه توجه Grad-CAM" : "Grad-CAM Saliency Map";
    return (
      "<svg viewBox=\"0 0 660 156\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Schematic Grad-CAM explainability workflow\">" +
        "<defs>" +
          "<radialGradient id=\"gcHeat\" cx=\"52%\" cy=\"48%\" r=\"40%\">" +
            "<stop offset=\"0%\" stop-color=\"#ef4444\" stop-opacity=\"0.92\"/>" +
            "<stop offset=\"40%\" stop-color=\"#f59e0b\" stop-opacity=\"0.68\"/>" +
            "<stop offset=\"75%\" stop-color=\"#38bdf8\" stop-opacity=\"0.35\"/>" +
            "<stop offset=\"100%\" stop-color=\"#0f1f38\" stop-opacity=\"0\"/>" +
          "</radialGradient>" +
        "</defs>" +
        /* Input box */
        "<rect x=\"24\" y=\"18\" width=\"170\" height=\"102\" rx=\"12\" fill=\"#0f1f38\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>" +
        "<ellipse cx=\"109\" cy=\"69\" rx=\"34\" ry=\"24\" fill=\"#334155\" opacity=\"0.85\"/>" +
        "<ellipse cx=\"113\" cy=\"67\" rx=\"18\" ry=\"12\" fill=\"#64748b\" opacity=\"0.7\"/>" +
        "<text x=\"109\" y=\"142\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#94a3b8\">" + escapeHtml(l1) + "</text>" +
        /* Arrow 1 */
        "<line x1=\"204\" y1=\"69\" x2=\"234\" y2=\"69\" stroke=\"#38bdf8\" stroke-width=\"2\"/>" +
        "<polygon points=\"240,69 232,64 232,74\" fill=\"#38bdf8\"/>" +
        /* CNN layers box */
        "<rect x=\"245\" y=\"18\" width=\"170\" height=\"102\" rx=\"12\" fill=\"#0f1f38\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/>" +
        "<rect x=\"272\" y=\"38\" width=\"20\" height=\"62\" rx=\"4\" fill=\"#a78bfa\" opacity=\"0.35\" stroke=\"#a78bfa\"/>" +
        "<rect x=\"302\" y=\"46\" width=\"18\" height=\"46\" rx=\"4\" fill=\"#38bdf8\" opacity=\"0.35\" stroke=\"#38bdf8\"/>" +
        "<rect x=\"330\" y=\"52\" width=\"16\" height=\"34\" rx=\"4\" fill=\"#10b981\" opacity=\"0.4\" stroke=\"#10b981\"/>" +
        "<rect x=\"356\" y=\"58\" width=\"30\" height=\"22\" rx=\"4\" fill=\"#38bdf8\" opacity=\"0.22\" stroke=\"#38bdf8\"/>" +
        "<text x=\"330\" y=\"142\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#94a3b8\">" + escapeHtml(l2) + "</text>" +
        /* Arrow 2 */
        "<line x1=\"425\" y1=\"69\" x2=\"455\" y2=\"69\" stroke=\"#10b981\" stroke-width=\"2\"/>" +
        "<polygon points=\"461,69 453,64 453,74\" fill=\"#10b981\"/>" +
        /* Grad-CAM overlay box */
        "<rect x=\"466\" y=\"18\" width=\"170\" height=\"102\" rx=\"12\" fill=\"#0f1f38\" stroke=\"#10b981\" stroke-width=\"1.5\"/>" +
        "<ellipse cx=\"551\" cy=\"69\" rx=\"34\" ry=\"24\" fill=\"#334155\" opacity=\"0.7\"/>" +
        "<circle cx=\"553\" cy=\"68\" r=\"42\" fill=\"url(#gcHeat)\"/>" +
        "<text x=\"551\" y=\"142\" text-anchor=\"middle\" font-family=\"Vazirmatn, Plus Jakarta Sans, sans-serif\" font-size=\"11\" fill=\"#94a3b8\">" + escapeHtml(l3) + "</text>" +
      "</svg>"
    );
  }

  var caseStudies = {
    "dental-implant": {
      title: {
        fa: "شناسایی برند ایمپلنت‌های دندانی (۸۱۸ رادیوگرافی PA / PANO)",
        en: "AI-Based Dental Implant Brand Identification (818 Radiographs)"
      },
      svgSteps: [
        { title: "818 Radiographs", sub: "PA & PANO • De-ID", color: "#38bdf8" },
        { title: "CVAT Cloud", sub: "Bounding Box Spec", color: "#a78bfa" },
        { title: "QA & Audit", sub: "Label Consistency", color: "#f59e0b" },
        { title: "PyTorch / MONAI", sub: "Brand Classifier", color: "#10b981" }
      ],
      stats: {
        fa: [
          { val: "818", lbl: "تصویر رادیوگرافی استانداردسازی‌شده" },
          { val: "PA / PANO", lbl: "دو نمای تصویربرداری پری‌آپیکال و پانورامیک" },
          { val: "CVAT Cloud", lbl: "محیط برچسب‌گذاری Bounding Box" },
          { val: "De-identified", lbl: "حذف کامل مشخصات هویتی بیمار" }
        ],
        en: [
          { val: "818", lbl: "Curated & Standardized Radiographs" },
          { val: "PA / PANO", lbl: "Periapical & Panoramic Views" },
          { val: "CVAT Cloud", lbl: "Structured Bounding Box Workflow" },
          { val: "De-identified", lbl: "Zero Patient-Identifiable Exposure" }
        ]
      },
      highlights: {
        fa: [
          "استانداردسازی نام‌گذاری فایل‌ها، تفکیک نماهای پری‌آپیکال (PA) و پانورامیک (PANO) و حذف تصاویر مخدوش یا تکراری.",
          "تعریف دقیق کلاس‌ها و قواعد ترسیم Bounding Box در CVAT Cloud جهت کاهش خطای انسانی و ناهمسانی بین برچسب‌گذاران.",
          "ممیزی چندمرحله‌ای برچسب‌ها قبل از ورود به پایپ‌لاین پیش‌پردازش و آموزش مبتنی بر PyTorch و MONAI."
        ],
        en: [
          "Standardized file schemas, view stratification (PA vs. PANO), and filtering of low-quality or duplicate radiographs.",
          "Defined consistent Bounding Box localization guidelines in CVAT Cloud to minimize inter-annotator variance.",
          "Conducted multi-pass label consistency audits prior to PyTorch & MONAI ingestion and modeling."
        ]
      },
      challenges: {
        fa: [
          "آرتیفکت‌های فلزی و کنتراست متفاوت در رادیوگرافی‌های مختلف که نیازمند بررسی دقیق ناحیه فیکسچر و رزوه ایمپلنت است.",
          "حفظ کامل حریم خصوصی بیماران: هیچ تصویر واقعی بالینی روی وب‌سایت عمومی منتشر نشده و تنها معماری شماتیک ارائه می‌شود."
        ],
        en: [
          "Metallic artifacts and exposure variance across clinical radiographs requiring careful fixture-thread localization.",
          "Strict privacy preservation: zero real patient radiographs are displayed publicly — only schematic workflow diagrams are shared."
        ]
      }
    },
    "brain-mri": {
      title: {
        fa: "تشخیص و تحلیل تصاویر MRI مغز با یادگیری ماشین",
        en: "Brain MRI Diagnosis Using AI & Machine Learning"
      },
      svgSteps: [
        { title: "Brain MRI Input", sub: "Clinical Scans", color: "#38bdf8" },
        { title: "Preprocessing", sub: "Normalize & Denoise", color: "#a78bfa" },
        { title: "Feature Extract", sub: "Morphology & Texture", color: "#f59e0b" },
        { title: "ML Classifier", sub: "Lesion Support", color: "#10b981" }
      ],
      stats: {
        fa: [
          { val: "Neuroimaging", lbl: "حوزه تصویربرداری عصبی" },
          { val: "MRI", lbl: "تمرکز بر تشخیص ضایعات مغزی" },
          { val: "In Prep", lbl: "مقاله علمی در دست تدوین" },
          { val: "Dr. Hosseini", lbl: "استاد راهنما" }
        ],
        en: [
          { val: "Neuroimaging", lbl: "Research Domain" },
          { val: "Brain MRI", lbl: "Lesion Analysis Target" },
          { val: "In Prep", lbl: "Manuscript Status" },
          { val: "Dr. Hosseini", lbl: "Academic Supervisor" }
        ]
      },
      highlights: {
        fa: [
          "بررسی پایپ‌لاین‌های پیش‌پردازش تصاویر MRI مغز شامل نرمال‌سازی شدت روشنایی و آماده‌سازی ناحیه مورد مطالعه.",
          "تحلیل استخراج ویژگی‌های معنادار و مقایسه مدل‌های یادگیری ماشین جهت پشتیبانی از تصمیم‌گیری تشخیصی.",
          "رعایت اصول اخلاق پژوهش و آماده‌سازی مستندات علمی برای تدوین مقاله نهایی."
        ],
        en: [
          "Evaluating brain MRI preprocessing stages including intensity normalization and region preparation.",
          "Investigating discriminative feature extraction and machine learning classifiers for computer-aided neurological diagnosis.",
          "Maintaining reproducible documentation and research ethics standards toward manuscript completion."
        ]
      },
      challenges: {
        fa: [
          "ناهمگنی پروتکل‌های تصویربرداری MRI بین مراکز مختلف و اهمیت تعمیم‌پذیری مدل روی داده‌های نادیده.",
          "ضرورت بررسی خطای مثبت/منفی کاذب و نیاز به توضیح‌پذیری در ابزارهای کمک‌تشخیصی بالینی."
        ],
        en: [
          "Scanner and intensity heterogeneity across clinical sources, emphasizing domain generalization.",
          "Sensitivity to false negatives in clinical screening, reinforcing the need for interpretable decision support."
        ]
      }
    },
    "ham10000": {
      title: {
        fa: "مطالعه موردی HAM10000 — پایپ‌لاین KDD، مقایسه مدل‌ها و Grad-CAM",
        en: "HAM10000 Case Study — KDD Pipeline, Model Matrix & Grad-CAM"
      },
      svgSteps: [
        { title: "HAM10000", sub: "Structured Records", color: "#38bdf8" },
        { title: "KDD & EDA", sub: "Clean + Importance", color: "#a78bfa" },
        { title: "ML & CNN", sub: "DT/LR/SVM/RF/CNN", color: "#f59e0b" },
        { title: "Grad-CAM + UI", sub: "Streamlit App", color: "#10b981" }
      ],
      showHam10000Matrix: true,
      stats: {
        fa: [
          { val: "KDD", lbl: "اجرای کامل فرآیند داده‌کاوی" },
          { val: "4 + 1", lbl: "۴ مدل کلاسیک ML + بررسی CNN" },
          { val: "Grad-CAM", lbl: "تفسیرپذیری بصری ناحیه ضایعه" },
          { val: "Streamlit", lbl: "طراحی رابط کاربری تعاملی" }
        ],
        en: [
          { val: "KDD", lbl: "End-to-End Mining Methodology" },
          { val: "4 + 1", lbl: "4 Classical ML + CNN Exploration" },
          { val: "Grad-CAM", lbl: "Visual Lesion Saliency" },
          { val: "Streamlit", lbl: "Interactive Prototype UI" }
        ]
      },
      highlights: {
        fa: [
          "اجرای کامل مراحل KDD: پاک‌سازی، مدیریت مقادیر گمشده، تحلیل اکتشافی (EDA) و رتبه‌بندی اهمیت ویژگی‌ها.",
          "پیاده‌سازی و ارزیابی مقایسه‌ای Decision Tree، Logistic Regression، SVM و Random Forest روی داده‌های ساختاریافته.",
          "بررسی شبکه‌های عصبی کانولوشنی (CNN) همراه با Grad-CAM برای اطمینان از تمرکز مدل روی ضایعه واقعی پوست و نه نویز حاشیه‌ای."
        ],
        en: [
          "Executed the full KDD workflow: cleaning, missing-value handling, exploratory data analysis (EDA), and feature importance ranking.",
          "Implemented and benchmarked Decision Tree, Logistic Regression, SVM, and Random Forest on structured metadata.",
          "Explored CNN architectures paired with Grad-CAM saliency maps to verify lesion focus rather than background artifacts."
        ]
      },
      challenges: {
        fa: [
          "عدم تعادل کلاس‌ها در مجموعه‌داده HAM10000 که نیاز به تحلیل دقیق‌تر از معیار دقت ساده (Accuracy) دارد.",
          "به‌منظور صداقت علمی کامل، در این ماتریس تنها ویژگی‌های ساختاری و تفسیری مدل‌ها نمایش داده شده و از درج اعداد تخمینی خودداری شده است."
        ],
        en: [
          "Class imbalance across diagnostic categories makes simple accuracy insufficient without per-class evaluation.",
          "For strict scientific integrity, the comparison matrix below visualizes qualitative model properties rather than unrecorded numeric scores."
        ]
      }
    },
    "adversarial-lab": {
      title: {
        fa: "معماری ممیزی امنیت هوش مصنوعی (IBM ART & Foolbox)",
        en: "Adversarial ML Security Audit Architecture (IBM ART & Foolbox)"
      },
      svgSteps: [
        { title: "Clean Input x", sub: "Clinical Image", color: "#38bdf8" },
        { title: "Perturbation δ", sub: "||δ||∞ ≤ ε Audit", color: "#f59e0b" },
        { title: "ART / Foolbox", sub: "Robustness Test", color: "#a78bfa" },
        { title: "Defense & XAI", sub: "Hardening Check", color: "#10b981" }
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
          "آشنایی و پیاده‌سازی مفهومی حملات فرار (Evasion Attacks) برای شناسایی نقاط شکننده مدل‌های بینایی ماشین پزشکی.",
          "استفاده از محیط‌های کانتینری Docker و Linux جهت تکرارپذیری کامل آزمایش‌های امنیتی.",
          "ترکیب ارزیابی امنیتی با تفسیرپذیری (Grad-CAM) برای مقایسه تغییر تمرکز مدل پیش و پس از اعمال اغتشاش."
        ],
        en: [
          "Exploring norm-bounded evasion attack principles to expose fragile decision boundaries in clinical vision models.",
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
        fa: "تولید پلاستیک سبز از شیر — فرآیند پژوهش زیست‌محیطی",
        en: "Production of Green Bioplastic from Milk — Sustainability Workflow"
      },
      svgSteps: [
        { title: "Casein Source", sub: "Milk Biopolymer", color: "#38bdf8" },
        { title: "Coagulation", sub: "Acid Separation", color: "#a78bfa" },
        { title: "Molding & Cure", sub: "Eco Bioplastic", color: "#f59e0b" },
        { title: "Jury Award", sub: "Milad Tower 2019", color: "#10b981" }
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

  /* --------------------------------------------------------------------------
     Technical Research Notes / Mini-Blog (3 bilingual ~3-min reads)
     -------------------------------------------------------------------------- */

  var notesData = [
    {
      id: "note-adversarial-medai",
      accent: "",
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
          "<p>مدل‌های یادگیری عمیق در تحلیل تصاویر پزشکی (مانند رادیوگرافی، درموسکوپی و <code>MRI</code>) به دقت‌های چشمگیری رسیده‌اند؛ اما همان ویژگی‌ای که باعث قدرت بالای آن‌ها می‌شود — یعنی حساسیت به الگوهای آماری ظریف در فضای با ابعاد بالا — می‌تواند آن‌ها را در برابر تغییرات بسیار کوچک و نامرئی (<strong>Adversarial Perturbations</strong>) آسیب‌پذیر کند.</p>",
          "<h4>۱. اغتشاش کوچک، خطای بزرگ تشخیصی</h4>",
          "<p>اگر یک تصویر پزشکی <code>x</code> با یک نویز محدود <code>δ</code> (به طوری که <code>||δ||∞ ≤ ε</code>) ترکیب شود، تصویر حاصل برای چشم پزشک کاملاً یکسان به نظر می‌رسد؛ اما یک طبقه‌بند غیرمقاوم ممکن است خروجی خود را با اطمینان بالا از «سالم» به «مشکوک» یا برعکس تغییر دهد.</p>",
          "<h4>۲. چرا حوزه سلامت حساس‌تر است؟</h4>",
          "<p>در کاربردهای معمولی، خطای یک مدل تصویر نهایتاً باعث آزار کاربر می‌شود؛ اما در تصویربرداری پزشکی، حتی تغییر کوچک در مرز تصمیم مدل می‌تواند مستقیماً روی اولویت‌بندی بیمار، تشخیص زودهنگام ضایعه یا اعتماد پزشک به سیستم هوش مصنوعی اثر بگذارد. علاوه بر حملات خصمانه عمدی، تغییرات طبیعی بین دستگاه‌های اسکنر مختلف نیز رفتاری شبیه جابه‌جایی توزیع (Distribution Shift) ایجاد می‌کنند.</p>",
          "<h4>۳. گام‌های عملی برای ممیزی مقاومت مدل</h4>",
          "<p>پیش از استقرار هر مدل بالینی، باید علاوه بر معیارهای معمول مثل دقت و حساسیت، مقاومت آن را در برابر اغتشاشات کنترل‌شده با ابزارهای استاندارد متن‌باز مانند <code>IBM ART</code> و <code>Foolbox</code> بررسی کرد و رفتار نقشه توجه مدل را پیش و پس از اغتشاش مقایسه نمود.</p>"
        ],
        en: [
          "<p>Deep neural networks achieve impressive results across medical imaging modalities (radiographs, dermoscopy, and <code>MRI</code>). Yet the very sensitivity to fine-grained high-dimensional features that drives their accuracy also exposes them to imperceptible <strong>adversarial perturbations</strong>.</p>",
          "<h4>1. Tiny Perturbations, Major Diagnostic Flips</h4>",
          "<p>Adding a carefully crafted, norm-bounded noise tensor <code>δ</code> (with <code>||δ||∞ ≤ ε</code>) to an input scan <code>x</code> leaves the image visually unchanged to a clinician, while pushing an undefended classifier across a brittle decision boundary with high confidence.</p>",
          "<h4>2. Why Healthcare Raises the Stakes</h4>",
          "<p>Unlike consumer vision apps, clinical misclassifications directly impact triage ordering, screening recall, and physician trust. Beyond intentional attacks, real-world variations across hospital scanners often trigger similar failure modes via distribution shift.</p>",
          "<h4>3. Practical Robustness Auditing</h4>",
          "<p>Before clinical translation, evaluation should go beyond clean test metrics. Running reproducible audits using open-source toolkits such as <code>IBM ART</code> and <code>Foolbox</code> — and inspecting attribution drift under perturbation — builds a stronger empirical foundation for trustworthy medical AI.</p>"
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
      accent: "emerald",
      category: { fa: "بینایی ماشین پزشکی", en: "Medical Vision" },
      readTime: { fa: "۳ دقیقه مطالعه", en: "3 min read" },
      date: { fa: "آبان ۱۴۰۵", en: "Nov 2026" },
      title: {
        fa: "اصول و چالش‌های برچسب‌گذاری استاندارد رادیوگرافی در CVAT Cloud",
        en: "Principles & Pitfalls of Standardized Radiograph Annotation in CVAT Cloud"
      },
      excerpt: {
        fa: "تجربه‌های عملی حاصل از آماده‌سازی و حاشیه‌نویسی ۸۱۸ تصویر رادیوگرافی دندانی (PA/PANO) برای آموزش مدل‌های PyTorch و MONAI.",
        en: "Practical lessons from curating and annotating 818 PA/PANO dental implant radiographs for PyTorch and MONAI pipelines."
      },
      tags: ["CVAT Cloud", "Dataset Curation", "MONAI", "PA / PANO"],
      body: {
        fa: [
          "<p>در پروژه‌های هوش مصنوعی پزشکی، کیفیت مدل هرگز از کیفیت برچسب‌های مجموعه‌داده فراتر نمی‌رود. در پژوهش شناسایی برند ایمپلنت‌های دندانی روی <strong>۸۱۸ تصویر رادیوگرافی</strong> از نماهای پری‌آپیکال (<code>PA</code>) و پانورامیک (<code>PANO</code>)، بخش مهمی از زمان کار به طراحی پروتکل حاشیه‌نویسی استاندارد اختصاص یافت.</p>",
          "<h4>۱. تفکیک واضح نماهای تصویربرداری</h4>",
          "<p>تصاویر <code>PA</code> جزئیات رزوه و هندسه ایمپلنت را با وضوح موضعی بیشتری نشان می‌دهند، در حالی که تصاویر <code>PANO</code> زمینه کامل فک را پوشش می‌دهند اما ممکن است دچار بزرگ‌نمایی یا هم‌پوشانی شوند. استانداردسازی ساختار نام‌گذاری و برچسب‌ها از ابتدا جلوی اختلاط داده در مرحله اعتبارسنجی (Data Leakage) را می‌گیرد.</p>",
          "<h4>۲. یکپارچگی حاشیه‌های Bounding Box</h4>",
          "<p>در <code>CVAT Cloud</code> حتی چند پیکسل حاشیه اضافه یا بریده شدن بخش گردن ایمپلنت می‌تواند هنگام کراپ کردن ناحیه (ROI) برای مدل <code>PyTorch/MONAI</code> ویژگی‌های متمایزکننده برند را حذف کند. تدوین دستورالعمل دقیق برای نقطه شروع و پایان کادر، سازگاری کل دیتاست را به‌طور چشمگیری افزایش می‌دهد.</p>",
          "<h4>۳. ممیزی چندمرحله‌ای قبل از آموزش</h4>",
          "<p>بازبینی تصادفی دسته‌های برچسب‌گذاری‌شده، حذف تصاویر مخدوش و اطمینان از پاک‌سازی کامل اطلاعات هویتی بیمار (De-identification) سه ستون اصلی یک دیتاست پژوهشی قابل اتکا هستند.</p>"
        ],
        en: [
          "<p>In medical AI, model reliability is strictly bounded by dataset curation quality. While preparing <strong>818 dental radiographs</strong> spanning periapical (<code>PA</code>) and panoramic (<code>PANO</code>) views for implant brand identification, annotation protocol design proved just as critical as model architecture.</p>",
          "<h4>1. Stratify Radiographic Views Early</h4>",
          "<p><code>PA</code> views expose fine thread geometry at local resolution, whereas <code>PANO</code> scans capture global arch context with occasional projection distortion. Clean view tagging and naming conventions prevent unintended leakage across train/validation splits.</p>",
          "<h4>2. Tighten Bounding Box Consistency</h4>",
          "<p>In <code>CVAT Cloud</code>, inconsistent padding or accidentally cropping the implant collar removes crucial brand-discriminating features when feeding ROIs into <code>PyTorch</code> and <code>MONAI</code> classifiers. A written box-boundary rule keeps annotations uniform across hundreds of scans.</p>",
          "<h4>3. Multi-Pass Quality & Privacy Audits</h4>",
          "<p>Reviewing annotation batches for edge cases, filtering unusable artifacts, and confirming complete patient de-identification prior to modeling are the foundations of reproducible clinical vision datasets.</p>"
        ]
      },
      takeaways: {
        fa: [
          "دستورالعمل مکتوب برای ترسیم Bounding Box خطای انسانی و نوسان برچسب‌ها را کاهش می‌دهد.",
          "تفکیک نماهای PA و PANO و حذف کامل مشخصات هویتی پیش از شروع آموزش ضروری است."
        ],
        en: [
          "Explicit Bounding Box boundary rules keep ROI crops consistent for MONAI/PyTorch.",
          "Early view stratification (PA vs. PANO) and thorough de-identification prevent subtle downstream bias."
        ]
      }
    },
    {
      id: "note-privacy-xai",
      accent: "violet",
      category: { fa: "حریم خصوصی و تفسیرپذیری", en: "Privacy & XAI" },
      readTime: { fa: "۳ دقیقه مطالعه", en: "3 min read" },
      date: { fa: "مهر ۱۴۰۵", en: "Oct 2026" },
      title: {
        fa: "چرا هوش مصنوعی بالینی هم به حفظ حریم خصوصی نیاز دارد و هم به توضیح‌پذیری؟",
        en: "Why Clinical AI Demands Both Privacy Preservation and Visual Explainability"
      },
      excerpt: {
        fa: "ترکیب حفاظت از داده‌های بیمار با نقشه‌های توجه Grad-CAM برای مقابله با یادگیری میان‌بُر (Shortcut Learning) و ساخت اعتماد علمی.",
        en: "Pairing patient data privacy with Grad-CAM attribution maps to catch shortcut learning and strengthen scientific trust."
      },
      tags: ["Privacy-Preserving AI", "Explainable AI", "Grad-CAM", "HAM10000"],
      body: {
        fa: [
          "<p>وقتی از سیستم‌های هوشمند در پزشکی صحبت می‌شود، بسیاری از پروژه‌ها صرفاً روی یک عدد تمرکز می‌کنند: بیشترین دقت ممکن. اما یک مدل قابل اعتماد بالینی باید حداقل دو آزمون دیگر را هم با موفقیت پشت سر بگذارد: <strong>حفاظت از حریم خصوصی بیمار</strong> و <strong>توضیح‌پذیری قابل راستی‌آزمایی</strong>.</p>",
          "<h4>۱. حریم خصوصی از مرحله طراحی (Privacy by Design)</h4>",
          "<p>داده‌های پزشکی حساس‌ترین دارایی اطلاعاتی هر فرد هستند. عدم انتشار اسکن‌های خام روی مخازن عمومی، حذف متادیتای هویتی از فایل‌های تصویری و طراحی معماری‌های کم‌ریسک، شروط اخلاقی و فنی هر پژوهش حرفه‌ای در این حوزه است.</p>",
          "<h4>۲. کشف یادگیری میان‌بُر با Grad-CAM</h4>",
          "<p>در تجربه کار با داده‌های سرطان پوست (<code>HAM10000</code>)، بررسی بصری خروجی مدل‌های <code>CNN</code> با <code>Grad-CAM</code> نشان می‌دهد که آیا شبکه واقعاً به ویژگی‌های ضایعه پوستی توجه کرده یا به نشانه‌های نامربوط مثل خط‌کش، سایه یا گوشه تصویر وابسته شده است.</p>",
          "<h4>۳. تلاقی امنیت، حریم خصوصی و اعتماد</h4>",
          "<p>زمانی که حریم خصوصی داده‌ها رعایت شود، تصمیم مدل توضیح‌پذیر باشد و مقاومت آن در برابر اغتشاشات ارزیابی شود، هوش مصنوعی از یک «جعبه سیاه پژوهشی» به یک ابزار علمی قابل اتکا برای پزشکان و جامعه تبدیل می‌شود.</p>"
        ],
        en: [
          "<p>Many academic benchmarks evaluate healthcare models by a single number. Yet a trustworthy clinical AI system must pass two additional gates: <strong>patient privacy preservation</strong> and <strong>verifiable explainability</strong>.</p>",
          "<h4>1. Privacy by Design</h4>",
          "<p>Clinical records carry lasting personal sensitivity. Keeping raw scans off public repositories, stripping identifying metadata before annotation, and minimizing data exposure are essential ethical and engineering standards.</p>",
          "<h4>2. Catching Shortcut Learning with Grad-CAM</h4>",
          "<p>Working on skin lesion analysis (<code>HAM10000</code>) highlights why visual saliency tools like <code>Grad-CAM</code> matter: they reveal whether a <code>CNN</code> attends to actual lesion morphology rather than spurious cues such as rulers, shadows, or image borders.</p>",
          "<h4>3. Aligning Privacy, Security & Trust</h4>",
          "<p>Combining privacy-preserving curation, visual explainability, and adversarial robustness turns deep learning from an opaque black box into a transparent, auditable scientific instrument.</p>"
        ]
      },
      takeaways: {
        fa: [
          "حذف متادیتای هویتی و عدم انتشار عمومی اسکن‌های خام اصل بنیادین پژوهش مسئولانه است.",
          "نقشه‌های توجه Grad-CAM به کشف وابستگی اشتباه مدل به نویزهای حاشیه‌ای کمک می‌کنند."
        ],
        en: [
          "De-identification and keeping raw clinical scans private are non-negotiable research practices.",
          "Grad-CAM saliency maps expose spurious shortcut cues before models reach real workflows."
        ]
      }
    }
  ];

  var educationData = [
    {
      style: "",
      title: {
        fa: "کارشناسی علوم کامپیوتر (نیمسال سوم)",
        en: "B.Sc. in Computer Science (3rd Semester)"
      },
      badge: { fa: "در حال تحصیل • نیمسال سوم", en: "Active Undergraduate • Sem 3" },
      badgeClass: "pill-accent",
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
      style: "secondary",
      title: {
        fa: "دیپلم متوسطه — سمپاد (فرزانگان ۱ تهران)",
        en: "High School Diploma — SAMPAD (Farzanegan 1)"
      },
      badge: { fa: "تهران، ایران", en: "Tehran, Iran" },
      badgeClass: "pill-emerald",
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
      date: { fa: "آذر ۱۴۰۵ (Dec 2026)", en: "Dec 2026 (Azar 1405)" },
      title: {
        fa: "تکمیل Machine Learning Specialization، شناسه ORCID و دو مقاله علمی در دست تدوین",
        en: "ML Specialization, ORCID Registration & Two Active Medical AI Manuscripts"
      },
      desc: {
        fa: "دریافت گواهی سه‌گانه تخصصی استنفورد و DeepLearning.AI زیر نظر Andrew Ng (JFWPA4PKE8FV) هم‌زمان با پیشرفت پژوهش‌های ایمپلنت دندانی (۸۱۸ تصویر) و MRI مغز.",
        en: "Completed Stanford Online & DeepLearning.AI 3-course specialization under Andrew Ng (JFWPA4PKE8FV) alongside ongoing dental implant (818 images) and brain MRI manuscripts."
      }
    },
    {
      date: { fa: "آبان ۱۴۰۵ (Oct 2026)", en: "Oct 2026 (Aban 1405)" },
      title: {
        fa: "حضور در دومین اجلاس بین‌المللی هوش مصنوعی در سلامت (2nd MedAI Summit)",
        en: "2nd MedAI Summit — AI in Healthcare"
      },
      desc: {
        fa: "دریافت گواهی رسمی حضور (MEDAI26-40D7AC) در رویداد بین‌المللی هوش مصنوعی پزشکی.",
        en: "Earned verified participation credential (MEDAI26-40D7AC) at the international healthcare AI summit."
      }
    },
    {
      date: { fa: "اردیبهشت ۱۴۰۵ (May 2026)", en: "May 2026 (Ordibehesht 1405)" },
      title: {
        fa: "دوره ۶۰ ساعته پایتون با رویکرد ML و DL — دانشگاه تهران",
        en: "60-Hour Python Programming with ML & DL — University of Tehran"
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
        fa: "وبینار علمی نانوفناوری در تصفیه آب — دانشگاه تهران",
        en: "Nanotechnology in Water Purification Webinar — University of Tehran"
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
      date: { fa: "۱۳۹۷ تا ۱۳۹۸ (2018–2019)", en: "2018–2019 (1397–1398)" },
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

  var certificationsData = [
    {
      category: "ai",
      badge: { fa: "تخصص ۳گانه", en: "3-Course Specialization" },
      badgeClass: "pill-accent",
      title: {
        fa: "Machine Learning Specialization (تکمیل‌شده)",
        en: "Machine Learning Specialization (Completed)"
      },
      issuer: {
        fa: "Stanford Online & DeepLearning.AI (Coursera) — مدرس: Andrew Ng",
        en: "Stanford Online & DeepLearning.AI (Coursera) — Instructor: Andrew Ng"
      },
      date: { fa: "آذر ۱۴۰۵ (Dec 9, 2026)", en: "Dec 9, 2026" },
      detail: {
        fa: "شامل ۳ دوره مستقل: رگرسیون و طبقه‌بندی، الگوریتم‌های پیشرفته، و یادگیری بدون نظارت، پیشنهاددهنده و RL.",
        en: "Includes all 3 verified courses: Supervised ML, Advanced Learning Algorithms, and Unsupervised Learning, Recommenders & RL."
      },
      id: "JFWPA4PKE8FV",
      verifyUrl: "https://coursera.org/verify/specialization/JFWPA4PKE8FV"
    },
    {
      category: "ai",
      badge: { fa: "دوره ۱ از ۳", en: "Course 1 of 3" },
      badgeClass: "pill-accent",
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
      id: "F8AB3AFC7KFZ",
      verifyUrl: "https://coursera.org/verify/F8AB3AFC7KFZ"
    },
    {
      category: "ai",
      badge: { fa: "دوره ۲ از ۳", en: "Course 2 of 3" },
      badgeClass: "pill-accent",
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
      id: "B8DWGWTVGC8G",
      verifyUrl: "https://coursera.org/verify/B8DWGWTVGC8G"
    },
    {
      category: "ai",
      badge: { fa: "دوره ۳ از ۳", en: "Course 3 of 3" },
      badgeClass: "pill-accent",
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
      id: "1PXJ8Y7RW19Q",
      verifyUrl: "https://coursera.org/verify/1PXJ8Y7RW19Q"
    },
    {
      category: "ai",
      badge: { fa: "۶۰ ساعت • نیمه‌حضوری", en: "60 Hours • Hybrid" },
      badgeClass: "pill-emerald",
      title: {
        fa: "برنامه‌نویسی پایتون با رویکرد یادگیری ماشین و یادگیری عمیق",
        en: "Python Programming with ML & DL Approach"
      },
      issuer: {
        fa: "دانشگاه تهران — دانشکدگان علوم و فناوری‌های میان‌رشته‌ای",
        en: "University of Tehran — College of Interdisciplinary Science & Technology"
      },
      date: { fa: "اردیبهشت ۱۴۰۵ (May 2026)", en: "May 2026 (Ordibehesht 1405)" },
      detail: {
        fa: "دوره کاربردی و حرفه‌ای — شماره سریال: ۰۴۱۵۳۶۴",
        en: "Applied professional training — Serial: 0415364"
      },
      id: "813-41048",
      verifyUrl: ""
    },
    {
      category: "medical",
      badge: { fa: "اجلاس بین‌المللی", en: "International Summit" },
      badgeClass: "pill-violet",
      title: {
        fa: "دومین اجلاس بین‌المللی هوش مصنوعی در سلامت (2nd MedAI Summit)",
        en: "2nd MedAI Summit — AI in Healthcare"
      },
      issuer: {
        fa: "دبیرخانه MedAI Summit (برگزاری مجازی)",
        en: "MedAI Summit Secretariat (Virtual)"
      },
      date: { fa: "آبان ۱۴۰۵ (Oct 28–30, 2026)", en: "Oct 28–30, 2026" },
      detail: {
        fa: "مرتبط با پژوهش‌های کاربردی هوش مصنوعی در پزشکی و تصویربرداری بالینی.",
        en: "International conference bridging machine learning and clinical healthcare applications."
      },
      id: "MEDAI26-40D7AC",
      verifyUrl: "https://medaisummit.ir/verify"
    },
    {
      category: "tech",
      badge: { fa: "طرح ایران مهارت", en: "Iran TVTO" },
      badgeClass: "pill-amber",
      title: {
        fa: "پایتون مقدماتی (۲۰ ساعت) و کار با تصاویر در Photoshop (۱۸ ساعت)",
        en: "Introductory Python (20h) & Photoshop Image Processing (18h)"
      },
      issuer: {
        fa: "سازمان آموزش فنی و حرفه‌ای کشور — دبیرستان فرزانگان ۱ تهران",
        en: "Iran Technical & Vocational Training Org. (TVTO) — Farzanegan 1 Tehran"
      },
      date: { fa: "اسفند ۱۳۹۹ (Mar 2021)", en: "March 2021 (Esfand 1399)" },
      detail: {
        fa: "کد استاندارد پایتون: ۲۵۱۳۰۵۳۰۲۸ | کد استاندارد فتوشاپ: ۷۳۲۱۰۵۳۰۰۸",
        en: "Python standard code: 2513053028 | Photoshop standard code: 7321053008"
      },
      id: "2513053028 / 7321053008",
      verifyUrl: ""
    },
    {
      category: "medical",
      badge: { fa: "وبینار علمی • ۲ ساعت", en: "Webinar • 2 Hours" },
      badgeClass: "pill-emerald",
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
      id: "",
      verifyUrl: ""
    }
  ];

  var skillsData = [
    {
      accent: "",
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
      accent: "emerald",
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
        { name: "Explainable AI & Grad-CAM", primary: false },
        { name: "Cybersecurity", primary: false }
      ]
    },
    {
      accent: "violet",
      title: {
        fa: "۳. بینایی ماشین پزشکی و علم داده",
        en: "3. Medical Computer Vision & Data Science"
      },
      items: [
        { name: "CVAT Cloud", primary: true },
        { name: "Image Annotation & Bounding Box", primary: false },
        { name: { fa: "آماده‌سازی دیتاست تصاویر پزشکی", en: "Medical Dataset Curation" }, primary: false },
        { name: "CNN", primary: false },
        { name: "Supervised & Unsupervised ML", primary: false },
        { name: "Decision Tree & Random Forest", primary: false },
        { name: "SVM & Neural Networks", primary: false },
        { name: "PCA, KDD & EDA", primary: false },
        { name: "Recommender Systems & RL", primary: false }
      ]
    },
    {
      accent: "amber",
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
      badge: { fa: "۱۳۹۸–۱۳۹۷ • ریاضی", en: "2018–2019 • Mathematics" },
      badgeClass: "pill-accent",
      iconClass: "",
      title: {
        fa: "برگزیده مرحله اول مسابقات جهانی ریاضی IMC",
        en: "Selected First-Stage Rank — International Mathematics Competition (IMC)"
      },
      desc: {
        fa: "اداره آموزش و پرورش منطقه ۶ تهران / سازمان ملی پرورش استعدادهای درخشان — دبیرستان فرزانگان ۱ تهران.",
        en: "District 6 Tehran Education Office / SAMPAD — Farzanegan 1 High School, Tehran."
      }
    },
    {
      badge: { fa: "آذر ۱۳۹۸ • برج میلاد", en: "Dec 2019 • Milad Tower" },
      badgeClass: "pill-emerald",
      iconClass: "emerald",
      title: {
        fa: "عنوان «اثر شایسته تقدیر» یازدهمین جشنواره پژوهش مدیریت شهری",
        en: "\"Commended Research Work\" — 11th Tehran Urban Management Festival"
      },
      desc: {
        fa: "تقدیر کمیته داوران علمی برای طرح زیست‌محیطی «تولید پلاستیک سبز از شیر» و حضور در کارگاه شیمی سبز هجدهمین نمایشگاه آفتاب.",
        en: "Scientific Jury award for the sustainability project \"Production of Green Bioplastic from Milk\", plus Green Chemistry Workshop at the 18th Aftab Exhibition."
      }
    },
    {
      badge: { fa: "اردیبهشت ۱۳۹۸ • ملی", en: "May 2019 • National" },
      badgeClass: "pill-violet",
      iconClass: "violet",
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
      badge: { fa: "۱۴۰۰–۱۳۹۹ • اجرایی و هنری", en: "2020–2021 • Leadership & Arts" },
      badgeClass: "pill-amber",
      iconClass: "amber",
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

  // App State
  var state = {
    lang: "fa",
    theme: "dark",
    certFilter: "all"
  };

  var lastFocusedEl = null;

  // Helpers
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
    } catch (e) {
      // ignore in restricted file:// contexts
    }
  }

  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var l = (params.get("lang") || "").toLowerCase();
      if (l === "en" || l === "fa") return l;
    } catch (e) {
      // fallback regex for older browsers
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
    } catch (e) {
      // ignore under restricted file:// origins
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Toast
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
     Universal Modal Controller (Case Studies, BibTeX & Research Notes)
     -------------------------------------------------------------------------- */

  function openModal(kicker, title, bodyHtml) {
    var modal = document.getElementById("appModal");
    var kickerEl = document.getElementById("modalKicker");
    var titleEl = document.getElementById("modalTitle");
    var bodyEl = document.getElementById("modalBody");
    var closeBtn = document.getElementById("modalCloseBtn");
    if (!modal || !kickerEl || !titleEl || !bodyEl) return;

    lastFocusedEl = document.activeElement;
    kickerEl.textContent = kicker;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Trigger CSS transition on next frame
    requestAnimationFrame(function () {
      modal.classList.add("open");
      if (closeBtn) closeBtn.focus();
    });
  }

  function closeModal() {
    var modal = document.getElementById("appModal");
    if (!modal || modal.hidden) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    setTimeout(function () {
      modal.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, 220);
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
        {
          name: "Decision Tree",
          input: lang === "fa" ? "ساختاریافته (Tabular)" : "Tabular Metadata",
          cap: 52,
          exp: 95,
          role: lang === "fa" ? "مبنای سریع و قابل تفسیر" : "Fast interpretable baseline"
        },
        {
          name: "Logistic Regression",
          input: lang === "fa" ? "ساختاریافته (Tabular)" : "Tabular Metadata",
          cap: 40,
          exp: 92,
          role: lang === "fa" ? "مرجع خطی شفاف" : "Linear baseline benchmark"
        },
        {
          name: "SVM",
          input: lang === "fa" ? "ساختاریافته (Tabular)" : "Tabular Metadata",
          cap: 74,
          exp: 58,
          role: lang === "fa" ? "مرز تصمیم حاشیه بیشینه" : "Max-margin kernel separator"
        },
        {
          name: "Random Forest",
          input: lang === "fa" ? "ساختاریافته (Tabular)" : "Tabular Metadata",
          cap: 82,
          exp: 70,
          role: lang === "fa" ? "مدل Ensemble و اهمیت ویژگی" : "Ensemble & Feature Importance"
        },
        {
          name: "CNN + Grad-CAM",
          input: lang === "fa" ? "تصویر درموسکوپی" : "Dermoscopic Image",
          cap: 96,
          exp: 78,
          role: lang === "fa" ? "یادگیری عمیق + نقشه توجه" : "Deep vision + saliency audit"
        }
      ];

      var matrixRows = rows.map(function (r) {
        return (
          "<tr>" +
            "<td><strong class=\"ltr\">" + escapeHtml(r.name) + "</strong></td>" +
            "<td>" + escapeHtml(r.input) + "</td>" +
            "<td><div class=\"cap-bar\"><div class=\"cap-bar-fill\" style=\"width:" + r.cap + "%;\"></div></div></td>" +
            "<td><div class=\"cap-bar\"><div class=\"cap-bar-fill\" style=\"width:" + r.exp + "%;\"></div></div></td>" +
            "<td>" + escapeHtml(r.role) + "</td>" +
          "</tr>"
        );
      }).join("");

      extraHtml =
        "<div>" +
          "<h4 class=\"modal-section-title\">" + (lang === "fa" ? "ماتریس کیفی مقایسه مدل‌های ارزیابی‌شده" : "Qualitative Model Comparison Matrix") + "</h4>" +
          "<div class=\"matrix-table-wrap\">" +
            "<table class=\"matrix-table\">" +
              "<thead><tr>" +
                "<th>" + escapeHtml(t.model_col_name) + "</th>" +
                "<th>" + escapeHtml(t.model_col_input) + "</th>" +
                "<th>" + escapeHtml(t.model_col_nonlinear) + "</th>" +
                "<th>" + escapeHtml(t.model_col_explain) + "</th>" +
                "<th>" + escapeHtml(t.model_col_role) + "</th>" +
              "</tr></thead>" +
              "<tbody>" + matrixRows + "</tbody>" +
            "</table>" +
          "</div>" +
        "</div>" +
        "<div>" +
          "<h4 class=\"modal-section-title\">" + (lang === "fa" ? "دیاگرام شماتیک تفسیرپذیری بصری (Grad-CAM)" : "Schematic Grad-CAM Explainability Flow") + "</h4>" +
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
        "<span>•</span>" +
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
     Section Renderers
     -------------------------------------------------------------------------- */

  function renderResearch() {
    var container = document.getElementById("researchContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    var archIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M10 6.5h4M17.5 10v4\"/></svg>";
    var citeIcon = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z\"/><path d=\"M15 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z\"/></svg>";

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

      return (
        "<article class=\"card research-card reveal is-visible\">" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill pill-amber\">" + escapeHtml(item.badge[lang]) + "</span>" +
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
            "<button type=\"button\" class=\"btn btn-primary btn-sm\" data-case-id=\"" + escapeHtml(item.id) + "\">" + archIcon + "<span>" + escapeHtml(t.btn_case_study) + "</span></button>" +
            "<button type=\"button\" class=\"btn btn-secondary btn-sm\" data-cite-id=\"" + escapeHtml(item.id) + "\">" + citeIcon + "<span>" + escapeHtml(t.btn_cite) + "</span></button>" +
          "</div>" +
        "</article>"
      );
    }).join("");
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
        "<article class=\"card research-card reveal is-visible\">" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill " + item.badgeClass + "\">" + escapeHtml(item.badge[lang]) + "</span>" +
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
        "<article class=\"card note-card " + note.accent + " reveal is-visible\">" +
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

  function renderEducation() {
    var container = document.getElementById("educationContainer");
    if (!container) return;
    var lang = state.lang;

    container.innerHTML = educationData.map(function (item) {
      return (
        "<article class=\"card edu-card " + item.style + " reveal is-visible\">" +
          "<div class=\"card-top-row\">" +
            "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
            "<span class=\"pill " + item.badgeClass + "\">" + escapeHtml(item.badge[lang]) + "</span>" +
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

  function renderCertifications() {
    var container = document.getElementById("certificationsContainer");
    if (!container) return;
    var lang = state.lang;
    var t = uiText[lang];

    var filtered = certificationsData.filter(function (c) {
      return state.certFilter === "all" || c.category === state.certFilter;
    });

    container.innerHTML = filtered.map(function (c) {
      var idBox = "";
      if (c.id) {
        idBox =
          "<div class=\"cert-id-box\">" +
            "<span>" + escapeHtml(t.id_label) + " <strong class=\"mono ltr\">" + escapeHtml(c.id) + "</strong></span>" +
            "<button type=\"button\" class=\"copy-mini-btn\" data-copy=\"" + escapeHtml(c.id) + "\">" +
              escapeHtml(t.btn_copy_id) +
            "</button>" +
          "</div>";
      }

      var verifyBtn = "";
      if (c.verifyUrl) {
        verifyBtn =
          "<a href=\"" + escapeHtml(c.verifyUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">" +
            "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/><polyline points=\"15 3 21 3 21 9\"/><line x1=\"10\" y1=\"14\" x2=\"21\" y2=\"3\"/></svg>" +
            "<span>" + escapeHtml(t.btn_verify) + "</span>" +
          "</a>";
      }

      return (
        "<article class=\"card cert-card reveal is-visible\">" +
          "<div class=\"card-top-row\">" +
            "<span class=\"pill " + c.badgeClass + "\">" + escapeHtml(c.badge[lang]) + "</span>" +
            "<span style=\"font-size:0.8rem; color:var(--text-muted);\">" + escapeHtml(c.date[lang]) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(c.title[lang]) + "</h3>" +
          "<p class=\"cert-issuer\">" + escapeHtml(c.issuer[lang]) + "</p>" +
          "<p class=\"cert-detail\">" + escapeHtml(c.detail[lang]) + "</p>" +
          idBox +
          (verifyBtn ? "<div class=\"cert-actions\">" + verifyBtn + "</div>" : "") +
        "</article>"
      );
    }).join("");
  }

  function renderSkills() {
    var container = document.getElementById("skillsContainer");
    var softContainer = document.getElementById("softSkillsContainer");
    var langContainer = document.getElementById("languagesContainer");
    var lang = state.lang;

    if (container) {
      container.innerHTML = skillsData.map(function (group) {
        var tagsHtml = group.items.map(function (item) {
          var label = typeof item.name === "string" ? item.name : item.name[lang];
          var cls = item.primary ? "tech-tag primary" : "tech-tag";
          var inner = typeof item.name === "string"
            ? "<span class=\"ltr\">" + escapeHtml(label) + "</span>"
            : escapeHtml(label);
          return "<span class=\"" + cls + "\">" + inner + "</span>";
        }).join("");

        return (
          "<article class=\"card skill-card " + group.accent + " reveal is-visible\">" +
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
        "<article class=\"card honor-card reveal is-visible\">" +
          "<div class=\"card-top-row\">" +
            "<div class=\"card-icon " + item.iconClass + "\" style=\"margin-bottom:0;\" aria-hidden=\"true\">" + trophySvg + "</div>" +
            "<span class=\"pill " + item.badgeClass + "\">" + escapeHtml(item.badge[lang]) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(item.title[lang]) + "</h3>" +
          "<p>" + escapeHtml(item.desc[lang]) + "</p>" +
        "</article>"
      );
    }).join("");
  }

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
        if (key === "hero_alt_name") {
          nodes[i].innerHTML = t[key];
        } else {
          nodes[i].textContent = t[key];
        }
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

    var senderName = document.getElementById("senderName");
    var msgSubject = document.getElementById("msgSubject");
    var msgBody = document.getElementById("msgBody");
    if (senderName) senderName.placeholder = t.form_name_ph;
    if (msgSubject) msgSubject.placeholder = t.form_subject_ph;
    if (msgBody) msgBody.placeholder = t.form_body_ph;

    renderResearch();
    renderProjects();
    renderNotes();
    renderEducation();
    renderTimeline();
    renderCertifications();
    renderSkills();
    renderHonors();
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    savePref("portfolio_theme", state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);

    var sun = document.getElementById("themeIconSun");
    var moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      if (state.theme === "dark") {
        sun.style.display = "block";
        moon.style.display = "none";
      } else {
        sun.style.display = "none";
        moon.style.display = "block";
      }
    }
  }

  /* --------------------------------------------------------------------------
     Initialization
     -------------------------------------------------------------------------- */

  function init() {
    // Priority: URL ?lang=en|fa > localStorage > default "fa"
    var urlLang = getUrlLang();
    state.theme = loadPref("portfolio_theme", "dark");
    state.lang = urlLang || loadPref("portfolio_lang", "fa");

    applyTheme(state.theme);
    applyLanguage(state.lang, false);

    // Language toggle
    var langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(state.lang === "fa" ? "en" : "fa", true);
      });
    }

    // Theme toggle
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    // Mobile drawer
    var menuBtn = document.getElementById("menuToggle");
    var drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Certification filters
    var filterBtns = document.querySelectorAll(".filter-btn");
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

    // Delegated click handlers (Copy, Case Study Modal, BibTeX Modal, Note Modal)
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;

      var copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        var text = copyBtn.getAttribute("data-copy");
        if (text) copyText(text);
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

    // Modal close events
    var modal = document.getElementById("appModal");
    var modalCloseBtn = document.getElementById("modalCloseBtn");
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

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

    // Scroll reveal & active nav scroll spy
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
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

      var sections = document.querySelectorAll("main section[id]");
      var navLinks = document.querySelectorAll(".nav-links a, .mobile-nav-list a");
      var spyObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = "#" + entry.target.id;
            for (var n = 0; n < navLinks.length; n++) {
              navLinks[n].classList.toggle("active", navLinks[n].getAttribute("href") === id);
            }
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });

      for (var s = 0; s < sections.length; s++) {
        spyObs.observe(sections[s]);
      }
    } else {
      for (var f = 0; f < reveals.length; f++) {
        reveals[f].classList.add("is-visible");
      }
    }

    // Back to top
    var backBtn = document.getElementById("backToTop");
    if (backBtn) {
      window.addEventListener("scroll", function () {
        backBtn.classList.toggle("show", window.scrollY > 420);
      }, { passive: true });
      backBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
