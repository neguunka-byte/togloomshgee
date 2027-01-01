// 🎨 Монгол үндэсний загвартай хөлөг, дүрсүүд (өөрсдөө зурсан SVG)
// Өнгө CSS хувьсагчаас: --a бие, --b сүүдэр, --c чимэг, --d хоёр дахь чимэг, --f нүүр, --o хүрээ
const g = (s, extra = '') => `<g fill="var(--a)" stroke="var(--o)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${extra}>${s}</g>`;
// суурь: алтан зурвастай бадам цэцгэн суурь
const base = '<path d="M20 95q-3-9 6-11h48q9 2 6 11Z" fill="var(--b)"/><path d="M26 84q0-5 5-5h38q5 0 5 5Z" fill="var(--c)"/><path d="M29 95q0-6 6-6t6 6q1-6 9-6t9 6q0-6 6-6t6 6" fill="none" stroke="var(--c)" stroke-width="2"/>';
const face = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--f)"/>`;
const eyes = (x, y, w) => `<path d="M${x - w - 2} ${y}h4M${x + w - 2} ${y}h4" stroke="#2a1a12" stroke-width="2.6"/>`;
const art = {
  // Хүү: тоорцогтой, дээлтэй хүү
  1: g(`${base}<path d="M31 80q1-25 19-25t19 25Z"/><path d="M50 56q8 5 5 12h12l-1-5q-5-8-16-7Z" fill="var(--b)" stroke="none"/><path d="M32 71h36l1 6H31Z" fill="var(--d)" stroke-width="2"/>${face(50, 46, 12)}${eyes(50, 47, 4)}<path d="M34 41q1-13 16-15 15 2 16 15-16 5-32 0Z" fill="var(--c)"/><path d="M36 39q14 4 28 0l1-3q-15 4-30 0Z" fill="var(--d)" stroke="none"/><circle cx="50" cy="23" r="4" fill="var(--d)"/>`),
  // Тэрэг: гэр тэрэг
  4: g(`<path d="M12 64h76v8H12Z" fill="var(--c)"/><path d="M19 64V43h62v21Z"/><path d="M15 43q9-19 27-21h16q18 2 27 21Z"/><path d="M40 22q0-7 10-7t10 7Z" fill="var(--c)"/><path d="M34 43l10-21M66 43L56 22" fill="none" stroke="var(--b)" stroke-width="2.4"/><path d="M19 50h62" fill="none" stroke="var(--c)" stroke-width="3.5"/><path d="M43 64V47h14v17Z" fill="var(--d)"/><path d="M50 47v17" stroke="var(--c)" stroke-width="2"/><g fill="var(--b)"><circle cx="29" cy="80" r="15"/><circle cx="71" cy="80" r="15"/></g><path d="M29 67v26M16 80h26M20 71l18 18M38 71L20 89M71 67v26M58 80h26M62 71l18 18M80 71L62 89" stroke="var(--c)" stroke-width="2.6"/><g fill="var(--c)" stroke-width="2"><circle cx="29" cy="80" r="4.5"/><circle cx="71" cy="80" r="4.5"/></g>`),
  // Морь: босоо дэлтэй, хазаартай монгол адуу
  2: g(`${base}<path d="M30 80q-1-15 9-25-8 3-13 9-9 2-11-6 1-8 10-14l9-15 2-11 8 7q24-1 30 24 3 14-2 31Z"/><path d="M36 18l8 7q24-1 30 24 3 14-2 31h-9q5-21-1-34-6-13-22-15Z" fill="var(--b)" stroke-width="2.4"/><path d="M50 27l-3 7M59 31l-5 7M66 38l-7 5M71 48l-8 3M73 59l-8 1M73 70l-9-1" stroke="var(--o)" stroke-width="2.2" fill="none"/><path d="M24 45l10 12M35 29q10 8 9 24M29 51q7-1 15 2" fill="none" stroke="var(--d)" stroke-width="3.4"/><circle cx="35" cy="39" r="2.6" fill="#2a1a12" stroke="none"/><path d="M19 58l4-1" stroke-width="2.4"/><path d="M33 72q17 7 41 0v7H31Z" fill="var(--d)" stroke-width="2"/><circle cx="52" cy="76" r="4" fill="var(--c)" stroke-width="2"/>`),
  // Тэмээ: хоёр бөхт тэмээ
  3: g(`${base}<path d="M27 80l2-22q-8 2-12-7l-4-16-5-2q-4-5 1-9 6-5 12-1 4 3 4 9l1 11q2 6 6 4 2-19 10-19 7 1 9 16 3-17 11-17 9 1 11 19 11 3 11 15l1 19h-8l-3-17q-3 2-7 2l1 15h-8l-2-15H42l-3 15Z"/><path d="M32 46q2-18 10-18 5 1 8 13-9 6-18 5ZM53 42q3-15 9-15 7 1 10 17-10 5-19-2Z" fill="var(--b)" stroke-width="2.4"/><path d="M41 44h16l4 15q-12 5-24 0Z" fill="var(--d)" stroke-width="2.4"/><path d="M43 51l6-5 6 5-6 6Z" fill="var(--c)" stroke="none"/><path d="M19 42q0 11 7 15M17 33l4 20" fill="none" stroke="var(--b)" stroke-width="4"/><path d="M9 30l11 3" stroke="var(--d)" stroke-width="2.6"/><circle cx="14" cy="26" r="2" fill="#2a1a12" stroke="none"/><path d="M83 60q6 4 4 12" fill="none"/>`),
  // Бэрс (хатан): эвэр үстэй, өндөр малгайтай халх хатан
  5: g(`${base}<path d="M25 80q0-15 8-22-9 0-10-6 9-5 27-5t27 5q-1 6-10 6 8 7 8 22Z"/><path d="M41 47l9 33 9-33Z" fill="var(--d)" stroke-width="2.4"/><path d="M50 55v22" stroke="var(--c)" stroke-width="3"/><path d="M36 26Q14 23 9 42q-1 11 9 13 5-15 20-17ZM64 26q22-3 27 16 1 11-9 13-5-15-20-17Z" fill="#33231c"/><path d="M13 36l14 6M11 45l11 4M87 36l-14 6M89 45l-11 4" stroke="var(--c)" stroke-width="3"/><path d="M18 55l-3 14 9-1ZM82 55l3 14-9-1Z" fill="var(--c)" stroke-width="2"/>${face(50, 38, 12)}${eyes(50, 39, 4.5)}<path d="M47 45h6" stroke="#c0392b" stroke-width="2.6"/><path d="M35 31q1-10 9-12l6-13 6 13q8 2 9 12-15-6-30 0Z" fill="var(--c)"/><path d="M36 31q14-6 28 0" fill="none" stroke="var(--d)" stroke-width="4"/><circle cx="50" cy="20" r="3.4" fill="var(--d)" stroke-width="1.6"/><circle cx="50" cy="6" r="3.5" fill="var(--d)" stroke-width="2"/>`),
  // Ноён: сэнтийд заларсан, сахалтай ноён
  6: g(`${base}<path d="M16 80V42q0-9 9-9l25-20 25 20q9 0 9 9v38Z" fill="var(--c)"/><path d="M23 78V46q0-6 6-6l21-17 21 17q6 0 6 6v32Z" fill="var(--d)" stroke-width="2"/><path d="M22 80q1-24 28-24t28 24Z"/><path d="M50 57q12 5 10 17h17q-4-17-27-17Z" fill="var(--b)" stroke="none"/><path d="M24 71h52l2 8H22Z" fill="var(--c)" stroke-width="2"/><path d="M44 70h12v9H44Z" fill="var(--d)" stroke-width="2"/>${face(50, 43, 14)}${eyes(50, 42, 5)}<path d="M38 41q-5 7-2 13M62 41q5 7 2 13" fill="none" stroke="#33231c" stroke-width="4"/><path d="M50 47q-7-2-11 4 6 2 8 0l-1 7 4 8 4-8-1-7q2 2 8 0-4-6-11-4Z" fill="#33231c" stroke="none"/><path d="M33 37q-1-16 17-19 18 3 17 19-17-7-34 0Z"/><path d="M31 38q19-9 38 0l1-7q-20-9-40 0Z" fill="var(--b)" stroke-width="2.4"/><path d="M46 19l4-14 4 14Z" fill="var(--d)" stroke-width="2.4"/><circle cx="50" cy="28" r="3.5" fill="var(--c)" stroke-width="1.8"/>`),
};
// Даам: хүү = гэрийн тооно, ноён = гал, нар, сар
const disc = s => `<circle cx="50" cy="55" r="41" fill="var(--b)" stroke="var(--o)" stroke-width="3"/><circle cx="50" cy="49" r="41" fill="var(--a)" stroke="var(--o)" stroke-width="3"/>${s}`;
const spokes = Array.from({ length: 12 }, (_, i) => `<path d="M50 29V15" transform="rotate(${i * 30} 50 49)"/>`).join('');
const men = {
  1: disc(`<circle cx="50" cy="49" r="33" fill="none" stroke="var(--c)" stroke-width="5"/><g stroke="var(--b)" stroke-width="3.4">${spokes}</g><circle cx="50" cy="49" r="19" fill="var(--d)" stroke="var(--c)" stroke-width="4"/><path d="M50 31v36M32 49h36" stroke="var(--c)" stroke-width="4"/>`),
  2: disc(`<circle cx="50" cy="49" r="35" fill="var(--d)" stroke="var(--c)" stroke-width="6"/><g fill="var(--c)"><path d="M29 54a21 18 0 0 0 42 0 24 16 0 0 1-42 0Z"/><circle cx="50" cy="52" r="9"/><path d="M50 40q-12-3-10-13 3 4 5 3 0-8 5-12 5 4 5 12 2 1 5-3 2 10-10 13Z"/><path d="M33 75h34l-3 5H36Z"/></g>`),
};
// Энгийн (сонгодог) шатрын дүрс: хүү, морь, тэмээ, тэрэг, бэрс, ноён
const ezArt={
1:'<circle cx="50" cy="31" r="13"/><path d="M50 46q-9 15-21 31h42Q59 61 50 46Z"/><path d="M37 43h26q4 0 4 4t-4 4H37q-4 0-4-4t4-4Z"/>',
2:'<path d="M31 78c0-15 15-20 17-31-5 5-11 6-15 10-5 6-15 3-14-6 1-6 8-11 10-19 2-7 7-12 13-14l2-10 9 8c19 2 30 18 29 42 0 8-1 14-3 20Z"/><path class="n" d="M58 23c11 7 16 20 14 42"/><circle class="d" cx="40" cy="32" r="3.2"/><circle class="d" cx="26" cy="50" r="2"/>',
3:'<circle cx="50" cy="14" r="5.5"/><path d="M50 20c13 9 19 19 17 29-1 6-5 9-8 10H41c-3-1-7-4-8-10-2-10 4-20 17-29Z"/><path class="n" d="M50 31v17M42 39h16"/><path d="M41 64q0 8-9 14h36q-9-6-9-14Z"/><path d="M36 57h28q4 0 4 4t-4 4H36q-4 0-4-4t4-4Z"/>',
4:'<path d="M26 18h11v8h8v-8h10v8h8v-8h11v17q0 4-4 6l-5 3 3 24 5 10H27l5-10 3-24-5-3q-4-2-4-6Z"/><path class="n" d="M34 44h32M32 68h36"/>',
5:'<path d="M31 62 17 32l17 16 1-25 11 23 4-27 4 27 11-23 1 25 17-16-14 30q-3 8 2 16H29q5-8 2-16Z"/><circle cx="17" cy="30" r="5"/><circle cx="35" cy="21" r="5"/><circle cx="50" cy="16" r="5"/><circle cx="65" cy="21" r="5"/><circle cx="83" cy="30" r="5"/><path class="n" d="M32 62q18-6 36 0M31 70q19-6 38 0"/>',
6:'<path d="M46 6h8v6h7v8h-7v9h-8v-9h-7v-8h7Z"/><path d="M50 43C55 28 84 27 84 46c0 11-12 16-15 23v9H31v-9c-3-7-15-12-15-23 0-19 29-18 34-3Z"/><path d="M50 27c8 7 8 15 0 25-8-10-8-18 0-25Z"/><path class="n" d="M50 52v14M32 69q18-6 36 0"/>'};
const ezBase = '<path d="M28 77h44q6 0 6 6v3q0 4-4 4H26q-4 0-4-4v-3q0-6 6-6Z"/>';
// шатрын дүрсийн загвар: true = энгийн, false = монгол
export const look = { ez: true };
export const piece = (game, p) => game === 'chess' && look.ez ? `<svg class="pc ez ${p > 0 ? 'wt' : 'bk'}" viewBox="0 0 100 100" aria-hidden="true">${ezArt[Math.abs(p)]}${ezBase}</svg>` : `<svg class="pc ${p > 0 ? 'wt' : 'bk'}" viewBox="0 0 100 100" aria-hidden="true">${(game === 'chess' ? art : men)[Math.abs(p)]}</svg>`;

// Хөлгийн хүрээ: улаан дээр алтан алхан хээ, булан бүрт өлзий хээ
const meander = '<path d="M0 25H25V8H8V18H17" />';
const ulzii = '<path d="M15 4L26 15 15 26 4 15ZM10 9l11 11M20 9L9 20M15 4v0" />';
const edge = [[30, 0, 0], [60, 30, 90], [30, 60, 180], [0, 30, 270]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a} 15 15)">${meander}<path d="M25 25h5"/></g>`).join('');
const corner = [[0, 0], [60, 0], [0, 60], [60, 60]].map(([x, y]) => `<g transform="translate(${x} ${y})">${ulzii}</g>`).join('');
const frame = `<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90"><path d="M0 0h90v90H0Z" fill="#8f1d22"/><g fill="none" stroke="#f0c24b" stroke-width="2.8" stroke-linejoin="miter">${edge}${corner}</g></svg>`;
const css = `
.pc{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 1.5px 1px #0005)}
.pc.wt{--a:#fff6df;--b:#dcc193;--c:#e9ae2c;--d:#c8342f;--f:#f6cfa0;--o:#4a2b17}
.pc.bk{--a:#27468f;--b:#16285c;--c:#f0c24b;--d:#2fa39a;--f:#e9b27e;--o:#0a1230}
.bd{border:clamp(16px,4.6vmin,26px) solid #8f1d22;--fr:url("data:image/svg+xml,${encodeURIComponent(frame)}");border-image:var(--fr) 30 round;border-radius:0;box-shadow:0 0 0 3px #f0c24b,0 0 0 6px #5d0f14,0 16px 34px #0008;background:#8f1d22}
.pc.ez{fill:#fffaf0;stroke:#33241a;stroke-width:4;stroke-linejoin:round;stroke-linecap:round}.pc.ez.bk{fill:#35302e;stroke:#100c0a}.pc.ez .n{fill:none}.pc.ez .d{fill:#33241a;stroke:none}.pc.ez.bk .n{stroke:#f3e3c3}.pc.ez.bk .d{fill:#f3e3c3}
.bd .lt{background-color:#f3dfb2}.bd .dk{background-color:#62a096}
#dad .cap .pc.ez.bk{stroke:#f3e3c3;stroke-width:5;fill:#1c1816}
#dad .bd.ezb{border-image:none;border-style:solid;border-color:#6b4226 #55331c #472a16 #613b21;background:#55331c}.bd.ezb .lt{background-color:#f0d9b5}.bd.ezb .dk{background-color:#b9875a}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
