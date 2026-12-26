'use strict';
/* ===== Tarot Draw: main script ===== */

/* ---------- Texts (EN default, IT) ---------- */
const I18N = {
  en: {
    title:'· Tarots ·', lang:'Language', deck:'Deck style', spread:'Spread', shuffle:'Shuffle the deck',
    minimal:'Minimal', riderwaite:'Rider-Waite', handmade:'Handmade', one:'Single card', many:'cards',
    padHint:'Move your mouse or finger here to shuffle.\nLift your finger or leave the area to finish.',
    custom:'Custom', aside:'Move', allowRev:'Allow reversed cards', num:'Major arcana numerals', arabic:'Arabic', roman:'Roman', ord:'Major arcana order', rw:'Rider-Waite', marseille:'Marseille', short:'Too short. Keep moving to shuffle properly.', pick:'Pick card', reveal:'Tap each card to reveal it. Keep your finger (or the mouse) on a card to read its name.',
    confirmQ:'Take this card?', up:'(upright)', rev:'(reversed)', flip:'Rotate', no:'Cancel', yes:'Take',
    resetQ:'Start a new reading? The current one will be lost.', ok:'Yes', close:'Close', of:' of ',
    info:'<h2>Credits</h2><h3>Fonts</h3><p>Pirata One & IM Fell English SC.</p><h3>Deck artwork</h3><ul><li>Rider-Waite: <a href="https://commons.wikimedia.org/wiki/Category:Rider-Waite-Smith_tarot_deck_(Geldard)" target="_blank" rel="noopener">Rider-Waite-Smith tarot deck (Geldard)</a> on Wikimedia Commons.</li><li>Handmade: designed by me.</li></ul><hr><h2>How it works</h2><p>A quick tool to draw tarot cards when you have no deck at hand.</p><h3>1. Set up</h3><p>Choose the language, the deck style, the numerals (Roman or Arabic), the order of the major arcana (Rider-Waite or Marseille) and the spread. The small diagram shows where each card will go and in which order. You can also switch reversed cards off.</p><h3>2. Shuffle</h3><p>Press <b>Shuffle the deck</b> and move your mouse or finger over the pad. The shuffle ends when you lift your finger or leave the pad. The longer you move, the better the shuffle.</p><h3>3. Draw</h3><ul><li>The cards are scattered face down. Point at one to highlight it, then click or release to select it.</li><li><b>Rotate 180\u00b0</b> turns it the way you want it placed. <b>Move aside</b> slides it away so you can see the cards underneath. <b>Take</b> confirms, <b>Cancel</b> puts it back.</li><li>The tiny map in the top-left corner shows how many cards you have drawn.</li></ul><h3>4. Read</h3><ul><li>Tap a card to turn it over, tap it again to cover it.</li><li>Keep your finger (or the mouse) on a card to read its name. Reversed cards are marked.</li></ul><h3>Top buttons</h3><p>Fullscreen (when your device allows it), this guide, and a new reading.</p>'
  },
  it: {
    title:'· Tarocchi ·',lang:'Lingua', deck:'Stile del mazzo', spread:'Stesa', shuffle:'Mescola il mazzo',
    minimal:'Minimale', riderwaite:'Rider-Waite', handmade:'Fatti a mano', one:'Carta singola', many:'carte',
    padHint:'Muovi il mouse o il dito qui per mescolare.\nSolleva il dito o esci dall\u2019area per finire.',
    custom:'Personalizzato', aside:'Sposta', allowRev:'Consenti carte rovesciate', num:'Numeri degli arcani maggiori', arabic:'Arabi', roman:'Romani', ord:'Ordine degli arcani', rw:'Rider-Waite', marseille:'Marsiglia', short:'Troppo breve. Continua a muoverti per mescolare bene.', pick:'Scegli la carta', reveal:'Tocca ogni carta per scoprirla. Tieni il dito (o il mouse) su una carta per leggerne il nome.',
    confirmQ:'Prendere questa carta?', up:'(dritta)', rev:'(rovesciata)', flip:'Ruota', no:'Annulla', yes:'Prendi',
    resetQ:'Iniziare una nuova lettura? Quella attuale andr\u00e0 persa.', ok:'S\u00ec', close:'Chiudi', of:' di ',
    info:'<h2>Crediti</h2><h3>Font</h3><p>Pirata One & IM Fell English SC.</p><h3>Illustrazioni dei mazzi</h3><ul><li>Rider-Waite: <a href="https://commons.wikimedia.org/wiki/Category:Rider-Waite-Smith_tarot_deck_(Geldard)" target="_blank" rel="noopener">Rider-Waite-Smith tarot deck (Geldard)</a> su Wikimedia Commons.</li><li>Fatto a mano: disegnato da me.</li></ul><hr><h2>Come si usa</h2><p>Uno strumento rapido per estrarre i tarocchi quando non hai un mazzo con te.</p><h3>1. Impostazioni</h3><p>Scegli la lingua, lo stile del mazzo, i numeri (romani o arabi), l\u2019ordine degli arcani maggiori (Rider-Waite o Marsiglia) e la stesa. Lo schema accanto mostra dove andr\u00e0 ogni carta e in che ordine. Puoi anche disattivare le carte rovesciate.</p><h3>2. Mescola</h3><p>Premi <b>Mescola il mazzo</b> e muovi il mouse o il dito nell\u2019area. La mescolata finisce quando sollevi il dito o esci dall\u2019area. Pi\u00f9 ti muovi, meglio mescoli.</p><h3>3. Pesca</h3><ul><li>Le carte sono sparse a faccia in gi\u00f9. Passa su una carta per evidenziarla, poi clicca o rilascia per sceglierla.</li><li><b>Ruota di 180\u00b0</b> la gira nel verso in cui vuoi posizionarla. <b>Sposta</b> la mette da parte per vedere le carte sotto. <b>Prendi</b> conferma, <b>Annulla</b> la rimette a posto.</li><li>La piccola mappa in alto a sinistra mostra quante carte hai pescato.</li></ul><h3>4. Leggi</h3><ul><li>Tocca una carta per scoprirla, tocca ancora per coprirla.</li><li>Tieni il dito (o il mouse) su una carta per leggerne il nome. Le carte rovesciate sono indicate.</li></ul><h3>Pulsanti in alto</h3><p>Schermo intero (se il dispositivo lo permette), questa guida e nuova lettura.</p>'
  }
};

/* ---------- Card names. File number = index in the standard 78-card deck ---------- */
const MAJOR = {
  en:['The Fool','The Magician','The High Priestess','The Empress','The Emperor','The Hierophant','The Lovers','The Chariot','Strength','The Hermit','Wheel of Fortune','Justice','The Hanged Man','Death','Temperance','The Devil','The Tower','The Star','The Moon','The Sun','Judgement','The World'],
  it:['Il Matto','Il Mago','La Somma Sacerdotessa','L\u2019Imperatrice','L\u2019Imperatore','Il Gerofante','Gli Amanti','Il Carro','La Forza','L\u2019Eremita','La Ruota della Fortuna','La Giustizia','L\u2019Appeso','La Morte','La Temperanza','Il Diavolo','La Torre','La Stella','La Luna','Il Sole','Il Giudizio','Il Mondo']
};
const RANKS = {
  en:['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'],
  it:['Asso','Due','Tre','Quattro','Cinque','Sei','Sette','Otto','Nove','Dieci','Paggio','Cavaliere','Regina','Re']
};
const MARS = { en:{2:'The Popess',5:'The Pope'}, it:{2:'La Papessa',5:'Il Papa'} }; // Marseille names for arcana 2 and 5
const SUITS = { // order: 22-35 wands, 36-49 cups, 50-63 swords, 64-77 pentacles
  en:['Wands','Cups','Swords','Pentacles'],
  it:['Bastoni','Coppe','Spade','Pentacoli']
};

/* ---------- State ---------- */
const $ = id => document.getElementById(id);
const S = { lang:'en', deck:'riderwaite', n:3, spread:'3', num:'roman', ord:'rw', allowRev:true, shift:0, phase:'setup', order:[], picked:[], sel:null, flip:false, rng:Math.random };
/* Use the language saved in localStorage if avaiable */
const LANG_KEY = 'witchtoolkit:lang';
try {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved && I18N[saved]) S.lang = saved;
} catch (e) {}

const t = k => I18N[S.lang][k];
const pad2 = n => String(n).padStart(2, '0');
const RATIO = 1.733;

// Roman/Arabic numerals apply to the major arcana only. Marseille order swaps the numbers of Strength (8) and Justice (11); image files keep the Rider-Waite numbering.
const toRoman = n => { if (!n) return '0'; let r = ''; [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].forEach(([v, s]) => { while (n >= v){ r += s; n -= v; } }); return r; };
const numStr = n => S.num === 'roman' ? toRoman(n) : String(n);
function cardName(id){
  const mars = S.ord === 'marseille';
  if (id < 22){
    const n = (mars && (id === 8 || id === 11)) ? 19 - id : id;
    return numStr(n) + ' \u00b7 ' + ((mars && MARS[S.lang][id]) || MAJOR[S.lang][id]);
  }
  const s = Math.floor((id - 22) / 14), r = (id - 22) % 14;
  let rank = RANKS[S.lang][r], suit = SUITS[S.lang][s];
  if (S.lang === 'it'){ if (r === 10 && mars) rank = 'Fante'; if (s === 3 && mars) suit = 'Denari'; }
  return rank + t('of') + suit;
}

/* ---------- Language / setup ---------- */
function applyLang(){
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
  const sel = $('selSpread');
  sel.textContent = '';
  ['1','3','5','7','9','10','custom'].forEach(v => {
    const o = document.createElement('option');
    o.value = v; o.textContent = v === 'custom' ? t('custom') : v === '1' ? t('one') : v + ' ' + t('many');
    sel.appendChild(o);
  });
  sel.value = S.spread;
  $('padHint').textContent = t('padHint');
  $('padHint').style.whiteSpace = 'pre-line';
  $('bFlip').textContent = t('flip'); $('bAside').textContent = t('aside'); $('lblRev').textContent = t('allowRev'); $('bNo').textContent = t('no'); $('bYes').textContent = t('yes');
  document.title = t('title'); drawDiagram();
  if (S.phase === 'pick' || S.phase === 'reveal') updateMsg();
}
function setDeckVars(){
  document.body.style.setProperty('--back', `url(decks/${S.deck}/back.webp)`);
  new Image().src = `decks/${S.deck}/back.webp`; // preload the card back
}
function go(phase){
  S.phase = phase;
  $('setup').hidden = phase !== 'setup';
  $('shuffle').hidden = phase !== 'shuffle';
  $('table').hidden = phase !== 'pick' && phase !== 'reveal';
  $('scatter').hidden = phase === 'reveal';
  $('bar').hidden = true;
  $('table').classList.toggle('table-final', phase === 'reveal');
}

/* ---------- Entropy: mouse/touch movement + crypto seed + time ---------- */
let ent = { h:[0,0,0,0], c:0 };
function mix(v){ // small avalanche hash that folds a value into one of 4 state words
  const i = ent.c++ & 3;
  let a = ent.h[i] ^ (v | 0);
  a = Math.imul(a ^ (a >>> 15), 0x85ebca6b);
  a = Math.imul(a ^ (a >>> 13), 0xc2b2ae35);
  a ^= a >>> 16;
  ent.h[i] = a;
  ent.h[(i + 1) & 3] = (ent.h[(i + 1) & 3] + a) | 0;
}
function randWords(){ // secret random words so identical movements never give the same deck
  const w = new Uint32Array(4);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(w);
  else for (let i = 0; i < 4; i++) w[i] = Math.random() * 4294967296;
  return w;
}
function sfc32(a, b, c, d){ // fast seeded PRNG
  return () => {
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    let x = (a + b) | 0;
    a = b ^ (b >>> 9); b = (c + (c << 3)) | 0; c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0; x = (x + d) | 0; c = (c + x) | 0;
    return (x >>> 0) / 4294967296;
  };
}
function makeRng(){
  const w = randWords();
  mix(Date.now()); mix(performance.now() * 1000);
  const r = sfc32(ent.h[0] ^ w[0], ent.h[1] ^ w[1], ent.h[2] ^ w[2], ent.h[3] ^ w[3]);
  for (let i = 0; i < 20; i++) r(); // warm up
  return r;
}

/* ---------- Shuffle phase ---------- */
let active = false, moves = 0, last = null;
const MIN_MOVES = 40;
function startShuffle(){
  go('shuffle');
  const pad = $('pad'), cv = $('trail');
  cv.width = pad.clientWidth; cv.height = pad.clientHeight;
  cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
  const w = randWords(); ent.h = Array.from(w); ent.c = 0;
  active = false; moves = 0; last = null; pts = []; sparks = []; tip = null; if (!raf) raf = requestAnimationFrame(frame);
  $('padHint').textContent = t('padHint');
}
/* Shuffle visuals: glowing trail, sparkles and a wand, drawn on a canvas loop */
let pts = [], sparks = [], tip = null, raf = 0;
function star(c, x, y, r){ c.beginPath(); for (let i = 0; i < 8; i++){ const a = i * Math.PI / 4, d = i % 2 ? r * .3 : r; c.lineTo(x + Math.sin(a) * d, y - Math.cos(a) * d); } c.closePath(); c.fill(); }
function frame(){
  raf = 0; if (S.phase !== 'shuffle') return;
  const cv = $('trail'), c = cv.getContext('2d'), now = performance.now();
  c.clearRect(0, 0, cv.width, cv.height); c.lineCap = 'round'; c.globalCompositeOperation = 'lighter';
  pts = pts.filter(p => now - p.t < 700); sparks = sparks.filter(s => now - s.t < s.l);
  for (let i = 1; i < pts.length; i++){
    const k = 1 - (now - pts[i].t) / 700, h = 260 + 70 * Math.sin(pts[i].t / 250);
    c.beginPath(); c.moveTo(pts[i - 1].x, pts[i - 1].y); c.lineTo(pts[i].x, pts[i].y);
    c.strokeStyle = `hsla(${h},90%,65%,${k * .25})`; c.lineWidth = 3 + 12 * k; c.stroke(); // soft glow
    c.strokeStyle = `hsla(${h},100%,88%,${k})`; c.lineWidth = 1 + 3 * k; c.stroke();       // bright core
  }
  sparks.forEach(s => { const k = 1 - (now - s.t) / s.l; s.x += s.vx; s.y += s.vy; c.fillStyle = `hsla(${s.h},100%,80%,${k})`; star(c, s.x, s.y, s.s * (.4 + k)); });
  if (tip){ // wand: stick + glowing star on the tip
    c.globalCompositeOperation = 'source-over'; c.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--wand');
    c.lineWidth = 4; c.beginPath(); c.moveTo(tip.x, tip.y); c.lineTo(tip.x + 34, tip.y + 34); c.stroke();
    c.globalCompositeOperation = 'lighter'; c.fillStyle = '#fff'; star(c, tip.x, tip.y, 10);
  }
  raf = requestAnimationFrame(frame);
}
function onMove(e){
  const r = $('pad').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now();
  active = true; moves++;
  mix(Math.round(e.clientX * 7919) ^ Math.round(e.clientY * 104729)); // position
  mix(Math.round(now * 1000));                                        // timing
  pts.push({ x, y, t:now }); tip = { x, y };
  for (let i = 0; i < 2; i++) sparks.push({ x, y, vx:(Math.random() - .5) * 1.6, vy:(Math.random() - .5) * 1.6 + .25, t:now, l:500 + Math.random() * 700, s:2 + Math.random() * 4, h:250 + Math.random() * 120 });
  $('padHint').style.opacity = 0.3;
}
function finishShuffle(){
  if (!active) return;
  active = false; last = null; tip = null;
  $('padHint').style.opacity = 0.8;
  if (moves < MIN_MOVES){ moves = 0; $('padHint').textContent = t('short'); return; }
  S.rng = makeRng();
  const deck = Array.from({ length:78 }, (_, i) => i);
  for (let i = 77; i > 0; i--){ const j = Math.floor(S.rng() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  S.order = deck; S.picked = []; S.sel = null;
  startTable();
}
const pad = $('pad');
pad.addEventListener('pointermove', onMove);
pad.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') pad.setPointerCapture(e.pointerId); });
pad.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') finishShuffle(); });
pad.addEventListener('pointercancel', finishShuffle);
pad.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') finishShuffle(); });

/* ---------- Table: slots + scattered deck ---------- */
/* ---------- Spreads: [column, row, crossing?] in grid units; card numbers follow array order ---------- */
const SP = {
  1:[[0,0]],
  3:[[0,0],[1,0],[2,0]],
  5:[[0,1],[1,1],[2,1],[1,0],[1,2]],                                  // simple cross: 1-2-3 middle row, 4 above, 5 below
  7:[[1,0],[0,.5],[2,.5],[0,1.5],[2,1.5],[1,2],[1,1]],              // full moon
  9:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],         // 3 rows of 3
  10:[[1.35,1],[1.35,1,1],[1.35,2],[0,1],[1.35,0],[2.7,1],[3.8,3],[3.8,2],[3.8,1],[3.8,0]] // Celtic cross (1-6) + staff (7-10)
};
// Custom spread: plain left-to-right rows with the given number of columns
function layoutOf(n, cols){ return S.spread === 'custom' ? Array.from({ length:n }, (_, i) => [i % cols, Math.floor(i / cols)]) : SP[n]; }
function fit(p, W, H, L, g){ // biggest card width that fits layout p in W x H (L = label room, g = gap)
  const mx = Math.max(...p.map(a => a[0])), my = Math.max(...p.map(a => a[1]));
  return Math.min((W - g * mx) / (mx + 1), (H / (my + 1) - L) / RATIO);
}
function rotFace(s){ // crossing card lies at 90deg; reversed cards get +180deg (the back is symmetric, nothing is leaked)
  s.querySelector('.face').style.rotate = ((s.classList.contains('cross') ? 90 : 0) + (s.dataset.rev === '1' ? 180 : 0)) + 'deg';
}
function layoutSlots(final){
  // while picking: tiny transparent reference in the top-left corner; when reading: large and centred
  const W = final ? innerWidth - 24 : Math.min(innerWidth * .3, 130), H = final ? innerHeight * .84 : Math.min(innerHeight * .25, 140);
  const L = final ? 6 : 2, g = final ? 14 : 3;
  let pos, w = 0;
  if (S.spread === 'custom'){
    for (let c = 1; c <= S.n; c++){ const p = layoutOf(S.n, c), v = fit(p, W, H, L, g); if (v > w){ w = v; pos = p; } }
  } else { pos = layoutOf(S.n); w = fit(pos, W, H, L, g); }
  w = Math.max(6, Math.min(w, final ? 200 : 26));
  w = Math.floor(w / 2) * 2;                    // whole, even pixel sizes keep the 3D-flipped card and its name overlay perfectly aligned
  const h = Math.round(w * RATIO / 2) * 2;
  const px = w + g, py = h + L;
  const mx = Math.max(...pos.map(p => p[0])), my = Math.max(...pos.map(p => p[1]));
  const box = $('slots');
  box.style.setProperty('--sw', w + 'px'); box.style.setProperty('--sh', h + 'px');
  box.style.width = (mx * px + w) + 'px'; box.style.height = (my * py + h + L) + 'px';
  [...box.children].forEach((s, i) => {
    s.style.left = Math.round(pos[i][0] * px) + 'px'; s.style.top = Math.round(pos[i][1] * py) + 'px';
    s.classList.toggle('cross', !!pos[i][2]); rotFace(s);
  });
}
// Small schematic shown next to the spread selector (colours come from CSS)
function drawDiagram(){
  const n = S.n, p = layoutOf(n, Math.min(n, 6)).slice(0, 12), PX = 1.25, PY = RATIO * 1.12;
  const mx = Math.max(...p.map(a => a[0])), my = Math.max(...p.map(a => a[1]));
  let g = '';
  p.forEach((a, i) => {
    const cx = a[0] * PX + .5, cy = a[1] * PY + RATIO / 2;
    g += a[2]
      ? `<rect class="x" x="${cx - RATIO / 2}" y="${cy - .5}" width="${RATIO}" height="1" rx=".1"/><text x="${cx + .68}" y="${cy + .17}" text-anchor="middle" font-size=".5">${i + 1}</text>`
      : `<rect x="${cx - .5}" y="${cy - RATIO / 2}" width="1" height="${RATIO}" rx=".1"/><text x="${cx}" y="${cy + .22}" text-anchor="middle" font-size=".65">${i + 1}</text>`;
  });
  $('diagram').innerHTML = `<svg viewBox="-.1 -.1 ${mx * PX + 1.2} ${my * PY + RATIO + .2}" role="img" aria-label="spread">${g}</svg>`;
}
function sizeCards(){
  const sc = $('scatter'), W = sc.clientWidth, H = sc.clientHeight;
  const cw = Math.max(34, Math.min(100, Math.sqrt(W * H / 78 / RATIO) * 1.4));
  sc.style.setProperty('--cw', cw + 'px');
  return cw;
}
function startTable(){
  go('pick');
  const slots = $('slots'); slots.textContent = '';
  for (let i = 0; i < S.n; i++){
    const s = document.createElement('div'); s.className = 'slot';
    s.innerHTML = '<div class="face"><div class="flip"><i class="b"></i><i class="f"></i></div></div><div class="name"></div>';
    slots.appendChild(s);
  }
  layoutSlots(false); updateMsg();
  // Scatter the 78 cards like a hand-spread on a table (random cell, jitter, rotation, stacking)
  const sc = $('scatter'); sc.textContent = '';
  const W = sc.clientWidth, H = sc.clientHeight, N = 78, rnd = S.rng;
  const cw = sizeCards(), ch = cw * RATIO;
  const cols = Math.max(3, Math.round(Math.sqrt(N * W / H))), rows = Math.ceil(N / cols);
  const cells = Array.from({ length:N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  S.order.forEach((id, i) => {
    const c = cells[i];
    let x = ((c % cols + 0.5) / cols + (rnd() - 0.5) * 0.9 / cols) * 100 - cw / 2 / W * 100;
    let y = ((Math.floor(c / cols) + 0.5) / rows + (rnd() - 0.5) * 0.9 / rows) * 100 - ch / 2 / H * 100;
    x = Math.min(Math.max(x, 0), 100 - cw / W * 100); y = Math.min(Math.max(y, 0), 100 - ch / H * 100);
    const rot = Math.floor(rnd() * 360); // fully random angle, 0-359
    const el = document.createElement('div');
    el.className = 'card'; el.dataset.id = id; el.dataset.rot = rot;
    el.style.cssText = `left:${x}%;top:${y}%;transform:rotate(${rot}deg);z-index:${Math.floor(rnd() * N)}`;
    sc.appendChild(el);
  });
}
function updateMsg(){
  $('msg').textContent = S.phase === 'pick' ? `${t('pick')} ${Math.min(S.picked.length + 1, S.n)}/${S.n}` : t('reveal');
}

/* ---------- Picking: highlight on hover/touch, select on release, then confirm ---------- */
let hot = null;
const sc = $('scatter');
function track(e){
  const el = document.elementFromPoint(e.clientX, e.clientY), c = el && el.closest && el.closest('.card');
  if (c === hot) return;
  if (hot) hot.classList.remove('hot');
  hot = c; if (c) c.classList.add('hot');
}
sc.addEventListener('pointermove', track);
sc.addEventListener('pointerdown', track);
sc.addEventListener('pointerleave', () => { if (hot) hot.classList.remove('hot'); hot = null; });
sc.addEventListener('pointerup', e => {
  track(e);
  const c = hot;
  if (e.pointerType !== 'mouse' && hot){ hot.classList.remove('hot'); hot = null; }
  if (c) choose(c);
});
function choose(c){
  if (S.sel) unselect();
  S.sel = c; S.flip = false; S.shift = 0; c.classList.add('sel');
  $('bFlip').hidden = !S.allowRev;
  $('bar').hidden = false; updateBar();
}
function unselect(){
  if (!S.sel) return;
  S.sel.classList.remove('sel');
  S.sel.style.transform = `rotate(${S.sel.dataset.rot}deg)`; S.sel.style.translate = '';
  S.sel = null; $('bar').hidden = true;
}
function updateBar(){ // no hint about orientation: the player decides by feel
  $('barText').textContent = t('confirmQ');
  S.sel.style.transform = `rotate(${+S.sel.dataset.rot + (S.flip ? 180 : 0)}deg)`;
}
$('bFlip').onclick = () => { if (S.sel){ S.flip = !S.flip; updateBar(); } };
$('bAside').onclick = () => { // slide the card sideways (right, or left near the edge) to see what is underneath; press again to undo
  if (!S.sel) return;
  if (S.shift){ S.shift = 0; S.sel.style.translate = ''; return; }
  const a = S.sel.getBoundingClientRect(), b = $('scatter').getBoundingClientRect(), d = a.width * 1.2;
  S.shift = a.right + d > b.right ? -d : d;
  S.sel.style.translate = S.shift + 'px 0';
};
$('bNo').onclick = unselect;
$('bYes').onclick = () => {
  if (!S.sel) return;
  // reversed = card points mostly downwards (table angle, +180 if rotated); never when reversed cards are disabled
  const ang = (((+S.sel.dataset.rot + (S.flip ? 180 : 0)) % 360) + 360) % 360, rev = S.allowRev && ang > 90 && ang < 270;
  const id = +S.sel.dataset.id, slot = $('slots').children[S.picked.length];
  S.sel.remove(); S.sel = null; $('bar').hidden = true;
  S.picked.push({ id, rev });
  slot.classList.add('full'); slot.dataset.rev = rev ? '1' : '0'; rotFace(slot);
  updateMsg();
  if (S.picked.length === S.n) setTimeout(() => { S.picked.forEach(q => { new Image().src = `decks/${S.deck}/${pad2(q.id)}.webp`; }); go('reveal'); layoutSlots(true); updateMsg(); }, 400);
};

/* ---------- Reveal: tap a card to turn it over (tap again to cover it); keep a finger/mouse on it to read its name ---------- */
const slotsEl = $('slots');
let pressed = null, shown = null, t0 = 0, lastTouchUp = 0; // touch: card where the finger went down / card currently showing its name
function slotAt(e){ const el = document.elementFromPoint(e.clientX, e.clientY), s = el && el.closest && el.closest('.slot.full'); return s && slotsEl.contains(s) ? s : null; }
function setHot(s){ if (shown === s) return; if (shown) shown.classList.remove('hot'); shown = s; if (s) s.classList.add('hot'); }
function turn(s){ // CSS does the real 180deg flip around the card's vertical axis (back side -> front side)
  const p = S.picked[[...slotsEl.children].indexOf(s)], up = !s.classList.contains('up'), name = s.querySelector('.name');
  name.textContent = '';
  if (up){
    s.style.setProperty('--img', `url(decks/${S.deck}/${pad2(p.id)}.webp)`);
    name.textContent = cardName(p.id);
    if (p.rev){ const r = document.createElement('span'); r.className = 'rev'; r.textContent = t('rev'); name.appendChild(r); } // always on its own line
  }
  s.classList.toggle('up', up);
}
slotsEl.addEventListener('click', e => { // mouse only; touch is handled below
  if (performance.now() - lastTouchUp < 800) return; // right after a touch: already handled by pointerup
  const s = e.target.closest('.slot.full'); if (s && S.phase === 'reveal') turn(s);
});
slotsEl.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || S.phase !== 'reveal') return; pressed = slotAt(e); t0 = performance.now(); setHot(pressed); });
slotsEl.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && pressed) setHot(slotAt(e)); }); // the name follows the finger and stays while it is over the card
addEventListener('pointerup', e => {
  if (e.pointerType === 'mouse') return;
  lastTouchUp = performance.now();
  // short tap = turn over; a long press (reading the name of an open card) does not turn it back
  if (pressed && shown === pressed && (!pressed.classList.contains('up') || performance.now() - t0 < 400)) turn(pressed);
  setHot(null); pressed = null;
});
addEventListener('pointercancel', () => { setHot(null); pressed = null; });

/* ---------- Modal (info + reset) ---------- */
function dialog(html, buttons){
  $('dlgText').innerHTML = html;
  const box = $('dlgBtns'); box.textContent = '';
  buttons.forEach(b => {
    const el = document.createElement('button'); el.textContent = b.label;
    if (b.primary) el.className = 'primary';
    el.onclick = () => { $('dlg').close(); if (b.fn) b.fn(); };
    box.appendChild(el);
  });
  $('dlg').showModal();
}
$('btnInfo').onclick = () => dialog(t('info'), [{ label:t('close'), primary:true }]);
$('btnReset').onclick = () => {
  if (S.phase === 'setup') return;
  dialog('<p>' + t('resetQ') + '</p>', [
    { label:t('no') },
    { label:t('ok'), primary:true, fn:() => { active = false; S.picked = []; S.sel = null; go('setup'); } }
  ]);
};

/* ---------- Init ---------- */
$('selLang').value = S.lang; // show the saved language in the dropdown
$('selLang').onchange = e => {
  S.lang = e.target.value;
  try { localStorage.setItem(LANG_KEY, S.lang); } catch (err) {}
  applyLang();
};
$('selDeck').onchange = e => { S.deck = e.target.value; setDeckVars(); };
$('selNum').onchange = e => { S.num = e.target.value; };
$('selOrd').onchange = e => { S.ord = e.target.value; };
$('selSpread').onchange = e => { S.spread = e.target.value; setN(); };
$('customN').oninput = setN;
function setN(){ // number of cards from the spread (or from the custom field)
  const c = S.spread === 'custom';
  $('customN').hidden = !c;
  S.n = c ? Math.min(78, Math.max(1, +$('customN').value || 1)) : +S.spread;
  drawDiagram();
}
$('btnShuffle').onclick = startShuffle;
$('chkRev').onchange = e => { S.allowRev = e.target.checked; };
// Fullscreen hides the browser bars (works on Android Chrome; not available on iPhone Safari)
if (document.documentElement.requestFullscreen){
  $('btnFs').hidden = false;
  $('btnFs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
}
addEventListener('resize', () => {
  if (S.phase === 'pick' || S.phase === 'reveal') layoutSlots(S.phase === 'reveal');
  if (S.phase === 'pick') sizeCards();
});
applyLang(); setDeckVars();
