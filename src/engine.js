// Rules of the squabble. Pure logic, no page. Everything here works on plain JSON.
const Engine = (() => {
  const EXCHANGES = 7;
  // A square: o = owner (0 empty, 1 you, 2 clungon, 3 your pin), f = fruit, v = points, t = exchange pinned on
  const LINES = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
    for (const [d, dr, dc] of [['row', 0, 1], ['col', 1, 0], ['down', 1, 1], ['up', -1, 1]]) {
      const er = r + 2 * dr, ec = c + 2 * dc;
      if (er < 0 || er > 3 || ec > 3) continue;
      const track = d === 'row' ? r : d === 'col' ? c : d === 'down' ? r - c : r + c;
      LINES.push({ d, track, cells: [0, 1, 2].map(k => (r + k * dr) * 4 + c + k * dc) });
    }
  // The outer ring, clockwise from the top left. The Wheelwright turns it.
  const RING = [0, 1, 2, 3, 7, 11, 15, 14, 13, 12, 8, 4];

  const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
  const near = i => [i % 4 ? i - 1 : -1, i % 4 < 3 ? i + 1 : -1, i - 4, i + 4].filter(j => j >= 0 && j < 16);

  function newBoard(rnd = Math.random) {
    const b = Array.from({ length: 16 }, () => ({ o: 0, f: 0, v: 0, t: 0 }));
    const a = Math.floor(rnd() * 4), z = (a + 1 + Math.floor(rnd() * 3)) % 4;
    b[12 + a].f = b[12 + z].f = 1;      // low-hanging fruit: two, always in the bottom row
    return b;
  }

  function score(b, who, sore) {
    let pts = 0;
    b.forEach((c, i) => { if (c.o === who) pts += c.v + (who === 1 && i % 4 === sore ? 1 : 0); });
    const lines = LINES.filter(l => l.cells.every(i => b[i].o === who));
    const parallel = lines.some((l, n) => lines.some((m, k) => k > n && m.d === l.d && m.track !== l.track));
    return { pts: pts + 3 * lines.length + (parallel ? 4 : 0), lines, parallel };
  }

  const copy = b => b.map(c => ({ ...c }));
  function claim(b, i, who, extra = 0) {
    const c = b[i];
    c.v = 1 + (c.f ? 2 : 0) + extra; c.f = 0; c.o = who; c.t = 0;
  }
  const pinBonus = (c, exchange) => exchange - c.t;

  // move: { kind: 'say' | 'pin' | 'box', i }
  function legal(b, m, boxUsed) {
    const c = b[m.i]; if (!c) return false;
    if (m.kind === 'say') return c.o === 0 || c.o === 3;
    if (m.kind === 'pin') return c.o === 0 && !b.some(x => x.o === 3);
    if (m.kind === 'box') return c.o === 2 && !boxUsed;
    return false;
  }
  function play(b, m, exchange) {
    const c = b[m.i];
    if (m.kind === 'pin') { c.o = 3; c.t = exchange; }
    else if (m.kind === 'box') c.o = 1;
    else claim(b, m.i, 1, c.o === 3 ? pinBonus(c, exchange) : 0);
  }

  function clungonPick(b, who, last, rnd = Math.random) {
    const now = score(b, 2).pts, you = score(b, 1, who.sore).pts;
    let best = -1, top = -1e9;
    b.forEach((c, i) => {
      if (c.o) return;
      const mine = copy(b), theirs = copy(b);
      claim(mine, i, 2); claim(theirs, i, 1);
      let v = score(mine, 2).pts - now + who.block * (score(theirs, 1, who.sore).pts - you);
      for (const l of LINES) if (l.cells.includes(i) && l.cells.every(j => b[j].o === 0 || b[j].o === 2)) v += .25;
      if (who.habit === 'fruit' && c.f) v += 5;
      if (who.habit === 'cling') v += 1.5 * near(i).filter(j => b[j].o === 1).length;
      if (who.habit === 'mirror' && i === 15 - last) v += 2;
      v += rnd() * who.fog;
      if (v > top) { top = v; best = i; }
    });
    return best;
  }

  // The clungon's whole answer. Returns what happened, for the page to narrate.
  function answer(b, who, last, exchange, rnd = Math.random) {
    const did = [];
    const turns = who.habit === 'double' && exchange === 4 ? 2 : 1;
    for (let n = 0; n < turns; n++) {
      const i = clungonPick(b, who, last, rnd);
      if (i >= 0) { claim(b, i, 2); did.push({ kind: 'say', i }); }
    }
    if (who.habit === 'flip' && exchange === 4) {
      const lonely = b.map((c, i) => i).filter(i => b[i].o === 1 && !near(i).some(j => b[j].o === 1));
      lonely.sort((x, y) => b[y].v - b[x].v);
      if (lonely.length) { b[lonely[0]].o = 2; did.push({ kind: 'flip', i: lonely[0] }); }
      else did.push({ kind: 'noflip' });
    }
    if (who.habit === 'wheel' && (exchange === 3 || exchange === 5)) {
      const was = RING.map(i => b[i]);
      RING.forEach((i, k) => { b[i] = was[(k + 11) % 12]; });
      did.push({ kind: 'wheel' });
    }
    return did;
  }

  // Shuffle the insides of words. Same text and level always garble the same way, so nothing flickers.
  function garble(text, level = 1) {
    let h = 7; for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296);
    return text.replace(/[A-Za-z]{4,}/g, w => {
      if (rnd() > level) return w;
      const mid = [...w.slice(1, -1)];
      for (let i = mid.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [mid[i], mid[j]] = [mid[j], mid[i]]; }
      const out = mid.join('');
      return w[0] + (out === w.slice(1, -1) ? [...mid].reverse().join('') : out) + w.at(-1);
    });
  }

  return { EXCHANGES, LINES, RING, pick, near, newBoard, score, copy, claim, pinBonus, legal, play, clungonPick, answer, garble };
})();
