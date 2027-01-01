// Нийтийн Шилдэг жагсаалт: бүх тоглогчийн оноог нэг Durable Object-д хадгална
import { DurableObject } from 'cloudflare:workers';

const ID = /^[a-z0-9-]{16,64}$/i;

export class Board extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS p(id TEXT PRIMARY KEY, key TEXT, name TEXT, ava TEXT, pt INTEGER)');
  }
  save(d) {
    const old = this.sql.exec('SELECT key FROM p WHERE id=?', d.id).toArray()[0];
    if (old && old.key !== d.key) return false;
    this.sql.exec('INSERT INTO p VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name, ava=excluded.ava, pt=excluded.pt', d.id, d.key, d.name, d.ava, d.pt);
    return true;
  }
  top(id) {
    const row = r => ({ name: r.name, ava: r.ava, pt: r.pt, me: r.id === id });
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
      const ok = await board().save({ id: d.id, key: d.key, name, ava: String(d.ava || '').slice(0, 4), pt: d.pt });
      return new Response(null, { status: ok ? 204 : 403 });
    }
    return new Response('Not found', { status: 404 });
  }
};
