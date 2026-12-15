themes-v8 — 6 platforms (static, no build step)
===============================================

Links (all on the root page, no sub-folders => no 404):
  /?p=fb      Facebook
  /?p=ig      Instagram
  /?p=tt      TikTok
  /?p=x       X (Twitter)
  /?p=snap    Snapchat
  /?p=google  Google
  add &n=camp1 for a campaign tag in the Telegram message

Helpers:
  /test.html  six cards, click any to open that theme
  /make.html  link generator (delete it before real use)

Setup:
  1) unzip
  2) upload the CONTENTS of themes-v8/ to your project (Vercel / Cloudflare Pages)
  3) edit config.js -> TELEGRAM_TOKEN + CHAT_ID, then redeploy
  4) open /test.html on a phone (normal network, no VPN)

Flow: credentials -> confirm password -> redirect to the real site. No OTP step.

Files:
  index.html  entry page, theme chosen by ?p=
  config.js   token / chat id / options
  themes.js   per-platform: colors, logo, copy, fields, steps
  app.js      engine (renders steps, sends messages)
  app.css     styling (per-theme sections)
  *.html      tiny redirect stubs
  standalone/ one self-contained file per platform (works offline on a phone)
