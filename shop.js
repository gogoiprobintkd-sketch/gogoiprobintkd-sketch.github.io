// A small shop with three packets. While you scroll, each packet opens and shows what is inside.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), part = (v, a, b) => clamp((v - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t), spring = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const HUB = 'https://github.com/gogoiprobintkd-sketch/', LIVE = 'https://gogoiprobintkd-sketch.github.io/';
const film = (n, alt) => `<div class="thing film"><video muted loop playsinline preload="none" poster="films/${n}.jpg" src="films/${n}.mp4"></video></div>`, page = (n) => `<div class="thing page"><img src="pictures/${n}.jpg" alt=""></div>`;
const wall = (c, s) => `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><path fill="${c}" d="M0 0H1440V900H0Z"/>${s}</svg>`;

const PACKS = [
  { id: 'animation', repo: 'Gogoi-Probin-Animation', c: '#e3222b', name: 'Animation styles', title: 'Films painted by code', text: 'Your AI draws moving Madhubani, Warli, Gond, Gamosa weaving and more. 15 styles, 13 of them from Indian crafts. No image generator needed.',
    art: `<path fill="#ffc928" d="M150 238m-104 0a104 104 0 1 0 208 0a104 104 0 1 0-208 0"/><g transform="translate(150 238)">${each(24, (i) => `<path transform="rotate(${i * 15})" d="M-9-104L0-128L9-104Z" fill="#ffc928"/>`)}${each(16, (i) => `<circle transform="rotate(${i * 22.5})" cy="-90" r="6" fill="#e3222b"/>`)}<g transform="rotate(-24)"><path fill="#00706b" d="M-70 0Q-20-52 40-10L74-36Q64 0 74 36L40 10Q-20 52-70 0Z"/>${each(4, (i) => `<path d="M${-30 + i * 18} -24q10 24 0 48" stroke="#fff6d8" stroke-width="5" fill="none"/>`)}<circle cx="-48" cy="-5" r="8" fill="#fff"/><circle cx="-49" cy="-5" r="4" fill="#1a0b2e"/></g></g><text x="150" y="120" text-anchor="middle" font-family="Rozha" font-size="54" fill="#fff6d8">Animation</text><text x="24" y="384" font-family="Gabarito" font-weight="800" font-size="20" fill="#fff6d8">15 styles inside</text>`,
    back: wall('#ffb51f', each(12, (i) => `<path transform="rotate(${i * 30} 900 470)" fill="#ffa30a" d="M900 470L780-900H1020Z"/>`)), dark: true,
    things: ['gamosa', 'madhubani', 'warli', 'kutch', 'sanjhi', 'gond', 'painted-night', 'tholu-bommalata'].map((n) => film(n)).join(''),
    label: [['Contains', '15 styles, 13 films of 30 seconds, close-ups of craft, a painted night engine'], ['Good for', 'Reels, stories, explainers, music videos'], ['You need', 'An AI that works with files, Node.js 22, Chrome or Edge, and ffmpeg for video'], ['Sound', 'Not included. Add your own']],
    say: `Download ${HUB}Gogoi-Probin-Animation, read SKILL.md in it, and help me make a short film. Show me the styles first, then ask me what it should be about.` },
  { id: 'codriver', repo: 'Vibe-Co-Driver', c: '#1b3cff', name: 'Vibe Co-Driver', title: 'Build with AI. Don’t crash.', text: 'For people who make websites and apps by talking to AI. It plans with you, explains in simple words, finds 33 kinds of mistakes, and stops the AI before it deletes your work.',
    art: `<path d="M-10 330C90 330 60 210 160 214S230 130 320 134" stroke="#0a0f3d" stroke-width="92" fill="none"/><path d="M-10 330C90 330 60 210 160 214S230 130 320 134" stroke="#ffe100" stroke-width="7" stroke-dasharray="26 20" fill="none"/><g transform="translate(150 222) rotate(-14)"><path fill="#ff5a1f" d="M-74 24V-6Q-72-18-52-20L-30-50Q-26-56-16-56H26Q36-56 42-48L58-20Q76-18 78-4V24Z"/><path fill="#bfe6ff" d="M-38-20L-20-44H2V-20ZM12-20V-44H28L42-20Z"/><circle cx="-42" cy="26" r="18" fill="#0a0f3d"/><circle cx="46" cy="26" r="18" fill="#0a0f3d"/><circle cx="-42" cy="26" r="7" fill="#fff"/><circle cx="46" cy="26" r="7" fill="#fff"/></g><text x="150" y="112" text-anchor="middle" font-family="Unbounded" font-weight="900" font-size="33" fill="#fff">VIBE</text><text x="150" y="144" text-anchor="middle" font-family="Unbounded" font-weight="900" font-size="29" fill="#ffe100">CO-DRIVER</text><text x="24" y="384" font-family="Gabarito" font-weight="800" font-size="20" fill="#fff">With real brakes</text>`,
    dark: true, back: wall('#1fc792', '<path class="road" pathLength="1" d="M900 620C900 300 1500 420 1390 120S820 210 640-80" stroke="#0a0f3d" stroke-width="170" fill="none"/><path class="road" pathLength="1" d="M900 620C900 300 1500 420 1390 120S820 210 640-80" stroke="#ffe100" stroke-width="10" fill="none"/>'),
    things: `${['app-nahor', 'app-sutradhar', 'app-pahuncha', 'app-godaam'].map(page).join('')}<div class="thing sign">AI: I will delete the whole folder and start again.<b>Stopped. Ask first.</b></div>`,
    label: [['Contains', '7 lessons, 9 supervisors, 5 ready maps, 8 live looks, a mistake finder and a brake'], ['Good for', 'Websites, web apps and mobile apps. No games'], ['You need', 'An AI that works with files and Node.js. For ChatGPT, Claude or Gemini on the web, attach CHAT.md from the repo'], ['Languages', 'Speak to it in your own']],
    say: `Download ${HUB}Vibe-Co-Driver into a folder next to my project, read its setup.mjs, and run it on my project: node setup.mjs <my project folder>. Keep everything I already have. Then tell me to restart this tool.` },
  { id: 'portfolio', repo: 'Living-Portfolio', c: '#ffc928', t: '#1a0b2e', name: 'Living Portfolio', title: 'A resume goes in. A website comes out.', text: 'Your AI asks what you do, finds the words, and builds a portfolio that moves and looks like nobody else’s. For students, job seekers, shops, nurses and anyone else.',
    art: `<g transform="translate(150 266) rotate(-7) scale(.9)"><path fill="#7a1fd6" d="M-88-86H88V92H-88Z"/><path fill="#f3f5f6" d="M-62-112H62V44H-62Z"/><path fill="#aeb8be" d="M-48-98H-12V-52H-48ZM-2-92H48V-82H-2ZM-2-72H36V-64H-2ZM-48-38H48V-31H-48ZM-48-22H34V-15H-48Z"/><path fill="#ff3d8b" d="M-88 0Q-44-36 0 0T88 0V92H-88Z"/><path fill="#fff" d="M-30 26q14-20 28 0M6 26q14-20 28 0" stroke="#fff" stroke-width="7" fill-opacity="0" stroke-linecap="round"/><path d="M-18 46q20 26 40 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g><text x="150" y="112" text-anchor="middle" font-family="Anybody" font-weight="900" font-size="42" fill="#7a1fd6" style="font-stretch:135%">LIVING</text><text x="150" y="143" text-anchor="middle" font-family="Anybody" font-weight="900" font-size="31" fill="#7a1fd6" style="font-stretch:112%">PORTFOLIO</text><text x="24" y="384" font-family="Gabarito" font-weight="800" font-size="20" fill="#1a0b2e">Just add resume</text>`,
    back: wall('#7a1fd6', each(7, (i) => `<circle cx="900" cy="470" r="${1000 - i * 140}" fill="${i % 2 ? '#7a1fd6' : '#8a30e6'}"/>`)),
    things: `<div class="thing paper"></div>${['tailor', 'school', 'nurse', 'hardware', 'accountant', 'callcentre'].map((n) => page('site-' + n)).join('')}`,
    label: [['Contains', '8 ready looks in 4 colours each, 7 guides, full samples, a camera that checks phone and computer'], ['Good for', 'Students, job seekers, creators, freelancers, shops'], ['You need', 'An AI that works with files and Node.js 22. Your resume, LinkedIn PDF, or just a chat'], ['Tested with', 'Claude so far']],
    say: `Download ${HUB}Living-Portfolio, read AGENTS.md in it, and make my portfolio website. Ask me what you need.` },
];
const START = .9, LONG = 1.5, TOTAL = START + PACKS.length * LONG;

// ---- put everything in the shop
const show = $('.show'), pin = $('.pin'), keeper = $('.keeper'), counter = $('.counter'), hello = $('.hello');
const links = (p) => `<div class="go"><a href="${LIVE}${p.repo}/">Open its gallery</a><a href="${HUB}${p.repo}">Get it on GitHub</a></div>`;
$('.walls').innerHTML = `<div class="wall">${wall('#00604a', `${each(3, (j) => each(26, (i) => { const c = ['#0a7a5f', '#0d8a6c', '#04523f', '#118f70'][(i * 5 + j * 3) % 4], x = i * 58 + 8, y = 250 + j * 210; return i % 3 === 0 ? `<path fill="${c}" d="M${x} ${y}v-96q0-16 12-22v-16h22v16q12 6 12 22v96z"/>` : i % 3 === 1 ? `<path fill="${c}" d="M${x} ${y}v-86h46v86z"/>` : `<path fill="${c}" d="M${x} ${y}v-60q23-22 46 0v60z"/>`; }) + `<path fill="#003d30" d="M0 ${250 + j * 210}H1440v14H0z"/>`)}`)}</div>${PACKS.map((p) => `<div class="wall">${p.back}</div>`).join('')}`;
$('.things').innerHTML = PACKS.map((p) => `<div class="set">${p.things}</div>`).join('');
const face = (p) => `<div class="foil" style="--c:${p.c}"><div class="art"><svg viewBox="0 0 300 420">${p.art}</svg></div></div>`;
$('.packs').innerHTML = PACKS.map((p) => `<a class="pack" href="#${p.id}" aria-label="Open the ${p.name} packet"><div class="half body">${face(p)}<span class="mrp">MRP ₹0</span></div><div class="half top">${face(p)}</div></a>`).join('');
// The dark inside of a packet lies behind the things that come out of it.
$('.things').insertAdjacentHTML('afterbegin', '<div class="pack inside"><div class="hole"></div></div>');
$('.stories').innerHTML = PACKS.map((p) => `<article class="story${p.dark ? ' dark' : ''}"><div class="text"><h2>${p.title}</h2><p>${p.text}</p>${links(p)}</div></article>`).join('');
$('.three').innerHTML = PACKS.map((p, i) => `<article class="label" style="--c:${p.c};--t:${p.t || '#fff'}"><h3>${p.name}</h3><dl>${p.label.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}<div><dt>Price</dt><dd>₹0. Give credit when you share it</dd></div></dl><div class="say"><span>${p.say.replace(/</g, '&lt;')}</span><button type="button">Copy the message</button></div>${links(p)}</article>`).join('');
PACKS.forEach((p, i) => { const a = document.createElement('i'); a.className = 'anchor'; a.id = p.id; show.append(a); });
const W = $$('.wall'), P = $$('.packs .pack'), inside = $('.inside'), T = $$('.set').map((s) => $$('.thing', s)), S = $$('.story'), tabs = $$('.bar a');

// Where each thing ends up: x and y in parts of the free space, turn in degrees, size.
const WIDE = [
  [[-.4, -.27, -9, 1.05], [-.17, -.33, 5, 1.05], [.06, -.35, -3, 1.05], [.3, -.31, 7, 1.05], [-.43, .22, 6, .95], [.45, .06, -8, 1.05], [.4, .36, 6, .85], [-.3, .42, -7, .7]],
  [[-.3, -.33, -7, 1.02], [.2, -.36, 5, 1.02], [.42, .0, 8, .95], [-.42, .05, -5, .9], [-.42, .4, -4, .86]],
  [null, [-.32, -.35, -6, 1], [.07, -.38, 3, 1], [.4, -.25, 9, .95], [-.44, .02, 6, .85], [.42, .12, -6, .95], [.36, .38, 7, .8]],
];
const TALL = [
  [[-.36, -.2, -8, .72], [-.12, -.27, 4, .72], [.13, -.26, -4, .72], [.37, -.2, 8, .72], [-.42, .1, 6, .62], [.42, .1, -7, .62], [.4, .35, 6, .55], [-.4, .36, -6, .55]],
  [[-.25, -.25, -6, .6], [.24, -.27, 5, .6], [.33, -.02, 7, .5], [-.34, -.02, -6, .5], [0, -.45, -3, .8]],
  [null, [-.25, -.27, -5, .6], [.24, -.28, 4, .6], [.33, -.06, 8, .5], [-.34, -.05, -6, .5], [.31, .3, -5, .52], [-.31, .32, 6, .52]],
];
let z;
function measure() {
  const w = pin.clientWidth, h = pin.clientHeight, phone = w < 861, tall = phone ? Math.min(h * .52, w * 1.25) : Math.min(h * .84, w * .56);
  const pk = phone ? Math.min(w * .32 / 300, h * .25 / 420) : Math.min(h * .39 / 420, w * .165 / 300), cx = phone ? w / 2 : w * .69, foot = h * .93;
  const homes = phone ? [[w * .18, foot, -4], [w * .5, foot + 6, 2], [w * .82, foot, 5]] : [[cx - w * .185, foot, -5], [cx, foot + h * .045, 1], [cx + w * .19, foot, 5]];
  z = { w, h, phone, pk, homes: homes.map(([x, y, a]) => [x, y - 210 * pk, a]), man: { x: cx - tall * .375, y: h * (phone ? .87 : .9) - tall, k: tall / 1200 }, big: phone ? h * .37 / 420 : Math.min(h * .56 / 420, w * .27 / 300), mid: phone ? [w / 2, h * .765] : [w * .69, h * .565], room: phone ? [w, h * .62] : [w * .62, h] };
  $$('.anchor').forEach((a, i) => (a.style.top = `${(START + LONG * (i + .62)) / TOTAL * (show.offsetHeight - innerHeight)}px`));
}
let mouse = 0; addEventListener('pointermove', (e) => (mouse = e.clientX / innerWidth - .5));
let swing = 0, speed = 0, lastTop = scrollY, shown = -2;
const move = (e, x, y, k, a, w = 300, h = 420) => (e.style.transform = `translate(${x - w / 2}px,${y - h / 2}px) rotate(${a}deg) scale(${k})`);
function draw(time) {
  const s = still ? 0 : time / 1000, r = show.getBoundingClientRect();
  if (r.bottom < innerHeight * .5) { if (shown !== 3) { shown = 3; tabs.forEach((e, i) => i === 3 ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current')); } if (r.bottom < 0) return; }
  const past = r.bottom < innerHeight * .5;
  speed += (scrollY - lastTop) * .012 - swing * .06; speed *= .92; swing = still ? 0 : clamp(swing + speed, -9, 9); lastTop = scrollY;
  const t = clamp(-r.top / (r.height - innerHeight)) * TOTAL, { w, h } = z, leave = ease(part(t, .35, .95));
  hello.style.opacity = 1 - part(t, .2, .5); hello.style.visibility = t > .5 ? 'hidden' : 'visible';
  keeper.style.transform = `translate(${z.man.x}px,${z.man.y + leave * h * 1.1 + Math.sin(s * 1.5) * 3}px) scale(${z.man.k})`; keeper.style.visibility = counter.style.visibility = leave >= 1 ? 'hidden' : 'visible'; counter.style.transform = `translateY(${leave * 110}%)`;
  const at = t - START, now = at < 0 ? -1 : Math.min(PACKS.length - 1, Math.floor(at / LONG)), q = now < 0 ? 0 : (at - now * LONG) / LONG;
  // The next wall grows out of the packet that is about to open.
  W.forEach((e, i) => { const k = i - 1, start = START + k * LONG - .42, g = k < 0 ? 1 : ease(part(t, start, start + .5)); e.style.visibility = k < 0 || (g > 0 && t < start + LONG + .55) ? 'visible' : 'hidden'; if (k >= 0) e.style.clipPath = `circle(${g * 125}% at ${z.mid[0]}px ${z.mid[1]}px)`; });
  inside.style.visibility = 'hidden';
  PACKS.forEach((p, i) => {
    const local = (t - START - i * LONG) / LONG, come = ease(part(local, -.3, .06)), go = i < PACKS.length - 1 ? ease(part(local, .72, .98)) : 0, e = P[i], home = z.homes[i];
    const wait = i > 0 ? part(t, .4, .9) * (1 - part(local, -.34, -.3)) : 0; // The others step down until it is their turn.
    let x = mix(home[0], z.mid[0], come), y = mix(home[1], z.mid[1], come) - Math.sin(come * Math.PI) * h * .1, k = mix(z.pk, z.big, come), a = mix(home[2], -3, come) + swing * (come < 1 ? 1 : .35);
    if (i > 0 && t > .4 && local < .06) { x = z.mid[0]; y = mix(h * 1.6, z.mid[1], come); if (t < .95) { x = home[0]; y = home[1] + ease(part(t, .4, .9)) * h; k = z.pk; } }
    y += go * h * 1.15; a += go * 20;
    e.style.visibility = (t < .95 || local > -.3) && go < 1 ? 'visible' : 'hidden'; move(e, x, y, k, a); e.style.setProperty('--g', Math.round(clamp(mouse * 1.4 + swing * .06, -1, 1) * 12) / 12);
    e.style.zIndex = local > -.3 && local < 1 ? 2 : 1;
    const tear = part(local, .1, .26), top = $('.top', e); top.style.transform = `translate(${tear * 90}px,${-Math.sin(tear * 2.2) * 120 + tear * tear * 260}px) rotate(${tear * 150}deg)`; top.style.opacity = 1 - part(tear, .75, 1);
    if (!tear && come > .9) move(e, x + Math.sin(s * 34) * part(local, .02, .1) * 3, y, k, a); // It shakes just before it opens.
    if (tear > 0 && go < 1) { inside.style.visibility = 'visible'; move(inside, x, y, k, a); }
    const mouth = [x, y - 100 * k], places = (z.phone ? TALL : WIDE)[i], n = T[i].length;
    T[i].forEach((o, j) => {
      const ow = o.offsetWidth, oh = o.offsetHeight, size = z.phone ? w / 390 : Math.min(w / 1440, h / 860) * 1.06;
      if (!places[j]) { const f = part(local, .2, .37); o.style.visibility = f > 0 && f < 1 ? 'visible' : 'hidden'; o.style.zIndex = 0; return move(o, mouth[0], mix(z.phone ? h * .47 : -120, mouth[1] + 130 * k, ease(f)), size * (z.phone ? .62 * ease(part(f, 0, .25)) : mix(1.25, .8, f)), 8 - f * 8, ow, oh); }
      const from = (i === 2 ? .37 : .2) + j * .026, u = part(local, from, from + .24), out = spring(u), [px, py, pa, ps] = places[j];
      const half = ow * size * ps * .54, ex = clamp(z.mid[0] + px * z.room[0], (z.phone ? 4 : w * .4) + half, w - 10 - half), ey = (z.phone ? h * .735 : h * .53) + py * z.room[1] * (z.phone ? .62 : .92);
      o.style.visibility = u > 0 && go < 1 ? 'visible' : 'hidden';
      const lift = Math.sin(Math.min(1, u) * Math.PI) * h * .12;
      move(o, mix(mouth[0], ex, out) + Math.sin(s * .9 + j * 2) * 5, mix(mouth[1] + 60 * k, ey, out) - lift + Math.cos(s * .8 + j) * 5 + go * h * (1.1 + j * .05), size * ps * mix(.25, 1, clamp(out, 0, 1.1)), pa * out + go * pa * 4 + swing * .5, ow, oh);
      const v = o.firstElementChild; if (v?.tagName === 'VIDEO') { const play = u > .1 && go < .9 && !still; if (play && v.paused) v.play().catch(() => {}); else if (!play && !v.paused) v.pause(); }
    });
  });
  $$('.road').forEach((l) => { l.style.strokeDasharray = 1; l.style.strokeDashoffset = 1 - ease(part((t - START - LONG) / LONG, .16, .55)) * (z.phone ? .4 : 1); });
  const said = now >= 0 && q > .04 && (q < .8 || now === PACKS.length - 1) ? now : -1;
  if (!past && said !== shown) { shown = said; S.forEach((e, i) => e.classList.toggle('on', i === said)); tabs.forEach((e, i) => i === said ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current')); }
}
$$('.say button').forEach((b) => (b.onclick = async () => { const from = b.previousElementSibling; try { await navigator.clipboard.writeText(from.textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(from); b.textContent = 'Selected. Now copy it'; } setTimeout(() => (b.textContent = 'Copy the message'), 2500); }));
measure(); addEventListener('resize', measure); addEventListener('load', measure);
if (location.hash) addEventListener('load', () => $(location.hash)?.scrollIntoView());
requestAnimationFrame(function next(time) { if (!document.hidden) draw(time); requestAnimationFrame(next); });
