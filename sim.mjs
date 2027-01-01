// Balance check: plays thousands of courses with three kinds of player. Run: node sim.mjs
import { readFileSync } from 'node:fs';
const src = ['engine', 'cast'].map(f => readFileSync(new URL(`src/${f}.js`, import.meta.url), 'utf8')).join('\n');
const { Engine: E, CAST, MENU } = new Function(src + ';return {Engine,CAST,MENU}')();
const val = (b, i, w, block, ex) => { const c = b[i], me = E.copy(b), th = E.copy(b);
  const was = E.score(b, 1, w.sore).pts, tw = E.score(b, 2).pts;
  E.play(me, { kind: 'say', i }, ex); let d = 0; if (c.o === 0) { E.claim(th, i, 2); d = E.score(th, 2).pts - tw; }
  let pot = 0; for (const l of E.LINES) if (l.cells.includes(i) && l.cells.every(j => b[j].o !== 2)) pot += .25 + .6 * l.cells.filter(j => b[j].o === 1).length;
  return E.score(me, 1, w.sore).pts - was + block * (d + pot); };
const players = {
  random: (b, w, ex, s) => { const o = b.map((c, i) => i).filter(i => b[i].o === 0 || b[i].o === 3); return { kind: 'say', i: E.pick(o, Math.random) }; },
  casual: (b, w, ex) => best(b, w, ex, 0, 2),
  careful: (b, w, ex, s) => {
    if (ex === 1 && w.habit !== 'flip') return { kind: 'pin', i: [5, 6, 9, 10][Math.floor(Math.random() * 4)] };
    const pin = b.findIndex(c => c.o === 3);
    if (pin >= 0 && ex === 7) return { kind: 'say', i: pin };
    return best(b, w, ex, 1, .2, pin); }
};
function best(b, w, ex, block, fog, skip = -1) { let t = -1e9, k = -1; b.forEach((c, i) => { if (c.o === 1 || c.o === 2 || i === skip) return; const heed = block && w.habit === 'flip' && ex < 5 && E.near(i).some(j => b[j].o === 1) ? 4 : 0; const v = val(b, i, w, block, ex) + heed + Math.random() * fog; if (v > t) { t = v; k = i; } }); return { kind: 'say', i: k < 0 ? skip : k }; }
const N = 2000, out = {};
for (const [pn, pf] of Object.entries(players)) for (const [id, w] of Object.entries(CAST)) {
  let win = 0, tie = 0, a = 0, z = 0, ln = 0, par = 0;
  for (let n = 0; n < N; n++) { const b = E.newBoard();
    for (let ex = 1; ex <= 7; ex++) { const m = pf(b, w, ex); if (!E.legal(b, m, true)) throw Error('illegal ' + JSON.stringify(m)); E.play(b, m, ex); E.answer(b, w, m.i, ex); }
    const y = E.score(b, 1, w.sore), c = E.score(b, 2); a += y.pts; z += c.pts; ln += y.lines.length; par += y.parallel; if (y.pts > c.pts) win++; else if (y.pts === c.pts) tie++; }
  (out[id] ??= {})[pn] = `${Math.round(win / N * 100)}% (${(a / N).toFixed(0)}-${(z / N).toFixed(0)}) par ${Math.round(par / N * 100)}%`; }
console.table(out);
