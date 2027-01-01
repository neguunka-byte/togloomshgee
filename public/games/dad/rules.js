// Хоёр тоглоомын нийтлэг хэсэг: нүүдлийн жагсаалтаас байрлал сэргээх, Elo оноо
import * as chess from './chess.js';
import * as draughts from './draughts.js';
export const GAMES = { chess, draughts };
// Буруу нүүдэл байвал null
export function replay(game, list) {
  const G = GAMES[game]; let s = G.start(), last = null; const seen = new Map([[G.key(s), 1]]);
  for (const x of list) {
    last = G.moves(s).find(m => m.s === x); if (!last) return null;
    s = G.play(s, last); const k = G.key(s); seen.set(k, (seen.get(k) || 0) + 1);
  }
  const ms = G.moves(s);
  return { s, last, ms, seen, over: G.over(s, seen.get(G.key(s)), ms) };
}
// Elo: FIDE-ийн томьёо. Эхний 30 тоглолтод K=40, дараа нь 20, 2400 хүрсэн бол 10. Зөрүүг 400-гаар хязгаарлана.
export const START = 1200;
export const kOf = p => p.top >= 2400 ? 10 : p.n < 30 ? 40 : 20;
export const expect = (a, b) => 1 / (1 + 10 ** (Math.max(-400, Math.min(400, b - a)) / 400));
export const delta = (me, opp, score) => Math.round(kOf(me) * (score - expect(me.r, opp.r)));
