# Gaza Offline | غزة أوفلاين

A lightweight, bilingual, offline-first web app for everyday learning and resource planning in communities with intermittent connectivity, including Gaza.

**Status:** Initial working release (v1.0.0). This is an independent community project, not an official humanitarian service. No adoption, contributor or download metrics are claimed.

## Features

- Arabic (RTL) and English (LTR), with saved language preference.
- Three original short lessons and an interactive quiz.
- Water inventory calculator: available litres ÷ (people × user-entered daily use).
- Energy calculator: watts × hours × number of devices = watt-hours. Optional theoretical battery runtime.
- Local notes: create, edit, delete, export a JSON backup and merge a backup.
- Progressive Web App (PWA): after a successful first visit and caching, the app shell and tools work offline in a supported browser. No external fonts, CDNs, libraries or APIs at runtime.
- Mobile-friendly and keyboard-accessible interface.

## Run locally

Install Python 3, open a terminal in this directory, and run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Wait for “Ready to work offline” before switching offline. Directly opening index.html can run the tools, but service-worker caching and installation require HTTPS or localhost. Some browsers restrict local storage on file URLs.

## Publish on GitHub Pages

1. Create a GitHub account if needed. Create a public repository named `gaza-offline`, preferably empty.
2. Extract the ZIP. Upload the **contents** of this folder (including `.nojekyll`, `assets/`, and `tests/`) into the repository root. Do not upload the ZIP itself as the project.
3. Commit the files. In the repository's **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`, then Save.
4. When the deployment completes, open `https://YOUR-USERNAME.github.io/gaza-offline/`. Replace YOUR-USERNAME with your actual GitHub username. This is an example URL, not a live deployment.
5. Visit online once, wait for the offline-ready status, then disconnect and refresh. Install using the browser's install option if supported.

Alternative Git commands from this directory (requires Git and your own GitHub authentication):

```sh
git init
git add .
git commit -m "Initial Gaza Offline release"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/gaza-offline.git
git push -u origin main
```

## Privacy and limitations

No account, analytics, or backend is used by the application. Notes and language preference are stored in browser localStorage. Notes are **not encrypted**; they do not sync across devices. Clearing browser/site data or browser storage eviction may remove them. Export backups regularly and keep them somewhere safe. The hosting provider may log ordinary HTTP access; the app does not transmit notes.

Water calculations are inventory arithmetic, not guidance on safe water intake, hygiene, or water treatment. Default values are illustrative and editable. The energy tool does not account for conversion losses, battery capacity restrictions or electrical safety. No emergency information or live updates are provided.

First-time access needs connectivity. Browser support, storage permissions and caching policies can affect offline functionality. Changing the host creates a different local-storage origin. Install behavior varies by browser.

## Files

- `index.html` — structure and default Arabic labels
- `style.css` — responsive layout
- `app.js` — translations, calculators, lessons, quiz, local notes and backup handling
- `sw.js` — offline app-shell cache
- `manifest.webmanifest` and `assets/` — install metadata and app icons
- `tests/smoke.cjs` — browser smoke test
- `tests/unit.cjs` — dependency-free logic and mocked service-worker tests
- `LICENSE` — MIT license

## Testing

Run syntax checks: `node --check app.js && node --check sw.js`. Run dependency-free logic tests with `node tests/unit.cjs`. These tests use simulated DOM and cache APIs; real browser offline behavior must also be checked using the smoke test.

For browser testing, install Playwright locally (`npm install --no-save playwright`, then `npx playwright install chromium`) and start the local Python server above. In a separate terminal run `node tests/smoke.cjs`. Set `BASE_URL` or `CHROMIUM_PATH` if needed. Tests verify calculations, language change, quiz, notes, import/export, mobile layout sizing and offline refresh.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Genuine contributions and feedback are welcome. Do not fabricate usage statistics or contributions, or include personal information in GitHub issues.

## License

MIT. See [LICENSE](LICENSE).

---

## دليل عربي

غزة أوفلاين مشروع مجتمعي مستقل ومفتوح المصدر يهدف إلى توفير أدوات بسيطة للتعلّم وحساب الموارد وتدوين الملاحظات في ظروف الاتصال المتقطع.

### التشغيل والنشر

- شغّل `python3 -m http.server 8000` من داخل مجلد المشروع ثم افتح `http://localhost:8000`.
- للنشر: أنشئ حسابًا ومستودعًا عامًا باسم `gaza-offline` على GitHub، وفك ضغط الملف وارفع محتويات المجلد.
- من Settings ثم Pages اختر Deploy from a branch ثم main و/(root)، واحفظ. انتظر اكتمال النشر.
- افتح رابط GitHub Pages الذي يظهر لك مرة واحدة أثناء اتصالك بالإنترنت وانتظر رسالة «جاهز للعمل دون إنترنت». بعد ذلك جرّب وضع الطيران وإعادة التحميل. ليس مطلوبًا إنشاء حساب داخل التطبيق.
- لتثبيت التطبيق، استخدم خيار التثبيت في متصفح يدعم تطبيقات الويب التقدمية.

### الخصوصية والحدود

الملاحظات محفوظة في متصفحك دون تشفير أو مزامنة. صدّر نسخة احتياطية دوريًا. لا يوفر التطبيق إرشادات للشرب الآمن أو سلامة الكهرباء، بل عمليات حسابية مبنية على مدخلاتك. المشروع في نسخته الأولى ولا يدّعي وجود مستخدمين أو مساهمات أو تنزيلات. لم يُنشر على GitHub بعد ضمن هذه الحزمة.
