// 🤖 Бот: alpha-beta хайлт. Тусдаа Worker дотор ажиллах тул дэлгэц гацахгүй.
import { GAMES, replay } from './rules.js';
const WIN = 1e6;
export function think(game, list, level) {
  const G = GAMES[game], { s, ms, seen } = replay(game, list);
  if (ms.length < 2) return ms[0]?.s;
  // 1: амархан (заримдаа санамсаргүй), 2: дунд, 3: хэцүү
  if (level === 1 && Math.random() < .3) return ms[Math.random() * ms.length | 0].s;
  const depth = [0, 1, 2, 12][level], stop = performance.now() + [0, 300, 900, 1500][level], noise = [0, 60, 14, 4][level];
  let n = 0; const late = () => { if (!(++n & 255) && performance.now() > stop) throw late; };
  const sort = a => a.sort((x, y) => G.gain(y) - G.gain(x));
  function quiet(s, a, b, d) { // идэлцэж дуустал үргэлжлүүлнэ
    late(); let ms;
    if (game === 'draughts') { ms = G.moves(s); if (!ms.length) return -WIN; if (!ms[0].cap || !d) return G.evaluate(s); }
    else { const v = G.evaluate(s); if (v >= b || !d) return v; if (v > a) a = v; ms = G.moves(s).filter(m => m.cap || m.pr === 5); if (!ms.length) return v; }
    let best = game === 'draughts' ? -WIN : a;
    for (const m of sort(ms)) { const v = -quiet(G.play(s, m), -b, -a, d - 1); if (v > best) best = v; if (v > a) a = v; if (a >= b) break; }
    return best;
  }
  function search(s, d, a, b, ply) {
    late(); const ms = G.moves(s), end = G.over(s, 1, ms);
    if (end) return end.win ? -(WIN - ply) : 0;
    if (d <= 0) return quiet(s, a, b, 8);
    for (const m of sort(ms)) { const v = -search(G.play(s, m), d - 1, -b, -a, ply + 1); if (v > a) a = v; if (a >= b) break; }
    return a;
  }
  let order = sort(ms.slice()).map(m => ({ m, v: 0, r: (Math.random() - .5) * noise })), pick = order[0];
  try {
    for (let d = 1; d <= depth; d++) {
      let a = -Infinity, top = null;
      for (const o of order) {
        const nx = G.play(s, o.m), lo = a === -Infinity ? -WIN * 2 : a - noise;
        // өмнө гарсан байрлал руу буцвал тэнцээнд ойртоно
        o.v = (seen.get(G.key(nx)) ? 0 : -search(nx, d - 1, -WIN * 2, -lo, 1)) + o.r;
        if (o.v > a) { a = o.v; top = o; }
      }
      pick = top; order.sort((x, y) => y.v - x.v);
      if (Math.abs(a) > WIN / 2) break;
    }
  } catch (e) { if (e !== late) throw e; }
  return pick.m.s;
}
// Хэн давуу байгаа: цагааны талаас, 100 = нэг хүү. Идэлцээг дуустал, цөөн нүүдэл урагш бодно
export function judge(list) {
  const G = GAMES.chess, { s, over } = replay('chess', list); if (over) return over.win * WIN;
  const stop = performance.now() + 250, late = {}; let n = 0, v = G.evaluate(s);
  const go = (s, d, a, b, q) => {
    if (!(++n & 127) && performance.now() > stop) throw late;
    let ms; if (d <= 0) { const e = G.evaluate(s); if (e >= b || q <= 0) return e; if (e > a) a = e; ms = G.moves(s).filter(m => m.cap || m.pr === 5); }
    else { ms = G.moves(s); if (!ms.length) return G.inCheck(s) ? -WIN + 10 - d : 0; }
    for (const m of ms.sort((x, y) => G.gain(y) - G.gain(x))) { const e = -go(G.play(s, m), d - 1, -b, -a, d > 0 ? q : q - 1); if (e > a) a = e; if (a >= b) break; }
    return a;
  };
  try { for (let d = 0; d < 4; d++) v = go(s, d, -WIN * 2, WIN * 2, 6); } catch (e) { if (e !== late) throw e; }
  return v * s.t;
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope)
  self.onmessage = e => postMessage(e.data.judge ? { id: e.data.id, v: judge(e.data.judge) } : { id: e.data.id, s: think(e.data.game, e.data.list, e.data.level) });
