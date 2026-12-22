const fs = require('fs'), vm = require('vm');
// v1.9 save-check tests. Plain Node, no browser needed. Run from the repo root:  node tests/checks.js
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let src = scripts[scripts.length - 1].replace(/\ninit\(\);\s*$/, '\n');
// Very small fake DOM: every element is a recursive proxy; form fields read from `vals`.
const vals = {};
function fake(name) {
  const f = function () { return fake(name + '()'); };
  return new Proxy(f, { get(t, k) {
    if (k === 'value') return vals[name] ?? '';
    if (k === Symbol.toPrimitive) return () => '';
    if (k === 'length') return 0;
    if (k === 'forEach' || k === 'map' || k === 'filter') return () => [];
    return fake(name + '.' + String(k));
  }, set(t, k, v) { if (k === 'value') vals[name] = v; return true; }, apply() { return fake(name + '()'); } });
}
const ctx = { console, setTimeout, clearTimeout, Promise, Date, Math, JSON, URL, Blob: function(){}, TextEncoder, TextDecoder,
  localStorage: { getItem() { return null; }, setItem() {} }, navigator: {}, location: { protocol: 'http:' },
  matchMedia: () => ({ matches: false, addEventListener() {} }), requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  indexedDB: fake('idb'), crypto: require('crypto').webcrypto, addEventListener() {} };
ctx.window = ctx; ctx.self = ctx;
ctx.document = new Proxy({}, { get(t, k) {
  if (k === 'getElementById') return id => fake(id);
  if (k === 'querySelectorAll') return () => [];
  if (k === 'querySelector') return () => fake('qs');
  return fake('document.' + String(k)); } });
vm.createContext(ctx);
vm.runInContext(src + `
;globalThis.__t = { readForm, normalizeTrade, computeStats, todayStr, addDays, setDraft: d => { draft = d; } };`, ctx);
const T = ctx.__t;
T.setDraft({ followedPlan: true, auto: new Set(), aiFilled: new Set() });
let pass = 0, fail = 0;
function ok(name, c, x) { if (c) { pass++; console.log('  ✓', name); } else { fail++; console.log('  ✗', name, x === undefined ? '' : JSON.stringify(x)); } }
function form(o) { for (const k of Object.keys(vals)) delete vals[k];
  const base = { 'f-date': T.todayStr(), 'f-direction': 'Long', 'f-outcome': 'Win', 'f-entry': '2385.40', 'f-instrument': 'XAUUSD', 'f-session': 'London' };
  Object.assign(vals, base, Object.fromEntries(Object.entries(o).map(([k, v]) => ['f-' + k, v]))); return T.readForm(); }
const errs = r => r.errors.map(e => e[0]);
let r;
r = form({ outcome: 'Loss', pnl: '50', sl: '2380', tp: '2400' });
ok('Loss typed as 50 is saved as -50', r.errors.length === 0 && r.v.pnl === -50, r);
r = form({ outcome: 'Loss', pnl: '-50', sl: '2380' }); ok('Loss -50 stays -50', r.errors.length === 0 && r.v.pnl === -50, r);
r = form({ outcome: 'Win', pnl: '' }); ok('Win with no P&L is stopped', errs(r).includes('pnl'), r.errors);
r = form({ outcome: 'Loss', pnl: '' }); ok('Loss with no P&L is stopped', errs(r).includes('pnl'), r.errors);
r = form({ outcome: 'Open', pnl: '' }); ok('Open with no P&L is fine', r.errors.length === 0, r.errors);
r = form({ outcome: 'Breakeven', pnl: '' }); ok('Breakeven with no P&L is fine', r.errors.length === 0, r.errors);
r = form({ outcome: 'Win', pnl: '-20' }); ok('Win with minus P&L is stopped', errs(r).includes('pnl'), r.errors);
r = form({ outcome: 'Win', pnl: '0' }); ok('Win of 0 is stopped', errs(r).includes('pnl'), r.errors);
r = form({ outcome: 'Win', pnl: '30', date: T.addDays(T.todayStr(), 30) }); ok('Date a month ahead is stopped', errs(r).includes('date'), r.errors);
r = form({ outcome: 'Win', pnl: '30', date: T.addDays(T.todayStr(), 1) }); ok('Tomorrow allowed (MT5 server time)', !errs(r).includes('date'), r.errors);
r = form({ outcome: 'Win', pnl: '30', sl: '2390' }); ok('Long with SL above entry is stopped', errs(r).includes('sl'), r.errors);
r = form({ outcome: 'Win', pnl: '30', sl: '2385.40' }); ok('Long with SL at entry allowed', !errs(r).includes('sl'), r.errors);
r = form({ outcome: 'Win', pnl: '30', direction: 'Short', sl: '2380' }); ok('Short with SL below entry is stopped', errs(r).includes('sl'), r.errors);
r = form({ outcome: 'Win', pnl: '30', direction: 'Short', sl: '2390', tp: '2370' }); ok('Correct Short passes', r.errors.length === 0, r.errors);
r = form({ outcome: 'Win', pnl: '30', tp: '2380' }); ok('Long with TP below entry is stopped', errs(r).includes('tp'), r.errors);
r = form({ outcome: 'Win', pnl: '30', lot: '0' }); ok('Lot 0 is stopped', errs(r).includes('lot'), r.errors);
const old = T.normalizeTrade({ id: 'a', outcome: 'Loss', pnl: 50, date: '2026-12-01' });
ok('Old Loss saved as +50 reads as -50', old.pnl === -50, old.pnl);
const st = T.computeStats([T.normalizeTrade({ id: 'w', outcome: 'Win', pnl: 100, date: '2026-12-01' }), old]);
ok('Net P&L counts it as a loss (100 - 50 = 50)', st.net === 50, st.net);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
