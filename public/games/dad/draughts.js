// ⛀ Олон улсын даамын дүрэм (FMJD, 10×10). Сервер, хөтөч, бот гурав энэ нэг файлыг ашиглана.
// Нүд: 0–99 (дэлгэц дээрх дараалал). 1 хүү, 2 ноён (дамжсан). Цагаан нэмэх, хар хасах тэмдэгтэй.
export const size = 10;
export const dark = i => (((i / 10 | 0) + i % 10) & 1) === 1;
export const name = i => String((i / 10 | 0) * 5 + (i % 10 >> 1) + 1); // албан ёсны 1–50 дугаар
const D = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const RAY = Array.from({ length: 100 }, (_, i) => D.map(([dr, dc]) => { const a = []; for (let r = (i / 10 | 0) + dr, c = i % 10 + dc; r >= 0 && r < 10 && c >= 0 && c < 10; r += dr, c += dc) a.push(r * 10 + c); return a; }));
// q: зөвхөн ноёнгоор, идэлгүй нүүсэн тоо; x: цөөн дүрстэй төгсгөлийн төрөл, n: түүний нүүдлийн тоо
export function start() {
  const b = new Array(100).fill(0);
  for (let i = 0; i < 100; i++) if (dark(i)) b[i] = i < 40 ? -1 : i >= 60 ? 1 : 0;
  return { b, t: 1, q: 0, x: 0, n: 0 };
}
// Хамгийн олон идэх замуудыг олно (олонхын дүрэм). Идсэн дүрс нүүдэл дуустал хөлөг дээр үлдэнэ.
function captures(s) {
  const b = s.b.slice(), t = s.t; let best = 1, out = [];
  const go = (i, king, path, taken) => {
    for (let d = 0; d < 4; d++) {
      const r = RAY[i][d]; let k = 0;
      if (king) while (k < r.length && !b[r[k]]) k++;
      const v = r[k]; if (k + 1 >= r.length || b[v] * t >= 0 || taken.includes(v)) continue;
      for (let j = k + 1; j < r.length && !b[r[j]]; j++) {
        const p = [...path, r[j]], x = [...taken, v];
        if (x.length > best) { best = x.length; out = []; }
        if (x.length === best) out.push({ from: p[0], to: r[j], path: p, take: x });
        go(r[j], king, p, x);
        if (!king) break;
      }
    }
  };
  for (let i = 0; i < 100; i++) if (b[i] * t > 0) { const p = b[i]; b[i] = 0; go(i, p * t === 2, [i], []); b[i] = p; }
  return out;
}
export function moves(s) {
  const { b, t } = s, seen = new Set(), out = [];
  for (const m of captures(s)) { // ижил эхлэл, төгсгөл, идсэн дүрстэй бол нэг нүүдэл
    const k = m.from + '>' + m.to + ':' + m.take.slice().sort((x, y) => x - y); if (seen.has(k)) continue;
    seen.add(k); m.s = m.path.map(name).join('x'); m.cap = m.take.length; out.push(m);
  }
  if (out.length) return out;
  for (let i = 0; i < 100; i++) {
    const p = b[i] * t; if (p <= 0) continue;
    for (let d = 0; d < 4; d++) {
      if (p === 1 && (d < 2) !== (t === 1)) continue;
      for (const j of RAY[i][d]) { if (b[j]) break; out.push({ from: i, to: j, path: [i, j], take: [], cap: 0, s: name(i) + '-' + name(j) }); if (p === 1) break; }
    }
  }
  return out;
}
// Төгсгөлийн төрөл: ганц ноёны эсрэг 3 дүрс (16 нүүдэл) эсвэл 1–2 дүрс (5 нүүдэл), ноёнтой байх ёстой
function ending(b) {
  const n = [0, 0], k = [0, 0];
  for (const p of b) if (p) { const c = p > 0 ? 0 : 1; n[c]++; if (p === 2 || p === -2) k[c]++; }
  const lone = n[0] === 1 && k[0] && k[1] ? 1 : n[1] === 1 && k[1] && k[0] ? 0 : -1;
  return lone < 0 || n[lone] > 3 ? 0 : n[lone] === 3 ? 32 : 10;
}
export function play(s, m) {
  const b = s.b.slice(), p = b[m.from], t = s.t;
  b[m.from] = 0; for (const v of m.take) b[v] = 0;
  const up = p === t && (t === 1 ? m.to < 10 : m.to >= 90);
  b[m.to] = up ? 2 * t : p;
  const x = ending(b);
  return { b, t: -t, q: p === t || m.take.length ? 0 : s.q + 1, x, n: x && x === s.x ? s.n + 1 : 0 };
}
export const key = s => s.b.join() + s.t;
export const inCheck = () => false;
export function over(s, reps = 1, ms = moves(s)) {
  if (!ms.length) return { win: -s.t, why: s.b.some(p => p * s.t > 0) ? 'block' : 'none' };
  if (reps >= 3) return { win: 0, why: 'rep' };
  if (s.q >= 50) return { win: 0, why: 'kings' };
  if (s.x && s.n >= s.x) return { win: 0, why: 'few' };
  return null;
}
export function evaluate(s) {
  let v = 0;
  for (let i = 0; i < 100; i++) {
    const p = s.b[i]; if (!p) continue;
    const t = p > 0 ? 1 : -1, r = i / 10 | 0, c = i % 10, row = t === 1 ? 9 - r : r;
    v += t * (p * t === 2 ? 300 : 100 + row * 2 + (row === 0 ? 7 : 0) + (c > 1 && c < 8 ? 3 : 0));
  }
  return v * s.t;
}
export const gain = m => m.cap * 100;
