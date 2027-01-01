// 👨 Аавын тоглоомын «Шатар», «Даам» аппууд: нүүр, найзууд, хөлөг (phone.js-ээс апп нээхэд ачаална)
import { GAMES, START, replay } from './rules.js';
import { piece } from './art.js';

const NAME = { chess: 'Шатар', draughts: 'Даам' }, ICON = { chess: () => piece('chess', 2), draughts: () => piece('draughts', 1) };
const PNAME = { chess: ['', 'хүү', 'морь', 'тэмээ', 'тэрэг', 'бэрс', 'ноён'], draughts: ['', 'хүү', 'ноён'] };
const LEVEL = ['', '🐣 Амархан', '🙂 Дунд', '🧔 Хэцүү'];
const WHY = { mate: 'Мад', stale: 'Жид: нүүх нүүдэлгүй, шах ч биш', dead: 'Мад тавих дүрс үлдсэнгүй', rep: 'Нэг байрлал 3 удаа давтагдлаа', fifty: '50 нүүдэлд хүү нүүсэнгүй, дүрс идсэнгүй', none: 'Бүх дүрсээ идүүллээ', block: 'Нүүх нүүдэлгүй боллоо', kings: '25 нүүдэл зөвхөн ноёнгоор явлаа', few: 'Цөөн дүрстэй төгсгөлийн нүүдлийн хязгаар хүрлээ', resign: 'Бууж өглөө', agree: 'Тохиролцож тэнцлээ', time: '24 цаг нүүсэнгүй' };
const RULES = {
  chess: ['Өрсөлдөгчийн ноёнд мад тавьбал хожно. Мад гэдэг нь шахаас гарах нүүдэлгүй болсныг хэлнэ.', 'Хүү урагш нэг нүд, анхны байрнаасаа хоёр нүд нүүж болно. Ташуу иднэ. Төгсгөлд хүрвэл бэрс, тэрэг, тэмээ, морь болно.', 'Морь «Г» үсгээр үсэрнэ. Тэмээ ташуу, тэрэг шулуун, бэрс аль ч зүгт явна. Ноён нэг нүд нүүнэ.', 'Сэлгэх: ноён, тэрэг хоёр нүүгээгүй, хооронд нь хоосон, ноён шахгүй бол ноёнг хоёр нүд тэрэг рүү нь нүүлгэ.', 'Жид, 3 удаагийн давталт, 50 нүүдлийн дүрэм, мад тавих дүрсгүй болсон үед тэнцэнэ.'],
  draughts: ['10×10 хөлөг, тал бүр 20 хүүтэй. Цагаан эхэлнэ.', 'Хүү урагш ташуу нэг нүд нүүнэ. Харин урагш ч, хойш ч иднэ.', 'Идэх боломжтой бол заавал иднэ. Хэд хэдэн зам байвал хамгийн олон дүрс идэхийг нь сонгоно.', 'Хүү сүүлийн эгнээнд очиж зогсвол ноён болно. Ноён ташуу хэдэн ч нүд явна, холоос иднэ.', 'Өрсөлдөгч дүрсгүй эсвэл нүүдэлгүй болбол хожно. 3 удаагийн давталт, 25 нүүдэл зөвхөн ноёнгоор явбал тэнцэнэ.'],
};
const ERR = { auth: 'Account руугаа дахин нэвтэрнэ үү.', code: 'Энэ урилгыг ашигласан эсвэл хугацаа нь дууссан байна. Найзаасаа шинэ урилга аваарай.', own: 'Энэ чиний өөрийн урилга байна. Найздаа илгээгээрэй.', gone: 'Энэ тоглолт дууссан эсвэл цуцлагдсан байна.', friend: 'Энэ хүн найзын жагсаалтад алга.', wait: 'Одоохондоо болохгүй байна.', net: 'Сервертэй холбогдож чадсангүй. Интернэтээ шалгаарай.' };

document.head.insertAdjacentHTML('beforeend', `<style>
#dad{position:fixed;inset:0;z-index:8;overflow:auto;overscroll-behavior:contain;background:radial-gradient(circle at 50% -10%,#237a7c,#0f3a4d 55%,#0a2233);color:#fff;font:600 16px/1.4 Rubik,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
#dad[hidden]{display:none}#dad *{box-sizing:border-box}
#dad .w{max-width:560px;min-height:100%;margin:auto;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 24px;display:flex;flex-direction:column;gap:14px}
#dad h1,#dad h2,#dad p,#dad ul{margin:0}#dad h1{font-size:22px;font-weight:900;color:#f7d778;text-align:center}#dad h2{font-size:17px;font-weight:800;color:#f7d778}
#dad .top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px}#dad .top>:last-child{justify-self:end}#dad .top>:first-child{justify-self:start}
#dad button,#dad input{font:800 15px/1.2 Rubik,system-ui,sans-serif;color:inherit}
#dad button{cursor:pointer;border:0;touch-action:manipulation}#dad button:focus-visible{outline:3px solid #fff;outline-offset:2px}
#dad .b{background:#f0c24b;color:#3d1508;border-radius:12px;padding:12px 16px;min-height:44px;box-shadow:0 3px 0 #a87412}#dad .b:active{transform:translateY(2px);box-shadow:0 1px 0 #a87412}
#dad .b.r{background:#b3282c;color:#fff;box-shadow:0 3px 0 #6d1014}#dad .b.g{background:#ffffff24;color:#fff;box-shadow:none}#dad .b:disabled{opacity:.45;cursor:default}
#dad .b.on{outline:3px solid #fff}
#dad .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}#dad .row{display:flex;gap:10px;align-items:center}#dad .gr{flex:1;min-width:0}
#dad .c{background:#ffffff17;border:1px solid #f0c24b55;border-radius:16px;padding:12px}#dad .c.hot{background:#f0c24b2e;border-color:#f0c24b}
#dad .rt{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:center}#dad .rt b{font-size:28px;line-height:1;font-weight:900}#dad small{font-size:13px;font-weight:500;opacity:.85}
#dad .nm{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#dad .ava{position:relative;font-size:28px;line-height:1.2;width:38px;text-align:center;flex:none}#dad .ava.on::after{content:'';position:absolute;right:0;bottom:0;width:11px;height:11px;border-radius:50%;background:#48e07a;border:2px solid #14424f}
#dad .ic{display:inline-block;width:34px;height:34px;flex:none}#dad .list{display:grid;gap:10px}#dad .x{background:none;padding:10px 6px;min-width:32px;min-height:44px;opacity:.8}
#dad .pl{display:flex;align-items:center;gap:10px;padding:4px 6px;border-radius:12px;min-height:46px}#dad .pl.t{background:#f0c24b2e;box-shadow:inset 0 0 0 2px #f0c24b}#dad .cap{display:flex;flex-wrap:wrap;height:20px;overflow:hidden}#dad .cap i{width:20px;height:20px;margin-right:-7px}#dad .rn{font-weight:900;font-size:18px}
#dad .bd{width:min(100%,calc(100dvh - 320px));min-width:min(100%,290px);margin:0 auto;display:grid;user-select:none;-webkit-user-select:none}
#dad .sq{position:relative;aspect-ratio:1;padding:3%;border-radius:0;min-width:0;background-clip:border-box;display:block;width:100%}#dad div.sq{cursor:default}
#dad .sq .p{position:absolute;inset:0;z-index:1;pointer-events:none}#dad .sq.hi::before{content:'';position:absolute;inset:0;background:#ffd23a8c}#dad .sq.sel::before{content:'';position:absolute;inset:0;background:#ffd23a}#dad .sq.ck::before{content:'';position:absolute;inset:0;background:radial-gradient(#ff2a1f,#ff2a1f55 70%)}#dad .sq.can::before{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 3px #ffd23a}
#dad .sq.to::after{content:'';position:absolute;z-index:2;inset:34%;border-radius:50%;background:#12323fb0;box-shadow:0 0 0 2px #ffffff90}#dad .sq.to.eat::after{inset:5%;background:none;box-shadow:inset 0 0 0 4px #c8342f}#dad .sq.gh .p{opacity:.35}
#dad .co{position:absolute;right:2px;bottom:0;z-index:2;font:700 9px Rubik,sans-serif;color:#3a2413;opacity:.7;pointer-events:none}#dad .co.l{left:2px;right:auto;top:0;bottom:auto}
#dad .st{text-align:center;min-height:24px;font-weight:800}
#dad .dsh{position:fixed;inset:0;z-index:5;background:#03141dcc;display:grid;place-items:center;padding:18px;overflow:auto}#dad .dsh>div{width:min(420px,100%);background:#124a58;border:3px solid #f0c24b;border-radius:20px;padding:20px;display:grid;gap:14px;text-align:center;box-shadow:0 20px 50px #000a}#dad .dsh ul{text-align:left;padding-left:20px;display:grid;gap:8px;font-weight:500}
#dad input{width:100%;background:#fff;color:#3d1508;border:0;border-radius:12px;padding:12px;text-align:center;min-height:44px}#dad .big{font-size:30px;font-weight:900;color:#f7d778}#dad .up{color:#7af0a0}#dad .dn{color:#ffab9e}
#dad .sq .p{filter:drop-shadow(0 3px 2px #0007);transition:transform .16s cubic-bezier(.3,1.6,.5,1),filter .16s}#dad .sq.sel .p{transform:translateY(-9%) scale(1.12);filter:drop-shadow(0 9px 6px #0008)}#dad .sq.to::after{animation:dadto 1.1s ease-in-out infinite alternate}@keyframes dadto{to{transform:scale(1.18)}}#dad .sq.ck::before{animation:dadck .5s ease-in-out infinite alternate}@keyframes dadck{to{opacity:.45}}
#dad .bd{filter:drop-shadow(0 12px 16px #0008)}#dad .b{transition:transform .09s}#dad .dsh>div{animation:dadin .28s cubic-bezier(.2,1.4,.4,1)}@keyframes dadin{from{transform:scale(.8);opacity:0}}#dad .pl.t{animation:dadt 1.3s ease-in-out infinite alternate}@keyframes dadt{to{box-shadow:inset 0 0 0 2px #f0c24b,0 0 18px #f0c24b88}}
@media(prefers-reduced-motion:reduce){#dad *{animation:none!important}}
/* хөлгийн 3 хэмжээ: w = энгийн, w s2 = том, w s3 = дэлгэц дүүрэн. Хэвтээ дэлгэцэд нэр, товч нь хөлгийн хажууд гарна */
#dad .top .i{padding:12px 8px;min-width:38px;white-space:nowrap}@media(max-width:350px),(min-aspect-ratio:4/3) and (max-width:720px){#dad .s1 h1,#dad .s2 h1,#dad .s3 h1{display:none}}
#dad .s2,#dad .s3{max-width:none;gap:8px;padding:calc(6px + env(safe-area-inset-top,0px)) 7px 12px}#dad .s2{padding-left:4px;padding-right:4px}#dad .s3{padding-left:0;padding-right:0;gap:6px}#dad .s3>:not(.bd){margin-left:10px;margin-right:10px}
#dad .s2 .bd{width:min(100%,calc(100dvh - 240px));border-width:10px}#dad .s3 .bd{width:min(100%,calc(100dvh - 175px));border:5px solid #8f1d22;border-image:none;box-shadow:0 0 0 2px #f0c24b}
@media(min-aspect-ratio:4/3){#dad .s2,#dad .s3{--b:min(82dvh,100vw - 260px);display:grid;grid-template:"b t" auto "b o" auto "b s" 1fr "b m" auto "b a" auto/var(--b) minmax(0,340px);gap:10px 16px;justify-content:center;align-content:center;min-height:100dvh;padding:8px max(8px,env(safe-area-inset-right,0px)) 8px max(8px,env(safe-area-inset-left,0px))}#dad .s3{--b:min(100dvh - 16px,100vw - 260px)}
#dad .s2>:nth-child(n),#dad .s3>:nth-child(n){margin:0}#dad .s2>:nth-child(1),#dad .s3>:nth-child(1){grid-area:t}#dad .s2>:nth-child(2),#dad .s3>:nth-child(2){grid-area:o}#dad .s2>:nth-child(4),#dad .s3>:nth-child(4){grid-area:m}#dad .s2>.st,#dad .s3>.st{grid-area:s;align-self:center}#dad .s2>:nth-child(6),#dad .s3>:nth-child(6){grid-area:a}
#dad .s2 .bd,#dad .s3 .bd{grid-area:b;width:var(--b);min-width:0;align-self:center;border:clamp(14px,3.4vmin,26px) solid #8f1d22;border-image:var(--fr) 30 round;box-shadow:0 0 0 2px #f0c24b}}
#dad .msg{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9;background:#000d;border-radius:14px;padding:12px 18px;max-width:90vw;text-align:center}
</style>`);

// ---- жижиг туслахууд
const h = (tag, p = {}, ...kids) => { const e = document.createElement(tag); for (const k in p) if (k === 'html') e.innerHTML = p[k]; else if (k.startsWith('on')) e.addEventListener(k.slice(2), p[k]); else if (k === 'disabled') e.disabled = p[k]; else e.setAttribute(k === 'cls' ? 'class' : k, p[k]); e.append(...kids.flat().filter(x => x || x === 0)); return e; };
const btn = (t, f, cls = '', p = {}) => h('button', { type: 'button', cls: 'b ' + cls, onclick: f, ...p }, t);
// дуу асаах, унтраах
const mute = () => { const b = btn(shSound ? '🔊' : '🔇', () => { sndToggle(); b.textContent = shSound ? '🔊' : '🔇'; }, 'g i', { 'aria-label': 'Дуу' }); return b; };
const ic = (html, cls = 'ic') => h('span', { cls, html });
const root = h('div', { id: 'dad', hidden: '', role: 'region', 'aria-label': 'Шатар, даам' }), page = h('div', { cls: 'w' }); root.append(page); document.body.append(root);
// хөлгийн хэмжээ: 1 → 2 → 3 → 1, төхөөрөмж дээрээ санана
const SIZE = ['', 'Энгийн', 'Том', 'Дэлгэц дүүрэн']; let size = Math.min(3, Math.max(1, +get('dad:size') || 1));
const sizeBtn = () => btn('🔍' + size, () => { size = size % 3 + 1; put('dad:size', String(size)); board(pos()); root.scrollTop = 0; page.querySelector('.zm')?.focus({ preventScroll: true }); }, 'g i zm', { 'aria-label': 'Хөлгийн хэмжээ: ' + SIZE[size] });
let msgT; const toast = t => { root.querySelector('.msg')?.remove(); const m = h('div', { cls: 'msg', role: 'status' }, t); root.append(m); clearTimeout(msgT); msgT = setTimeout(() => m.remove(), 3500); };
let sheetEl; const closeSheet = () => { sheetEl?.remove(); sheetEl = null; inviting = null; };
const sheet = (...kids) => { closeSheet(); sheetEl = h('div', { cls: 'dsh', role: 'dialog', 'aria-modal': 'true', onclick: e => { if (e.target === sheetEl) closeSheet(); } }, h('div', {}, ...kids)); root.append(sheetEl); sheetEl.querySelector('button')?.focus({ preventScroll: true }); };
const call = async (path, body = {}) => { let r; try { r = await api('dad/' + path, { ...creds(), ...body }); } catch (e) { r = { error: 'net' }; } return r; };
const signed = () => !!get('acct');
const avatar = (a, on) => h('span', { cls: 'ava' + (on ? ' on' : '') }, a || '🙂');

let app = 'chess'; // одоо нээлттэй апп
let goHome = () => {}, view = 'lobby', L = null, cur = null, sel = [], busy = false, inviting = null, flip = false;
const code = { get: () => get('dad:join'), set: v => put('dad:join', v), del: () => del('dad:join') };

// ---- сервертэй холбоо: WebSocket «шинэ юм боллоо» гэж хэлнэ, унавал хэдэн секунд тутам өөрөө асууна
let ws, wsWait = 2000, wsT, pollT;
function connect() {
  clearTimeout(wsT); if (root.hidden || !signed() || ws) return;
  const s = ws = new WebSocket(new URL('api/dad/ws', document.baseURI).href.replace(/^http/, 'ws'));
  s.onopen = () => s.send(JSON.stringify(creds()));
  s.onmessage = e => { if (e.data === 'ok') { s.ok = true; wsWait = 2000; } else if (e.data === 'x') refresh(); };
  s.onclose = () => { if (ws === s) ws = null; wsT = setTimeout(connect, wsWait); wsWait = Math.min(60000, wsWait * 2); };
}
setInterval(() => { if (ws?.ok) ws.send('ping'); }, 30000);
function poll() { clearTimeout(pollT); if (root.hidden) return; pollT = setTimeout(async () => { if (!document.hidden) await refresh(); poll(); }, ws?.ok ? 25000 : 4000); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && !root.hidden) { refresh(); connect(); } });

let asking = 0;
async function refresh() {
  if (!signed() || root.hidden) return;
  if (view === 'lobby') {
    const n = ++asking, r = await call('lobby'); if (view !== 'lobby' || n !== asking) return;
    if (r.error) { if (!L) { L = { error: r.error }; lobby(); } return; }
    if (inviting) { const f = r.games.find(g => g.st === 'on' && !inviting.has(g.g)); if (f) { closeSheet(); toast(f.opp.name + ' урилгыг чинь хүлээж авлаа!'); return openGame(f); } }
    L = r; lobby();
  } else if (view === 'game' && !cur.bot && !busy) {
    const g = cur.g, r = await call('game', { g }); if (view !== 'game' || cur.g !== g || busy) return;
    if (r.error === 'gone') { toast(cur.st === 'ask' ? 'Урилгыг хүлээж авсангүй.' : ERR.gone); return toLobby(); }
    if (!r.error) show(r);
  }
}
const toLobby = () => { view = 'lobby'; cur = null; sel = []; stopBot(); closeSheet(); lobby(); refresh(); root.scrollTop = 0; };

// ---- нүүр
const record = r => r.n ? `${r.w} хожил · ${r.d} тэнцээ · ${r.l} хожигдол` : 'Тоглолт хийгээгүй';
function lobby() {
  const top = h('div', { cls: 'top' }, btn('‹ Гарах', close, 'g'), h('h1', {}, NAME[app]), h('div', { cls: 'row', style: 'gap:6px' }, mute(), btn('Дүрэм', () => rules(app), 'g')));
  const saved = botLoad(), me = L && !L.error && signed() ? L.me : null, out = [top];
  out.push(h('div', { cls: 'c rt' }, ic(ICON[app](), ''), h('div', {}, h('small', {}, 'Миний оноо'), h('div', {}, h('b', {}, String(me ? me[app].r : START))), h('small', {}, me ? record(me[app]) : ''))));
  out.push(h('div', { cls: 'two' }, btn('👋 Найзаа урих', invite), btn('🤖 Боттой тоглох', botSheet, 'r')));
  if (saved) out.push(h('button', { type: 'button', cls: 'c row', onclick: () => openGame(saved) }, ic(ICON[saved.game]()), h('span', { cls: 'gr', style: 'text-align:left' }, h('span', { cls: 'nm' }, 'Боттой тоглолтоо үргэлжлүүлэх'), h('small', {}, LEVEL[saved.level])), '›'));
  if (!signed()) out.push(h('div', { cls: 'c list', style: 'text-align:center' }, h('p', {}, code.get() ? 'Найз чинь тоглохоор урьсан байна! Account-тай болмогц тоглолт эхэлнэ.' : 'Найзтайгаа тоглож, оноотой болохын тулд account хэрэгтэй. Боттой бол account-гүй тоглож болно.'), h('div', { cls: 'two' }, btn('Account нээх', () => askName('reg')), btn('Нэвтрэх', () => askName('log'), 'g'))));
  else if (!L) out.push(h('p', { cls: 'st' }, 'Ачаалж байна...'));
  else if (L.error) out.push(h('div', { cls: 'c list', style: 'text-align:center' }, h('p', {}, ERR[L.error] || ERR.net), btn('Дахин оролдох', () => { L = null; lobby(); refresh(); })));
  else {
    const games = L.games.filter(g => g.game === app), turn = g => g.st === 'on' && g.turn === g.me, asks = games.filter(g => g.st === 'ask'), on = games.filter(g => g.st === 'on').sort((a, b) => turn(b) - turn(a)), end = games.filter(g => g.st === 'end').slice(0, 5);
    if (asks.length) out.push(h('h2', {}, 'Урилга'), h('div', { cls: 'list' }, asks.map(g => h('div', { cls: 'c row' + (g.asked ? '' : ' hot') }, ic(ICON[g.game]()), h('div', { cls: 'gr' }, h('span', { cls: 'nm' }, g.opp.name), h('small', {}, g.asked ? 'Хариу хүлээж байна' : 'Тоглохоор урьж байна')),
      g.asked ? btn('Болих', () => answer(g, false), 'g') : [btn('Тоглох', () => answer(g, true)), btn('Үгүй', () => answer(g, false), 'g')]))));
    if (on.length) out.push(h('h2', {}, 'Үргэлжилж буй тоглолт'), h('div', { cls: 'list' }, on.map(g => h('button', { type: 'button', cls: 'c row' + (turn(g) ? ' hot' : ''), onclick: () => openGame(g) }, ic(ICON[g.game]()), h('span', { cls: 'gr', style: 'text-align:left' }, h('span', { cls: 'nm' }, g.opp.name), h('small', {}, turn(g) ? '👉 Чиний нүүдэл' : g.left ? 'Найзын нүүдэл' : 'Найз 24 цаг нүүсэнгүй')), '›'))));
    out.push(h('h2', {}, 'Найзууд'));
    if (!L.friends.length) out.push(h('p', { cls: 'c' }, 'Найзгүй байна. «Найзаа урих» дараад линкээ илгээ. Урилгыг чинь хүлээж авсан хүн энд үлдэнэ.'));
    else out.push(h('div', { cls: 'list' }, L.friends.slice().sort((a, b) => b.on - a.on || a.name.localeCompare(b.name)).map(f => h('div', { cls: 'c row', style: 'padding:8px' }, avatar(f.ava, f.on), h('div', { cls: 'gr' }, h('span', { cls: 'nm' }, f.name), h('small', {}, `Оноо ${f[app].r} · ${f.on ? 'онлайн' : 'одоо байхгүй'}`)),
      btn('Тоглох', () => challenge(f.u, app)), h('button', { type: 'button', cls: 'x', 'aria-label': f.name + '-г найзаас хасах', onclick: () => sheet(h('p', { cls: 'big' }, 'Найзаас хасах уу?'), h('p', {}, f.name + ' жагсаалтаас хасагдана. Дахин найз болохын тулд шинээр урина.'), h('div', { cls: 'two' }, btn('Үгүй', closeSheet), btn('Хасах', async () => { closeSheet(); const r = await call('unfriend', { to: f.u }); if (r.error) toast(ERR[r.error] || ERR.net); refresh(); }, 'r'))) }, '✕')))));
    if (end.length) out.push(h('h2', {}, 'Сүүлийн тоглолтууд'), h('div', { cls: 'list' }, end.map(g => h('button', { type: 'button', cls: 'c row', style: 'padding:8px 12px', onclick: () => openGame(g) }, ic(ICON[g.game]()), h('span', { cls: 'gr', style: 'text-align:left' }, h('span', { cls: 'nm' }, g.opp.name), h('small', {}, result(g))), diff(g.dr)))));
  }
  page.className = 'w'; page.replaceChildren(...out);
}
const result = g => !g.win ? 'Тэнцсэн' : g.win === g.me ? 'Хожсон' : 'Хожигдсон';
const diff = d => h('span', { cls: 'rn ' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') }, (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d));
function rules(g) { sheet(h('p', { cls: 'big' }, NAME[g] + ': дүрэм'), h('ul', {}, RULES[g].map(t => h('li', {}, t))), h('p', {}, h('small', {}, 'Оноо: FIDE-ийн Elo томьёо. Бүгд 1200-аас эхэлнэ. Боттой тоглоход оноо өөрчлөгдөхгүй.')), btn('Ойлголоо', closeSheet)); }

// ---- найз урих
function invite() {
  if (!signed()) return askName('reg');
  const box = h('input', { maxlength: '8', placeholder: 'Найзын өгсөн код', 'aria-label': 'Урилгын код', autocomplete: 'off', autocapitalize: 'characters' });
  sheet(h('p', { cls: 'big' }, 'Найзаа урих'), h('p', {}, 'Линк үүсгээд найздаа илгээ.'), btn('Линк үүсгэх', () => makeInvite(app)),
    h('p', {}, 'Эсвэл найзынхаа кодыг оруул:'), h('form', { cls: 'row', onsubmit: e => { e.preventDefault(); const c = box.value.trim(); if (c) { closeSheet(); join(c); } } }, box, h('button', { cls: 'b' }, 'Орох')), btn('Хаах', closeSheet, 'g'));
}
async function makeInvite(game) {
  const r = await call('invite', { game }); if (r.error) return toast(ERR[r.error] || ERR.net);
  const url = `${location.origin}${location.pathname}?dad=${r.code}&t=${game}`, text = `${NAME[game]} тоглоё! Линкийг нээгээд надтай тоглоорой.`;
  const link = h('input', { readonly: '', value: url, 'aria-label': 'Урилгын линк', onclick: e => e.target.select() });
  sheet(h('p', { cls: 'big' }, NAME[game] + ' тоглох урилга'), h('p', {}, 'Энэ линкийг найздаа илгээ. Нээхэд нь та хоёр найз болж, тоглолт эхэлнэ.'), link,
    h('div', { cls: 'two' }, btn('Хуулах', async () => { try { await navigator.clipboard.writeText(url); toast('Линк хуулагдлаа'); } catch (e) { link.select(); document.execCommand('copy'); } }), navigator.share ? btn('Илгээх', () => navigator.share({ title: NAME[game], text, url }).catch(() => {})) : btn('Хаах', closeSheet, 'g')),
    h('p', {}, 'Код: ', h('b', { style: 'letter-spacing:3px' }, r.code)), h('small', {}, 'Нэг урилгыг нэг найз ашиглана. 7 хоног хүчинтэй.'), navigator.share ? btn('Хаах', closeSheet, 'g') : '');
  inviting = new Set((L?.games || []).map(g => g.g));
}
async function join(c) {
  const r = await call('join', { code: c });
  if (r.error) { if (r.error !== 'net' && r.error !== 'auth') code.del(); return toast(ERR[r.error] || ERR.net); }
  code.del(); openId(r.g);
}
async function openId(g) { const r = await call('game', { g }); if (r.error) { toast(ERR[r.error] || ERR.net); return refresh(); } openGame(r); }
async function challenge(to, game) { const r = await call('challenge', { to, game }); if (r.error) return toast(ERR[r.error] || ERR.net); openId(r.g); }
async function answer(g, yes) { const r = await call('answer', { g: g.g, yes }); if (r.error) { toast(ERR[r.error] || ERR.net); return refresh(); } if (r.g) openId(r.g); else refresh(); }

// ---- бот
let worker, botN = 0, botT;
const botSave = () => put('dad:bot:' + cur.game, JSON.stringify(cur));
const botLoad = () => { try { const b = JSON.parse(get('dad:bot:' + app)); return b && GAMES[b.game] && b.st === 'on' && replay(b.game, b.list) ? b : null; } catch (e) { return null; } };
function stopBot() { botN++; clearTimeout(botT); worker?.terminate(); worker = null; }
function botSheet() {
  let level = 1, side = 1; const game = app;
  const draw = () => { const pick = (v, now, t, f) => btn(t, () => { f(v); draw(); }, v === now ? 'on' : 'g', { 'aria-pressed': String(v === now) });
    sheet(h('p', { cls: 'big' }, 'Боттой тоглох'), h('div', { style: 'display:grid;gap:8px' }, [1, 2, 3].map(l => pick(l, level, LEVEL[l], v => level = v))), h('div', { cls: 'two' }, pick(1, side, 'Цагаан (эхэлнэ)', v => side = v), pick(-1, side, 'Хөх', v => side = v)),
      btn('Эхлэх', () => { closeSheet(); openGame({ bot: true, game, level, me: side, list: [], st: 'on', win: null, why: null }); botSave(); }, 'r'), btn('Хаах', closeSheet, 'g')); };
  draw();
}
function botTurn() {
  const c = cur, n = ++botN, done = s => { if (n === botN && cur === c && s) local(s); };
  botT = setTimeout(() => {
    const plain = () => import('./bot.js').then(m => done(m.think(c.game, c.list, c.level)));
    try { worker ||= new Worker(new URL('bot.js', import.meta.url), { type: 'module' }); worker.onmessage = e => { if (e.data.id === n) done(e.data.s); }; worker.onerror = () => { worker = null; plain(); }; worker.postMessage({ id: n, game: c.game, list: c.list, level: c.level }); } catch (e) { plain(); }
  }, 450);
}
function local(s) { // ботын тоглолтын нүүдэл
  const list = [...cur.list, s], p = replay(cur.game, list);
  const next = { ...cur, list }; if (p.over) Object.assign(next, { st: 'end', win: p.over.win, why: p.over.why });
  show(next); botSave();
}

// ---- хөлөг
function openGame(g) { closeSheet(); view = 'game'; app = g.game; cur = null; flip = false; root.scrollTop = 0; show(g); }
function show(g) {
  const old = cur, same = old && old.g === g.g && !!old.bot === !!g.bot;
  if (same && !g.bot && g.list.length < old.list.length) return; // хоцорсон хариу
  const moved = same && g.list.length > old.list.length, fresh = !same || moved || g.list.length !== old.list.length;
  if (fresh) sel = [];
  cur = g; cur.turn = g.list.length % 2 ? -1 : 1;
  const P = pos(); board(P, moved);
  if (g.st === 'end' && (!same || old.st !== 'end')) setTimeout(() => { if (cur === g || cur?.g === g.g && cur?.st === 'end') finale(); }, same ? 700 : 0);
  if (g.bot && g.st === 'on' && cur.turn !== g.me) botTurn();
}
let memo = {}; const pos = () => { const k = cur.game + cur.list.join(' '); return memo.k === k ? memo.p : (memo = { k, p: replay(cur.game, cur.list) }).p; };
function finale() {
  const g = cur, won = g.win === g.me; if (sheetEl) closeSheet();
  snd.play(!g.win ? 'quest' : won ? 'level' : 'down'); if (won) for (let i = 0; i < 4; i++) setTimeout(() => { if (!root.hidden) burst(innerWidth * (.2 + Math.random() * .6), innerHeight * (.2 + Math.random() * .3), 34, 190); }, i * 320);
  sheet(h('p', { cls: 'big' }, !g.win ? '🤝 Тэнцлээ' : won ? '🎉 Хожлоо!' : 'Энэ удаа хожигдлоо'), h('p', {}, WHY[g.why] || ''), g.bot ? '' : h('p', {}, 'Оноо: ', h('b', {}, String(g.you.r)), ' ', diff(g.dr)),
    h('div', { cls: 'two' }, btn('Дахин тоглох', () => g.bot ? (closeSheet(), openGame({ ...g, list: [], st: 'on', win: null, why: null, me: -g.me }), botSave()) : challenge(g.opp.u, g.game)), btn('Нүүр', toLobby, 'g')), btn('Хөлгийг харах', closeSheet, 'g'));
}
function lost(P, t) { // t талын идүүлсэн дүрсүүд
  const G = GAMES[cur.game], n = {}; for (const p of G.start().b) if (p * t > 0) n[p * t] = (n[p * t] || 0) + 1;
  for (const p of P.s.b) if (p * t > 0) n[cur.game === 'chess' ? p * t : 1]--;
  return Object.entries(n).flatMap(([p, k]) => Array(Math.max(0, k)).fill(p * t));
}
function strip(P, t, who, rating, on) {
  const turn = cur.st === 'on' && P.s.t === t;
  return h('div', { cls: 'pl' + (turn ? ' t' : '') }, avatar(who.ava, on), h('div', { cls: 'gr' }, h('span', { cls: 'nm' }, who.name), h('div', { cls: 'cap' }, lost(P, -t).map(p => h('i', { html: piece(cur.game, p) })))), rating ? h('span', { cls: 'rn' }, String(rating)) : '');
}
function board(P, moved) {
  const g = cur, G = GAMES[g.game], n = G.size, { s, ms, last } = P, my = g.st === 'on' && s.t === g.me && !busy, up = (g.me === -1) !== flip;
  const cand = my && sel.length ? ms.filter(m => (m.path || [m.from, m.to]).slice(0, sel.length).join() === sel.join()) : [];
  const step = m => m.path ? m.path[sel.length] : m.to, to = new Map(cand.map(m => [step(m), m])), b = s.b.slice();
  const ghost = new Set(); if (sel.length > 1) { b[sel.at(-1)] = b[sel[0]]; b[sel[0]] = 0; cand[0].take.slice(0, sel.length - 1).forEach(i => ghost.add(i)); }
  const must = my && !sel.length && g.game === 'draughts' && ms[0]?.cap ? new Set(ms.map(m => m.from)) : new Set(), ck = G.inCheck(s) ? b.indexOf(6 * s.t) : -1;
  const cells = []; for (let k = 0; k < n * n; k++) {
    const i = up ? n * n - 1 - k : k, p = b[i], isDk = ((i / n | 0) + i % n) & 1, t = to.has(i), lbl = `${isDk || n === 8 ? G.name(i) : ''} ${p ? (p > 0 ? 'цагаан ' : 'хөх ') + PNAME[g.game][Math.abs(p)] : 'хоосон'}${t ? ', нүүж болно' : ''}`;
    const cls = `sq ${isDk ? 'dk' : 'lt'}${sel.at(-1) === i ? ' sel' : i === ck ? ' ck' : must.has(i) ? ' can' : last && !sel.length && (last.from === i || last.to === i) ? ' hi' : ''}${t ? ' to' + (p ? ' eat' : '') : ''}${ghost.has(i) ? ' gh' : ''}`;
    const kids = [p ? h('span', { cls: 'p', html: piece(g.game, p) }) : '', n === 8 && k >= 56 ? h('span', { cls: 'co' }, 'abcdefgh'[i % 8]) : '', n === 8 && k % 8 === 0 ? h('span', { cls: 'co l' }, String(8 - (i >> 3))) : ''];
    cells.push(n === 10 && !isDk ? h('div', { cls }) : h('button', { type: 'button', cls, 'data-i': i, 'aria-label': lbl, onclick: () => tap(i) }, kids));
  }
  const grid = h('div', { cls: 'bd', style: `grid-template-columns:repeat(${n},1fr)` }, cells), focus = document.activeElement?.dataset?.i;
  const me = { name: get('nick') || 'Чи', ava: get('ava') }, opp = g.bot ? { name: 'Бот', ava: '🤖' } : g.opp;
  const wait = g.bot ? 'Бот бодож байна...' : `${g.opp.name} нүүхийг хүлээж байна` + (g.opp.on ? '' : g.left ? ` (${Math.ceil(g.left / 36e5)} цаг)` : '');
  const text = g.st === 'ask' ? `${g.opp.name} урилгыг хүлээж авахыг хүлээж байна` : g.st === 'end' ? result(g) + '. ' + (WHY[g.why] || '') : s.t === g.me ? (ck >= 0 ? '⚠️ Шах! Чиний нүүдэл' : must.size ? 'Чиний нүүдэл. Заавал иднэ!' : 'Чиний нүүдэл') : wait;
  const acts = [];
  if (g.st === 'end') acts.push(btn('Үр дүн', finale), btn('Нүүр', toLobby, 'g'));
  else if (g.st === 'ask') acts.push(btn('Болих', async () => { await call('answer', { g: g.g, yes: false }); toLobby(); }, 'g'), btn('Нүүр', toLobby, 'g'));
  else if (g.bot) acts.push(btn('↶ Буцаах', undo, 'g', { disabled: !g.list.some((_, i) => (i % 2 ? -1 : 1) === g.me) }), btn('Бууж өгөх', () => giveUp(), 'g'));
  else {
    if (g.offer === 'opp') acts.push(btn('🤝 Тэнцээ зөвшөөрөх', () => send('draw')), btn('Татгалзах', () => send('draw', { no: true }), 'g'));
    else acts.push(btn(g.offer === 'me' ? 'Тэнцээ санал болгосон' : '🤝 Тэнцэх үү?', () => send('draw'), 'g', { disabled: !!g.offer || !g.canOffer }), btn(g.list.length < 2 ? 'Цуцлах' : 'Бууж өгөх', () => giveUp(), 'g'));
    if (!g.left && g.turn !== g.me) acts.unshift(btn(g.list.length < 2 ? 'Цуцлах' : 'Хожлоо авах', () => send('claim')));
  }
  page.className = 'w s' + size;
  page.replaceChildren(h('div', { cls: 'top' }, btn('‹', toLobby, 'g', { 'aria-label': 'Буцах' }), h('h1', {}, NAME[g.game]), h('div', { cls: 'row', style: 'gap:5px' }, sizeBtn(), mute(), btn('⇅', () => { flip = !flip; board(pos()); }, 'g i', { 'aria-label': 'Хөлгийг эргүүлэх' }), btn('?', () => rules(g.game), 'g i', { 'aria-label': 'Дүрэм' }))),
    strip(P, -g.me, opp, g.bot ? LEVEL[g.level] : g.opp[g.game].r, !g.bot && g.opp.on), grid, strip(P, g.me, me, g.bot ? '' : g.you.r), h('p', { cls: 'st', role: 'status' }, text), h('div', { cls: 'two' }, acts));
  if (focus != null) grid.querySelector(`[data-i="${focus}"]`)?.focus({ preventScroll: true });
  if (moved && last && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const at = i => grid.children[up ? n * n - 1 - i : i].getBoundingClientRect(), end = at(last.to), path = last.path || [last.from, last.to], el = grid.querySelector(`[data-i="${last.to}"] .p`);
    if (el && !skipAnim) { el.style.zIndex = 9; el.parentNode.style.zIndex = 9; el.animate(path.map(i => { const r = at(i); return { transform: `translate(${r.x - end.x}px,${r.y - end.y}px)` }; }), { duration: 180 * (path.length - 1) + 60, easing: 'ease-in-out' }).onfinish = () => { el.parentNode.style.zIndex = ''; }; }
  }
  if (moved && last) impact(P, i => grid.children[up ? n * n - 1 - i : i].getBoundingClientRect(), last, skipAnim ? 0 : 180 * ((last.path || [0, 0]).length - 1) + 40, ck >= 0);
  skipAnim = false;
}
// нүүдлийн дуу; идэгдсэн дүрс хэлтэрхий болж үсэрнэ
function impact(P, at, last, ms, check) {
  const was = replay(cur.game, cur.list.slice(0, -1)).s.b, side = Math.sign(was[last.from]), dead = was.flatMap((p, i) => p && Math.sign(p) !== side && Math.sign(P.s.b[i]) !== Math.sign(p) ? [i] : []);
  setTimeout(() => { if (root.hidden) return; snd.play(dead.length ? 'bonk' : 'put'); if (check) snd.play('horn');
    for (const i of dead) { const r = at(i), x = r.x + r.width / 2, y = r.y + r.height / 2, C = side > 0 ? ['#2f6fb0', '#7fb6e8', '#f0c24b'] : ['#fff8ea', '#e2cfa8', '#f0c24b']; for (let k = 0; k < 16; k++) { const a = Math.random() * 6.28, d = r.width * (.5 + Math.random()); fx(x, y, Math.cos(a) * d, Math.sin(a) * d + 14, '', `width:${5 + k % 3 * 3}px;height:${5 + k % 2 * 4}px;background:${C[k % 3]};border-radius:${k % 2 ? '50%' : '2px'}`, 520 + Math.random() * 300); } }
  }, ms);
}
let skipAnim = false;
function tap(i) {
  const g = cur, { s, ms } = pos(); if (g.st !== 'on' || s.t !== g.me || busy) return;
  const pathOf = m => m.path || [m.from, m.to], cand = sel.length ? ms.filter(m => pathOf(m).slice(0, sel.length).join() === sel.join()) : [], hit = cand.filter(m => pathOf(m)[sel.length] === i);
  if (hit.length) {
    if (hit[0].pr) return sheet(h('p', { cls: 'big' }, 'Хүү юу болох вэ?'), h('div', { cls: 'two' }, hit.map(m => h('button', { type: 'button', cls: 'b g', onclick: () => { closeSheet(); commit(m); } }, h('span', { html: piece('chess', m.pr * g.me), style: 'display:block;width:64px;margin:auto' }), PNAME.chess[m.pr]))));
    if (hit.length === 1) { skipAnim = sel.length > 1 && pathOf(hit[0]).length === sel.length + 1; return commit(hit[0]); }
    sel = [...sel, i];
  } else if (s.b[i] * g.me > 0 && sel[0] !== i) {
    if (ms.some(m => m.from === i)) sel = [i];
    else { sel = []; toast(g.game === 'draughts' && ms[0].cap ? 'Хамгийн олон дүрс идэх нүүдлээ хийх ёстой. Шар хүрээтэй дүрсээ сонго.' : G_check(s) ? 'Шах! Эхлээд ноёноо хамгаал.' : 'Энэ дүрс одоо нүүж чадахгүй.'); }
  } else sel = [];
  board(pos());
}
const G_check = s => GAMES[cur.game].inCheck(s);
function commit(m) {
  sel = [];
  if (cur.bot) return local(m.s);
  const g = cur, ply = g.list.length; busy = true; show({ ...g, list: [...g.list, m.s] });
  call('move', { g: g.g, ply, s: m.s }).then(r => { busy = false; if (cur?.g !== g.g || view !== 'game') return; if (r.error) { toast(ERR[r.error] || 'Нүүдэл бүртгэгдсэнгүй.'); cur = g; board(pos()); refresh(); } else show(r); });
}
async function send(act, body = {}) {
  const g = cur.g, r = await call(act, { g, ...body }); if (cur?.g !== g || view !== 'game') return;
  if (r.error === 'gone') { toast('Тоглолт цуцлагдлаа.'); return toLobby(); }
  if (r.error) return toast(ERR[r.error] || ERR.net); show(r);
}
function undo() { stopBot(); const l = cur.list.slice(); do l.pop(); while (l.length && (l.length % 2 ? -1 : 1) !== cur.me); cur = { ...cur, list: l, turn: cur.me }; sel = []; board(pos()); if (!l.length && cur.me === -1) botTurn(); botSave(); }
function giveUp() {
  const free = !cur.bot && cur.list.length < 2;
  sheet(h('p', { cls: 'big' }, free ? 'Тоглолтыг цуцлах уу?' : 'Бууж өгөх үү?'), h('p', {}, free ? 'Оноо өөрчлөгдөхгүй.' : cur.bot ? 'Бот хожсонд тооцно.' : 'Найз чинь хожиж, чиний оноо хасагдана.'), h('div', { cls: 'two' }, btn('Үргэлжлүүлэх', closeSheet), btn(free ? 'Цуцлах' : 'Бууж өгөх', () => { closeSheet(); if (cur.bot) { stopBot(); show({ ...cur, st: 'end', win: -cur.me, why: 'resign' }); botSave(); } else send('resign'); }, 'r')));
}

// ---- нээх, хаах
function close() { root.hidden = true; snd.music(); clearTimeout(pollT); clearTimeout(wsT); stopBot(); closeSheet(); const s = ws; ws = null; if (s) { s.onclose = null; s.close(); } goHome(); }
async function enter() { connect(); if (code.get() && signed()) { await join(code.get()); if (view === 'game') return; } refresh(); }
export function open(home, which) { goHome = home; if (GAMES[which]) app = which; root.hidden = false; snd.music('hall'); L = null; view = 'lobby'; cur = null; lobby(); enter(); poll(); }
// account нээж, нэвтэрч дуусмагц үргэлжлүүлнэ
let was = signed(); new MutationObserver(() => { if (signed() !== was) { was = signed(); L = null; if (!root.hidden && view === 'lobby') { lobby(); enter(); } } }).observe(document.getElementById('ask'), { attributes: true });
