# QuizForge

![QuizForge: study smarter, remember longer](preview.svg)

**Turn notes, slides and past papers into practice exams. Then drill what you miss until it sticks.**

[Use it online](https://estawarbassem-prog.github.io/practice-quiz-builder/) · [Run it locally](#run-it-locally) · [What's inside](#whats-inside) · [Privacy & limits](#privacy--limitations) · [Architecture](#architecture) · [Contributing](#contributing) · [العربية](#العربية)

No sign-up. No build step. No backend. Your exams stay in your browser, and you choose the AI provider. English and Arabic (right-to-left) throughout, light and dark, phone to desktop. MIT licensed.

## How it works

1. **Build.** Drop in PDF, Word, PowerPoint or text, paste notes, or import a webpage. Already have questions? Import JSON or CSV/XLSX and skip the AI step.
2. **Connect a provider.** Use your own Gemini, OpenAI, Claude or OpenAI-compatible key. Pick question types, difficulty, language and focus.
3. **Practice.** Multiple choice, true/false, fill-in, essays, matching, ordering and sandboxed coding tasks, with timers, strict mode and read-aloud.
4. **Review.** Missed questions come back through spaced smart review (they return after 1, 3 and 7 days until mastered), flashcards and a mistake-based exam. Progress shows accuracy by topic, day streaks, a 12-week activity heatmap and your score trend.

Try it with no key at all: open **Library** and take the built-in demo exam (16 C pointers and linked-list questions).

## Run it locally

```bash
git clone https://github.com/estawarbassem-prog/practice-quiz-builder.git
cd practice-quiz-builder
python3 -m http.server 8000
```

Open <http://localhost:8000>. Any static file host works the same way.

> AI generation uses your provider's API and may spend your credits. QuizForge ships no API key and no credits. Check generated answers against your course material.

## What's inside

- **Question types:** multiple choice, true/false, fill-in-the-blank, essay, matching, ordering, coding.
- **Study tools:** spaced review scheduling, per-question timers, strict exam mode, flashcards, mistake-based exams, chat with your material, cheat sheets, past-exam analysis.
- **Progress that motivates:** day streaks, a 12-week activity heatmap, a score trend chart and a CSV export of your attempt history.
- **Your library:** exams saved on your device with search, JSON and CSV/XLSX import, library backup, share-by-link, printing.
- **Made for everyone:** English and Arabic with RTL layouts, light and dark themes, offline app shell, installable as an app.

## Privacy & limitations

- **Local storage:** exam banks, settings and attempt history are kept in this browser. Export a library backup before clearing browser data or moving devices.
- **AI requests:** generation and other AI features send the relevant material and your key to the provider or proxy you configure. A proxy can see requests sent through it. Use only one you trust.
- **Keys:** a saved key lives in browser storage, not a server-side secret store. Avoid saving it on a shared device. Revoke it with your provider if it is exposed.
- **Webpages:** the optional public reader service receives the URL only when you opt in. If fetching fails, paste the page text instead.
- **Offline:** saved exams and local practice features work after the app shell has been cached. AI features and webpage fetching need a connection. Some document readers load from a CDN on first use.
- **Provider support:** availability, pricing, model IDs and browser/CORS support depend on the provider. Claude may need a configured proxy. No live provider calls are part of the demo.
- **Voice and install:** speech recognition, read-aloud voices and PWA installation depend on browser and device support.

## Architecture

QuizForge is a static site: plain HTML, CSS and JavaScript served as-is. There is no build step, no backend and no runtime dependency.

```text
index.html       App shell: header, navigation, the #app mount point, footer
style.css        Theme (light, dark, RTL-safe) and responsive layouts
i18n.js          English and Arabic strings (STRINGS.en / STRINGS.ar) and t('key')
app.js           The whole app, in one IIFE (see below)
polish.js        Presentation-only tweaks to the import screen
questions.json   Built-in 16-question demo bank
sw.js            Service worker: offline app-shell cache, bump CACHE_VERSION on shell changes
manifest.json    Installable-app metadata
icon.svg         App icon
scripts/check.js Dependency-free lint and consistency check (also run by CI)
docs/            Question-bank format and screenshots
CHANGELOG.md     Release history
```

**Load order.** `index.html` loads `i18n.js`, then `app.js`, then `polish.js`. `i18n.js` exposes `t()` and the language toggle; `app.js` renders every screen into `#app`.

**Where things live in `app.js`.** The file header lists the sections in order. In short:

- **Data and validation:** `validate()` checks a question bank (see [question-bank format](docs/question-bank-format.md)). The bundled demo bank is `questions.json`.
- **Quiz engine:** `startQuiz()`, `renderQuestion()` and `showResults()` run an exam: timers, strict mode, shuffle, retry-wrong-only, text-to-speech.
- **Question types:** multiple choice, true/false, fill-in, essay, matching, ordering and coding each have their own render and grade code.
- **Review and progress:** `recordAttempt()` stores attempts; spaced review (1, 3 and 7 days), flashcards, mistake exams and `renderStats()` (streaks, heatmap, trend, CSV export) build on it.
- **Library:** `loadLibrary()`, `saveLibrary()` and `renderLibrary()` handle saved exams, import, backup and share-by-link.
- **AI features:** `callProvider()` talks to the provider the user picked with their own key (generation, translation, summaries, chat). It is the only code that makes network calls with user content.
- **UI strings:** never hard-code text. Add the key to both languages in `i18n.js`.

**Where data lives.** Everything stays in the browser's `localStorage`: `qf-library` (exams), `qf-stats` (attempt history), `qf-review` (spaced review state), `qf-byok` (provider settings and key), `qf-chat`, `qf-wizard` and `qf-lang`.

New here? Read [CONTRIBUTING.md](CONTRIBUTING.md) ([بالعربية](CONTRIBUTING.md#المساهمة-في-quizforge)) for setup, how to run it locally, code style and how to send a pull request.

### Hosting

QuizForge is plain static files. The live copy is served by GitHub Pages from the `main` branch root. Fork it and enable Pages in your own repository settings, or use any static host.

## Contributing

Contributions are welcome in English and Arabic. Read [CONTRIBUTING.md](CONTRIBUTING.md), pick a [good first issue](https://github.com/estawarbassem-prog/practice-quiz-builder/labels/good%20first%20issue), and open a pull request. CI checks every pull request. Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Keep changes dependency-light and accessible. Add English and Arabic strings together, preserve translation placeholders, and check right-to-left layouts.

See the [changelog](CHANGELOG.md) for project history and [LICENSE](LICENSE) for the MIT license.

---

<div dir="rtl" lang="ar">

## العربية

### ذاكر بذكاء، وتذكّر لفترة أطول.

**QuizForge** يحوّل ملاحظاتك وشرائح المحاضرات والامتحانات السابقة إلى امتحانات تدريبية، ثم يعيد عليك الأسئلة التي أخطأت فيها حتى تثبت. الواجهة بالعربية والإنجليزية، مع وضع داكن وتصميم يناسب الموبايل.

**للتجربة بدون مفتاح API:** افتح **المكتبة** واختر الامتحان التجريبي. لإنشاء امتحان من مادتك، أضف الملفات أو النص، ثم اختر مزود الذكاء الاصطناعي ومفتاحك. استيراد بنوك الأسئلة وجداول البيانات لا يحتاج إلى مفتاح.

**خصوصيتك:** تُحفظ الامتحانات والإعدادات في متصفحك على جهازك. عند استخدام ميزات الذكاء الاصطناعي، تُرسل المادة والمفتاح إلى المزود أو الوكيل الذي تختاره. قد يستهلك التوليد رصيدًا مدفوعًا عند المزود، والمفتاح مسؤوليتك. راجع الإجابات الناتجة مع مادتك، وصدّر نسخة احتياطية قبل مسح بيانات المتصفح.

للتشغيل محليًا: `python3 -m http.server 8000` داخل مجلد المشروع، ثم افتح `http://localhost:8000`.


**للمساهمة:** اقرأ [CONTRIBUTING.md](CONTRIBUTING.md#المساهمة-في-quizforge) (بالعربية والإنجليزية)، واختر مهمة من [good first issue](https://github.com/estawarbassem-prog/practice-quiz-builder/labels/good%20first%20issue)، وأرسل Pull Request.

</div>
