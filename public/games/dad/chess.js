// ♟ Шатрын дүрэм (FIDE). Сервер, хөтөч, бот гурав энэ нэг файлыг ашиглана.
// Нүд: 0 = a8 ... 63 = h1. Дүрс: 1 хүү, 2 морь, 3 тэмээ, 4 тэрэг, 5 бэрс, 6 ноён. Цагаан нэмэх, хар хасах тэмдэгтэй.
export const size = 8;
export const name = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));
const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const DI = [[-1, -1], [-1, 1], [1, -1], [1, 1]], OR = [[-1, 0], [1, 0], [0, -1], [0, 1]], ALL = [...DI, ...OR];
// нүд бүрээс хүрэх нүднүүдийг урьдчилж бодно
const steps = ds => Array.from({ length: 64 }, (_, i) => ds.map(([r, c]) => [(i >> 3) + r, (i & 7) + c]).filter(([r, c]) => r >= 0 && r < 8 && c >= 0 && c < 8).map(([r, c]) => r * 8 + c));
const rays = ds => Array.from({ length: 64 }, (_, i) => ds.map(([dr, dc]) => { const a = []; for (let r = (i >> 3) + dr, c = (i & 7) + dc; r >= 0 && r < 8 && c >= 0 && c < 8; r += dr, c += dc) a.push(r * 8 + c); return a; }));
const N = steps(KN), K = steps(ALL), RB = rays(DI), RR = rays(OR), RQ = rays(ALL);
// pawnFrom[t][i]: t талын хүү i нүдийг цохиж чадах нүднүүд
const PF = { 1: steps([[1, -1], [1, 1]]), '-1': steps([[-1, -1], [-1, 1]]) };
const PT = { 1: PF[-1], '-1': PF[1] };

// t: нүүх тал, c: сэлгэх эрх (1 KQ-ийн K, 2 Q, 4 k, 8 q), e: en passant нүд, h: 50 нүүдлийн тоолуур
export function start() {
  const back = [4, 2, 3, 5, 6, 3, 2, 4], b = new Array(64).fill(0);
  back.forEach((p, i) => { b[i] = -p; b[8 + i] = -1; b[48 + i] = 1; b[56 + i] = p; });
  return { b, t: 1, c: 15, e: -1, h: 0 };
}
export function fromFen(f) {
  const [p, t, c, e, h] = f.split(' '), b = [];
  for (const ch of p.replace(/\//g, '')) if (+ch) for (let i = 0; i < +ch; i++) b.push(0); else { const v = ' pnbrqk'.indexOf(ch.toLowerCase()); b.push(ch === ch.toLowerCase() ? -v : v); }
  return { b, t: t === 'w' ? 1 : -1, c: [...'KQkq'].reduce((a, x, i) => a + (c.includes(x) ? 1 << i : 0), 0), e: e === '-' ? -1 : (8 - e[1]) * 8 + 'abcdefgh'.indexOf(e[0]), h: +h || 0 };
}
export function attacked(b, i, by) {
  for (const j of PF[by][i]) if (b[j] === by) return true;
  for (const j of N[i]) if (b[j] === 2 * by) return true;
  for (const j of K[i]) if (b[j] === 6 * by) return true;
  for (const r of RB[i]) for (const j of r) if (b[j]) { if (b[j] === 3 * by || b[j] === 5 * by) return true; break; }
  for (const r of RR[i]) for (const j of r) if (b[j]) { if (b[j] === 4 * by || b[j] === 5 * by) return true; break; }
  return false;
}
export const inCheck = s => attacked(s.b, s.b.indexOf(6 * s.t), -s.t);
const right = i => i === 63 ? 1 : i === 56 ? 2 : i === 60 ? 3 : i === 7 ? 4 : i === 0 ? 8 : i === 4 ? 12 : 0;
export function play(s, m) {
  const b = s.b.slice(), p = b[m.from], a = Math.abs(p), t = s.t, cap = b[m.to];
  b[m.from] = 0; b[m.to] = m.pr ? m.pr * t : p;
  if (a === 1 && m.to === s.e) b[m.to + 8 * t] = 0;
  if (a === 6 && Math.abs(m.to - m.from) === 2) { const k = m.to > m.from; b[k ? m.to + 1 : m.to - 2] = 0; b[k ? m.to - 1 : m.to + 1] = 4 * t; }
  return { b, t: -t, c: s.c & ~right(m.from) & ~right(m.to), e: a === 1 && Math.abs(m.to - m.from) === 16 ? (m.from + m.to) / 2 : -1, h: a === 1 || cap ? 0 : s.h + 1 };
}
export function moves(s) {
  const { b, t } = s, out = [];
  const add = (from, to, cap, pr) => out.push({ from, to, pr: pr || 0, cap, s: name(from) + name(to) + (pr ? 'nbrq'[pr - 2] : '') });
  for (let i = 0; i < 64; i++) {
    const p = b[i] * t; if (p <= 0) continue;
    if (p === 1) {
      const last = t === 1 ? 0 : 7, go = (to, cap) => { if (to >> 3 === last) for (const q of [5, 4, 3, 2]) add(i, to, cap, q); else add(i, to, cap); };
      const f = i - 8 * t;
      if (!b[f]) { go(f, 0); if (i >> 3 === (t === 1 ? 6 : 1) && !b[f - 8 * t]) add(i, f - 8 * t, 0); }
      for (const j of PT[t][i]) if (b[j] * t < 0) go(j, Math.abs(b[j])); else if (j === s.e) go(j, 1);
    } else if (p === 2 || p === 6) { for (const j of p === 2 ? N[i] : K[i]) if (b[j] * t <= 0) add(i, j, Math.abs(b[j])); }
    else for (const r of (p === 3 ? RB : p === 4 ? RR : RQ)[i]) for (const j of r) { if (b[j] * t > 0) break; add(i, j, Math.abs(b[j])); if (b[j]) break; }
    if (p === 6 && s.c & (t === 1 ? 3 : 12) && !attacked(b, i, -t)) {
      if (s.c & (t === 1 ? 1 : 4) && !b[i + 1] && !b[i + 2] && !attacked(b, i + 1, -t)) add(i, i + 2, 0);
      if (s.c & (t === 1 ? 2 : 8) && !b[i - 1] && !b[i - 2] && !b[i - 3] && !attacked(b, i - 1, -t)) add(i, i - 2, 0);
    }
  }
  const k = b.indexOf(6 * t);
  return out.filter(m => { const n = play(s, m).b; return !attacked(n, m.from === k ? m.to : k, -t); });
}
// Ижил байрлал: en passant зөвхөн үнэхээр хийж болох үед тооцно
export const key = s => s.b.join() + s.t + '/' + s.c + '/' + (s.e >= 0 && moves(s).some(m => m.to === s.e && Math.abs(s.b[m.from]) === 1) ? s.e : '');
function dead(b) { // мад тавих дүрс аль алинд нь байхгүй
  const r = []; b.forEach((p, i) => { const a = Math.abs(p); if (a && a !== 6) r.push([a, ((i >> 3) + i) & 1]); });
  return !r.length || r.length === 1 && (r[0][0] === 2 || r[0][0] === 3) || r.every(x => x[0] === 3 && x[1] === r[0][1]);
}
// Дууссан бол {win: 1 | -1 | 0, why}, үгүй бол null. reps: энэ байрлал хэд дэх удаагаа гарсан
export function over(s, reps = 1, ms = moves(s)) {
  if (!ms.length) return inCheck(s) ? { win: -s.t, why: 'mate' } : { win: 0, why: 'stale' };
  if (dead(s.b)) return { win: 0, why: 'dead' };
  if (reps >= 3) return { win: 0, why: 'rep' };
  if (s.h >= 100) return { win: 0, why: 'fifty' };
  return null;
}
// Ботын үнэлгээ: дүрсийн үнэ + байрлал (нүүх талын талаас)
const VAL = [0, 100, 320, 330, 500, 900, 0];
const mid = Array.from({ length: 64 }, (_, i) => 3.5 - Math.max(Math.abs((i >> 3) - 3.5), Math.abs((i & 7) - 3.5)));
export function evaluate(s) {
  let v = 0, heavy = 0; const b = s.b;
  for (let i = 0; i < 64; i++) { const a = Math.abs(b[i]); if (a > 1 && a < 6) heavy += VAL[a]; }
  const end = heavy < 2600;
  for (let i = 0; i < 64; i++) {
    const p = b[i]; if (!p) continue;
    const t = p > 0 ? 1 : -1, a = p * t, row = t === 1 ? 7 - (i >> 3) : i >> 3; let x = VAL[a];
    if (a === 1) x += end ? row * row * 3 : row * 4 + (mid[i] >= 2 ? row * 6 : 0);
    else if (a === 2) x += mid[i] * 12 - 20; else if (a === 3) x += mid[i] * 7 + (row ? 8 : 0);
    else if (a === 4) x += row === 6 ? 20 : 0; else if (a === 5) x += mid[i] * 3;
    else x += end ? mid[i] * 12 : (row ? -25 * row : (i & 7) === 6 || (i & 7) === 2 ? 30 : 0);
    v += x * t;
  }
  return v * s.t;
}
export const gain = m => m.cap ? VAL[m.cap] + 1 : m.pr ? 800 : 0;
