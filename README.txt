themes-v6 — دليل سريع
======================

١) عدّل config.js
   - TELEGRAM_TOKEN = توكن البوت من @BotFather
   - CHAT_ID = آي دي حسابك من @userinfobot
   (لو سبتهم زي ما هما، الصفحة هتشتغل بس مش هتوصلك رسائل)

٢) ارفع على Cloudflare Pages
   Workers & Pages → Create → Pages → Upload assets
   اسحب محتويات مجلد themes-v6 نفسه (مش المجلد) → Deploy

   ملاحظة: النسخة دي مبتحتاجش أي Environment variables خالص.
   لو غيّرت config.js بعد الرفع، ارفع تاني (deploy جديد).

٣) اللينكات
   https://اسم-موقعك.pages.dev/?p=fb
   https://اسم-موقعك.pages.dev/?p=ig
   https://اسم-موقعك.pages.dev/?p=tt
   https://اسم-موقعك.pages.dev/?p=x
   https://اسم-موقعك.pages.dev/?p=snap

   واسم الحملة: ?p=ig&n=camp1

٤) مولّد اللينكات (لك إنت)
   https://اسم-موقعك.pages.dev/make.html
   صفحة اختبار كل اللينكات:
   https://اسم-موقعك.pages.dev/test.html

٥) الفلو
   بيانات الدخول ← تأكيد كلمة السر ← تحويل للموقع الحقيقي (مفيش OTP)

٦) اختياري
   - لو حابب تخفي إشعار "فتح الصفحة": NOTIFY_VIEW: false
   - لو مش عايز IP/دولة: IP_LOOKUP: false
