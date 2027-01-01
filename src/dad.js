// 👨 Аавын тоглоом: найзууд, урилга, шатар/даамын онлайн тоглолт, Elo оноо
import { DurableObject } from 'cloudflare:workers';
import { GAMES, START, delta, replay } from '../public/games/dad/rules.js';

const DAY = 864e5, WAIT = DAY; // хариу нүүдэл хүлээх дээд хугацаа
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const newCode = () => Array.from(crypto.getRandomValues(new Uint32Array(8)), x => ABC[x % ABC.length]).join('');
const coin = () => crypto.getRandomValues(new Uint8Array(1))[0] & 1;

export class Dad extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.known = new Map();
    for (const q of [
      'CREATE TABLE IF NOT EXISTS pl(u INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE, name TEXT, ava TEXT)',
      'CREATE TABLE IF NOT EXISTS rt(u INTEGER, game TEXT, r INTEGER, top INTEGER, n INTEGER DEFAULT 0, w INTEGER DEFAULT 0, d INTEGER DEFAULT 0, l INTEGER DEFAULT 0, PRIMARY KEY(u,game))',
      'CREATE TABLE IF NOT EXISTS fr(a INTEGER, b INTEGER, PRIMARY KEY(a,b))',
      'CREATE TABLE IF NOT EXISTS inv(code TEXT PRIMARY KEY, u INTEGER, game TEXT, at INTEGER)',
      // st: ask (урилга) → on (тоглож байна) → end. a: урьсан хүн, w/b: цагаан/хар
      "CREATE TABLE IF NOT EXISTS g(g INTEGER PRIMARY KEY AUTOINCREMENT, game TEXT, st TEXT, a INTEGER, w INTEGER, b INTEGER, mv TEXT DEFAULT '', ofr INTEGER DEFAULT 0, ofp INTEGER DEFAULT -1, win INTEGER, why TEXT, dw INTEGER DEFAULT 0, db INTEGER DEFAULT 0, at INTEGER)",
      'CREATE INDEX IF NOT EXISTS gw ON g(w,st)', 'CREATE INDEX IF NOT EXISTS gb ON g(b,st)',
    ]) this.sql.exec(q);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  all(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  one(q, ...a) { return this.all(q, ...a)[0]; }

  // account-ыг Board дээр шалгаад, энд өөрийн дугаар (u) өгнө. Тоглогчийн id-г найзууд нь харахгүй.
  async who(d) {
    const id = String(d.id || ''), key = String(d.key || '');
    const c = this.known.get(id);
    if (c && c.key === key && c.at + 6e4 > Date.now()) return c.u;
    const p = await this.env.BOARD.get(this.env.BOARD.idFromName('main')).who({ id, key });
    if (!p) return 0;
    this.sql.exec('INSERT INTO pl(id,name,ava) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, ava=excluded.ava', id, p.name, p.ava);
    const { u } = this.one('SELECT u FROM pl WHERE id=?', id);
    if (this.known.size > 500) this.known.clear();
    this.known.set(id, { key, u, at: Date.now() });
    return u;
  }

  rate(u, game) { return this.one('SELECT r,top,n,w,d,l FROM rt WHERE u=? AND game=?', u, game) || { r: START, top: START, n: 0, w: 0, d: 0, l: 0 }; }
  card(u, on) { const p = this.one('SELECT name,ava FROM pl WHERE u=?', u); return { u, name: p?.name || '?', ava: p?.ava || '🙂', on: on.has(u), chess: this.rate(u, 'chess'), draughts: this.rate(u, 'draughts') }; }
  friends(a, b) { return !!this.one('SELECT 1 FROM fr WHERE a=? AND b=?', a, b); }
  online() { return new Set(this.ctx.getWebSockets().map(w => w.deserializeAttachment()?.u).filter(Boolean)); }
  nudge(...us) { for (const w of this.ctx.getWebSockets()) if (us.includes(w.deserializeAttachment()?.u)) try { w.send('x'); } catch (e) {} }
  mine(u, g) { const r = this.one('SELECT * FROM g WHERE g=?', +g || 0); return r && (r.w === u || r.b === u) ? r : null; }
  live(a, b, game) { return this.one("SELECT * FROM g WHERE game=? AND st IN('ask','on') AND ((w=? AND b=?) OR (w=? AND b=?)) ORDER BY st DESC", game, a, b, b, a); }
  create(a, b, game, st) {
    const [w, bl] = coin() ? [a, b] : [b, a];
    return this.one('INSERT INTO g(game,st,a,w,b,at) VALUES(?,?,?,?,?,?) RETURNING g', game, st, a, w, bl, Date.now()).g;
  }

  view(u, r, on = this.online()) {
    const me = r.w === u ? 1 : -1, list = r.mv ? r.mv.split(' ') : [];
    return { g: r.g, game: r.game, st: r.st, me, asked: r.a === u, list, turn: list.length % 2 ? -1 : 1, opp: this.card(r.w === u ? r.b : r.w, on), you: this.rate(u, r.game),
      offer: r.ofr ? (r.ofr === u ? 'me' : 'opp') : '', canOffer: list.length >= 2 && !(r.ofp >= 0 && list.length < r.ofp + 2), win: r.win, why: r.why, dr: r.w === u ? r.dw : r.db, left: Math.max(0, r.at + WAIT - Date.now()) };
  }

  finish(r, win, why) {
    const W = this.rate(r.w, r.game), B = this.rate(r.b, r.game), sw = (win + 1) / 2;
    const dw = delta(W, B, sw), db = delta(B, W, 1 - sw);
    for (const [u, p, d, s] of [[r.w, W, dw, sw], [r.b, B, db, 1 - sw]])
      this.sql.exec('INSERT OR REPLACE INTO rt(u,game,r,top,n,w,d,l) VALUES(?,?,?,?,?,?,?,?)', u, r.game, Math.max(100, p.r + d), Math.max(p.top, p.r + d), p.n + 1, p.w + (s === 1), p.d + (s === .5), p.l + (s === 0));
    this.sql.exec("UPDATE g SET st='end', win=?, why=?, dw=?, db=?, ofr=0, at=? WHERE g=?", win, why, dw, db, Date.now(), r.g);
  }

  async act(name, d) {
    const u = await this.who(d);
    if (!u) return { error: 'auth' };
    return this['do_' + name](u, d);
  }
  do_lobby(u) {
    const on = this.online();
    this.sql.exec("DELETE FROM g WHERE st='ask' AND at<?", Date.now() - 7 * DAY);
    const rows = this.all("SELECT * FROM g WHERE (w=? OR b=?) AND st IN('ask','on') ORDER BY at DESC LIMIT 60", u, u);
    const done = this.all("SELECT * FROM g WHERE (w=? OR b=?) AND st='end' AND at>? ORDER BY at DESC LIMIT 12", u, u, Date.now() - 7 * DAY);
    return { me: this.card(u, on), games: [...rows, ...done].map(r => this.view(u, r, on)), friends: this.all('SELECT b FROM fr WHERE a=? LIMIT 200', u).map(f => this.card(f.b, on)) };
  }
  do_invite(u, d) {
    if (!Object.hasOwn(GAMES, d.game)) return { error: 'bad' };
    this.sql.exec('DELETE FROM inv WHERE at<?', Date.now() - 7 * DAY);
    this.sql.exec('DELETE FROM inv WHERE u=? AND code NOT IN (SELECT code FROM inv WHERE u=? ORDER BY at DESC LIMIT 19)', u, u);
    const code = newCode();
    this.sql.exec('INSERT INTO inv(code,u,game,at) VALUES(?,?,?,?)', code, u, d.game, Date.now());
    return { code };
  }
  do_join(u, d) {
    const code = String(d.code || '').toUpperCase(), v = this.one('SELECT * FROM inv WHERE code=? AND at>?', code, Date.now() - 7 * DAY);
    if (!v) return { error: 'code' };
    if (v.u === u) return { error: 'own' };
    this.sql.exec('DELETE FROM inv WHERE code=?', code); // нэг урилга = нэг найз
    this.sql.exec('INSERT OR IGNORE INTO fr(a,b) VALUES(?,?),(?,?)', u, v.u, v.u, u);
    const old = this.live(u, v.u, v.game);
    if (old?.st === 'ask') this.sql.exec("UPDATE g SET st='on', at=? WHERE g=?", Date.now(), old.g);
    const g = old ? old.g : this.create(v.u, u, v.game, 'on');
    this.nudge(u, v.u);
    return { g };
  }
  do_challenge(u, d) {
    const to = +d.to || 0;
    if (!Object.hasOwn(GAMES, d.game)) return { error: 'bad' };
    if (!this.friends(u, to)) return { error: 'friend' };
    const old = this.live(u, to, d.game);
    if (old) return old.st === 'ask' && old.a !== u ? this.do_answer(u, { g: old.g, yes: true }) : { g: old.g };
    const g = this.create(u, to, d.game, 'ask');
    this.nudge(u, to);
    return { g };
  }
  do_answer(u, d) {
    const r = this.mine(u, d.g);
    if (!r || r.st !== 'ask') return { error: 'gone' };
    if (d.yes && r.a === u) return { error: 'bad' };
    if (d.yes) this.sql.exec("UPDATE g SET st='on', at=? WHERE g=?", Date.now(), r.g);
    else this.sql.exec('DELETE FROM g WHERE g=?', r.g);
    this.nudge(r.w, r.b);
    return { g: d.yes ? r.g : 0 };
  }
  do_unfriend(u, d) {
    const to = +d.to || 0;
    this.sql.exec('DELETE FROM fr WHERE (a=? AND b=?) OR (a=? AND b=?)', u, to, to, u);
    this.sql.exec("DELETE FROM g WHERE st='ask' AND ((w=? AND b=?) OR (w=? AND b=?))", u, to, to, u);
    this.nudge(u, to);
    return { ok: true };
  }
  do_game(u, d) { const r = this.mine(u, d.g); return r ? this.view(u, r) : { error: 'gone' }; }
  do_move(u, d) {
    const r = this.mine(u, d.g);
    if (!r || r.st !== 'on') return { error: 'gone' };
    const list = r.mv ? r.mv.split(' ') : [], turn = list.length % 2 ? r.b : r.w;
    if (turn !== u || d.ply !== list.length) return { error: 'turn' };
    const p = replay(r.game, [...list, String(d.s)]);
    if (!p) return { error: 'move' };
    // өрсөлдөгчийн тэнцээний саналд нүүдлээр хариулбал татгалзсан гэсэн үг
    this.sql.exec('UPDATE g SET mv=?, at=?, ofr=? WHERE g=?', [...list, d.s].join(' '), Date.now(), r.ofr === u ? u : 0, r.g);
    if (p.over) this.finish(r, p.over.win, p.over.why);
    this.nudge(r.w, r.b);
    return this.do_game(u, d);
  }
  do_draw(u, d) {
    const r = this.mine(u, d.g);
    if (!r || r.st !== 'on') return { error: 'gone' };
    const v = this.view(u, r);
    if (d.no) { if (v.offer === 'opp') this.sql.exec('UPDATE g SET ofr=0 WHERE g=?', r.g); }
    else if (v.offer === 'opp') this.finish(r, 0, 'agree');
    else if (!v.offer && v.canOffer) this.sql.exec('UPDATE g SET ofr=?, ofp=? WHERE g=?', u, v.list.length, r.g);
    else return { error: 'wait' };
    this.nudge(r.w, r.b);
    return this.do_game(u, d);
  }
  // Хоёулаа нэг нэг нүүгээгүй бол оноонд тооцохгүй, зүгээр цуцална
  do_resign(u, d) {
    const r = this.mine(u, d.g);
    if (!r || r.st !== 'on') return { error: 'gone' };
    if (r.mv.split(' ').length < 2) this.sql.exec('DELETE FROM g WHERE g=?', r.g);
    else this.finish(r, r.w === u ? -1 : 1, 'resign');
    this.nudge(r.w, r.b);
    return this.do_game(u, d);
  }
  do_claim(u, d) {
    const r = this.mine(u, d.g);
    if (!r || r.st !== 'on') return { error: 'gone' };
    const v = this.view(u, r);
    if (v.turn === v.me || v.left) return { error: 'wait' };
    if (v.list.length < 2) this.sql.exec('DELETE FROM g WHERE g=?', r.g);
    else this.finish(r, v.me, 'time');
    this.nudge(r.w, r.b);
    return this.do_game(u, d);
  }

  // WebSocket нь зөвхөн «шинэ юм боллоо» гэж мэдэгдэнэ, өгөгдлийг хөтөч өөрөө татна
  async fetch() {
    const [c, s] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(s);
    return new Response(null, { status: 101, webSocket: c });
  }
  async webSocketMessage(ws, m) {
    if (ws.deserializeAttachment()) return;
    let d = null; try { d = typeof m === 'string' && m.length < 300 && JSON.parse(m); } catch (e) {}
    const u = d ? await this.who(d) : 0;
    if (!u) return ws.close(1008, 'auth');
    ws.serializeAttachment({ u }); ws.send('ok');
  }
  webSocketClose(ws) { try { ws.close(); } catch (e) {} }
}

const ACTS = ['lobby', 'invite', 'join', 'challenge', 'answer', 'unfriend', 'game', 'move', 'draw', 'resign', 'claim'];
export async function dad(req, env, path) {
  const stub = env.DAD.get(env.DAD.idFromName('main'));
  if (path === 'ws') return req.headers.get('upgrade') === 'websocket' ? stub.fetch(req) : new Response('bad', { status: 426 });
  if (!ACTS.includes(path) || req.method !== 'POST') return new Response('Not found', { status: 404 });
  const text = await req.text(); let d;
  try { d = text.length < 600 && JSON.parse(text); } catch (e) {}
  if (!d || typeof d !== 'object' || !(req.headers.get('content-type') || '').startsWith('application/json')) return new Response('bad', { status: 400 });
  return Response.json(await stub.act(path, d));
}
