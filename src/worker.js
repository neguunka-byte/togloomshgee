// Нийтийн Шилдэг жагсаалт: бүх тоглогчийн оноог нэг Durable Object-д хадгална
import { DurableObject } from 'cloudflare:workers';
import { Dad, dad } from './dad.js'; // 👨 Аавын тоглоом
export { Dad };

const ID = /^[a-z0-9-]{16,64}$/i;
const clean = v => String(v || '').replace(/[\p{Cc}\p{Cf}]/gu, '').trim().slice(0, 12);
const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
const random = () => hex(crypto.getRandomValues(new Uint8Array(16)));
// нууц үгийг хэзээ ч ил хадгалахгүй: давстай PBKDF2
async function derive(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256));
}

export class Board extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS p(id TEXT PRIMARY KEY, key TEXT, name TEXT, ava TEXT, pt INTEGER)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS u(low TEXT PRIMARY KEY, name TEXT, salt TEXT, hash TEXT, id TEXT UNIQUE, key TEXT, data TEXT, renamed INTEGER DEFAULT 0, fails INTEGER DEFAULT 0, locked INTEGER DEFAULT 0)');
    // улсын код (хуучин хүснэгтэд нэг удаа нэмнэ)
    if (!this.sql.exec("SELECT 1 FROM pragma_table_info('p') WHERE name='cc'").toArray().length) this.sql.exec("ALTER TABLE p ADD COLUMN cc TEXT DEFAULT ''");
  }
  one(q, ...a) { return this.sql.exec(q, ...a).toArray()[0]; }
  auth(d) { return this.one('SELECT * FROM u WHERE id=? AND key=?', d.id || '', d.key || ''); }
  // Аавын тоглоомд: account мөн эсэх, нэр, дүрс
  who(d) { const u = this.auth(d); return u ? { name: u.name, ava: this.one('SELECT ava FROM p WHERE id=?', u.id)?.ava || '🙂' } : null; }
  async register(d) {
    const name = clean(d.name), low = name.toLowerCase(), pw = String(d.pw || '');
    if (!name || low === 'guest' || pw.length < 4 || pw.length > 64) return { error: 'bad' };
    const salt = random(), hash = await derive(pw, salt);
    if (this.one('SELECT 1 FROM u WHERE low=?', low)) return { error: 'taken' };
    // төхөөрөмжийн хуучин оноог account-тай холбоно
    const row = this.one('SELECT key FROM p WHERE id=?', d.id || '');
    const mine = ID.test(d.id) && ID.test(d.key) && (!row || row.key === d.key) && !this.one('SELECT 1 FROM u WHERE id=?', d.id);
    const id = mine ? d.id : random(), key = mine ? d.key : random();
    this.sql.exec('INSERT INTO u(low,name,salt,hash,id,key,data) VALUES(?,?,?,?,?,?,?)', low, name, salt, hash, id, key, '');
    this.sql.exec('UPDATE p SET name=? WHERE id=?', name, id);
    return { id, key, name, data: '' };
  }
  async login(d) {
    const u = this.one('SELECT * FROM u WHERE low=?', clean(d.name).toLowerCase());
    if (!u) return { error: 'wrong' };
    if (u.locked > Date.now()) return { error: 'locked' };
    // буруу оролдлогыг хэш бодохоос өмнө тоолно: 5 удаа бол 10 минут түгжинэ
    const fails = u.fails + 1;
    this.sql.exec('UPDATE u SET fails=?, locked=? WHERE low=?', fails >= 5 ? 0 : fails, fails >= 5 ? Date.now() + 6e5 : 0, u.low);
    if (await derive(String(d.pw || '').slice(0, 64), u.salt) !== u.hash) return { error: 'wrong' };
    this.sql.exec('UPDATE u SET fails=0, locked=0 WHERE low=?', u.low);
    return { id: u.id, key: u.key, name: u.name, data: u.data };
  }
  me(d) { const u = this.auth(d); return u ? { name: u.name, data: u.data } : { error: 'auth' }; }
  store(d) {
    if (!this.auth(d) || typeof d.data !== 'string' || d.data.length > 2000) return { error: 'auth' };
    this.sql.exec('UPDATE u SET data=? WHERE id=?', d.data, d.id);
    return { ok: true };
  }
  rename(d) {
    const u = this.auth(d), name = clean(d.name), low = name.toLowerCase();
    if (!u || !name || low === 'guest') return { error: 'bad' };
    if (low !== u.low && this.one('SELECT 1 FROM u WHERE low=?', low)) return { error: 'taken' };
    if (name !== u.name && u.renamed + 864e5 > Date.now()) return { error: 'wait' };
    if (name !== u.name) this.sql.exec('UPDATE u SET low=?, name=?, renamed=? WHERE id=?', low, name, Date.now(), u.id);
    this.sql.exec('UPDATE p SET name=? WHERE id=?', name, u.id);
    return { name };
  }
  save(d) {
    const old = this.sql.exec('SELECT key FROM p WHERE id=?', d.id).toArray()[0];
    if (old && old.key !== d.key) return false;
    const acc = this.one('SELECT name FROM u WHERE id=?', d.id);
    if (acc) d.name = acc.name;
    else if (this.one('SELECT 1 FROM u WHERE low=?', d.name.toLowerCase())) return false; // бусдын account нэр
    this.sql.exec('INSERT INTO p(id,key,name,ava,pt,cc) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, ava=excluded.ava, pt=excluded.pt, cc=excluded.cc', d.id, d.key, d.name, d.ava, d.pt, d.cc);
    return true;
  }
  top(id) {
    const row = r => ({ name: r.name, ava: r.ava, pt: r.pt, cc: r.cc, me: r.id === id });
    const top = this.sql.exec('SELECT * FROM p ORDER BY pt DESC, rowid LIMIT 10').toArray().map(row);
    const total = this.sql.exec('SELECT COUNT(*) n FROM p').one().n;
    const mine = this.sql.exec('SELECT rowid AS rid, * FROM p WHERE id=?', id).toArray()[0];
    const rank = mine ? 1 + this.sql.exec('SELECT COUNT(*) n FROM p WHERE pt>? OR (pt=? AND rowid<?)', mine.pt, mine.pt, mine.rid).one().n : 0;
    return { top, total, rank, mine: mine ? row(mine) : null };
  }
}

// Mongol-D өрөө: мессеж дамжуулагч. Эхэлж орсон нь эзэн; зочдын мессеж эзэнд, эзнийх бүх зочинд очно
export class Room extends DurableObject {
  peers() { return this.ctx.getWebSockets().map(ws => ({ ws, ...ws.deserializeAttachment() })).filter(p => p.id); }
  // 🌍 Блок Аренагийн нийтийн сервер: эзэнгүй, 8 хүртэл хүн, мөрийг бусдад нь дамжуулна
  send(o, skip) { const m = JSON.stringify(o); for (const p of this.peers()) if (p.id !== skip) try { p.ws.send(m); } catch (e) {} }
  async arena(url) {
    const [client, ws] = Object.values(new WebSocketPair());
    const empty = !this.peers().length;
    if (empty) await this.ctx.storage.deleteAll();
    const saved = [...await this.ctx.storage.list({ prefix: 'b:' })].map(([k, v]) => [k.slice(2), v]);
    this.ctx.acceptWebSocket(ws);
    const peers = this.peers();
    if (peers.length >= 8) {
      ws.serializeAttachment({});
      ws.send(JSON.stringify({ t: 'err', why: 'full' }));
      ws.close(1000, 'full');
    } else {
      const id = 1 + Math.max(0, ...peers.map(p => p.id)), name = clean(url.searchParams.get('name')) || 'Тоглогч';
      ws.serializeAttachment({ id, name, pub: true, k: 0, d: 0 });
      ws.send(JSON.stringify({ t: 'hi', id, players: peers.map(p => ({ id: p.id, name: p.name, k: p.k, d: p.d })), blocks: saved }));
      this.send({ t: 'join', id, name }, id);
    }
    return new Response(null, { status: 101, webSocket: client });
  }
  async arenaMessage(ws, me, d) {
    if (d.t === 'in' || d.t === 'shot') this.send({ ...d, from: me.id }, me.id);
    else if (d.t === 'hit') this.peers().find(p => p.id === d.to)?.ws.send(JSON.stringify({ ...d, from: me.id }));
    else if (d.t === 'buy') {
      const c = d.c;
      if (!Array.isArray(c) || c.length !== 3 || !c.every(n => Number.isInteger(n) && Math.abs(n) <= 24)) return;
      this.send({ t: 'buy', c, v: d.v ? 5 : 0 }, me.id);
      await this.ctx.storage.put('b:' + c.join(','), d.v ? 5 : 0);
      if ((await this.ctx.storage.list({ prefix: 'b:', limit: 700 })).size >= 700) { await this.ctx.storage.deleteAll(); this.send({ t: 'reset' }); }
    } else if (d.t === 'die') {
      ws.serializeAttachment({ ...ws.deserializeAttachment(), d: me.d + 1 });
      const killer = this.peers().find(p => p.id === d.by && p.id !== me.id);
      if (killer) killer.ws.serializeAttachment({ ...killer.ws.deserializeAttachment(), k: killer.k + 1 });
      this.send({ t: 'score', list: this.peers().map(p => ({ id: p.id, k: p.k, d: p.d })) });
    }
  }
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === '/api/arena') return this.arena(url);
    const [client, ws] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(ws);
    const peers = this.peers(), host = peers.find(p => p.host), create = url.searchParams.has('new');
    const why = create ? peers.length && 'taken' : !host ? 'none' : peers.length >= 10 && 'full';
    if (why) {
      ws.serializeAttachment({});
      ws.send(JSON.stringify({ t: 'err', why }));
      ws.close(1000, why);
    } else {
      const id = 1 + Math.max(0, ...peers.map(p => p.id)), name = clean(url.searchParams.get('name')) || 'Тоглогч';
      ws.serializeAttachment({ id, host: create });
      ws.send(JSON.stringify({ t: 'hi', id, host: create }));
      if (host) host.ws.send(JSON.stringify({ t: 'join', id, name }));
    }
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, msg) {
    const me = ws.deserializeAttachment();
    if (!me?.id || typeof msg !== 'string' || msg.length > (me.host ? 20000 : 400)) return;
    let d;
    try { d = JSON.parse(msg); } catch (e) { return; }
    if (!d || typeof d.t !== 'string') return;
    if (me.pub) return this.arenaMessage(ws, me, d);
    if (!me.host) {
      if (!['team', 'in', 'hit', 'shot', 'buy', 'pick'].includes(d.t)) return;
      this.peers().find(p => p.host)?.ws.send(JSON.stringify({ ...d, from: me.id }));
    } else for (const p of this.peers()) if (!p.host && (!d.to || d.to === p.id)) p.ws.send(msg);
  }
  webSocketClose(ws) { this.gone(ws); }
  webSocketError(ws) { this.gone(ws); }
  gone(ws) {
    const me = ws.deserializeAttachment();
    try { ws.close(1000); } catch (e) {}
    if (!me?.id) return;
    ws.serializeAttachment({});
    if (me.pub) return this.send({ t: 'left', from: me.id });
    for (const p of this.peers()) {
      if (me.host) { p.ws.send(JSON.stringify({ t: 'closed' })); p.ws.serializeAttachment({}); p.ws.close(1000); }
      else if (p.host) p.ws.send(JSON.stringify({ t: 'left', from: me.id }));
    }
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/room') {
      const code = url.searchParams.get('code') || '', origin = req.headers.get('origin');
      if (req.headers.get('upgrade') !== 'websocket' || !/^\d{4}$/.test(code) || (origin && ![url.host, 'neguun.976.mn'].includes(new URL(origin).host)))
        return new Response('bad', { status: 400 });
      return env.ROOM.get(env.ROOM.idFromName(code)).fetch(req);
    }
    if (url.pathname === '/api/arena') {
      const origin = req.headers.get('origin');
      if (req.headers.get('upgrade') !== 'websocket' || (origin && ![url.host, 'neguun.976.mn'].includes(new URL(origin).host)))
        return new Response('bad', { status: 400 });
      return env.ROOM.get(env.ROOM.idFromName('arena-1')).fetch(req);
    }
    if (url.pathname.startsWith('/api/dad/')) return dad(req, env, url.pathname.slice(9));
    const board = () => env.BOARD.get(env.BOARD.idFromName('main'));
    if (url.pathname === '/api/top' && req.method === 'GET')
      return Response.json(await board().top(url.searchParams.get('id') || ''));
    if (url.pathname === '/api/score' && req.method === 'POST') {
      if (!(req.headers.get('content-type') || '').startsWith('application/json')) return new Response('bad', { status: 400 });
      const text = await req.text();
      let d;
      try { d = text.length < 500 && JSON.parse(text); } catch (e) {}
      const name = String(d?.name || '').replace(/[\p{Cc}\p{Cf}]/gu, '').trim().slice(0, 12);
      if (!d || !ID.test(d.id) || !ID.test(d.key) || !name || !Number.isInteger(d.pt) || d.pt < 0 || d.pt > 1e7)
        return new Response('bad', { status: 400 });
      const ok = await board().save({ id: d.id, key: d.key, name, ava: String(d.ava || '').slice(0, 4), pt: d.pt,
        cc: /^[A-WY-Z][A-Z]$/.test(req.cf?.country) ? req.cf.country : '' }); // Cloudflare-ийн тодорхойлсон улс
      return new Response(null, { status: ok ? 204 : 403 });
    }
    const action = { '/api/register': 'register', '/api/login': 'login', '/api/me': 'me', '/api/save': 'store', '/api/rename': 'rename' }[url.pathname];
    if (action && req.method === 'POST') {
      if (!(req.headers.get('content-type') || '').startsWith('application/json')) return new Response('bad', { status: 400 });
      const text = await req.text();
      let d;
      try { d = text.length < 4000 && JSON.parse(text); } catch (e) {}
      if (!d) return new Response('bad', { status: 400 });
      return Response.json(await board()[action](d));
    }
    return new Response('Not found', { status: 404 });
  }
};
