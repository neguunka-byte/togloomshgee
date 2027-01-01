// Нийтийн Шилдэг жагсаалт: бүх тоглогчийн оноог нэг Durable Object-д хадгална
import { DurableObject } from 'cloudflare:workers';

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

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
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
