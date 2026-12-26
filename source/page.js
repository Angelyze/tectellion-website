{
/* ---------- Content ---------- */
const NAME = 'Tectellion';
const TEAM = [ // label, full title, main colour, shade colour: two strands of the rope for each person
  ['Product and design', 'product designer', 0, 1], ['Web', 'full-stack engineer', 3, 6],
  ['Mobile', 'mobile engineer', 2, 9], ['AI and data', 'AI and data engineer', 7, 8], ['Cloud', 'cloud engineer', 5, 4]];
const TRI = [[0, 1], [2, 3, 4]], MARK = [[0], [1, 2], [3, 4, 5], [6, 7, 8, 9]];
/* Price for one person for one month. Every extra person and every longer period lowers it. */
const number = v => String(v).replace(/\B(?=(\d{3})+$)/g, ',');   // 14400 becomes 14,400
const PRICE = 6000, PER_EXTRA_PERSON = 200, BY_MONTHS = { 1: 0, 3: 400, 6: 800, 12: 1200 };
const price = (people, months) => PRICE - PER_EXTRA_PERSON * (people - 1) - BY_MONTHS[months];
const WAYS = [
  { t: 'Dedicated team', p: 'A full team works only on your product. You set the priorities and talk to everyone directly.', q: 'Best when the product will keep growing.',
    us: [[0, 50, 16], [1, 77, 33], [3, 77, 67], [4, 50, 84], [2, 23, 67]], you: [[23, 33]] },
  { t: 'Team extension', p: 'One or two of our specialists join the developers you already have and work the way you work.', q: 'Best when a skill is missing or time is short.',
    us: [[1, 50, 50], [3, 74, 79.3]], you: [[26, 20.7], [50, 20.7], [74, 20.7], [26, 50], [74, 50], [26, 79.3], [50, 79.3]] },
  { t: 'Full project', p: 'You bring the goal. We plan it, design it, build it, launch it and hand everything over.', q: 'Best when you have no technical team yet.',
    us: TRI.flatMap((row, y) => row.map((r, x) => [r, 50 + (x - (row.length - 1) / 2) * 27, 34 + y * 32])), you: [] }];
const SERVICES = [
  ['Custom software', 'Tools built around the way your company works.'],
  ['Web applications', 'Portals, dashboards and platforms that run in the browser.'],
  ['Mobile apps', 'iOS and Android, native or from one shared code base.'],
  ['AI development', 'Assistants, agents and search that use your own data.'],
  ['SaaS products', 'Accounts, billing and everything behind a subscription.'],
  ['First versions', 'An MVP that real customers can use, so you learn early.'],
  ['Online stores', 'Shopify, WooCommerce or a store built from scratch.'],
  ['Cloud and DevOps', 'Moves to AWS, Azure or Google Cloud, with automatic releases.'],
  ['Data engineering', 'Clean, connected data that reports and AI can rely on.'],
  ['UX and UI design', 'Research, prototypes and screens that people understand.'],
  ['Software testing', 'Manual and automated tests before every release.'],
  ['Legacy modernization', 'Old systems moved to current technology, step by step.']];
const TECH = {
  'Web': ['React', 'Next.js', 'Angular', 'Vue', 'TypeScript'],
  'Back end': ['Python', 'Java', 'Node.js', 'C# and .NET', 'PHP', 'Laravel', 'Go'],
  'Mobile': ['Swift', 'Kotlin', 'Flutter', 'React Native'],
  'AI and data': ['AI agents', 'PyTorch', 'TensorFlow', 'Spark', 'Snowflake'],
  'Cloud and DevOps': ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform'],
  'Stores and content': ['Shopify', 'WordPress', 'WooCommerce', 'Webflow'],
  'Databases': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  'Testing': ['Playwright', 'Cypress', 'Selenium'] };
const LESSONS = [
  ['Costs', 'What an app costs to develop, with a calculator'],
  ['Choosing technology', 'Flutter or React Native'],
  ['Building with AI', 'How to build an AI agent'],
  ['Working with teams', 'What staff augmentation means'],
  ['Hiring', 'How to hire a software developer']];
const METERS = [ // id, label, Google's limit for "good", note
  ['lcp', 'Main content visible', 2500, 4], ['inp', 'Slowest reaction to a tap or click', 200, 3], ['cls', 'Unexpected layout movement', .1, 2]];

/* ---------- Page parts ---------- */
const $ = id => document.getElementById(id);
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
const tint = r => `--c:var(--c${TEAM[r][2]});--k:var(--c${TEAM[r][3]})`;
$('mark').innerHTML = MARK.flatMap((row, y) => row.map((r, x) =>
  `<circle cx="${40 + (x - (row.length - 1) / 2) * 20}" cy="${9 + y * 17.6}" r="8" fill="var(--c${r})"/>`)).join('');
$('tri').innerHTML = TRI.map(row => '<div>' + row.map(r =>
  `<button class="r" type="button" data-r="${r}" style="${tint(r)}"><i class="disc"></i><span>${TEAM[r][0]}</span></button>`).join('') + '</div>').join('');
$('len').innerHTML = Object.keys(BY_MONTHS).map(m => `<label><input type="radio" name="months" id="m${m}" value="${m}">${m}</label>`).join('');
$('cur').innerHTML = ['€', '$'].map((c, i) => `<label><input type="radio" name="currency" id="cur${i}" value="${c}" aria-label="${i ? 'US dollars' : 'Euros'}">${c}</label>`).join('');
/* Prices and currency signs sit on small rolls, so a change turns like a counter */
const SIGN = '<span class="sign"><i>€\n$</i></span>';
$('rates').innerHTML = `<thead><tr><td></td>${Object.keys(BY_MONTHS).map(m => `<th scope="col">${m} month${m > 1 ? 's' : ''}</th>`).join('')}</tr></thead><tbody>${
  TEAM.map((_, i) => `<tr><th scope="row">${i ? i + 1 + ' people' : '1 person'}</th>${Object.keys(BY_MONTHS).map(m => `<td><button type="button" data-n="${i + 1}" data-m="${m}">${SIGN}${number(price(i + 1, m))}</button></td>`).join('')}</tr>`).join('')}</tbody>`;
$('rows').innerHTML = TEAM.map(([name], r) => `<li data-r="${r}">${name}<div class="year"><i class="wk" style="${tint(r)}"></i></div></li>`).join('');
$('waylist').innerHTML = WAYS.map(w => `<article><div class="fig" aria-hidden="true">${
  w.you.map(([x, y], i) => `<i class="you" style="left:${x}%;top:${y}%;--i:${i}"></i>`).join('')}${
  w.us.map(([r, x, y]) => `<i class="disc" data-r="${r}" style="left:${x}%;top:${y}%;${tint(r)}"></i>`).join('')
  }</div><h3>${w.t}</h3><p>${w.p}</p><p>${w.q}</p></article>`).join('');
$('folk').innerHTML = TEAM.map(([, title], r) => `<li style="${tint(r)}"><svg class="face" viewBox="0 0 100 100" aria-hidden="true"><g fill="var(--k)"><circle cx="50" cy="41" r="17"/><ellipse cx="50" cy="97" rx="36" ry="33"/></g></svg><div><h3>First name</h3><p>${title[0].toUpperCase() + title.slice(1)}</p><ul><li>Years of experience</li><li>Main technologies</li><li>One thing they built</li></ul></div></li>`).join('');
$('servlist').innerHTML = SERVICES.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('');
$('techlist').innerHTML = Object.entries(TECH).map(([k, v]) => `<div><dt>${k}</dt><dd>${v.map(n => `<span>${n}</span>`).join('')}</dd></div>`).join('');
$('lessons').innerHTML = LESSONS.map(([k, t]) => `<li><p>${k}</p><h3>${t}</h3></li>`).join('');
$('meters').innerHTML = METERS.map(([id, t, , c]) => `<li><h3>${t}</h3><b id="${id}">–</b><div class="bar" style="--c:var(--c${c})"><i id="${id}bar"></i></div><p class="note" id="${id}note"></p></li>`).join('');

/* ---------- Motion ----------
   One loop moves everything on the page and stops as soon as nothing moves. */
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const box = e => { const b = e.getBoundingClientRect(); return { x: b.left, y: b.top + scrollY, w: b.width, h: b.height }; };
/* A critically damped spring: it follows closely, never overshoots, and never starts or stops with a jerk */
function follow(o, to, time, dt) {
  const w = 2 / time, x = w * dt, k = 1 / (1 + x + .48 * x * x + .235 * x * x * x), gap = o.x - to, t = (o.v + w * gap) * dt;
  o.v = (o.v - w * t) * k; o.x = to + (gap + t) * k;
}
const scroll = { x: null, v: 0 }, jobs = [];   // scroll.x is the scroll position with every wheel step and finger flick smoothed out
let loop = 0, last = 0;
function kick() { loop ||= requestAnimationFrame(tick); }
function tick(now) {
  loop = 0;
  const y = scrollY, dt = last ? clamp((now - last) / 1000, .001, .05) : .016, reach = innerHeight * 1.5;
  scroll.x = still ? y : clamp(scroll.x ?? y, y - reach, y + reach);
  follow(scroll, y, .13, dt);
  if (Math.abs(scroll.x - y) < .25 && Math.abs(scroll.v) < 5) { scroll.x = y; scroll.v = 0; }
  let busy = scroll.x !== y;
  for (const job of jobs) busy = job(now, dt, y) || busy;
  last = busy ? now : 0;
  if (busy) kick();
}
addEventListener('scroll', kick, { passive: true });

/* Headlines rise out of a mask, and the speed bars fill, the first time each one is seen */
if (!still && window.IntersectionObserver) {
  const seen = new IntersectionObserver(l => l.forEach(({ isIntersecting, target, boundingClientRect }) => {
    if (isIntersecting) { target.classList.add('in'); seen.unobserve(target); } else if (boundingClientRect.top > 0) target.classList.add('wait');
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('section h2, #meters li').forEach(e => seen.observe(e));
}

/* A new colour arrives as a wave of dots that grow until they touch */
const edges = [...document.querySelectorAll('[data-edge]')].map((section, i) => {
  const c = document.createElement('canvas');
  c.className = 'edge'; c.setAttribute('aria-hidden', 'true'); section.prepend(c);
  return { c, seed: i * 2.1 };
});
function sizeEdges() { for (const e of edges) Object.assign(e, box(e.c), { done: -1, sized: false }); }
function surface(e) {   // made only when the edge comes near the screen
  const q = Math.min(2, devicePixelRatio || 1);
  e.g ||= e.c.getContext('2d'); e.sized = true;
  e.c.width = Math.round(e.w * q); e.c.height = Math.round(e.h * q);
  e.g.setTransform(q, 0, 0, q, 0, 0); e.g.fillStyle = getComputedStyle(e.c).color;
}
jobs.push((now, dt, y) => {
  const V = innerHeight;
  for (const e of edges) {
    if (!(e.y < y + V + 80) || e.y + e.h < y - 80) continue;
    const p = still ? .7 : clamp((scroll.x + V - e.y - e.h * .4) / (V * .65));
    if (Math.abs(p - e.done) < .0015) continue;
    e.done = p; if (!e.sized) surface(e);
    const { g, w, h, seed } = e, gap = w < 700 ? 11 : 16, line = gap * .866, n = Math.ceil(h / line);
    g.clearRect(0, 0, w, h); g.beginPath();
    for (let j = 0; j <= n; j++) {
      const cy = h - j * line, t = j / n;
      for (let x = j % 2 ? gap / 2 : 0; x < w + gap; x += gap) {
        const wave = Math.sin(x * .0046 + p * 4 + seed) * .6 + Math.sin(x * .0019 - p * 5.2 + seed * 2) * .4;
        const full = clamp(1 - (t - .03 - p * (.3 + .2 * wave)) / (.16 + .4 * p));
        const size = gap * .61 * Math.min(full, (1 - t) * 4);
        if (size > .35) { g.moveTo(x + size, cy); g.arc(x, cy, size, 0, 6.2832); }
      }
    }
    g.fill();
  }
});

/* ---------- Team builder ---------- */
const state = { on: [1, 2, 3], months: 6, cur: '€' };
let onChange = () => {}, ready = false;
const money = v => state.cur + number(v);
/* Digits that turn to their new value. Places are counted from the right, so 800 stays put when 4,800 becomes 14,800. */
function turnTo(el, text) {
  const live = [...el.children].filter(c => !c.gone), first = !live.length;
  while (live.length < text.length) { const c = document.createElement('span'); c.className = first ? 'digit' : 'digit off'; el.prepend(c); live.unshift(c); }
  live.forEach((c, i) => {
    const ch = text[i - (live.length - text.length)], isDigit = ch >= '0' && ch <= '9';
    if (ch === undefined) { c.gone = true; c.classList.add('off'); setTimeout(() => c.remove(), still ? 0 : 600); return; }
    if (!c.firstChild || isDigit !== c.isDigit) { c.isDigit = isDigit; c.innerHTML = `<i>${isDigit ? '0\n1\n2\n3\n4\n5\n6\n7\n8\n9' : ch}</i>`; }
    if (isDigit) c.style.setProperty('--n', ch);
    c.style.setProperty('--i', live.length - i);
    if (c.classList.contains('off')) { c.offsetWidth; c.classList.remove('off'); }
  });
}
/* A sentence that changes fades over instead of jumping */
function say(el, text) {
  if (el.textContent === text) return;
  const first = !el.textContent; el.textContent = text;
  if (!first && !still) el.animate([{ opacity: 0, transform: 'translateY(.35em)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' });
}
/* The light background of a choice glides from the old choice to the new one */
function placePills() {
  [['lenpill', $('m' + state.months).parentElement], ['curpill', $(state.cur === '$' ? 'cur1' : 'cur0').parentElement], ['ratepill', document.querySelector('#rates [aria-pressed=true]')]]
    .map(([id, to]) => {   // measure all three first, then move them, so the browser lays the page out only once
      const pill = $(id), frame = pill.offsetParent, a = to && frame.getBoundingClientRect(), b = to && to.getBoundingClientRect();
      return [pill, to && { width: b.width + 'px', height: b.height + 'px', transform: `translate(${b.left - a.left - frame.clientLeft}px,${b.top - a.top - frame.clientTop}px)`, opacity: 1 }];
    })
    .forEach(([pill, place]) => { pill.style.transition = pill.style.opacity === '1' ? '' : 'opacity .35s'; Object.assign(pill.style, place || { opacity: 0 }); });
}
function showTeam() {
  const n = state.on.length, m = state.months, weeks = Math.round(m * 52 / 12), each = n ? price(n, m) : 0, less = PRICE - each;
  document.querySelectorAll('.r').forEach(b => b.setAttribute('aria-pressed', state.on.includes(+b.dataset.r)));
  $('m' + m).checked = $(state.cur === '$' ? 'cur1' : 'cur0').checked = true;
  $('team').classList.toggle('usd', state.cur === '$');
  document.querySelectorAll('#rows li').forEach(li => {
    const on = state.on.includes(+li.dataset.r);
    li.classList.toggle('in', on);
    li.lastElementChild.style.setProperty('--n', on ? weeks : 0); li.querySelector('.wk').style.setProperty('--w', weeks);
  });
  turnTo($('howmany'), String(n)); turnTo($('howlong'), String(m)); turnTo($('each'), number(each));
  say($('who'), n === 1 ? 'person' : 'people'); say($('span'), m === 1 ? 'month' : 'months'); say($('per'), n > 1 ? 'a month each' : 'a month');
  say($('total'), !n ? 'Pick your first person.' : `${n > 1 ? `The whole team is ${money(n * each)} a month. ` : ''}${less ? `That is ${money(less)} less per person each month than one person for one month.` : 'Add people or months, and the price for each person goes down.'}`);
  const line = n ? `${n} ${n > 1 ? 'people' : 'person'} for ${m} month${m > 1 ? 's' : ''}, ${money(each)} a month${n > 1 ? ' each' : ''}` : 'Nobody yet';
  if ($('read').textContent !== line) $('read').textContent = line;
  document.querySelectorAll('#rates button').forEach(b => {
    b.setAttribute('aria-pressed', +b.dataset.n === n && +b.dataset.m === m);
    b.setAttribute('aria-label', money(price(+b.dataset.n, b.dataset.m)));
  });
  if (ready) placePills();
}
$('tri').addEventListener('click', e => {
  const b = e.target.closest('.r'); if (!b) return;
  const r = +b.dataset.r;
  state.on = state.on.includes(r) ? state.on.filter(x => x !== r) : [...state.on, r].sort((a, b) => a - b);
  showTeam(); onChange();
});
$('len').addEventListener('change', e => { state.months = +e.target.value; showTeam(); onChange(); });
$('cur').addEventListener('change', e => { state.cur = e.target.value; showTeam(); });
$('rates').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const n = +b.dataset.n, rest = TEAM.map((_, r) => r).filter(r => !state.on.includes(r));
  state.on = [...state.on, ...rest].slice(0, n).sort((a, b) => a - b); state.months = +b.dataset.m;
  showTeam(); onChange();
});
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ ...state }));
const restore = d => { if (d?.on && d.months in BY_MONTHS) { Object.assign(state, { on: d.on.filter(r => r < TEAM.length), months: d.months, cur: d.cur || state.cur }); showTeam(); onChange(); } };
showTeam();
hot?.ready ? hot.ready(restore) : restore(hot?.data);

/* ---------- Call window: the button itself opens into the window, and closes back into the button ---------- */
const call = $('call');
let moving = [];
document.addEventListener('click', e => {
  const b = e.target.closest('[data-call]'); if (!b || call.open) return;
  const n = state.on.length;
  $('callteam').textContent = b.dataset.call && n
    ? `Your plan: ${list(state.on.map(r => TEAM[r][1]))}, for ${state.months} month${state.months > 1 ? 's' : ''}, at ${money(price(n, state.months))} a month${n > 1 ? ' each' : ''}.`
    : 'Half an hour with the people who would build your product.';
  call.showModal();
  if (still) return;
  const a = b.getBoundingClientRect(), d = call.getBoundingClientRect(), px = v => v + 'px', easing = 'cubic-bezier(.5,0,.1,1)';
  const rect = (x, y, w, h, r) => ({ left: px(x), top: px(y), width: px(w), height: px(h), borderRadius: r });
  b.style.opacity = 0;
  moving = [
    $('sheet').animate([rect(a.left - d.left, a.top - d.top, a.width, a.height, getComputedStyle(b).borderRadius), rect(0, 0, d.width, d.height, '1.75rem')], { duration: 560, easing, fill: 'both' }),
    $('callin').animate([{ opacity: 0, transform: 'translateY(1.25rem)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 240, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }),
    call.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480, easing: 'ease-out', fill: 'both', pseudoElement: '::backdrop' })];
  moving.button = b;
});
function closeCall() {
  if (!moving.length) return call.close();
  const all = moving; moving = [];
  all.forEach(a => { a.playbackRate = -1.35; a.play(); });
  Promise.allSettled(all.map(a => a.finished)).then(() => { all.button.style.opacity = ''; call.close(); all.forEach(a => a.cancel()); });
}
$('close').addEventListener('click', closeCall);
call.addEventListener('cancel', e => { e.preventDefault(); closeCall(); });
call.addEventListener('click', e => { if (e.target === call) closeCall(); });

/* ---------- Live speed results ---------- */
const SHOW = {
  lcp: v => [(v / 1000).toFixed(2) + ' s', 'The full row of dots is 2.5 seconds, the most Google accepts for a good page.'],
  inp: v => [Math.round(v) + ' ms', 'The full row is 200 milliseconds, the most Google accepts for a good page.'],
  cls: v => [v < .0005 ? '0' : v.toFixed(3), 'The full row is a score of 0.1, the most Google accepts for a good page.'] };
function meter(id, v) {
  const [text, note] = SHOW[id](v), max = METERS.find(m => m[0] === id)[2];
  $(id).textContent = text; $(id + 'note').textContent = note;
  $(id + 'bar').style.setProperty('--v', v ? Math.min(50, Math.max(1, Math.round(v / max * 50))) : 0);
}
$('inp').textContent = 'Tap'; $('inpnote').textContent = 'Tap or click anywhere on the page to measure it.';
$('lcpnote').textContent = $('clsnote').textContent = 'Your browser does not report this one.';
const watch = (type, fn, opt) => { try { new PerformanceObserver(l => l.getEntries().forEach(fn)).observe({ type, buffered: true, ...opt }); } catch {} };
let shift = 0, slow = 0;
if (window.PerformanceObserver?.supportedEntryTypes?.includes('layout-shift')) meter('cls', 0);
watch('largest-contentful-paint', e => meter('lcp', e.startTime));
watch('layout-shift', e => { if (!e.hadRecentInput) meter('cls', shift += e.value); });
watch('event', e => { if (e.interactionId && e.duration > slow) meter('inp', slow = e.duration); }, { durationThreshold: 16 });
addEventListener('load', () => {
  const size = performance.getEntriesByType('navigation')[0]?.encodedBodySize;
  if (size > 2e4 && size < 4e5) $('kb').textContent = Math.round(size / 1000) + ' KB';
});

/* ---------- The dots ----------
   One set of dots, five pictures: a rope of ten strands, the team builder, the three ways to
   work, the people, and the name. Each picture is a list of places in page pixels, read from
   the real elements. All movement is computed on the graphics chip from two pictures and one
   number, so the page itself has almost nothing to do while it scrolls. The canvas travels
   with the page, so the dots can never lag behind the text. */
const canvas = $('sky'), GOLD = Math.PI * (3 - Math.sqrt(5)), BALL = 380;
/* A ball is one sunflower of dots, centre first. Each person has two strands: one paints the lit side, one the shaded side. */
const SIDES = [[], []], OWNER = [];
for (let k = 0; k < BALL; k++) {
  const a = k * GOLD, q = Math.sqrt((k + .5) / BALL), x = Math.cos(a) * q, y = Math.sin(a) * q, rim = (.82 + .18 * q) * .97 / q;
  SIDES[x * .42 + y * .84 > .24 ? 1 : 0].push({ x: x * .955, y: y * .955, size: (.98 + .62 * (x * .4 + y * .8)) * .102, rx: x * rim, ry: y * rim, rank: (k + .5) / BALL });
}
TEAM.forEach(([, , lit, shade], p) => { OWNER[lit] = [p, 0]; OWNER[shade] = [p, 1]; });

const VERT = `
precision highp float;
attribute vec3 aA, aB;   // where a dot comes from and goes to: x, y, size
attribute vec4 aS;       // place along the strand, angle around it, place in the ball (centre 0, rim 1), copy
attribute float aR;      // strand 0 to 9, or 10 to 19 for the solid core of a strand
uniform vec2 uView, uHero, uPtr, uR, uCome;
uniform vec4 uName;      // the name at the end of the page: left, middle, width, height
uniform float uScroll, uPos, uMix, uTime, uDpr, uIntro, uGap, uPush, uH, uLift;
uniform vec3 uCol[11], uBall[10];
uniform vec4 uText[TEXTS];   // small texts: dots shrink to nothing before they reach one
varying vec3 vCol;

float ease(float t) { t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
vec2 turn(vec2 v, float a) { float s = sin(a), c = cos(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
vec2 curve(vec2 a, vec2 b, vec2 c, vec2 d, float t) {
  vec2 p = mix(a, b, t), q = mix(b, c, t), r = mix(c, d, t);
  return mix(mix(p, q, t), mix(q, r, t), t);
}
vec3 strand(float u, float r) {
  float W = uHero.x, H = min(uHero.y, W * 1.55), k = smoothstep(.10, .66, u), q = max(u - .26, 0.);
  float a = r * .628319 - uTime * .22 + 1.2 * u + (9. + W * .0068) * q * q / (q + .22);
  float R = H * mix(.25, .062, k);
  vec3 p;
  p.x = mix(-.12, 1.12, u) * W;
  p.y = uHero.y * .095 + H * (.235 - .035 * k) + R * cos(a) * mix(.85, 1., k) + (1. - k) * H * .05 * sin(u * 9. + r * 2.1 + uTime * .4) - H * .05 * sin((u - .62) * 5.) * k;
  p.z = R * sin(a) * mix(1.7, 1., k);
  return p;
}
void main() {
  float core = step(9.5, aR), role = aR - core * 10., z = 0., order = fract(role * .618), size;
  vec3 a = aA, b = aB, ball = uBall[int(role + .5)];
  a.y -= uScroll; b.y -= uScroll; ball.y -= uScroll;
  vec2 pos;

#if MODE == 0                // the rope unwinds from its loose end, and every strand winds onto its ball
  {
    float u = aS.x, W = uHero.x, rad = min(uHero.y, W * 1.55) * .0195, spin = aS.y + uTime * .25;
    vec3 c = strand(u, role), t = normalize(strand(u + .004, role) - c);
    vec3 n1 = normalize(cross(t, vec3(0., 0., 1.))), n2 = cross(t, n1);
    vec3 n = n1 * cos(spin) + n2 * sin(spin), p = c + n * rad * (1. - core);
    float f = uHero.y * 1.7, s = f / (f - p.z), sc = f / (f - c.z);
    vec2 mid = vec2(W * .5, uHero.y * .32), axis = mid + (c.xy - mid) * sc, skin = mid + (p.xy - mid) * s - axis;
    axis.y += uPos * .1 - uScroll;
    float light = dot(n, normalize(vec3(-.35, -.75, .6)));
    float dot0 = uGap * mix(1.5, .5, smoothstep(-.35, .95, light)) * smoothstep(-.3, -.06, n.z) * s;
    float e = ease((uMix * 1.62 - u * .94 - .06 * order) / .62), land = smoothstep(.74, 1., e), off = smoothstep(0., .3, e);
    vec2 d = ball.xy - axis, home = b.xy - ball.xy;
    float inBall = 1. - step(ball.z * 1.2, length(home));
    pos = curve(axis, axis + vec2(t.x * .13 * W, .16 * d.y), ball.xy - vec2((role - 4.5) * .012 * W, .46 * d.y), ball.xy, e);
    pos += skin * mix(1., .42, off) * (1. - land) + turn(home, (land - 1.) * 2.4 * inBall) * land;
    size = mix(mix(dot0, uGap * .92, off), b.z, land) * (1. - core);
    size += core * rad * 1.92 * sc * (1. - smoothstep(0., .1, e));
    size *= smoothstep(0., .15, uIntro * 1.2 - u - order * .05);
    z = (p.z - core * rad * .55) / (uHero.y * 1.2) * (1. - e);
  }
#elif MODE == 1              // balls glide to new places and divide or join on the way, each when its new place comes into view
  {
    float k = aS.z * ${BALL}. - .5, m = (uPos - aB.y + uCome.x * uH) / (uCome.y * uH);
    float centre = a.y - sin(k * ${GOLD.toFixed(6)}) * sqrt(aS.z) * .955 * uR.x;
    float e = ease(m * 1.36 - aS.z * .2 - aS.w * .16);
    a.y += max(0., uLift - centre) * smoothstep(0., .001, e);
    vec2 d = b.xy - a.xy;
    pos = curve(a.xy, a.xy + vec2(0., .5 * d.y), b.xy - vec2(0., .5 * d.y), b.xy, e);
    size = max(mix(a.z, b.z, e), mix(uR.x, uR.y, e) * .1 * (1. - .4 * aS.w) * smoothstep(0., .06, e) * (1. - smoothstep(.94, 1., e)));
  }
#elif MODE == 2              // the rope comes back from the right, unwinds and lies down as the name
  {
    float u = aS.x, q = 1. - clamp(uMix / .78, 0., 1.), R = uName.w * .36, rad = R * .32, spin = aS.y + uTime * .25;
    float land = ease((uMix - .2 - u * .5 - .05 * order) / .25), f = 5.4 / uName.w * .5;
    float x = uName.x + u * uName.z + q * q * q * 1.25 * uView.x, a = role * .628319 + u * uName.z * f + q * 5. + land * 1.2;
    R *= (1. + .5 * land) * mix(.2, 1., smoothstep(0., .17, u) * (1. - smoothstep(.88, 1., u)));
    vec3 c = vec3(x, uName.y + R * cos(a), R * sin(a)), t = normalize(vec3(1., -R * f * sin(a), R * f * cos(a)));
    vec3 n1 = normalize(cross(t, vec3(0., 0., 1.))), n2 = cross(t, n1), n = n1 * cos(spin) + n2 * sin(spin), p = c + n * rad * (1. - core);
    float light = dot(n, normalize(vec3(-.35, -.75, .6))), turned = smoothstep(-.3, -.06, n.z);
    pos = mix(p.xy, core > .5 ? p.xy : b.xy, land);
    size = mix(max(rad * .36, 2.4) * mix(1.35, .5, smoothstep(-.35, .95, light)) * mix(turned, 1., smoothstep(0., .4, land)), b.z, land) * (1. - core);
    size += core * rad * 1.92 * (1. - smoothstep(0., .12, land));
    z = (p.z - core * rad * .55) / (uName.w * 4.) * (1. - land);
  }
#else                        // a change in the builder
  {
    vec2 oa = a.xy - ball.xy, ob = b.xy - ball.xy, d = b.xy - a.xy;
    float away = step(ball.z * 1.2, max(length(oa), length(ob))), changed = step(.5, length(d));
    float e = ease(pow(clamp(uMix * 1.45 - aS.z * mix(.25, .45, away), 0., 1.), .62));
    vec2 way = step(abs(d.yx), abs(d.xy)) * d * .55;
    pos = mix(ball.xy + turn(mix(oa, ob, e), sin(e * 3.14159) * .7 * changed), curve(a.xy, a.xy + way, b.xy - way, b.xy, e), away);
    size = max(mix(a.z, b.z, e), changed * ball.z * .06 * smoothstep(0., .1, e) * (1. - smoothstep(.9, 1., e)));
  }
#endif

#if MODE != 2
  for (int i = 0; i < TEXTS; i++) {
    vec2 out2 = max(uText[i].xy - pos, pos - uText[i].zw);
    size *= smoothstep(4., 44., length(max(out2, 0.)) + size * .3);
  }
#endif
  vec2 far = pos - uPtr;
  pos += (1. - core) * uPush * normalize(far + .001) * exp(-dot(far, far) / 9000.);
  gl_Position = vec4(pos.x / uView.x * 2. - 1., 1. - pos.y / uView.y * 2., -z * .9, 1.);
  gl_PointSize = size * uDpr;
  if (size < .05) gl_Position.x = 9.;
  vCol = uCol[int(mix(role, 10., core) + .5)];
}`;
const FRAG = `
#extension GL_OES_standard_derivatives : enable
precision mediump float;
varying vec3 vCol;
void main() {
  float d = length(gl_PointCoord - .5) * 2., w = fwidth(d);
  float a = 1. - smoothstep(1. - w, 1., d);
  if (a < .04) discard;
  gl_FragColor = vec4(vCol, a);
}`;

/* The work is cut into short pieces, so a tap never has to wait for it */
const pause = () => new Promise(done => setTimeout(done));
async function startDots() {
  /* Without a graphics chip the rope stands still, so slow devices stay quick */
  const wish = { alpha: true, antialias: true, powerPreference: 'high-performance' };
  let gl = canvas.getContext('webgl', { ...wish, failIfMajorPerformanceCaveat: true });
  const info = gl?.getExtension('WEBGL_debug_renderer_info');
  const calm = !gl || !!info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  gl ||= canvas.getContext('webgl', wish);
  await pause();
  if (!gl || !gl.getExtension('OES_standard_derivatives')) return;
  /* Each of the four movements is a small program of its own, prepared before it is needed */
  const TEXTS = [4, 6, 1, 2], programs = [], NAMES = ['uView', 'uHero', 'uPtr', 'uR', 'uCome', 'uScroll', 'uPos', 'uMix', 'uTime', 'uDpr', 'uIntro', 'uGap', 'uPush', 'uH', 'uLift', 'uName', 'uCol[0]', 'uBall[0]', 'uText[0]'];
  function program(mode) {
    if (programs[mode]) return programs[mode];
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, `#define MODE ${mode}\n#define TEXTS ${TEXTS[mode]}` + VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    ['aA', 'aB', 'aS', 'aR'].forEach((name, i) => gl.bindAttribLocation(prog, i, name));
    gl.linkProgram(prog);
    return programs[mode] = { prog };
  }
  function use(mode) {
    const p = program(mode);
    gl.useProgram(p.prog);
    if (!p.u) { p.u = {}; for (const n of NAMES) p.u[n.replace('[0]', '')] = gl.getUniformLocation(p.prog, n); gl.uniform3fv(p.u.uCol, palette); }
    return p.u;
  }
  let palette;
  const first = program(0);
  await pause();
  if (!gl.getProgramParameter(first.prog, gl.LINK_STATUS)) return console.warn(gl.getAttachedShaders(first.prog).map(s => gl.getShaderInfoLog(s)).join(''));
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);

  const TEAMS = 1, WAYS_ = 2, FOLK = 3, NAMED = 4, CORE = 260;
  const spare = calm ? 0 : matchMedia('(pointer:coarse)').matches ? .25 : .12;   // how far the canvas reaches past the screen, above and below
  const pictures = [], buffers = [], stale = [], balls = new Float32Array(30), words = new Float32Array(24), statBuf = gl.createBuffer(), roleBuf = gl.createBuffer();
  let W, H, pad, tall, heroH, dpr, sharp = 9, per, N, all, stat, gap = 6, mark, R = [0, 0, 0, 0], figs, faces;

  function colours() {
    const css = getComputedStyle(root), read = v => { const n = parseInt(css.getPropertyValue(v).trim().slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map(x => x / 255); };
    const bg = read('--bg');
    palette = [...Array.from({ length: 10 }, (_, i) => read('--c' + i)), bg].flat();
    gl.clearColor(...bg, 1);
  }
  function sizeCanvas() {
    dpr = calm ? 1 : Math.min(devicePixelRatio || 1, 2, sharp, Math.max(1, Math.sqrt(4.6e6 / (W * tall))));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(tall * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  /* Values that never change for a dot */
  function build() {
    W = root.clientWidth; tall = canvas.clientHeight; H = tall / (1 + 2 * spare); pad = H * spare; heroH = Math.min(innerHeight, 1100);
    sizeCanvas();
    const area = W * 1.5 * 6.283 * Math.min(heroH, W * 1.55) * .0195;
    const count = calm ? 1400 : Math.round(clamp(area / 30, 1500, 6500));
    gap = Math.sqrt(area / count);
    if (count !== per) {
      per = count; N = per * 10; all = N + CORE * 10;
      stat = new Float32Array(all * 4);
      const roles = new Float32Array(all);
      for (let s = 0; s < 10; s++) {
        const side = SIDES[OWNER[s][1]], n = side.length;
        for (let i = 0, o = s * per; i < per; i++, o++) {
          const j = Math.floor(i * n / per);
          stat.set([(i + .5) / per, i * GOLD % 6.28319, side[j].rank, (i - Math.ceil(j * per / n)) * n / per], o * 4);
          roles[o] = s;
        }
        for (let i = 0, o = N + s * CORE; i < CORE; i++, o++) { stat[o * 4] = (i + .5) / CORE; roles[o] = s + 10; }
      }
      for (const [b, d] of [[statBuf, stat], [roleBuf, roles]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); }
    }
  }

  /* Go through all dots of one strand. j is the dot's place in the list, copy counts the dots that share that place. */
  function each(strand, length, set) {
    for (let i = 0, o = strand * per * 3; i < per; i++, o += 3) { const j = Math.floor(i * length / per); set(o, j, i - Math.ceil(j * per / length)); }
  }
  const put3 = (out, o, x, y, size) => { out[o] = x; out[o + 1] = y; out[o + 2] = size; };
  function teamPicture(plan) {
    const out = new Float32Array(all * 3);
    document.querySelectorAll('.r').forEach(b => {
      const p = +b.dataset.r, d = box(b.firstElementChild), r = R[TEAMS] = d.w / 2, cx = d.x + r, cy = d.y + r, on = b.getAttribute('aria-pressed') === 'true';
      const row = plan && on && document.querySelector(`#rows [data-r="${p}"] .wk`), w = row && box(row), weeks = row && +row.style.getPropertyValue('--w');
      for (const h of [0, 1]) {
        const strand = TEAM[p][2 + h], side = SIDES[h], half = Math.ceil(weeks / 2);
        let shown = -1;
        balls.set([cx, cy, r], strand * 3);
        each(strand, side.length, (o, j, copy) => {
          const dot = side[j];
          if (row && copy % 2) {   // every second copy counts the weeks, and the two colours take turns
            const week = Math.min(weeks - 1, Math.floor(j / side.length * half) * 2 + h), pitch = w.w / weeks, size = week === shown ? 0 : Math.min(pitch * .8, w.h);
            shown = week;
            put3(out, o, w.x + (week + .5) * pitch, w.y + w.h / 2, size);
          } else if (plan && !on) put3(out, o, cx + dot.rx * r, cy + dot.ry * r, copy ? 0 : r * .063);
          else put3(out, o, cx + dot.x * r, cy + dot.y * r, copy ? 0 : dot.size * r);
        });
      }
    });
    return out;
  }
  function ballPicture(scene, find) {
    const out = new Float32Array(all * 3);
    TEAM.forEach((_, p) => {
      const places = find(p).map(box), half = places[0].w / 2, r = R[scene] = half * (scene === FOLK ? .94 : 1);   // a portrait covers its dots completely
      for (const h of [0, 1]) each(TEAM[p][2 + h], SIDES[h].length, (o, j, copy) => {
        const d = places[copy % places.length], dot = SIDES[h][j];
        put3(out, o, d.x + half + dot.x * r, d.y + half + dot.y * r, copy < places.length ? dot.size * r : 0);
      });
    });
    return out;
  }
  function namePicture() {
    const out = new Float32Array(all * 3), el = $('mega'), b = box(el), px = parseFloat(getComputedStyle(el).fontSize);
    const c = document.createElement('canvas'), w = c.width = Math.ceil(b.w), h = c.height = Math.ceil(b.h * 1.3);
    const g = c.getContext('2d', { willReadFrequently: true });
    g.font = `800 ${px}px Any`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const m = g.measureText(NAME), base = (b.h + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    g.fillText(NAME, w / 2, base);
    /* Colour the letters with the same ten twisted strands as the rope */
    const data = g.getImageData(0, 0, w, h).data, step = Math.max(2.2, px / 44), band = Math.max(26, px / 5.2), strands = Array.from({ length: 10 }, () => []);
    for (let y = step / 2, odd = 0; y < h; y += step * .866, odd ^= 1)
      for (let x = odd ? step : step / 2; x < w; x += step) {
        if (data[((y | 0) * w + (x | 0)) * 4 + 3] <= 120) continue;
        const t = (x * .62 + y * .78) / band;
        strands[Math.floor(t) % 10].push([x, y, step * (px < 120 ? 1.5 : .84 + .48 * (t % 1))]);
      }
    strands.forEach((s, strand) => {
      s.sort((p, q) => p[0] - q[0]);   // written from left to right
      if (s.length) each(strand, s.length, (o, j, copy) => put3(out, o, b.x + s[j][0], b.y + s[j][1], copy ? 0 : s[j][2]));
    });
    return out;
  }

  /* Pictures further down are prepared one at a time, while the browser has nothing else to do */
  const later = window.requestIdleCallback || (f => setTimeout(f, 200));
  function store(i, data) {
    pictures[i] = data; buffers[i] ||= gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[i]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  }
  function need(i) {
    if (!stale[i]) return;
    stale[i] = 0;
    store(i, i === TEAMS ? teamPicture(planned) : i === WAYS_ ? ballPicture(i, p => figs.flatMap(f => [...f.querySelectorAll(`.disc[data-r="${p}"]`)])) : i === FOLK ? ballPicture(i, p => [faces[p]]) : namePicture());
    if (stale[i + 1] && !still) later(() => { need(i + 1); program([3, 3, 1, 1, 2][i]); });
  }
  let planned = false, move = null, fresh = true;
  function layout() {
    fitName(); placePills(); sizeEdges();
    figs = [...document.querySelectorAll('.fig')]; faces = [...document.querySelectorAll('.face')];
    for (let i = 1; i < 5; i++) stale[i] = 1;
    need(TEAMS);
    move = null; fresh = true;
    const tri = box($('tri')), fig = figs.map(box), face = faces.map(box), end = box($('start')), name = box($('mega')), foot = root.scrollHeight - innerHeight;
    const texts = s => [...document.querySelectorAll(s)].map(box), ways = [...document.querySelectorAll('.ways article')].map(a => { const t = box(a.children[2]), e = box(a.lastElementChild); return { ...t, h: e.y + e.h - t.y }; });
    /* On narrow screens the portraits stand in one column and all their texts in another */
    const narrow = W <= 960, folk = texts('.people>li>div'), crowd = narrow ? [{ x: folk[0].x + 20, y: folk[0].y, w: folk[0].w, h: folk.at(-1).y + folk.at(-1).h - folk[0].y }] : [];
    const settled = Math.max(...fig.map(f => f.y + f.h)) - H * .5;
    mark = {
      rope: H * .03, team: tri.y + tri.h / 2 - H * .54, plan: tri.y + tri.h * .5 - H * .62,
      ways: Math.max(fig[0].y - H * 1.08, tri.y + tri.h / 2 - H * .5), folk: Math.max(face[0].y - H * 1.04, settled), folkDone: Math.max(...face.map(f => f.y + f.h)) - H * .5,
      name: name.y - H, named: Math.min(name.y + name.h * .5 - H * .6, foot - 4), word: name,
      text: [[...texts('.hero p'), ...texts('.hero .acts'), ...texts('#team .head p'), ...(narrow ? texts('.hero h1') : [])], [...texts('.rates>*'), ...texts('#ways .head p'), ...ways],
        [...ways, ...texts('#people .head p'), ...crowd], [...texts('.sum'), ...texts('#total')]],
      hide: box($('services')).y, show: end.y, fig: fig.map(f => f.y + f.h / 2), face: face.map(f => f.y + f.h / 2)
    };
  }

  /* When the visitor changes the team, the dots start from wherever they are right now */
  function halfway({ from, to, t }) {
    const T = (performance.now() - t) / 1000, out = from.slice(), ease = t => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
    if (T >= 1) return to;
    for (let i = 0, o = 0; i < N; i++, o += 3) {
      const s = Math.floor(i / per) * 3, cx = balls[s], cy = balls[s + 1], r = balls[s + 2] * 1.2;
      const ax = from[o], ay = from[o + 1], bx = to[o], by = to[o + 1], dx = bx - ax, dy = by - ay, far = Math.hypot(dx, dy) > .5;
      if (!far) { out[o + 2] = to[o + 2]; continue; }
      const away = Math.max(Math.hypot(ax - cx, ay - cy), Math.hypot(bx - cx, by - cy)) >= r;
      const e = ease(Math.pow(clamp(T * 1.45 - stat[i * 4 + 2] * (away ? .45 : .25)), .62));
      if (away) {
        const wide = Math.abs(dx) >= Math.abs(dy), free = 3 * (1 - e) * e * (.55 * (1 - e) + .45 * e) + e * e * e, stiff = 3 * (1 - e) * e * e + e * e * e;
        out[o] = ax + dx * (wide ? free : stiff); out[o + 1] = ay + dy * (wide ? stiff : free);
      } else {
        const a = Math.sin(e * Math.PI) * .7, x = ax - cx + dx * e, y = ay - cy + dy * e;
        out[o] = cx + x * Math.cos(a) - y * Math.sin(a); out[o + 1] = cy + x * Math.sin(a) + y * Math.cos(a);
      }
      out[o + 2] = from[o + 2] + (to[o + 2] - from[o + 2]) * e;
    }
    return out;
  }
  let moveBuf;
  onChange = () => {
    if (still) return;
    planned = true;
    const from = move ? halfway(move) : pictures[TEAMS], to = teamPicture(true);
    moveBuf ||= gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, moveBuf); gl.bufferData(gl.ARRAY_BUFFER, from, gl.DYNAMIC_DRAW);
    store(TEAMS, to); stale[TEAMS] = 0;
    move = { from, to, t: performance.now() };
    kick();
  };

  const bind = (a, buf, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, size, gl.FLOAT, false, 0, 0); };
  const ptr = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, power: { x: 0, v: 0 }, tx: 0, ty: 0, want: 0 }, ink = { x: 0, v: 0 };
  let born = 0, clock = 4, drawnAt = -1e9, drawn = '', slow = 0, count = 0;

  jobs.push((now, dt, y) => {
    const s = scroll.x, m = mark;
    born ||= now;
    /* People and circles appear when their dots arrive */
    faces.forEach((f, i) => f.classList.toggle('in', s > m.face[i] - H * .6));
    figs.forEach((f, i) => f.classList.toggle('in', s > m.fig[i] - H * .82));
    if (y - pad > m.hide && y + H + pad < m.show) { drawn = ''; return false; }   // covered by other sections

    let mode = 0, from = TEAMS, to = TEAMS, mix = clamp((s - m.rope) / (m.team - m.rope)), key, writing = false;
    if (s >= m.name) { mode = 2; from = to = NAMED; follow(ink, clamp((s - m.name) / (m.named - m.name)), .55, dt); mix = ink.x; writing = ink.v > .0005 || ink.v < -.0005; }
    else if (s >= m.folk) { mode = 1; from = WAYS_; to = FOLK; mix = Math.min(s, m.folkDone); }
    else if (s >= m.ways) { mode = 1; from = TEAMS; to = WAYS_; mix = s; }
    else if (mix >= 1) { mode = 3; if (!planned && s > m.plan) onChange(); }
    if (still) { mode = 0; mix = 0; }
    need(from); need(to);
    if (move && (mode !== 3 || now - move.t > 1000)) move = null;
    if (mode === 3) mix = move ? clamp((now - move.t) / 1000) : 1;

    const age = (now - born) / 1000, intro = still || calm ? 1 : 1 - Math.pow(1 - clamp(age / 2.1), 3), rope = !mode && !calm && !still;
    if (writing) clock += dt;
    if (rope) clock += dt * (1 + 5 * Math.pow(1 - clamp(age / 2.4), 2) + Math.min(5, Math.abs(scroll.v) * .0035));
    follow(ptr.x, ptr.tx, .14, dt); follow(ptr.y, ptr.ty, .14, dt); follow(ptr.power, ptr.want, .35, dt);
    if (!ptr.want && ptr.power.x < .15) ptr.power.x = ptr.power.v = 0;

    key = mode + ':' + mix.toFixed(4) + from;
    if (mode !== 2) ink.x = ink.v = 0;
    const alive = rope || move || writing || ptr.power.x > 0;
    if (!alive && !fresh && key === drawn && Math.abs(y - drawnAt) < pad * .45) return false;   // the last drawing is still right
    drawn = key; drawnAt = y; fresh = false;

    const top = y - pad;
    canvas.style.transform = `translate3d(0,${top}px,0)`;
    gl.colorMask(true, true, true, true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.colorMask(true, true, true, false);
    const u = use(mode);
    bind(0, mode === 3 && move ? moveBuf : buffers[from], 3); bind(1, buffers[to], 3); bind(2, statBuf, 4); bind(3, roleBuf, 1);
    gl.uniform2f(u.uView, W, tall); gl.uniform2f(u.uHero, W, heroH); gl.uniform2f(u.uPtr, ptr.x.x, ptr.y.x + pad); gl.uniform2f(u.uR, R[from], R[to]); gl.uniform2f(u.uCome, ...(to === FOLK ? [1.04, .46] : [1.08, .5]));
    gl.uniform3fv(u.uBall, balls);
    const text = m.text[mode === 1 ? from : mode] || [];
    for (let i = 0; i < TEXTS[mode]; i++) { const b = text[i] || { x: -9e3, y: -9e3, w: 0, h: 0 }; words.set([b.x, b.y - top, b.x + b.w, b.y + b.h - top], i * 4); }
    gl.uniform4fv(u.uText, words.subarray(0, TEXTS[mode] * 4)); gl.uniform4f(u.uName, m.word.x, m.word.y + m.word.h * .52 - top, m.word.w, m.word.h);
    for (const [name, v] of [['uScroll', top], ['uPos', still ? 0 : s], ['uMix', mix], ['uTime', clock], ['uDpr', dpr], ['uIntro', intro], ['uGap', gap], ['uH', H], ['uLift', pad - H * .45], ['uPush', ptr.power.x * (mode ? .3 : 1)]]) gl.uniform1f(u[name], v);
    gl.drawArrays(gl.POINTS, 0, mode === 0 || mode === 2 ? all : N);

    /* A device that can't keep up gets a slightly softer picture, never a slower one */
    if (rope && age > 2.5 && last) { slow += dt > .024; if (++count === 45) { if (slow > 18 && dpr > 1) { sharp = Math.max(1, dpr * .75); sizeCanvas(); } slow = count = 0; } }
    return !!alive;
  });

  root.classList.add('gl'); if (still) root.classList.add('still');
  root.classList.toggle('calm', calm);
  colours(); await pause(); build(); await pause(); layout(); kick();

  let width = W, wait;
  new ResizeObserver(() => {
    clearTimeout(wait);
    wait = setTimeout(() => { if (root.clientWidth !== width || canvas.clientHeight !== tall) { width = root.clientWidth; build(); } layout(); kick(); }, 120);
  }).observe(document.body);
  if (!still && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', e => {
      ptr.tx = e.clientX; ptr.ty = e.clientY;
      if (!ptr.power.x) { ptr.x.x = ptr.tx; ptr.y.x = ptr.ty; }
      ptr.want = scrollY < heroH || scrollY > mark.name ? 40 : 0;
      clearTimeout(ptr.t); ptr.t = setTimeout(() => { ptr.want = 0; kick(); }, 700);
      if (ptr.want) kick();
    }, { passive: true });
  }
  canvas.addEventListener('webglcontextlost', () => { root.classList.remove('gl', 'still'); jobs.pop(); });
  return true;
}

/* The last line of the page is the name, set as wide as the screen allows */
function fitName() {
  const el = $('mega'), g = document.createElement('canvas').getContext('2d');
  g.font = '800 100px Any';
  el.style.fontSize = Math.min(420, el.clientWidth / g.measureText(NAME).width * 99) + 'px';
}
function settle() { fitName(); placePills(); sizeEdges(); kick(); }
document.fonts.load('800 100px Any').then(() => {
  ready = true;
  /* Text first: the drawing starts only after the first screen is painted */
  requestAnimationFrame(() => setTimeout(async () => await startDots() || settle()));
});
addEventListener('resize', () => { if (ready && !root.classList.contains('gl')) settle(); });
}
