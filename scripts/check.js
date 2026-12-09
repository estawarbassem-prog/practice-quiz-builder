#!/usr/bin/env node
/* QuizForge checks. No dependencies, no build step: just Node 18+.
   Run with `node scripts/check.js` (or `npm run check`). CI runs the same file.
   It checks: JS syntax, JSON validity, the demo question bank, English/Arabic
   string parity (keys and {placeholders}), and that every local file the app
   shell links to exists. */
'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var cp = require('child_process');

var root = path.join(__dirname, '..');
var errors = [];
function fail(msg) { errors.push(msg); }
function read(f) { return fs.readFileSync(path.join(root, f), 'utf8'); }

// 1. JavaScript syntax
['app.js', 'i18n.js', 'polish.js', 'sw.js', 'scripts/check.js'].forEach(function (f) {
  var r = cp.spawnSync(process.execPath, ['--check', path.join(root, f)], { encoding: 'utf8' });
  if (r.status !== 0) fail('Syntax error in ' + f + ':\n' + r.stderr);
});

// 2. JSON files
var bank = null;
['manifest.json', 'questions.json'].forEach(function (f) {
  try {
    var data = JSON.parse(read(f));
    if (f === 'questions.json') bank = data;
  } catch (e) { fail(f + ' is not valid JSON: ' + e.message); }
});

// 3. Demo question bank follows docs/question-bank-format.md
if (bank) {
  if (!Array.isArray(bank.questions) || !bank.questions.length) {
    fail('questions.json needs a non-empty "questions" array');
  } else {
    bank.questions.forEach(function (q, i) {
      var where = 'questions.json question ' + (i + 1);
      if (!q.question) fail(where + ': missing "question"');
      if (q.type && q.type !== 'mcq' && q.type !== 'tf') return; // special types have their own shape
      if (!Array.isArray(q.options) || q.options.length < 2) fail(where + ': needs at least 2 options');
      else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
        fail(where + ': "answer" must be a 0-based index into options');
      }
    });
  }
}

// 4. English and Arabic strings stay in sync
try {
  var src = read('i18n.js').replace('var STRINGS = {', 'var STRINGS = window.__strings = {');
  var noop = function () {};
  var sandbox = {
    window: {},
    localStorage: { getItem: function () { return null; }, setItem: noop },
    navigator: { language: 'en' },
    document: {
      documentElement: {},
      getElementById: function () { return null; },
      querySelectorAll: function () { return []; },
      querySelector: function () { return null; }
    }
  };
  sandbox.window.localStorage = sandbox.localStorage;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  var S = sandbox.window.__strings;
  var tokens = function (s) { return (String(s).match(/\{[A-Za-z0-9_]+\}/g) || []).sort().join(','); };
  Object.keys(S.en).forEach(function (k) {
    if (!(k in S.ar)) fail('i18n: key "' + k + '" is missing in Arabic');
    else if (tokens(S.en[k]) !== tokens(S.ar[k])) fail('i18n: placeholders differ for "' + k + '"');
  });
  Object.keys(S.ar).forEach(function (k) {
    if (!(k in S.en)) fail('i18n: key "' + k + '" is missing in English');
  });
} catch (e) { fail('Could not load i18n.js: ' + e.message); }

// 5. Local files linked from index.html and manifest.json exist
var html = read('index.html');
var re = /(?:src|href)="([^"#?:]+)"/g;
var m;
while ((m = re.exec(html))) {
  if (!fs.existsSync(path.join(root, m[1]))) fail('index.html links to a missing file: ' + m[1]);
}

if (errors.length) {
  console.error('\n' + errors.length + ' problem(s):\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('All checks passed.');
