/* =========================================================
   themes.js — تعريف المنصات (الشكل + النصوص + الحقول + الخطوات)
   تضيف منصة جديدة = تحط كائن جديد هنا + مجلد صغير باسمها (زي ig/)
   ملاحظة: كل الشعارات SVG جوه الكود، مفيش أي طلب على دومين خارجي.
   ========================================================= */
(function (w) {

  function L(ar, en) { return { ar: ar, en: en }; }

  /* ---------------------- شعارات SVG ---------------------- */
  var LOGO = {
    fbMark: '<div class="brand-mark">f</div>',
    fbBig:
      '<svg width="56" height="56" viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="16" cy="16" r="16" fill="#1877f2"/>' +
      '<path d="M21.6 20.4l.7-4.1h-4v-2.7c0-1.1.6-2.1 2.4-2.1h1.8V7.9s-1.6-.3-3.1-.3c-3.2 0-5.3 1.9-5.3 5.4v3.3h-3.6v4.1h3.6v9.9c.7.1 1.5.2 2.3.2s1.6-.1 2.3-.2v-9.9h3z" fill="#fff"/>' +
      '</svg>',
    ig:
      '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.4"/>' +
      '<circle cx="12" cy="12" r="4.3"/>' +
      '<circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/>' +
      '</svg>',
    igWord: '<div class="ig-word">Instagram</div>',
    ttNote:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M16.9 2.5h-2.95v12.02a2.63 2.63 0 1 1-2.22-2.6v-3a5.7 5.7 0 1 0 5.17 5.66V9.02a6.9 6.9 0 0 0 3.9 1.2V7.25a3.94 3.94 0 0 1-3.9-3.9v-.85z"/>' +
      '</svg>',
    x:
      '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z"/>' +
      '</svg>',
    snap:
      '<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">' +
      '<path d="M12 2.9c2.2 0 3.9 1.7 3.9 3.9v2.3c0 .6.4.9.8 1.1.4.2.7.1 1 .5.3.4.1.8-.4 1-.6.2-1 .4-1 .8 0 .5.7 1.5 1.8 2.3.8.6 1.9.9 2.3 1.1.3.2.3.5.1.7-.3.3-1 .3-1.4.4-.2 0-.3.1-.3.3 0 .2-.1.6-.3.7-.3.1-.8-.1-1.3-.1-.6 0-1 .1-1.4.6-.4.5-.7 1.1-1.8 1.1s-1.4-.6-1.8-1.1c-.4-.5-.8-.6-1.4-.6-.5 0-1 .2-1.3.1-.2-.1-.3-.5-.3-.7 0-.2-.1-.3-.3-.3-.4-.1-1.1-.1-1.4-.4-.2-.2-.2-.5.1-.7.4-.2 1.5-.5 2.3-1.1 1.1-.8 1.8-1.8 1.8-2.3 0-.4-.4-.6-1-.8-.5-.2-.7-.6-.4-1 .3-.4.6-.3 1-.5.4-.2.8-.5.8-1.1V6.8c0-2.2 1.7-3.9 3.9-3.9z"/>' +
      '</svg>',
    google:
      '<svg width="17" height="17" viewBox="0 0 48 48" aria-hidden="true">' +
      '<path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.6 9.5 24 9.5z"/>' +
      '<path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-2.8-.4-4.1H24v8.1h12.5c-.3 2.1-1.6 5.2-4.6 7.3l7.6 5.9c4.5-4.2 6.6-10.3 6.6-17.2z"/>' +
      '<path fill="#FBBC05" d="M10.4 28.7a14.6 14.6 0 0 1 0-9.4l-7.8-6.1a24 24 0 0 0 0 21.6l7.8-6.1z"/>' +
      '<path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2 1.4-4.8 2.4-8.3 2.4-6.4 0-11.7-3.7-13.6-9.1l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/>' +
      '</svg>'
  };

  /* ---------------------- 1) فيسبوك ---------------------- */
  var fb = {
    id: "fb", name: "Facebook", nameAr: "فيسبوك", emoji: "📘",
    file: "fb", done: "https://m.facebook.com/login.php",
    layout: "topbar", topbarColor: "#1877f2", brandInBar: LOGO.fbMark,
    colors: {
      bg: "#f0f2f5", card: "#ffffff", text: "#1c1e21", sub: "#65676b",
      border: "#ccd0d5", primary: "#1877f2", "primary-text": "#ffffff",
      link: "#1877f2", "input-bg": "#ffffff", radius: "8px", "card-radius": "10px",
      shadow: "0 2px 12px rgba(0,0,0,.10)"
    },
    logo: "",
    step1: {
      title: L("تسجيل الدخول إلى حسابك", "Log into your account"),
      sub: L("ادخل بياناتك للوصول إلى حسابك ومتابعة أصدقائك", "Log in to continue to your account"),
      alert: "",
      submit: L("دخول", "Log in"),
      extras: [
        { kind: "link", text: L("هل نسيت كلمة السر؟", "Forgotten password?") },
        { kind: "divider", text: L("أو", "or") },
        { kind: "button", style: "green", text: L("إنشاء حساب جديد", "Create new account") }
      ],
      footer: L("اللغة: العربية · المساعدة · الخصوصية · الشروط", "English (US) · Help · Privacy · Terms")
    },
    fields: [
      { key: "u", type: "text", inputmode: "email", label: L("البريد الإلكتروني أو رقم الهاتف", "Email address or phone number"), error: L("اكتب بريدًا صحيحًا أو رقم موبايل", "Enter a valid email or mobile number"), validate: "user" },
      { key: "p", type: "password", label: L("كلمة السر", "Password"), error: L("اكتب كلمة السر", "Enter your password"), validate: "pass" }
    ],
    step2: {
      mode: "confirm",
      alert: L("لأسباب أمنية، أكّد بياناتك مرة تانية قبل الدخول.", "For your security, please confirm your details before logging in."),
      title: L("تأكيد الهوية", "Confirm your identity"),
      sub: L("اكتب كلمة السر مرة تانية عشان نكمل الدخول.", "Enter your password again to continue logging in."),
      confirmLabel: L("كلمة السر مرة تانية", "Password again"),
      confirmError: L("اكتب كلمة السر تاني", "Re-enter your password"),
      submit: L("تأكيد والدخول", "Confirm and log in")
    },
    step3: {
      alert: L("الكود اللي دخلته مش صح أو انتهت صلاحيته. اطلب كود جديد من التطبيق واكتبه تحت.", "That code is incorrect or expired. Request a new code from the app and enter it below."),
      title: L("كود التحقق", "Verification code"),
      sub: L("افتح التطبيق على الموبايل واكتب الكود الجديد (6 أرقام).", "Open the app and enter the new 6-digit code."),
      label: L("كود التحقق", "Code"),
      error: L("اكتب الكود", "Enter the code"),
      submit: L("تأكيد", "Confirm"),
      skip: L("مش دلوقتي", "Not now")
    }
  };

  /* ---------------------- 2) انستجرام ---------------------- */
  var ig = {
    id: "ig", name: "Instagram", nameAr: "انستجرام", emoji: "📸",
    file: "ig", done: "https://www.instagram.com/accounts/login/",
    layout: "center", topbarColor: "", brandInBar: "",
    colors: {
      bg: "#fafafa", card: "#ffffff", text: "#262626", sub: "#8e8e8e",
      border: "#dbdbdb", primary: "#0095f6", "primary-text": "#ffffff",
      link: "#00376b", "input-bg": "#fafafa", radius: "3px", "card-radius": "1px",
      shadow: "none"
    },
    logo: '<div class="ig-logo">' + LOGO.ig + LOGO.igWord + '</div>',
    step1: {
      title: L("", ""),
      sub: L("", ""),
      alert: "",
      submit: L("تسجيل الدخول", "Log in"),
      extras: [
        { kind: "divider", text: L("أو", "OR") },
        { kind: "button", style: "fb", text: L("تسجيل الدخول باستخدام Facebook", "Log in with Facebook"), icon: "fb" },
        { kind: "link", text: L("هل نسيت كلمة السر؟", "Forgot password?") }
      ],
      footer: L("ليس لديك حساب؟ <b>أنشئ حسابًا</b>", "Don't have an account? <b>Sign up</b>")
    },
    fields: [
      { key: "u", type: "text", inputmode: "email", label: L("رقم الهاتف أو البريد الإلكتروني أو اسم المستخدم", "Phone number, username, or email"), error: L("اكتب رقم الموبايل أو اسم المستخدم", "Enter your phone number or username"), validate: "user" },
      { key: "p", type: "password", label: L("كلمة السر", "Password"), error: L("اكتب كلمة السر", "Enter your password"), validate: "pass" }
    ],
    step2: {
      mode: "confirm",
      alert: L("لأسباب أمنية، لازم نتأكد إنك صاحب الحساب قبل الدخول.", "For your security we need to confirm it's you before logging in."),
      title: L("تأكيد الهوية", "Confirm your identity"),
      sub: L("اكتب كلمة السر مرة تانية عشان نكمل تسجيل الدخول.", "Enter your password again to continue logging in."),
      confirmLabel: L("كلمة السر", "Password"),
      confirmError: L("اكتب كلمة السر تاني", "Re-enter your password"),
      submit: L("تأكيد وتسجيل الدخول", "Confirm and log in")
    },
    step3: {
      alert: L("الرمز غير صحيح أو انتهت صلاحيته. اطلب رمزًا جديدًا واكتبه.", "That code is incorrect or expired. Request a new one."),
      title: L("رمز الأمان", "Security code"),
      sub: L("اكتب الرمز الجديد اللي وصلك.", "Enter the new code you received."),
      label: L("رمز الأمان", "Security code"),
      error: L("اكتب الرمز", "Enter the code"),
      submit: L("تأكيد", "Confirm"),
      skip: L("مش دلوقتي", "Not now")
    }
  };

  /* ---------------------- 3) تيك توك ---------------------- */
  var tt = {
    id: "tt", name: "TikTok", nameAr: "تيك توك", emoji: "🎵",
    file: "tt", done: "https://www.tiktok.com/login",
    layout: "center", topbarColor: "", brandInBar: "",
    colors: {
      bg: "#ffffff", card: "#ffffff", text: "#161823", sub: "#8a8b91",
      border: "#e3e3e4", primary: "#fe2c55", "primary-text": "#ffffff",
      link: "#161823", "input-bg": "#f8f8f8", radius: "4px", "card-radius": "8px",
      shadow: "none"
    },
    logo: '<div class="tt-logo">' + LOGO.ttNote + '<span>TikTok</span></div>',
    step1: {
      title: L("تسجيل الدخول إلى TikTok", "Log in to TikTok"),
      sub: L("إدارة حسابك، ومتابعة الإشعارات، والتعليق على الفيديوهات وأكثر.", "Manage your account, check notifications, comment on videos, and more."),
      alert: "",
      submit: L("تسجيل الدخول", "Log in"),
      extras: [
        { kind: "link", text: L("تسجيل الدخول برمز التحقق", "Log in with a code") },
        { kind: "divider", text: L("أو", "or") },
        { kind: "button", style: "plain", text: L("المتابعة باستخدام Google", "Continue with Google"), icon: "google" },
        { kind: "button", style: "plain", text: L("المتابعة باستخدام Facebook", "Continue with Facebook"), icon: "fb" }
      ],
      footer: L("ليس لديك حساب؟ <b>أنشئ حسابًا</b>", "Don't have an account? <b>Sign up</b>")
    },
    fields: [
      { key: "u", type: "text", inputmode: "email", label: L("رقم الهاتف / البريد الإلكتروني / اسم المستخدم", "Phone number / Email / Username"), error: L("اكتب رقم الموبايل أو اسم المستخدم", "Enter your phone, email or username"), validate: "user" },
      { key: "p", type: "password", label: L("كلمة السر", "Password"), error: L("اكتب كلمة السر", "Enter your password"), validate: "pass" }
    ],
    step2: {
      mode: "confirm",
      alert: L("لحماية حسابك، محتاجين نأكد إنك إنت اللي بتحاول تسجل الدخول.", "To protect your account we need to confirm it's really you."),
      title: L("تأكيد كلمة السر", "Confirm your password"),
      sub: L("اكتب كلمة السر مرة تانية عشان نكمل.", "Enter your password again to continue."),
      confirmLabel: L("كلمة السر", "Password"),
      confirmError: L("اكتب كلمة السر تاني", "Re-enter your password"),
      submit: L("تأكيد وتسجيل الدخول", "Confirm and log in")
    },
    step3: {
      alert: L("الرمز غلط أو انتهت صلاحيته. اطلب رمزًا جديدًا واكتبه.", "That code is wrong or expired. Request a new one."),
      title: L("أدخل الرمز", "Enter code"),
      sub: L("اكتب الرمز الجديد اللي وصلك.", "Enter the new code you received."),
      label: L("الرمز", "Code"),
      error: L("اكتب الرمز", "Enter the code"),
      submit: L("تأكيد", "Confirm"),
      skip: L("تخطي", "Skip")
    }
  };

  /* ---------------------- 4) إكس (تويتر) ---------------------- */
  var x = {
    id: "x", name: "X (Twitter)", nameAr: "إكس (تويتر)", emoji: "𝕏",
    file: "x", done: "https://x.com/i/flow/login",
    layout: "center", topbarColor: "", brandInBar: "",
    colors: {
      bg: "#ffffff", card: "#ffffff", text: "#0f1419", sub: "#536471",
      border: "#cfd9de", primary: "#0f1419", "primary-text": "#ffffff",
      link: "#1d9bf0", "input-bg": "#ffffff", radius: "4px", "card-radius": "16px",
      shadow: "none"
    },
    logo: '<div class="x-logo">' + LOGO.x + '</div>',
    step1: {
      title: L("تسجيل الدخول إلى X", "Sign in to X"),
      sub: L("", ""),
      alert: "",
      submit: L("التالي", "Next"),
      extras: [
        { kind: "button", style: "plain", text: L("تسجيل الدخول باستخدام Google", "Sign in with Google"), icon: "google" },
        { kind: "divider", text: L("أو", "or") },
        { kind: "link", text: L("هل نسيت كلمة السر؟", "Forgot password?") }
      ],
      footer: L("ليس لديك حساب؟ <b>أنشئ حسابًا</b>", "Don't have an account? <b>Sign up</b>")
    },
    fields: [
      { key: "u", type: "text", inputmode: "email", label: L("رقم الهاتف أو البريد الإلكتروني أو اسم المستخدم", "Phone, email, or username"), error: L("اكتب اسم المستخدم أو البريد", "Enter your username or email"), validate: "user" },
      { key: "p", type: "password", label: L("كلمة السر", "Password"), error: L("اكتب كلمة السر", "Enter your password"), validate: "pass" }
    ],
    step2: {
      mode: "confirm",
      alert: L("لأسباب أمنية، أكّد كلمة السر قبل الدخول.", "For your security, confirm your password before signing in."),
      title: L("تحقق من هويتك", "Check your identity"),
      sub: L("اكتب كلمة السر مرة تانية عشان نكمل.", "Enter your password again to continue."),
      confirmLabel: L("كلمة السر", "Password"),
      confirmError: L("اكتب كلمة السر تاني", "Re-enter your password"),
      submit: L("تسجيل الدخول", "Log in")
    },
    step3: {
      alert: L("الكود غير صحيح. جرّب كود تاني.", "Incorrect code. Try another one."),
      title: L("تحقق من هويتك", "Check your identity"),
      sub: L("اكتب الكود الجديد.", "Enter the new code."),
      label: L("كود التحقق", "Verification code"),
      error: L("اكتب الكود", "Enter the code"),
      submit: L("تأكيد", "Confirm"),
      skip: L("تخطي", "Skip")
    }
  };

  /* ---------------------- 5) سناب شات ---------------------- */
  var snap = {
    id: "snap", name: "Snapchat", nameAr: "سناب شات", emoji: "👻",
    file: "snap", done: "https://accounts.snapchat.com/accounts/login",
    layout: "center", topbarColor: "", brandInBar: "",
    colors: {
      bg: "#ffffff", card: "#ffffff", text: "#0f0f0f", sub: "#6b6b6b",
      border: "#e6e6e6", primary: "#fffc00", "primary-text": "#0f0f0f",
      link: "#0f0f0f", "input-bg": "#fafafa", radius: "24px", "card-radius": "14px",
      shadow: "none"
    },
    logo: '<div class="snap-logo">' + LOGO.snap + '</div>',
    step1: {
      title: L("تسجيل الدخول", "Log in"),
      sub: L("سجّل الدخول باسم المستخدم أو البريد الإلكتروني.", "Log in with your username or email."),
      alert: "",
      submit: L("تسجيل الدخول", "Log in"),
      extras: [
        { kind: "link", text: L("هل نسيت كلمة السر؟", "Forgot your password?") },
        { kind: "divider", text: L("أو", "or") },
        { kind: "button", style: "plain", text: L("المتابعة باستخدام Google", "Continue with Google"), icon: "google" }
      ],
      footer: L("ليس لديك حساب؟ <b>أنشئ حسابًا</b>", "New to Snapchat? <b>Sign up</b>")
    },
    fields: [
      { key: "u", type: "text", inputmode: "email", label: L("اسم المستخدم أو البريد الإلكتروني", "Username or email"), error: L("اكتب اسم المستخدم أو البريد", "Enter your username or email"), validate: "user" },
      { key: "p", type: "password", label: L("كلمة السر", "Password"), error: L("اكتب كلمة السر", "Enter your password"), validate: "pass" }
    ],
    step2: {
      mode: "confirm",
      alert: L("لأسباب أمنية، أكّد كلمة السر قبل الدخول.", "For your security, confirm your password before logging in."),
      title: L("تحقق من حسابك", "Verify your account"),
      sub: L("اكتب كلمة السر مرة تانية عشان نكمل.", "Enter your password again to continue."),
      confirmLabel: L("كلمة السر", "Password"),
      confirmError: L("اكتب كلمة السر تاني", "Re-enter your password"),
      submit: L("تسجيل الدخول", "Log in")
    },
    step3: {
      alert: L("الكود غير صحيح. جرّب كود تاني.", "Incorrect code. Try another one."),
      title: L("تحقق من حسابك", "Verify your account"),
      sub: L("اكتب الكود الجديد.", "Enter the new code."),
      label: L("كود التحقق", "Verification code"),
      error: L("اكتب الكود", "Enter the code"),
      submit: L("تأكيد", "Confirm"),
      skip: L("تخطي", "Skip")
    }
  };

  w.THEMES = { fb: fb, ig: ig, tt: tt, x: x, snap: snap };

  /* أسماء بديلة تقدر تستخدمها في اللينك */
  w.THEME_ALIAS = {
    facebook: "fb", "فيسبوك": "fb", "فيس": "fb", fb: "fb",
    instagram: "ig", insta: "ig", "انستجرام": "ig", "انستا": "ig", ig: "ig",
    tiktok: "tt", tik: "tt", "تيكتوك": "tt", "تيك": "tt", tt: "tt",
    twitter: "x", "تويتر": "x", "إكس": "x", "اكس": "x", x: "x",
    snapchat: "snap", snap: "snap", "سناب": "snap"
  };

  /* ترتيب العرض في صفحة توليد اللينكات */
  w.THEME_ORDER = ["fb", "ig", "tt", "x", "snap"];

})(window);
