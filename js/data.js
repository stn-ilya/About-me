/**
 * Portfolio Data Configuration (Bilingual: EN / FA)
 * Edit this file to customize your info, add a CV PDF, add LinkedIn,
 * certifications, or new projects without touching HTML or CSS.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: {
      en: "Ilya Sotoodenia",
      fa: "ایلیا ستوده‌نیا",
    },
    role: {
      en: "Computer Engineering Student",
      fa: "دانشجوی مهندسی کامپیوتر",
    },
    tagline: {
      en: "Building interpreters, evolutionary AI experiments, and clean software.",
      fa: "طراحی مفسر زبان‌های برنامه‌نویسی، پروژه‌های هوش مصنوعی و نرم‌افزارهای تمیز.",
    },
    avatar: "images/stn.jpg",
    logo: "images/logo_stn.png",
    heroBanner: "images/hero-banner.png",
    email: "ilyasotoodenia@gmail.com",
    location: {
      en: "Iran",
      fa: "ایران",
    },
    githubUsername: "stn-ilya",
    // Add your CV PDF path here (e.g. "assets/Ilya-Sotoodenia-CV.pdf") to switch
    // the primary sidebar button automatically to "Download CV".
    cvUrl: "",
    status: {
      en: "Open to Collaborate",
      fa: "آماده همکاری",
    },
    socials: [
      {
        id: "github",
        label: "GitHub",
        handle: "@stn-ilya",
        url: "https://github.com/stn-ilya",
        icon: "github",
      },
      {
        id: "telegram",
        label: "Telegram",
        handle: "@stn_ilya",
        url: "https://t.me/stn_ilya",
        icon: "telegram",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@stn_ilya",
        url: "https://instagram.com/stn_ilya",
        icon: "instagram",
      },
      {
        id: "email",
        label: "Email",
        handle: "ilyasotoodenia@gmail.com",
        url: "mailto:ilyasotoodenia@gmail.com",
        icon: "mail",
      },
    ],
  },

  ui: {
    en: {
      pageTitle: "Ilya Sotoodenia — Computer Engineering Student",
      langToggle: "FA",
      langToggleAria: "Switch language to Persian",
      themeToggleAria: "Toggle color theme",
      showContacts: "Show Contacts",
      hideContacts: "Hide Contacts",
      contactCta: "Let's Talk",
      downloadCv: "Download CV",
      copyEmail: "Copy Email",
      copied: "Copied to clipboard!",
      emailLabel: "EMAIL",
      locationLabel: "LOCATION",
      githubLabel: "GITHUB",
      nav: {
        about: "About",
        projects: "Projects",
        journey: "Journey",
        skills: "Skills",
        contact: "Contact",
      },
      about: {
        title: "About Me",
        badge: "STN · Portfolio",
        paragraphs: [
          "I'm a Computer Engineering student passionate about understanding how systems work from the inside out — from designing custom programming languages and interpreters in pure Python to exploring evolutionary algorithms and artificial intelligence.",
          "I enjoy turning course concepts into polished, well-documented open-source projects with clean architecture, thoughtful UI, and practical engineering discipline.",
        ],
        interestsTitle: "Core Interests",
        stats: [
          { value: "4", label: "Public Repositories", id: "stat-repos" },
          { value: "3+", label: "Core CS Domains", id: "stat-domains" },
          { value: "Pure PY", label: "Language Craft", id: "stat-craft" },
        ],
        focusTitle: "Currently Exploring",
        focusText:
          "Deepening foundations in Programming Language Design, Evolutionary AI, and full-stack software engineering workflows.",
      },
      projects: {
        title: "Projects",
        subtitle: "Selected open-source repositories & academic engineering work.",
        filters: [
          { id: "all", label: "All" },
          { id: "python", label: "Python" },
          { id: "ai", label: "AI & Math" },
          { id: "web", label: "Web & SE" },
        ],
        viewRepo: "View on GitHub",
        viewDetails: "Details",
        highlightsLabel: "Key Highlights",
        stackLabel: "Tech Stack",
        timelineTitle: "Open-Source Milestones",
        starsLabel: "Stars",
        updatedLabel: "Updated",
      },
      journey: {
        title: "Journey",
        educationTitle: "Education",
        courseworkTitle: "Academic & Project Milestones",
        noteTitle: "Always Building",
        noteText:
          "This timeline reflects my public GitHub projects and engineering coursework. I keep expanding it as new experiments ship.",
      },
      skills: {
        title: "Skills",
        subtitle: "Technologies, frameworks, and CS foundations used across my public work.",
      },
      contact: {
        title: "Contact",
        subtitle:
          "Have an interesting project, collaboration idea, or question? Reach out directly or compose a quick message below.",
        directTitle: "Direct Channels",
        copyBtn: "Copy",
        formTitle: "Quick Message",
        namePlaceholder: "Your name",
        emailPlaceholder: "Your email address",
        subjectPlaceholder: "Subject",
        messagePlaceholder: "Write your message...",
        sendMailBtn: "Open in Email Client",
        copyMsgBtn: "Copy Message",
        msgCopied: "Message copied! You can paste it in Telegram or Email.",
        validationError: "Please fill in your name and message first.",
        certHintTitle: "Certifications & Resume",
        certHintText:
          "More credentials and a downloadable CV can be added directly through the portfolio configuration as they become available.",
      },
    },
    fa: {
      pageTitle: "ایلیا ستوده‌نیا — دانشجوی مهندسی کامپیوتر",
      langToggle: "EN",
      langToggleAria: "تغییر زبان به انگلیسی",
      themeToggleAria: "تغییر تم روشن و تاریک",
      showContacts: "نمایش اطلاعات",
      hideContacts: "بستن اطلاعات",
      contactCta: "ارتباط با من",
      downloadCv: "دانلود رزومه",
      copyEmail: "کپی ایمیل",
      copied: "در کلیپ‌بورد کپی شد!",
      emailLabel: "ایمیل",
      locationLabel: "موقعیت",
      githubLabel: "گیت‌هاب",
      nav: {
        about: "درباره من",
        projects: "پروژه‌ها",
        journey: "مسیر من",
        skills: "مهارت‌ها",
        contact: "تماس",
      },
      about: {
        title: "درباره من",
        badge: "STN · پورتفولیو",
        paragraphs: [
          "من دانشجوی مهندسی کامپیوتر هستم و به شناخت عمیق نحوه کار سیستم‌ها از پایه علاقه‌مندم — از طراحی زبان‌های برنامه‌نویسی و مفسر به صورت خالص در پایتون تا الگوریتم‌های تکاملی و هوش مصنوعی.",
          "لذت می‌برم که مفاهیم دانشگاهی و فنی را به پروژه‌های متن‌باز مرتب، مستندسازی‌شده و کاربردی با معماری تمیز و رابط کاربری چشم‌نواز تبدیل کنم.",
        ],
        interestsTitle: "علاقه‌مندی‌های اصلی",
        stats: [
          { value: "۴", label: "مخزن عمومی", id: "stat-repos" },
          { value: "۳+", label: "حوزه تخصصی", id: "stat-domains" },
          { value: "Python", label: "ابزار کلیدی", id: "stat-craft" },
        ],
        focusTitle: "تمرکز فعلی",
        focusText:
          "تعمیق دانش در طراحی زبان‌های برنامه‌نویسی، هوش مصنوعی تکاملی و مهندسی نرم‌افزار مبتنی بر فرایندهای مدرن.",
      },
      projects: {
        title: "پروژه‌ها",
        subtitle: "مجموعه‌ای از پروژه‌های متن‌باز و کارهای مهندسی در گیت‌هاب.",
        filters: [
          { id: "all", label: "همه" },
          { id: "python", label: "پایتون" },
          { id: "ai", label: "هوش مصنوعی" },
          { id: "web", label: "وب و مهندسی نرم‌افزار" },
        ],
        viewRepo: "مشاهده در گیت‌هاب",
        viewDetails: "جزئیات",
        highlightsLabel: "ویژگی‌های کلیدی",
        stackLabel: "تکنولوژی‌ها",
        timelineTitle: "مرور سریع پروژه‌های عمومی",
        starsLabel: "ستاره",
        updatedLabel: "بروزرسانی",
      },
      journey: {
        title: "مسیر من",
        educationTitle: "تحصیلات",
        courseworkTitle: "نقاط عطف دانشگاهی و پروژه‌ها",
        noteTitle: "همیشه در حال یادگیری",
        noteText:
          "این تایم‌لاین بر اساس پروژه‌های عمومی گیت‌هاب و درس‌های تخصصی من تنظیم شده و با انتشار پروژه‌های جدید به‌روز می‌شود.",
      },
      skills: {
        title: "مهارت‌ها",
        subtitle: "زبان‌ها، ابزارها و مبانی مهندسی کامپیوتر که در پروژه‌های من استفاده شده‌اند.",
      },
      contact: {
        title: "تماس",
        subtitle:
          "اگر ایده، پروژه مشترک یا سوالی دارید، از طریق راه‌های ارتباطی زیر یا فرم پیام سریع با من در تماس باشید.",
        directTitle: "راه‌های ارتباط مستقیم",
        copyBtn: "کپی",
        formTitle: "پیام سریع",
        namePlaceholder: "نام شما",
        emailPlaceholder: "ایمیل شما",
        subjectPlaceholder: "موضوع",
        messagePlaceholder: "متن پیام خود را بنویسید...",
        sendMailBtn: "ارسال با ایمیل",
        copyMsgBtn: "کپی متن پیام",
        msgCopied: "متن پیام کپی شد! می‌توانید در تلگرام یا ایمیل ارسال کنید.",
        validationError: "لطفاً نام و متن پیام را وارد کنید.",
        certHintTitle: "گواهینامه‌ها و رزومه",
        certHintText:
          "بخش گواهینامه‌ها و لینک دانلود رزومه PDF در فایل تنظیمات آماده است و هر زمان بخواهید می‌توانید آن را اضافه کنید.",
      },
    },
  },

  interests: [
    {
      icon: "terminal",
      title: { en: "Programming Languages", fa: "طراحی زبان‌های برنامه‌نویسی" },
      desc: {
        en: "Lexers, parsers, AST evaluation, and clean pure-Python interpreter design.",
        fa: "طراحی لکسر، پارسر، پیاده‌سازی مفسرهای خالص و ساختار زبان‌های آموزشی.",
      },
    },
    {
      icon: "sparkles",
      title: { en: "Artificial Intelligence", fa: "هوش مصنوعی و محاسبات تکاملی" },
      desc: {
        en: "Genetic programming, symbolic regression, and interpretable mathematical models.",
        fa: "برنامه‌نویسی ژنتیک، رگرسیون نمادین و کشف روابط ریاضی با الگوریتم‌های تکاملی.",
      },
    },
    {
      icon: "layers",
      title: { en: "Software Engineering", fa: "مهندسی نرم‌افزار" },
      desc: {
        en: "Iterative Scrum workflows, clean database persistence, and maintainable code.",
        fa: "توسعه تکرارشونده با اسکرام، طراحی دیتابیس و نوشتن کدهای تمیز و قابل نگهداری.",
      },
    },
    {
      icon: "code",
      title: { en: "Web Development", fa: "توسعه وب و رابط کاربری" },
      desc: {
        en: "Fast, accessible bilingual web interfaces and lightweight Flask backends.",
        fa: "ساخت رابط‌های کاربری سریع، دوزبانه و بک‌اندهای سبک با Flask.",
      },
    },
  ],

  projects: [
    {
      id: "fingilish-lang",
      repo: "fingilish-lang",
      categories: ["python"],
      image: "images/proj-fingilish.png",
      url: "https://github.com/stn-ilya/fingilish-lang",
      badge: { en: "Zero Dependencies", fa: "بدون کتابخانه خارجی" },
      year: "2026",
      title: {
        en: "Fingilish Programming Language",
        fa: "زبان برنامه‌نویسی فینگلیش (Fingilish)",
      },
      summary: {
        en: "An educational Persian-Finglish programming language and full interpreter implemented in pure Python for Programming Language Design.",
        fa: "یک زبان برنامه‌نویسی آموزشی با کلیدواژه‌های فینگلیش و مفسر کامل نوشته‌شده به صورت خالص در پایتون.",
      },
      highlights: {
        en: [
          "Pure Python implementation with zero external dependencies",
          "Readable Persian-Finglish syntax designed for learning language concepts",
          "Includes complete documentation, presentation slides, and MIT license",
        ],
        fa: [
          "پیاده‌سازی کامل در پایتون خالص بدون هیچ کتابخانه خارجی",
          "نحو خوانا و آموزشی با کلیدواژه‌های فینگلیش برای یادگیری مفاهیم کامپایلر و مفسر",
          "دارای مستندات کامل، فایل ارائه درسی و مجوز MIT",
        ],
      },
      tags: ["Python", "Interpreter", "Language Design", "MIT"],
    },
    {
      id: "symbolic-regression-gp",
      repo: "symbolic-regression-gp",
      categories: ["python", "ai"],
      image: "images/proj-symbolic-gp.png",
      url: "https://github.com/stn-ilya/symbolic-regression-gp",
      badge: { en: "R² = 0.9981", fa: "R² = 0.9981" },
      year: "2026",
      title: {
        en: "Symbolic Regression via GP",
        fa: "رگرسیون نمادین با برنامه‌نویسی ژنتیک",
      },
      summary: {
        en: "Discovering hidden mathematical expressions through Genetic Programming with evolutionary search, achieving R² = 0.998145 on test data.",
        fa: "کشف عبارات ریاضی پنهان از طریق برنامه‌نویسی ژنتیک و محاسبات تکاملی با دقت R² = 0.998145 روی داده تست.",
      },
      highlights: {
        en: [
          "Discovered target expression matching f(x) = 2.5x² − 1.3x + 0.7 with MSE = 0.096876",
          "Built with Python 3.13, Jupyter Notebook, NumPy, SciPy, and SymPy",
          "Comprehensive 30-page presentation PDF and result visualizations",
        ],
        fa: [
          "کشف تابع هدف f(x) = 2.5x² − 1.3x + 0.7 با خطای MSE = 0.096876",
          "توسعه‌یافته با Python 3.13، Jupyter، NumPy، SciPy و SymPy",
          "همراه با نمودارهای تحلیلی و فایل ارائه ۳۰ صفحه‌ای",
        ],
      },
      tags: ["Python", "Jupyter", "NumPy", "SciPy", "SymPy"],
    },
    {
      id: "todo-app-software-engineering",
      repo: "todo-app-software-engineering",
      categories: ["python", "web"],
      image: "images/proj-todo-app.png",
      url: "https://github.com/stn-ilya/todo-app-software-engineering",
      badge: { en: "Scrum · v1.1.0", fa: "اسکرام · نسخه ۱.۱.۰" },
      year: "2026",
      title: {
        en: "Task Manager Web App",
        fa: "برنامه مدیریت وظایف (Todo App)",
      },
      summary: {
        en: "A structured Flask & SQLite task management web application developed across iterative Scrum sprints with validation and priority levels.",
        fa: "وب‌اپلیکیشن مدیریت وظایف ساخته‌شده با Flask و SQLite طی اسپرینت‌های اسکرام همراه با اعتبارسنجی و سطح اولویت.",
      },
      highlights: {
        en: [
          "Full CRUD workflow with persistent SQLite storage and safe 404 handling",
          "Input validation rules for titles and descriptions across edit and create flows",
          "Delivered incrementally with Scrum sprints and Low / Medium / High priorities",
        ],
        fa: [
          "عملیات کامل افزودن، ویرایش، تغییر وضعیت و حذف با ذخیره‌سازی دائمی SQLite",
          "اعتبارسنجی دقیق ورودی‌ها و مدیریت خطاهای نامعتبر با صفحه ۴۰۴",
          "توسعه مرحله‌ای بر اساس اسکرام و پشتیبانی از اولویت‌بندی وظایف",
        ],
      },
      tags: ["Python", "Flask", "SQLite", "Scrum"],
    },
    {
      id: "about-me",
      repo: "About-me",
      categories: ["web"],
      image: "images/hero-banner.png",
      url: "https://github.com/stn-ilya/About-me",
      badge: { en: "GitHub Pages", fa: "گیت‌هاب پیجز" },
      year: "2026",
      title: {
        en: "Bilingual Personal Portfolio",
        fa: "وب‌سایت معرفی شخصی دوزبانه",
      },
      summary: {
        en: "This obsidian-and-gold interactive vCard portfolio featuring RTL/LTR switching, light/dark themes, and bespoke Higgsfield visuals.",
        fa: "همین پورتفولیوی تعاملی با تم ابسیدین و طلایی، سوییچ دوزبانه RTL/LTR، حالت شب و روز و تصاویر اختصاصی Higgsfield.",
      },
      highlights: {
        en: [
          "Inspired by sleek split-pane vCard design with sticky profile sidebar",
          "Full Persian (RTL) & English (LTR) switching with dynamic typography",
          "Zero-build static architecture deployed directly via GitHub Pages",
        ],
        fa: [
          "الهام‌گرفته از طراحی مدرن دو ستونه با سایدبار ثابت و افکت‌های ظریف شیشه‌ای",
          "پشتیبانی کامل از فارسی (راست‌چین) و انگلیسی (چپ‌چین) با فونت‌های استاندارد",
          "معماری استاتیک سبک و سریع با انتشار مستقیم روی GitHub Pages",
        ],
      },
      tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    },
  ],

  journey: {
    education: [
      {
        title: {
          en: "Bachelor's in Computer Engineering",
          fa: "کارشناسی مهندسی کامپیوتر",
        },
        period: { en: "Current", fa: "در حال تحصیل" },
        org: { en: "Undergraduate Studies · Iran", fa: "دانشجوی دوره کارشناسی · ایران" },
        desc: {
          en: "Focusing on programming language design, artificial intelligence, algorithms, and disciplined software engineering practices.",
          fa: "تمرکز بر طراحی زبان‌های برنامه‌نویسی، هوش مصنوعی، الگوریتم‌ها و اصول مهندسی نرم‌افزار.",
        },
      },
    ],
    milestones: [
      {
        title: {
          en: "Fingilish — Language & Interpreter Design",
          fa: "طراحی زبان و مفسر Fingilish",
        },
        period: "2026",
        org: {
          en: "Programming Language Design Project",
          fa: "پروژه درس طراحی زبان‌های برنامه‌نویسی",
        },
        desc: {
          en: "Engineered a complete zero-dependency educational interpreter in pure Python with Persian-Finglish keywords and documentation.",
          fa: "پیاده‌سازی کامل یک مفسر آموزشی بدون وابستگی خارجی در پایتون با کلیدواژه‌های فینگلیش و مستندات کامل.",
        },
        url: "https://github.com/stn-ilya/fingilish-lang",
      },
      {
        title: {
          en: "Symbolic Regression Using Genetic Programming",
          fa: "رگرسیون نمادین با برنامه‌نویسی ژنتیک",
        },
        period: "2026",
        org: {
          en: "Artificial Intelligence Course Project",
          fa: "پروژه درس هوش مصنوعی",
        },
        desc: {
          en: "Built an evolutionary symbolic regression pipeline in Python achieving R² = 0.998145 with NumPy, SciPy, and SymPy.",
          fa: "ساخت پایپ‌لاین تکاملی برای کشف فرمول‌های ریاضی در پایتون با دقت R² = 0.998145.",
        },
        url: "https://github.com/stn-ilya/symbolic-regression-gp",
      },
      {
        title: {
          en: "Scrum-Based Todo Web Application",
          fa: "وب‌اپلیکیشن مدیریت وظایف با اسکرام",
        },
        period: "2026",
        org: {
          en: "Software Engineering Course Project",
          fa: "پروژه درس مهندسی نرم‌افزار",
        },
        desc: {
          en: "Delivered a persistent Flask + SQLite task manager across structured Scrum sprints including validation and priority tiers.",
          fa: "تحویل مرحله‌ای اپلیکیشن Flask و SQLite طی اسپرینت‌های اسکرام با اعتبارسنجی و سطح اولویت.",
        },
        url: "https://github.com/stn-ilya/todo-app-software-engineering",
      },
      {
        title: {
          en: "Personal Portfolio & STN Brand Redesign",
          fa: "بازطراحی پورتفولیو و هویت بصری STN",
        },
        period: "2025 — 2026",
        org: { en: "GitHub Pages · Open Source", fa: "گیت‌هاب پیجز · متن‌باز" },
        desc: {
          en: "Upgraded from a minimal glass card into a bilingual, responsive, interactive split-pane developer portfolio.",
          fa: "ارتقا از یک کارت معرفی ساده به یک پورتفولیوی تعاملی، دوزبانه و واکنش‌گرا.",
        },
        url: "https://github.com/stn-ilya/About-me",
      },
    ],
  },

  skills: [
    {
      icon: "code",
      category: { en: "Languages", fa: "زبان‌های برنامه‌نویسی" },
      items: [
        { name: "Python", level: 90 },
        { name: "HTML5 & CSS3", level: 82 },
        { name: "JavaScript", level: 72 },
        { name: "SQL", level: 75 },
      ],
    },
    {
      icon: "cpu",
      category: { en: "AI & Scientific Computing", fa: "هوش مصنوعی و محاسبات علمی" },
      items: [
        { name: "Genetic Programming", level: 82 },
        { name: "NumPy", level: 78 },
        { name: "SciPy & SymPy", level: 74 },
        { name: "Jupyter Notebook", level: 84 },
      ],
    },
    {
      icon: "layers",
      category: { en: "Web & Backend", fa: "وب و بک‌اند" },
      items: [
        { name: "Flask", level: 78 },
        { name: "SQLite", level: 76 },
        { name: "Responsive UI / RTL", level: 85 },
        { name: "GitHub Pages", level: 88 },
      ],
    },
    {
      icon: "terminal",
      category: { en: "CS Foundations & Tools", fa: "مبانی مهندسی و ابزارها" },
      items: [
        { name: "Interpreter Design", level: 84 },
        { name: "Scrum / Agile", level: 78 },
        { name: "Git & GitHub", level: 84 },
        { name: "Technical Documentation", level: 80 },
      ],
    },
  ],
};
