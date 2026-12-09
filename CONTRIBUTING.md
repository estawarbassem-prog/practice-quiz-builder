# Contributing to QuizForge

[العربية](#المساهمة-في-quizforge) · English below

Thanks for helping. You do not need to ask permission or message the maintainer first. Pick an issue (the [good first issues](https://github.com/estawarbassem-prog/practice-quiz-builder/labels/good%20first%20issue) are a fair start), or open one, then send a pull request.

## Set up

You need Git, a browser, and Node.js 18 or newer. Python 3 is optional (it serves the files). There is nothing to install: no `npm install`, no build.

```bash
git clone https://github.com/<your-username>/practice-quiz-builder.git
cd practice-quiz-builder
git checkout -b my-change
```

Fork the repository on GitHub first, and clone your fork.

## Run it locally

```bash
python3 -m http.server 8000
# or: npm start
```

Open <http://localhost:8000>. Any static file server works. Opening `index.html` straight from disk is not enough: the service worker and `questions.json` need http.

The demo exam in **Library** works without an AI key, so you can test most screens without spending anything. Never commit an API key.

## Check your change

```bash
node scripts/check.js
```

This checks JavaScript syntax, JSON files, the demo question bank, that every English string has an Arabic one with the same `{placeholders}`, and that files linked from `index.html` exist. CI runs the same command on every push and pull request, so a green check there means it passes for you too.

Then try it by hand:

- In English and in Arabic (the Arabic layout is right-to-left).
- In light and dark themes.
- At phone width (use your browser's device mode).
- The screens you touched: upload or paste, the demo exam, Library, Progress.

## Code style

- Plain HTML, CSS and JavaScript. Please do not add a framework, a bundler or a runtime dependency. If you think one is needed, open an issue first.
- JavaScript is ES5-style inside one IIFE: `var`, `function`, 2-space indent, single quotes, semicolons. Match the code around your change.
- Every user-visible string goes in `i18n.js`, in **both** `en` and `ar`, and is used through `t('key')`. Keep `{placeholders}` identical in both languages.
- CSS must work in RTL. Prefer logical properties (`margin-inline-start`) over `left` and `right`.
- Keep controls usable by keyboard and screen reader (real buttons, labels, `aria-*` where needed).
- If you change a file in the `SHELL` list in `sw.js`, bump `CACHE_VERSION` so installed copies update.
- Questions in `questions.json` need a topic, a checked answer and an explanation that teaches. The format is in [docs/question-bank-format.md](docs/question-bank-format.md).

Where things live is described in the [Architecture section of the README](README.md#architecture).

## Propose a change

1. Open an issue (or comment on an existing one) saying what you want to do. For a small fix you can skip this.
2. Fork, branch from `main`, and keep the change focused. One idea per pull request.
3. Run `node scripts/check.js` and test by hand as above.
4. Push and open a pull request. Fill in the template. For UI changes, add before and after screenshots.
5. A maintainer reviews. Reply to comments by pushing more commits to the same branch. Small, clear pull requests get merged faster.

Write code and comments yourself and be ready to explain them. If you used an AI tool, say so in the pull request and check the result by hand.

By contributing you agree your work is released under the [MIT license](LICENSE). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

---

<div dir="rtl" lang="ar">

# المساهمة في QuizForge

شكرًا لمساعدتك. لا تحتاج إلى إذن ولا إلى مراسلة صاحب المشروع أولًا. اختر مشكلة من [المهام المناسبة للمبتدئين](https://github.com/estawarbassem-prog/practice-quiz-builder/labels/good%20first%20issue)، أو افتح مشكلة جديدة، ثم أرسل Pull Request.

## الإعداد

تحتاج إلى Git ومتصفح وNode.js الإصدار 18 أو أحدث. Python 3 اختياري (لتشغيل خادم الملفات). لا يوجد شيء لتثبيته: لا `npm install` ولا خطوة بناء.

```bash
git clone https://github.com/<اسم-المستخدم>/practice-quiz-builder.git
cd practice-quiz-builder
git checkout -b my-change
```

اعمل Fork للمستودع على GitHub أولًا، ثم انسخ نسختك.

## التشغيل محليًا

```bash
python3 -m http.server 8000
# أو: npm start
```

افتح <http://localhost:8000>. أي خادم ملفات ثابتة يصلح. فتح `index.html` مباشرة من القرص لا يكفي لأن الـ service worker وملف `questions.json` يحتاجان إلى http.

الامتحان التجريبي في **المكتبة** يعمل بدون مفتاح ذكاء اصطناعي، فيمكنك اختبار معظم الشاشات دون أي تكلفة. لا ترفع مفتاح API أبدًا.

## افحص تعديلك

```bash
node scripts/check.js
```

يفحص الأمر صحة JavaScript وملفات JSON وبنك الأسئلة التجريبي، ويتأكد أن لكل نص إنجليزي نصًا عربيًا بنفس `{المتغيرات}`، وأن الملفات المرتبطة من `index.html` موجودة. يشغّل CI الأمر نفسه عند كل push وكل Pull Request، فالعلامة الخضراء هناك تعني أنه ينجح عندك أيضًا.

بعد ذلك جرّب يدويًا:

- بالإنجليزية وبالعربية (التخطيط العربي من اليمين لليسار).
- في الوضعين الفاتح والداكن.
- بعرض الموبايل (وضع الجهاز في المتصفح).
- الشاشات التي عدّلتها: الرفع أو اللصق، الامتحان التجريبي، المكتبة، التقدّم.

## أسلوب الكود

- HTML وCSS وJavaScript عادية. من فضلك لا تضف إطار عمل أو أداة تجميع أو مكتبة وقت تشغيل. إن رأيت أنها ضرورية فافتح مشكلة أولًا.
- الـ JavaScript بأسلوب ES5 داخل IIFE واحدة: `var` و`function` ومسافتان للإزاحة وعلامات اقتباس مفردة وفواصل منقوطة. اتبع الكود المحيط بتعديلك.
- كل نص يراه المستخدم يوضع في `i18n.js` في **كل من** `en` و`ar`، ويُستخدم عبر `t('key')`. اجعل `{المتغيرات}` متطابقة في اللغتين.
- يجب أن يعمل الـ CSS مع RTL. فضّل الخصائص المنطقية (`margin-inline-start`) على `left` و`right`.
- حافظ على إمكانية الاستخدام بلوحة المفاتيح وقارئ الشاشة (أزرار حقيقية وتسميات و`aria-*` عند الحاجة).
- إذا غيّرت ملفًا من قائمة `SHELL` في `sw.js` فارفع `CACHE_VERSION` ليتحدّث التطبيق المثبّت.
- أسئلة `questions.json` تحتاج موضوعًا وإجابة مراجعة وشرحًا يعلّم. الصيغة في [docs/question-bank-format.md](docs/question-bank-format.md).

مكان كل جزء موضّح في [قسم البنية في README](README.md#architecture).

## اقتراح تغيير

1. افتح مشكلة (أو علّق على مشكلة موجودة) تقول فيها ما تريد فعله. للإصلاح الصغير يمكنك تخطي هذه الخطوة.
2. اعمل Fork وفرعًا من `main`، وابقَ مركّزًا: فكرة واحدة لكل Pull Request.
3. شغّل `node scripts/check.js` وجرّب يدويًا كما سبق.
4. ارفع التعديل وافتح Pull Request واملأ القالب. لتغييرات الواجهة أضف لقطات قبل وبعد.
5. يراجع المشرف تعديلك. ردّ على التعليقات بإضافة commits إلى الفرع نفسه. الطلبات الصغيرة الواضحة تُدمج أسرع.

اكتب الكود والتعليقات بنفسك وكن مستعدًا لشرحها. إذا استخدمت أداة ذكاء اصطناعي فاذكر ذلك في الـ Pull Request وراجع الناتج يدويًا.

بالمساهمة توافق على إصدار عملك برخصة [MIT](LICENSE). التزم بـ[مدونة السلوك](CODE_OF_CONDUCT.md).

</div>
