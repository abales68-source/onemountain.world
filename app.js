{
const T = window.SITE_TEXT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.lang = T.lang; document.documentElement.dir = T.dir;
const A = document.documentElement.dataset.root || '', HERE = T.lang.slice(0, 2);
const LANGS = [['en', 'English'], ['he', 'עברית'], ['pt', 'Português', 'pt-BR'], ['es', 'Español'], ['fr', 'Français']];
const ADDRESS = 'https://OneMountain.world' + (HERE === 'en' ? '' : '/' + HERE + '/');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };
const note = () => '';
const P = a => (a || []).map(x => `<p>${x}</p>`).join('');
const CUTS = {"har": [20.885, 29.815, 22.552, 50.556], "pink": [47.448, 30.37, 25.781, 53.981], "sec": [0.0, 7.037, 53.958, 92.963], "dl": [54.062, 7.13, 45.938, 92.87]};
const PEOPLE = [
  { id: 'haredi', cut: 'har', depth: .45, tag: [33, 63], side: -1, poly: '612,325 700,325 735,392 788,420 785,455 740,490 740,580 800,620 845,880 545,855 470,778 405,690 405,600 560,575' },
  { id: 'left', cut: 'pink', depth: .6, tag: [62, 66], side: 1, poly: '1040,640 1070,430 1120,350 1210,325 1300,345 1375,560 1410,630 1410,850 1050,890 915,900 915,820 965,720' },
  { id: 'secular', cut: 'sec', depth: 1, tag: [11, 60], side: -1, poly: '0,400 170,395 200,240 300,100 480,72 630,140 645,285 605,300 625,430 560,590 370,620 520,860 560,1000 700,880 830,775 860,880 1035,900 820,1025 700,1079 0,1079' },
  { id: 'dati', cut: 'dl', depth: 1, tag: [87, 60], side: 1, poly: '1405,430 1425,230 1500,140 1640,80 1780,120 1835,340 1919,380 1919,1079 1290,1079 1180,1000 1040,980 1040,890 1440,815 1660,680 1640,580 1500,570' }];
function home() {
  const H = T.home;
  return `<section class="scene"><div class="pan"><div class="stage" id="stage">
    <img class="room" src="${A}img/room.webp" alt="">
    ${PEOPLE.map(p => { const c = CUTS[p.cut]; return `<img class="who" data-id="${p.id}" src="${A}img/${p.cut}.webp" alt="" style="left:${c[0]}%;top:${c[1]}%;width:${c[2]}%;height:${c[3]}%">` }).join('')}
    <svg viewBox="0 0 1920 1080" aria-hidden="true">${PEOPLE.map(p => `<polygon data-id="${p.id}" points="${p.poly}"/>`).join('')}</svg>
    ${[2, 0, 1, 3].map(i => PEOPLE[i]).map(p => `<button class="seat" data-id="${p.id}" id="seat-${p.id}" style="left:${p.tag[0]}%;top:${p.tag[1]}%">${H.seats[p.id]}<i>${H.sit}</i></button>`).join('')}
  </div></div>
  <div class="say"><div><h1>${H.title}</h1><div class="motto"><p lang="he" dir="rtl">${H.verse[0]}</p><p>${H.verse[1] || ''} <span>${H.verse[2]}</span></p></div></div><p class="hint">${matchMedia('(hover:hover)').matches ? H.hint : H.hintTouch}</p></div></section>
  <section class="band"><div class="wide"><h2>${H.voicesH}</h2><p style="margin-top:20px;font-size:1.15em">${H.voicesP}</p>${note(H.voicesN)}</div></section>
  <section class="band" id="film" style="padding-top:0"><div class="wide two"><div><h2 style="margin-bottom:20px">${H.filmH}</h2><p>${H.filmP}</p>${note(H.filmN)}</div>
    ${T.live ? player(H) : `<a class="film" href="${H.filmU}" target="_blank" rel="noopener noreferrer" aria-label="${H.filmA}"><img src="${A}img/film.jpg" alt=""><b>${H.filmT}<br><span style="font:400 16px var(--read)">${H.filmL}</span></b></a>`}</div></section>
  <section class="day"><div class="shake"><img src="${A}img/handshake.jpg" alt="${H.dayAlt}"><div><h2>${H.dayH}</h2>${P(H.dayP)}<p style="margin-top:26px;font-weight:600;color:var(--navy)">${H.share}</p><button class="btn" id="copy">${H.copy}</button></div></div>
   ${window.SITE_SIGNUP ? join() : ''}
   ${H.giveH ? `<div class="band give" id="support"><div class="wide"><img src="${A}img/logo.png" alt="OneMountain.world: the Temple on a mountain with rays of light"><div><h2 style="margin-bottom:16px">${H.giveH}</h2><p>${H.giveP}</p><button class="btn" disabled>${H.giveB}</button>${note(H.giveN)}</div></div></div>` : ''}</section>
  <footer class="foot"><div class="wide"><span>OneMountain.world</span><span>${H.title}</span></div></footer>`;
}
function join() {
  const S = T.signup;
  return `<div class="band join" id="join"><div class="wide"><div class="ask2"><h2>${S.h}</h2><p>${S.p}</p></div>
    <div class="done" tabindex="-1" role="status" hidden><h2>${S.thanksH}</h2><p>${S.thanks}</p></div>
    <form novalidate><label>${S.name}<input name="name" autocomplete="name" maxlength="100" required></label>
     <label>${S.email}<input name="email" type="email" autocomplete="email" maxlength="200" dir="ltr" required></label>
     <label>${S.phone}<input name="phone" type="tel" autocomplete="tel" maxlength="30" dir="ltr" aria-describedby="j-tip"><small id="j-tip">${S.phoneTip}</small></label>
     <label class="agree" hidden><input name="texts" type="checkbox"><span>${S.texts}</span></label>
     <div class="hp" aria-hidden="true"><input name="extra" tabindex="-1" autocomplete="off"></div>
     <p class="say2" role="alert"></p><button class="btn">${S.send}</button><p class="keep">${S.keep}</p></form></div></div>`;
}
function verse(v) { return `<div class="verse">${v[0] ? `<p class="he" lang="he">${v[0]}</p>` : ''}${v[1] ? `<p style="margin:0">${v[1]}</p>` : ''}<span class="src">${v[2]}</span></div>` }
function scroll(id, room) {
  const s = T.scrolls[id];
  const body = s.soon ? `<p>${T.ui.soon}</p>` : (s.care ? `<p class="care">${s.care}</p>` : '') + s.parts.map(p => `<h3>${p.h}</h3>${(p.v || []).map(verse).join('')}${P(p.p)}
    ${p.g ? `<ol class="gen">${p.g.map(g => `<li><div><b>${g[0]}</b><time>${g[1]}</time></div><div><p>${g[2]}</p>${g[3] ? `<p class="src">${g[3]}</p>` : ''}</div></li>`).join('')}</ol>` : ''}
    ${p.sides ? `<div class="sides">${p.sides.map(d => `<div><h4>${d[0]}</h4><ul>${d[1].map(x => `<li><b>${x[0]}</b><br>${x[1]}</li>`).join('')}</ul></div>`).join('')}</div>` : ''}`).join('');
  return `<article class="scroll" data-s="${id}"><div class="rod"></div><h3 style="margin:0"><button class="ask" aria-expanded="false" aria-controls="r-${room}-${id}">${s.q}</button></h3>
   <div class="roll" id="r-${room}-${id}" inert><div class="in">${body}${note(s.n)}${s.leave ? `<div class="leave">${P(s.leave)}</div>` : ''}</div></div>
   <button class="pull" tabindex="-1" aria-hidden="true"><div class="rod"></div><em>${T.ui.pull}</em></button></article>`;
}
const vs = (a, b) => `<span class="v1">${a}</span><span class="v2">${b}</span>`;
function you(p) {
  const U = T.ui, y = p.you;
  return `<div class="you"><p id="you-${p.face}">${p.she ? U.youQShe : U.youQ}</p><div role="group" aria-labelledby="you-${p.face}"><button data-as="me" aria-pressed="false">${p.she && U.isMeShe || U.isMe}</button><button data-as="him" aria-pressed="false">${p.she ? U.isHer : U.isHim}</button></div><p class="pick" aria-live="polite">${vs(y.me, y.him)}</p>${note(y.youN)}</div>`;
}
function voices(p) {
  return `<section class="band voices"><div class="wide"><h2>${p.voicesH}</h2><p class="lead">${p.voicesP}</p>${note(p.voicesN)}${p.voices.map(v => `<article class="pair"><div class="sec"><q>${v.q}</q><p><b>${v.who}</b><br><span class="src">${v.when}</span></p><p class="why">${v.why}</p></div>
    <div class="tor"><button class="lay">${T.ui.setBeside}</button><div class="laid" hidden tabindex="-1">${verse([v.he, v.en, v.src])}<p class="bk">${v.ask}</p></div></div></article>`).join('')}</div></section>`;
}
function space(id) {
  const p = T.people[id], U = T.ui, st = x => `<section class="band story"><div class="wide two"><div><p class="src" style="margin-bottom:10px">${U.storyH}</p><h2>${x.h}</h2></div><div>${P(x.p)}${x.ask ? `<p style="color:var(--lamp)">${x.ask}</p>` : ''}${note(x.n)}</div></div></section>`;
  const nexts = PEOPLE.filter(q => q.id !== id && !(id === 'haredi' && q.id === 'left'));
  return `<section class="face ${p.side}"><img src="${A}img/${p.face}" alt="${p.alt}"><div><a class="back" href="#table">${U.back}</a><p class="src" style="margin:0">${U.rooms}</p><h1 tabindex="-1">${p.name}</h1><p class="sr">${p.she ? U.holdShe : U.hold}</p><ul class="hold">${p.hold.map(h => `<li>${h}</li>`).join('')}</ul>${note(p.holdN)}${you(p)}</div></section>
  <section class="band first"><div class="wide"><h2>${U.firstH}</h2>${p.first.he ? verse([p.first.he, p.first.en, p.first.src]) : `<q class="say1">${p.first.en}</q><span class="src">${p.first.src}</span>`}<p style="margin-top:24px;color:#fff;font-size:1.12em">${p.first.ask}</p></div></section>
  ${p.voices ? voices(p) : ''}<section class="band hang"><div class="wide"><h2>${U.askH}</h2><p>${p.askP || U.askP}</p><p class="turn">${vs(p.she && U.askMeShe || U.askMe, p.she ? U.askHer : U.askHim)}</p>${p.scrolls.map(k => scroll(k, id)).join('')}</div></section>
  ${p.story ? st(p.story) : ''}${p.story2 ? st(p.story2) : ''}
  ${p.others ? `<section class="band"><div class="wide"><h2 style="margin-bottom:16px">${U.othersH}</h2><p>${U.othersP}</p>${note(p.othersN)}<div class="others">${p.others.map(o => `<div class="other">${o.pic ? `<img src="${A}img/${o.pic}" alt="${o.alt}">` : `<div class="nopic">${o.nopic}</div>`}<div><p class="src" style="margin-bottom:8px">${o.who}</p><q>${o.q}</q>${verse([o.he, o.en, o.src])}<p class="bk" style="margin-top:14px">${o.back}</p></div></div>`).join('')}</div></div></section>` : ''}
  <section class="band" style="overflow:clip"><div class="wide">${p.films.length ? `<h2>${U.filmsH}</h2><div class="reel" tabindex="0" aria-label="${U.filmsH}">${p.films.map((f, i) => `<div class="slot ${i === p.films.length - 1 ? 'big' : ''}"><b>${f[0]}</b><i>${U.coming}</i><span>${f[1]}</span></div>`).join('')}</div>` : ''}
  ${p.close ? `<div class="close"><p class="src">${U.closeH}</p>${p.close.qs.map(c => `<div class="cq"><h2>${c.q}</h2><button class="btn" data-open="${c.scroll}" aria-label="${p.close.b}: ${c.q}">${p.close.b}</button></div>`).join('')}${note(p.close.n)}</div>` : ''}<h2 style="margin-top:72px">${U.next}</h2><div class="next">${nexts.map(q => `<a href="#${q.id}">${T.people[q.id].name}</a>`).join('')}<a href="#table">${U.back}</a></div></div></section>`;
}
function player(H) {
  const C = H.play;
  return `<div class="film cinema" id="cinema" dir="ltr"><video src="${H.filmU}" poster="${A}img/film.jpg" playsinline preload="metadata" aria-label="${H.filmT}"></video>
    <a class="brand" href="#table" aria-label="${C.home}"><img src="${A}img/mark-gold.png" alt=""><span>OneMountain.world</span></a>
    <button class="bigplay" aria-label="${C.play}"></button><p class="oops" dir="${T.dir}" hidden>${C.oops} <a href="${H.filmU}" target="_blank" rel="noopener noreferrer">${C.open}</a></p>
    <div class="ctl"><button class="pp" aria-label="${C.play}"></button><input type="range" min="0" max="594" step="1" value="0" aria-label="${C.seek}"><time>0:00</time><button class="mu" aria-label="${C.mute}" aria-pressed="false"></button><button class="fs" aria-label="${C.full}"></button></div></div>`;
}
function cinema(root) {
  const box = $('#cinema', root); if (!box) return;
  const C = T.home.play, v = $('video', box), pp = $('.pp', box), big = $('.bigplay', box), bar = $('input', box), time = $('time', box), mu = $('.mu', box), fs = $('.fs', box);
  const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  let timer = 0, drag = false;
  const wake = () => { box.classList.remove('idle'); clearTimeout(timer); if (!v.paused) timer = setTimeout(() => !box.contains(document.activeElement) || document.activeElement === v || !document.activeElement.matches(':focus-visible') ? box.classList.add('idle') : 0, 2600) };
  const toggle = () => v.paused ? v.play().catch(() => {}) : v.pause();
  const state = () => { const l = v.paused ? C.play : C.pause; pp.setAttribute('aria-label', l); big.setAttribute('aria-label', l); box.classList.toggle('playing', !v.paused); if (!v.paused || v.currentTime) box.classList.add('begun'); wake() };
  const tick = () => { if (!drag) bar.value = v.currentTime; bar.style.setProperty('--at', (bar.value / bar.max * 100) + '%'); time.textContent = clock(+bar.value) + ' / ' + clock(+bar.max); bar.setAttribute('aria-valuetext', clock(+bar.value)) };
  v.addEventListener('loadedmetadata', () => { if (isFinite(v.duration)) bar.max = Math.floor(v.duration); tick() });
  ['play', 'pause', 'ended'].forEach(e => v.addEventListener(e, state)); v.addEventListener('timeupdate', tick);
  v.addEventListener('waiting', () => box.classList.add('wait')); ['playing', 'canplay', 'error'].forEach(e => v.addEventListener(e, () => box.classList.remove('wait')));
  v.addEventListener('error', () => { $('.oops', box).hidden = false; box.classList.add('broken') });
  pp.onclick = big.onclick = toggle;
  let slept = false; box.addEventListener('pointerdown', e => { slept = e.pointerType !== 'mouse' && box.classList.contains('idle') }, true);
  v.onclick = () => { if (slept) { slept = false; wake() } else toggle() };
  bar.oninput = () => { drag = true; tick() }; bar.onchange = () => { v.currentTime = +bar.value; drag = false };
  mu.onclick = () => { v.muted = !v.muted; mu.setAttribute('aria-pressed', v.muted); mu.setAttribute('aria-label', v.muted ? C.unmute : C.mute) };
  const real = () => document.fullscreenElement || document.webkitFullscreenElement, isBig = () => real() === box || box.classList.contains('fill');
  const fill = on => { box.classList.toggle('fill', on); document.documentElement.classList.toggle('still', on); mark() };
  const mark = () => { const b = isBig(); box.classList.toggle('wide-open', b); fs.setAttribute('aria-label', b ? C.small : C.full) };
  const enter = async () => { const f = box.requestFullscreen || box.webkitRequestFullscreen; if (!f) return fill(true); try { await f.call(box); if (!real()) throw 0; screen.orientation?.lock?.('landscape').catch(() => {}) } catch { if (!real()) fill(true) } };
  const leave = () => { if (real()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); fill(false) };
  fs.onclick = () => isBig() ? leave() : enter(); v.ondblclick = () => isBig() ? leave() : enter();
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(e => document.addEventListener(e, mark));
  $('.brand', box).onclick = () => { v.pause(); leave(); if (now && now.id === 'v-table') scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }) };
  box.onpointermove = box.onpointerdown = box.onfocusin = wake;
  box.onkeydown = e => { if (e.key === 'Escape' && box.classList.contains('fill')) return leave(); if (e.target.closest('a,input,button')) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle() } if (e.key === 'f') isBig() ? leave() : enter() };
  addEventListener('hashchange', () => { if (location.hash !== '#film') { v.pause(); if (isBig()) leave() } });
  tick();
}
function signup(root) {
  const f = $('#join form', root); if (!f) return;
  const S = T.signup, tel = f.phone, box = $('.agree', f), say = $('.say2', f), btn = $('button', f), born = Date.now();
  const id = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
  const show = () => { box.hidden = !tel.value.trim(); if (box.hidden) f.texts.checked = false }; tel.oninput = tel.onchange = show; show();
  const bad = (el, msg) => { say.textContent = msg; el.setAttribute('aria-invalid', 'true'); el.focus(); return true };
  f.onsubmit = async e => {
    e.preventDefault(); if (btn.disabled) return; show(); say.textContent = ''; $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
    const v = { name: f.elements.name.value.trim(), email: f.email.value.trim(), phone: tel.value.trim() }, digits = v.phone.replace(/\D/g, '').length;
    if (!v.name) return bad(f.elements.name, S.errName);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) return bad(f.email, S.errEmail);
    if (v.phone && (!/^\+?[\d\s().-]+$/.test(v.phone) || digits < 7 || digits > 15)) return bad(tel, S.errPhone);
    if (v.phone && !f.texts.checked) return bad(f.texts, S.errTexts);
    btn.disabled = true; btn.textContent = S.sending; const stop = new AbortController(), t = setTimeout(() => stop.abort(), 25000);
    let saved = false;
    try { const r = await fetch(window.SITE_SIGNUP, { method: 'POST', signal: stop.signal, body: new URLSearchParams({ ...v, texts: v.phone && f.texts.checked ? 'yes' : 'no', lang: HERE, id, extra: f.extra.value, secs: Math.round((Date.now() - born) / 1000) }) }); saved = (await r.json()).ok === true } catch {}
    clearTimeout(t); btn.disabled = false; btn.textContent = S.send;
    if (!saved) { say.textContent = S.errSend; return }
    const done = $('#join .done', root); f.hidden = true; $('#join .ask2', root).hidden = true; done.hidden = false; done.focus();
  };
}
function bar() {
  const B = T.bar;
  $('#bar').innerHTML = `<a class="home" href="#table"><img src="${A}img/mark-gold.png" alt=""><span>OneMountain.world</span></a>
   <a class="x" href="#film">${B.film}</a>${T.home.giveH ? `<a class="x" href="#support">${B.support}</a>` : ''}<div class="lang" id="lang"><button aria-expanded="false" aria-controls="langs" aria-label="${T.ui.lang}: ${LANGS.find(l => l[0] === HERE)[1]}">${LANGS.find(l => l[0] === HERE)[1]}</button><ul id="langs" hidden>${LANGS.map(l => `<li><a href="${(A + (l[0] === 'en' ? '' : l[0] + '/')) || './'}" lang="${l[2] || l[0]}" hreflang="${l[2] || l[0]}" data-l="${l[0]}"${l[0] === HERE ? ' aria-current="true"' : ''}>${l[1]}</a></li>`).join('')}</ul></div>`;
  const box = $('#lang'), b = $('button', box), ul = $('ul', box), set = o => { ul.hidden = !o; b.setAttribute('aria-expanded', o) };
  b.onclick = () => set(ul.hidden);
  document.addEventListener('pointerdown', e => { if (!box.contains(e.target)) set(false) });
  box.addEventListener('focusout', e => { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(false) });
  box.onkeydown = e => { if (e.key === 'Escape' && !ul.hidden) { set(false); b.focus() } };
  $$('a', ul).forEach(a => a.onclick = e => { store.set('om-lang', a.dataset.l); if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (a.dataset.l === HERE) return set(false); location.href = a.getAttribute('href') + location.hash });
  document.body.classList.add('live');
}
let now = null; const made = {};
function show(id, side) {
  const next = made[id] || (made[id] = Object.assign(document.createElement('div'), { className: 'view', id: 'v-' + id, innerHTML: id === 'table' ? home() : space(id) }));
  if (!next.isConnected) { $('#views').append(next); if (id === 'table') { table(next); cinema(next); signup(next) } $$('.scroll', next).forEach(unroll); $$('[data-as]', next).forEach(b => b.onclick = () => { const on = next.dataset.as === b.dataset.as ? '' : b.dataset.as; next.dataset.as = on; $$('[data-as]', next).forEach(x => x.setAttribute('aria-pressed', x.dataset.as === on)) }); $$('.lay', next).forEach(b => b.onclick = () => { const l = b.nextElementSibling; b.hidden = true; l.hidden = false; l.closest('.pair').classList.add('met'); l.focus({ preventScroll: true }) }); $$('[data-open]', next).forEach(b => b.onclick = () => { const a = $(`[data-s="${b.dataset.open}"] .ask`, next); if (a.getAttribute('aria-expanded') !== 'true') a.click(); a.focus({ preventScroll: true }); a.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' }) }) }
  const old = now; now = next; if (old === next) return;
  const y = scrollY, w = innerWidth * side;
  for (const v of [old, next]) v?.getAnimations?.().forEach(a => a.cancel());
  next.classList.remove('leaving'); next.style.top = '';
  if (old) { old.classList.add('leaving'); old.classList.remove('on'); old.style.top = -y + 'px' }
  next.classList.add('on'); scrollTo({ top: 0, behavior: 'instant' });
  if (!old) return;
  if (calm.matches || !old.animate) { old.classList.remove('leaving'); old.style.top = ''; return }
  const o = { duration: 620, easing: 'cubic-bezier(.6,0,.2,1)' };
  old.animate([{ transform: 'none' }, { transform: `translateX(${-w}px)` }], o).finished.catch(() => {}).then(() => { if (now !== old) { old.classList.remove('leaving'); old.style.top = '' } });
  next.animate([{ transform: `translateX(${w}px)` }, { transform: 'none' }], o);
}
let lastSide = 1;
function route() {
  const now0 = now, h = location.hash.slice(1), p = PEOPLE.find(q => q.id === h);
  if (p) { lastSide = p.side; show(p.id, p.side); document.title = T.people[p.id].name + ' · ' + T.site; $('#live').textContent = T.people[p.id].name; if (now0) $('h1', now).focus({ preventScroll: true }) }
  else { const from = now && now.id; show('table', -lastSide); document.title = T.site; $('#live').textContent = from && from !== 'v-table' ? T.home.title : ''; if (from && from !== 'v-table' && !document.getElementById(h) && matchMedia('(hover:hover)').matches) $('#seat-' + from.slice(2))?.focus({ preventScroll: true }); const t = h && h !== 'table' && document.getElementById(h); if (t) setTimeout(() => t.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }), from && from !== 'v-table' ? 640 : 0); else if (from === 'v-table') scrollTo({ top: 0 }) }
}
function table(root) {
  const stage = $('#stage', root), pan = $('.pan', root), who = Object.fromEntries($$('.who', root).map(i => [i.dataset.id, i])), room = $('.room', root);
  let up = null;
  const lift = id => { if (id === up) return; up = id; stage.classList.toggle('live', !!id); $$('.who,.seat', stage).forEach(e => e.classList.toggle('up', e.dataset.id === id)) };
  const go = id => { location.hash = id };
  $$('polygon', stage).forEach(p => { p.onpointerenter = e => e.pointerType === 'mouse' && lift(p.dataset.id); p.onpointerleave = e => e.pointerType === 'mouse' && lift(null); p.onclick = () => go(p.dataset.id) });
  $$('.seat', stage).forEach(b => { b.onpointerenter = b.onfocus = () => lift(b.dataset.id); b.onblur = () => lift(null); b.onpointerleave = e => e.pointerType === 'mouse' && lift(null); b.onclick = () => go(b.dataset.id) });
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const paint = () => { x += (tx - x) * .12; y += (ty - y) * .12; const u = stage.clientWidth / 100;
    room.style.transform = `translate3d(${x * .35 * u}px,${y * .25 * u}px,0)`;
    for (const p of PEOPLE) { const k = p.depth * (p.id === up ? 1.5 : 1); who[p.id].style.transform = `translate3d(${-x * k * u}px,${-y * k * .6 * u}px,0)` }
    raf = Math.abs(tx - x) + Math.abs(ty - y) > .002 ? requestAnimationFrame(paint) : 0 };
  const kick = () => { if (!raf && !calm.matches) raf = requestAnimationFrame(paint) };
  root.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || scrollY > innerHeight) return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; kick() });
  const swipe = () => getComputedStyle(pan).overflowX === 'auto';
  const mid = () => { if (!swipe()) return; const c = (pan.scrollLeft + pan.clientWidth / 2) / stage.clientWidth * 100; tx = (c - 50) / 40; kick();
    const near = [['secular', 18], ['haredi', 36], ['left', 61], ['dati', 85]].sort((a, b) => Math.abs(a[1] - c) - Math.abs(b[1] - c))[0]; lift(near[0]) };
  pan.addEventListener('scroll', mid, { passive: true });
  let touched = false; pan.addEventListener('pointerdown', () => touched = true, { passive: true });
  const centre = new ResizeObserver(() => { if (touched || !swipe()) { if (!swipe()) lift(null); return } pan.scrollLeft = stage.clientWidth * .36 - pan.clientWidth / 2; mid() });
  centre.observe(stage);
  $('#copy', root).onclick = async e => { try { await navigator.clipboard.writeText(ADDRESS); e.target.textContent = T.home.copied } catch { e.target.textContent = ADDRESS.slice(8) } };
}
function unroll(el) {
  const ask = $('.ask', el), roll = $('.roll', el), pull = $('.pull', el), tab = $('em', pull);
  let open = false, moved = false;
  const set = (o, from = roll.offsetHeight) => {
    open = o; ask.setAttribute('aria-expanded', o); roll.inert = !o; tab.textContent = o ? T.ui.roll : T.ui.pull;
    const full = roll.firstElementChild.offsetHeight, to = o ? full : 0; roll.classList.remove('open'); roll.style.height = to + 'px';
    const done = () => { if (open === o) { roll.classList.toggle('open', o); roll.style.height = '' } };
    if (calm.matches || !roll.animate) return done();
    roll.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: Math.min(900, 350 + Math.abs(to - from) * .25), easing: 'cubic-bezier(.2,.75,.2,1)' }).finished.catch(() => {}).then(done);
    if (!o && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  };
  ask.onclick = () => set(!open);
  pull.onclick = () => { if (!moved) set(!open); moved = false };
  pull.onpointerdown = e => {
    const y0 = e.clientY, h0 = roll.offsetHeight; moved = false; pull.setPointerCapture(e.pointerId);
    const mv = m => { const d = m.clientY - y0; if (Math.abs(d) > 5) moved = true; if (moved) { roll.classList.remove('open'); roll.style.height = Math.max(0, Math.min(roll.firstElementChild.offsetHeight, h0 + d)) + 'px' } };
    const up = m => { pull.removeEventListener('pointermove', mv); pull.removeEventListener('pointerup', up); pull.removeEventListener('pointercancel', up); if (moved) { const d = m.clientY - y0; set(open ? d > -60 : d > 45) } };
    pull.addEventListener('pointermove', mv); pull.addEventListener('pointerup', up); pull.addEventListener('pointercancel', up);
  };
}
bar(); addEventListener('hashchange', route); route();
}
