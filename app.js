/* İleri İngilizce 1 — uygulama motoru */
(function () {
  'use strict';
  const C = window.CONFIG || {};
  const COURSE = window.COURSE, WORDS = window.WORDS || [], QUOTES = window.QUOTES || [];
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dear = () => (C.partnerName && Math.random() < 0.6 ? C.partnerName : 'sevgilim');
  const myName = () => C.partnerName || 'sevgilim';
  const DAY = 864e5;

  /* ---------- Kayıt ---------- */
  const KEY = 'ii1_state_v1';
  const S = Object.assign({ done: {}, cards: {}, xp: 0, days: {}, seen: [], lastQuote: 0, writes: {}, exams: [], share: true, queue: [], lastStartPing: 0, created: Date.now(), name: '' }, JSON.parse(localStorage.getItem(KEY) || '{}'));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

  // Ders listesi düz
  const LESSONS = [];
  COURSE.units.forEach(u => u.lessons.forEach(l => { l.unit = u; LESSONS.push(l); }));
  const byId = id => LESSONS.find(l => l.id === id);

  /* ---------- Ses ---------- */
  let VOICE = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    const pref = ['Google UK English Female', 'Serena', 'Kate', 'Daniel', 'Martha', 'Samantha', 'Google US English', 'Karen'];
    VOICE = pref.map(n => vs.find(v => v.name.includes(n))).find(Boolean) || vs.find(v => /en[-_]GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function say(text, rate) {
    if (!('speechSynthesis' in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/_+/g, ' blank '));
    u.lang = VOICE ? VOICE.lang : 'en-GB'; if (VOICE) u.voice = VOICE; u.rate = rate || 0.82;
    speechSynthesis.speak(u);
  }
  window.say = say;

  /* ---------- Toast ---------- */
  function toast(msg, ms = 2200) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms); }

  /* ---------- Çalışma süresi ---------- */
  let lastAct = Date.now(), sessionSec = 0;
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(e => addEventListener(e, () => lastAct = Date.now(), { passive: true }));
  setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) {
      const d = today(); S.days[d] = (S.days[d] || 0) + 10; sessionSec += 10; save();
    }
  }, 10000);
  const minutesToday = () => Math.round((S.days[today()] || 0) / 60);
  function streak() {
    let n = 0, d = new Date();
    if (!(S.days[today(d)] >= 60)) d = new Date(d - DAY);
    while (S.days[today(d)] >= 60) { n++; d = new Date(d - DAY); }
    return n;
  }

  /* ---------- İlerleme paylaşımı (Google Form) ---------- */
  function summaryLine() {
    const done = Object.keys(S.done).length, total = LESSONS.length;
    const known = Object.values(S.cards).filter(c => c.reps >= 2).length;
    return `📊 ${done}/${total} ders (%${Math.round(done / total * 100)}) · ${Object.keys(S.cards).length} kart (${known} öğrenildi) · bugün ${minutesToday()} dk · 🔥${streak()} gün`;
  }
  // Takip sayfası için ayrıntılı anlık görüntü (ayrı, sessiz kanala gider)
  function snapshot() {
    const days = {}; for (let i = 0; i < 28; i++) { const d = today(new Date(Date.now() - i * DAY)); if (S.days[d]) days[d] = Math.round(S.days[d] / 60); }
    return {
      v: 1, at: Date.now(), name: C.partnerName || '',
      done: Object.keys(S.done).length, total: LESSONS.length,
      units: COURSE.units.map(u => [u.num + '. ' + u.title, u.lessons.filter(l => S.done[l.id]).length, u.lessons.length]),
      last: Object.entries(S.done).sort((a, b) => b[1].at - a[1].at).slice(0, 8).map(([id, d]) => { const l = byId(id); return [l ? l.title : id, d.best, d.at]; }),
      cards: Object.keys(S.cards).length, learned: Object.values(S.cards).filter(c => c.reps >= 2).length, due: dueCards().length,
      streak: streak(), today: minutesToday(), days, xp: S.xp,
      exams: S.exams.slice(-6).map(e => [e.score, e.at]),
      writes: Object.values(S.writes).reduce((a, w) => [a[0] + w.n, a[1] + w.ok], [0, 0])
    };
  }
  // Paylaşım: her olay, Hilal'in Google Formu'na bir satır olarak gönderilir (olay metni + güncel durum).
  // Form henüz ayarlanmadıysa olaylar cihazda birikir, ayar yapılınca hepsi gönderilir.
  const SH = C.share || {};
  const shareReady = () => !!(SH.formAction && SH.fieldOlay && SH.fieldVeri);
  function ping(title, body, tags) {
    if (!S.share) return;
    S.queue = (S.queue || []).filter(m => !m.data);
    S.queue.push({ title, body, at: Date.now() });
    if (S.queue.length > 80) S.queue = S.queue.slice(-80);
    save(); flush();
  }
  let flushing = false;
  async function flush() {
    if (flushing || !S.queue.length || !navigator.onLine || !shareReady()) return;
    flushing = true;
    S.queue = S.queue.filter(m => !m.data);
    try {
      while (S.queue.length) {
        const m = S.queue[0];
        const veri = Object.assign(snapshot(), { ev: { t: m.title, b: m.body, at: m.at } });
        const f = new URLSearchParams();
        f.append(SH.fieldOlay, m.body + '\n' + summaryLine());
        f.append(SH.fieldVeri, JSON.stringify(veri));
        // Google Formları tarayıcıdan "no-cors" ile kabul eder; yanıt okunamaz ama ağ hatası olursa istisna fırlar.
        await fetch(SH.formAction, { method: 'POST', mode: 'no-cors', body: f });
        S.queue.shift(); save();
      }
    } catch (e) { }
    flushing = false;
  }
  addEventListener('online', flush);
  function pingStart() { if (Date.now() - S.lastStartPing > 45 * 60000) { S.lastStartPing = Date.now(); save(); ping('Calismaya basladi', '📖 Uygulamayı açtı ve çalışmaya başladı.', 'open_book'); } }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && sessionSec >= 180) { ping('Calisma oturumu bitti', `⏱ Bu oturumda ${Math.round(sessionSec / 60)} dakika çalıştı.`, 'hourglass'); sessionSec = 0; }
    if (document.visibilityState === 'visible') { pingStart(); flush(); }
  });

  /* ---------- Edebi sözler ---------- */
  function pickQuote(kind) {
    let pool = QUOTES.filter(q => !kind || q.k === kind || (kind === 'any'));
    let fresh = pool.filter(q => !S.seen.includes(q.id));
    if (!fresh.length) { S.seen = S.seen.filter(id => !pool.some(q => q.id === id)); fresh = pool; }
    const q = fresh[Math.floor(Math.random() * fresh.length)];
    S.seen.push(q.id); S.lastQuote = Date.now(); save();
    return q;
  }
  function showQuote(kind, lead) {
    return new Promise(res => {
      const q = pickQuote(kind);
      const v = document.createElement('div'); v.className = 'veil';
      const fill = s => s.replace(/\{ad\}/g, dear()).replace(/\{from\}/g, C.fromName || '');
      v.innerHTML = `<div class="letter" role="dialog" aria-modal="true">
        <div class="seal">${esc((C.fromName || 'H')[0])}</div>
        <div class="lk">${esc(lead || 'Sana bir not')}</div>
        <blockquote>${esc(fill(q.tr))}</blockquote>
        ${q.en ? `<div class="en">“${esc(q.en)}”</div>` : ''}
        <div class="by">— ${esc(fill(q.by))}</div>
        <div class="row" style="justify-content:center">
          ${q.en ? '<button class="btn soft" data-say>🔊 Dinle</button>' : ''}
          <button class="btn" data-close>Devam et ✦</button>
        </div></div>`;
      document.body.appendChild(v);
      petals();
      v.querySelector('[data-close]').onclick = () => { v.remove(); document.querySelectorAll('.petal').forEach(p => p.remove()); res(); };
      const sb = v.querySelector('[data-say]'); if (sb) sb.onclick = () => say(q.en, 0.78);
    });
  }
  function petals() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const set = ['🌸', '🍃', '🌷', '🌸'];
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('div'); p.className = 'petal'; p.textContent = set[i % set.length];
      p.style.left = Math.random() * 100 + 'vw'; p.style.animationDuration = (5 + Math.random() * 5) + 's'; p.style.animationDelay = (Math.random() * 2) + 's'; p.style.fontSize = (12 + Math.random() * 14) + 'px';
      document.body.appendChild(p); setTimeout(() => p.remove(), 12000);
    }
  }

  /* ---------- Aralıklı tekrar (SM-2 sadeleştirilmiş) ---------- */
  function cardData(id) {
    const [type, key] = [id.slice(0, 1), id.slice(2)];
    if (type === 'v') { const w = VOCAB_INDEX[key.toLowerCase()]; return w ? { front: w[0], back: w[1], pr: w[2], emo: w[3], ex: w[4] } : null; }
    if (type === 's') { const s = SENT_INDEX[key]; return s ? { front: s[0], back: s[1], sentence: true } : null; }
    return null;
  }
  const VOCAB_INDEX = {}, SENT_INDEX = {};
  LESSONS.forEach(l => { (l.vocab || []).forEach(w => VOCAB_INDEX[w[0].toLowerCase()] = VOCAB_INDEX[w[0].toLowerCase()] || w); (l.sent || []).forEach(s => SENT_INDEX[s[0]] = s); });
  WORDS.forEach(g => g.words.forEach(w => VOCAB_INDEX[w[0].toLowerCase()] = VOCAB_INDEX[w[0].toLowerCase()] || w));
  function addCard(id) { if (!S.cards[id] && cardData(id)) S.cards[id] = { due: Date.now(), int: 0, ease: 2.4, reps: 0, lapses: 0, added: Date.now() }; }
  function dueCards() { const now = Date.now(); return Object.keys(S.cards).filter(id => S.cards[id].due <= now && cardData(id)); }
  function rate(id, g) { // g: 0 tekrar, 1 zor, 2 iyi, 3 kolay
    const c = S.cards[id]; if (!c) return;
    if (g === 0) { c.reps = 0; c.lapses++; c.int = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 60000; }
    else {
      c.reps++;
      if (c.reps === 1) c.int = g === 1 ? 0.5 : g === 2 ? 1 : 3;
      else if (c.reps === 2) c.int = g === 1 ? 2 : g === 2 ? 3 : 6;
      else c.int = Math.round(c.int * (g === 1 ? 1.2 : g === 2 ? c.ease : c.ease * 1.35) * 10) / 10;
      c.ease = Math.max(1.3, c.ease + (g === 1 ? -0.15 : g === 3 ? 0.12 : 0));
      c.due = Date.now() + c.int * DAY;
    }
    save();
  }
  const fmtInt = d => d < 1 ? (d === 0 ? '1 dk' : '12 sa') : d < 30 ? Math.round(d) + ' gün' : Math.round(d / 30) + ' ay';
  function preview(id, g) {
    const c = S.cards[id]; if (!c) return '';
    if (g === 0) return '1 dk';
    const r = c.reps + 1;
    const i = r === 1 ? (g === 1 ? 0.5 : g === 2 ? 1 : 3) : r === 2 ? (g === 1 ? 2 : g === 2 ? 3 : 6) : c.int * (g === 1 ? 1.2 : g === 2 ? c.ease : c.ease * 1.35);
    return fmtInt(i);
  }

  /* ---------- Cevap karşılaştırma ---------- */
  const CONTR = { "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "can't": 'cannot', "won't": 'will not', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "i'd": 'i would', "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "let's": 'let us', "couldn't": 'could not', "wouldn't": 'would not', "what's": 'what is', "where's": 'where is', "who's": 'who is', "how's": 'how is' };
  function norm(s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();
    s = s.replace(/\b[a-z]+'[a-z]+\b/g, w => CONTR[w] || w);
    s = s.replace(/→/g, ' ').replace(/can not/g, 'cannot').replace(/[.,!?;:"“”()—–]/g, ' ').replace(/\s+/g, ' ').trim();
    return s;
  }
  function check(input, answers) { const n = norm(input); return answers.some(a => norm(a) === n); }
  function closest(input, answers) {
    const iw = norm(input).split(' ');
    let best = answers[0], bs = -1;
    answers.forEach(a => { const aw = norm(a).split(' '); const s = aw.filter(w => iw.includes(w)).length / aw.length; if (s > bs) { bs = s; best = a; } });
    return best;
  }
  function diffHtml(input, answer) {
    const iw = norm(input).split(' ');
    return answer.split(' ').map(w => { const n = norm(w); return n && iw.includes(n) ? `<span class="hit">${esc(w)}</span>` : `<span class="miss">${esc(w)}</span>`; }).join(' ');
  }

  /* ---------- Yönlendirme ---------- */
  let cleanup = null;
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const h = location.hash.replace(/^#\/?/, '') || 'home';
    const [view, arg] = h.split('/');
    window.scrollTo(0, 0);
    const V = { home, lessons, lesson: () => lessonView(arg), cards: cardsView, write: writeView, exam: examView, dict: dictView, settings, report };
    (V[view] || home)();
    nav(view);
  }
  addEventListener('hashchange', route);

  function nav(view) {
    let n = $('.nav');
    if (view === 'lesson' || view === 'exam' || (view === 'cards' && cardSession) || (view === 'write' && writeSession)) { if (n) n.classList.add('hide'); return; }
    const due = dueCards().length;
    const items = [['home', '🏛', 'Ana Sayfa'], ['lessons', '📜', 'Dersler'], ['cards', '🃏', 'Kartlar' + (due ? ` <span class="badge">${due}</span>` : '')], ['write', '✒️', 'Yazma'], ['dict', '📖', 'Sözlük']];
    if (!n) { n = document.createElement('nav'); n.className = 'nav'; document.body.appendChild(n); }
    n.classList.remove('hide');
    n.innerHTML = items.map(([k, i, t]) => `<a href="#/${k}" class="${(view === k || (!view && k === 'home')) ? 'on' : ''}"><span class="i">${i}</span>${t}</a>`).join('');
  }

  const top = (title) => `<div class="top"><div class="brand"><b>${title || 'İleri İngilizce'}</b> <span>1</span></div><button class="iconbtn" onclick="location.hash='#/settings'" aria-label="Ayarlar">⚙︎</button></div>`;
  const shareNote = () => S.share && shareReady() ? `<div class="share-note"><span>💌</span><span>Çalışma ilerlemen (bitirdiğin dersler, tekrar ettiğin kartlar ve çalışma süren) <b>${esc(C.fromName)}</b> ile paylaşılıyor. Yazdığın cevaplar paylaşılmaz. <a href="#/settings">Ayarlar</a></span></div>` : '';

  function nextLesson() { return LESSONS.find(l => !S.done[l.id]); }

  /* ---------- Ana sayfa ---------- */
  function home() {
    const d = Object.keys(S.done).length, tot = LESSONS.length, due = dueCards().length, m = minutesToday(), goal = C.dailyGoal || 25;
    const nx = nextLesson();
    const hr = new Date().getHours();
    const greet = hr < 6 ? 'İyi geceler' : hr < 12 ? 'Günaydın' : hr < 18 ? 'İyi günler' : 'İyi akşamlar';
    const heat = []; for (let i = 27; i >= 0; i--) { const s = (S.days[today(new Date(Date.now() - i * DAY))] || 0) / 60; heat.push(`<i class="${s >= 40 ? 'l4' : s >= 20 ? 'l3' : s >= 8 ? 'l2' : s >= 1 ? 'l1' : ''}" title="${Math.round(s)} dk"></i>`); }
    app.innerHTML = top() + `
      <div class="card hero fancy">
        <div class="kicker">${greet}, ${esc(myName())}</div>
        <div class="big">Bir kelime daha,<br>bir adım daha.</div>
        <div class="mt"><div class="progressbar"><i style="width:${Math.min(100, m / goal * 100)}%"></i></div>
        <small class="ui">Bugün ${m} / ${goal} dakika</small></div>
      </div>
      ${nx ? `<a class="card lesson-item next" href="#/lesson/${nx.id}" style="text-decoration:none"><span class="ic">${nx.icon || '✦'}</span><span class="sp"><span class="kicker">${d ? 'Kaldığın yerden devam' : 'İlk dersin seni bekliyor'}</span><br><span class="tt">${esc(nx.title)}</span><br><span class="st">Ünite ${nx.unit.num} · ${esc(nx.unit.title)}</span></span><span style="font-size:1.4rem;color:var(--wine)">›</span></a>`
        : `<div class="card center"><div class="bigemo">🎓</div><h3>Bütün dersleri bitirdin!</h3><p>Şimdi tekrar kartları ve sınav provasıyla pekiştirme zamanı.</p></div>`}
      <div class="grid2">
        <a class="card stat" href="#/cards" style="text-decoration:none;color:inherit"><div class="n">${due}</div><div class="l">Tekrar bekleyen kart</div></a>
        <a class="card stat" href="#/report" style="text-decoration:none;color:inherit"><div class="n">🔥 ${streak()}</div><div class="l">Gün seri</div></a>
        <a class="card stat" href="#/lessons" style="text-decoration:none;color:inherit"><div class="n">${d}<small style="font-size:1rem">/${tot}</small></div><div class="l">Ders tamam</div></a>
        <a class="card stat" href="#/exam" style="text-decoration:none;color:inherit"><div class="n">✒️</div><div class="l">Klasik sınav provası</div></a>
      </div>
      <div class="card"><div class="row"><b class="ui" style="font-size:.85rem">Son 4 hafta</b><span class="sp"></span><a href="#/report" class="ui" style="font-size:.8rem">Rapor ›</a></div><div class="heat mt">${heat.join('')}</div></div>
      <div class="card"><h3>Nasıl çalışmalı?</h3><ol class="ui" style="font-size:.92rem;padding-left:20px;margin:0">
        <li>Her gün önce <b>Kartlar</b>’daki tekrarları bitir (5–10 dk).</li>
        <li>Sonra sıradaki <b>dersi</b> yap; acele etme, sesli tekrar et 🔊.</li>
        <li>Haftada 2 kez <b>Yazma</b> ve <b>Sınav provası</b> yap — sınav klasik, yazarak çalışmak şart.</li></ol></div>
      ${shareNote()}`;
  }

  /* ---------- Ders listesi ---------- */
  function lessons() {
    const nx = nextLesson();
    let h = top('Dersler');
    COURSE.units.forEach(u => {
      const dn = u.lessons.filter(l => S.done[l.id]).length;
      h += `<div class="unit-h"><span class="num">${u.num}</span><span class="sp"><div class="t">${esc(u.title)}</div><div class="s">${esc(u.tr)} · ${dn}/${u.lessons.length}</div></span><span style="font-size:1.6rem">${u.icon || ''}</span></div>
      <div class="progressbar"><i style="width:${dn / u.lessons.length * 100}%"></i></div>`;
      u.lessons.forEach(l => {
        const st = S.done[l.id];
        h += `<a class="card lesson-item ${st ? 'done' : ''} ${nx === l ? 'next' : ''}" href="#/lesson/${l.id}"><span class="ic">${st ? '✓' : (l.icon || '✦')}</span><span class="sp"><div class="tt">${esc(l.title)}</div><div class="st">${esc(l.sub || '')}${st ? ` · en iyi %${st.best}` : ''}</div></span><span style="color:var(--wine)">›</span></a>`;
      });
    });
    app.innerHTML = h;
  }

  /* ---------- Ders oynatıcı ---------- */
  async function lessonView(id) {
    const L = byId(id); if (!L) { location.hash = '#/lessons'; return; }
    if (Date.now() - S.lastQuote > 3 * 3600e3) await showQuote('start', 'Derse başlamadan önce');
    let queue = L.steps.map((s, i) => ({ s, i, retry: false }));
    // Isınma: önceki derslerden karışık tekrar (spiral tekrar)
    const idx = LESSONS.indexOf(L), prevL = LESSONS.slice(0, idx);
    if (prevL.length) {
      const doneFirst = prevL.filter(l => S.done[l.id]).length >= 2 ? prevL.filter(l => S.done[l.id]) : prevL;
      const pool = [];
      doneFirst.forEach(l => l.steps.forEach(st => { if (['mc', 'fill', 'order', 'write'].includes(st.t)) pool.push({ st, l }); }));
      // yakın dersler ve uzak dersler karışık gelsin
      const recent = shuffle(pool.filter(p => prevL.indexOf(p.l) >= idx - 3)), older = shuffle(pool.filter(p => prevL.indexOf(p.l) < idx - 3));
      const pick = recent.slice(0, 2).concat(older.slice(0, idx > 6 ? 2 : 1)).slice(0, 4);
      queue = pick.map((p, k) => ({ s: p.st, i: 'r' + k, retry: false, rev: true, from: p.l.title })).concat(queue);
    }
    let pos = 0, firstTry = {}, answered = 0;
    const quizTotal = L.steps.filter(s => s.t !== 'read' && s.t !== 'words').length;
    let sceneStop = null;
    cleanup = () => { if (sceneStop) sceneStop(); };

    function render() {
      if (sceneStop) { sceneStop(); sceneStop = null; }
      if (pos >= queue.length) return finish();
      const { s, retry } = queue[pos];
      window.__step = s;
      const pct = pos / queue.length * 100;
      app.innerHTML = `<div class="player"><div class="bar"><button class="iconbtn" id="x" aria-label="Kapat">✕</button><div class="progressbar"><i style="width:${pct}%"></i></div><small class="ui">${pos + 1}/${queue.length}</small></div><div class="stage" id="stage"></div><div class="foot" id="foot"></div></div>`;
      $('#x').onclick = () => { if (confirmLeave()) location.hash = '#/lessons'; };
      const stage = $('#stage'), foot = $('#foot');
      const next = () => { pos++; render(); };
      STEPS[s.t](s, stage, foot, next, (ok) => {
        answered++;
        const key = queue[pos].i;
        const rev = queue[pos].rev;
        if (!rev && !(key in firstTry)) firstTry[key] = ok;
        if (!ok && !retry) queue.push({ s, i: key, retry: true, rev, from: queue[pos].from });
      }, L);
      if (retry) stage.insertAdjacentHTML('afterbegin', '<div class="pill gold" style="margin-bottom:8px">↺ Tekrar deneyelim</div> ');
      if (queue[pos].rev) stage.insertAdjacentHTML('afterbegin', `<div class="pill wine" style="margin-bottom:8px">↺ Isınma tekrarı · ${esc(queue[pos].from)}</div> `);
      if (s.scene && window.Scenes) { const el = stage.querySelector('.scene'); if (el) sceneStop = window.Scenes.mount(el, s.scene); }
    }
    function confirmLeave() { return pos < 2 || window.confirm('Dersten çıkmak istiyor musun? Bu dersteki ilerleme kaydedilmeyecek.'); }

    async function finish() {
      const vals = Object.values(firstTry), ok = vals.filter(Boolean).length;
      const score = vals.length ? Math.round(ok / vals.length * 100) : 100;
      const prev = S.done[L.id];
      S.done[L.id] = { at: Date.now(), best: Math.max(score, prev ? prev.best : 0), times: (prev ? prev.times : 0) + 1 };
      (L.vocab || []).forEach(w => addCard('v:' + w[0]));
      (L.sent || []).forEach(s => addCard('s:' + s[0]));
      const xp = 10 + Math.round(score / 10); S.xp += xp; save();
      ping(prev ? 'Ders tekrar edildi' : 'Ders bitti', `${prev ? '🔁' : '✅'} "${L.title}" dersini bitirdi — ilk denemede doğru: %${score}.`, prev ? 'repeat' : 'white_check_mark');
      const unitDone = L.unit.lessons.every(l => S.done[l.id]);
      await showQuote(unitDone && !prev ? 'unit' : 'end', unitDone && !prev ? 'Bir üniteyi daha bitirdin' : 'Ders bitti');
      const nx = nextLesson();
      app.innerHTML = `<div class="card hero fancy mt" style="margin-top:40px"><div class="bigemo">${score >= 80 ? '🌹' : score >= 50 ? '🌿' : '🌱'}</div>
        <h2>${score >= 80 ? 'Harikaydın!' : score >= 50 ? 'Çok güzel ilerliyorsun' : 'Her tekrar bir tohum'}</h2>
        <p class="ui">İlk denemede doğru: <b>%${score}</b> · +${xp} puan</p>
        <p class="ui" style="font-size:.9rem">${(L.vocab || []).length + (L.sent || []).length} yeni kart tekrar destene eklendi. Yarın tekrar karşına çıkacaklar.</p></div>
        ${L.summary ? `<div class="card explain"><div class="kicker">Akılda kalsın</div>${L.summary}</div>` : ''}
        <div class="row mt">${score < 70 ? `<a class="btn soft" href="#/lesson/${L.id}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)">↺ Dersi tekrarla</a>` : ''}<span class="sp"></span>
        ${nx ? `<a class="btn" href="#/lesson/${nx.id}">Sıradaki ders ›</a>` : `<a class="btn" href="#/home">Ana sayfa</a>`}</div>
        <a class="btn ghost block mt" href="#/cards">🃏 Kartları şimdi tekrar et</a>`;
    }
    render();
  }

  /* ---------- Adım türleri ---------- */
  const exHtml = ex => (ex || []).map(e => `<div class="ex" data-say="${esc(e[0])}"><span class="spk">🔊</span><span><div class="en">${e[0]}</div><div class="tr">${esc(e[1] || '')}</div>${e[2] ? `<div class="pr">okunuşu: ${esc(e[2])}</div>` : ''}</span></div>`).join('');
  function bindSay(root) { root.querySelectorAll('[data-say]').forEach(el => el.addEventListener('click', () => say(el.getAttribute('data-say').replace(/<[^>]+>/g, '')))); }
  function contBtn(foot, next, label) { foot.innerHTML = `<button class="btn block" id="go">${label || 'Devam ›'}</button>`; $('#go').onclick = next; }
  function checkBtn(foot, fn) { foot.innerHTML = `<button class="btn block" id="go" disabled>Kontrol et</button>`; const b = $('#go'); b.onclick = fn; return b; }
  function fb(stage, ok, html) { stage.insertAdjacentHTML('beforeend', `<div class="feedback ${ok ? 'ok' : 'no'}">${ok ? '✓ ' : '✗ '}${html || ''}</div>`); }
  const praise = () => shuffle(['Aferin!', 'Harika!', 'Çok iyi!', 'Kusursuz!', 'İşte bu!', 'Süpersin!', 'Mükemmel!'])[0];

  const STEPS = {
    read(s, stage, foot, next) {
      stage.innerHTML = `${s.k ? `<div class="kicker">${s.k}</div>` : ''}<h2>${s.h || ''}</h2>${s.scene ? `<div class="scene"><span class="cap">${esc(s.cap || 'Parmağınla çevirebilirsin')}</span></div>` : ''}<div class="explain">${s.html || ''}</div>${exHtml(s.ex)}`;
      bindSay(stage); contBtn(foot, next, s.btn);
    },
    words(s, stage, foot, next, _r, L) {
      const list = s.w ? s.w.map(i => typeof i === 'number' ? L.vocab[i] : i) : L.vocab;
      let i = 0;
      const show = () => {
        const w = list[i];
        stage.innerHTML = `<div class="kicker">Yeni kelimeler · ${i + 1}/${list.length}</div><p class="ui" style="font-size:.85rem;color:var(--muted);margin:4px 0">Karta dokun: çevir. 🔊 ile dinle ve sesli tekrar et.</p>
          <div class="flip" id="fl"><div class="in"><div class="f"><div class="emo">${w[3] || ''}</div><div class="w">${esc(w[0])}</div>${w[2] ? `<div class="p">/${esc(w[2])}/</div>` : ''}</div><div class="b"><div class="w">${esc(w[1])}</div>${w[4] ? `<div class="exs">${esc(w[4])}</div>` : ''}</div></div></div>
          <div class="center"><button class="btn soft" id="sp">🔊 Dinle</button> <button class="btn soft" id="sl">🐢 Yavaş</button></div>`;
        $('#fl').onclick = () => $('#fl').classList.toggle('on');
        $('#sp').onclick = () => say(w[0] + (w[4] ? '. ' + w[4] : ''));
        $('#sl').onclick = () => say(w[0], 0.55);
        say(w[0]);
        foot.innerHTML = `<div class="row">${i > 0 ? '<button class="btn soft" id="pv">‹</button>' : ''}<button class="btn block" id="go" style="flex:1">${i < list.length - 1 ? 'Sonraki kelime ›' : 'Devam ›'}</button></div>`;
        $('#go').onclick = () => { if (i < list.length - 1) { i++; show(); } else next(); };
        const pv = $('#pv'); if (pv) pv.onclick = () => { i--; show(); };
      };
      show();
    },
    mc(s, stage, foot, next, result) {
      const order = shuffle(s.o.map((o, i) => i));
      stage.innerHTML = `<div class="kicker">${s.k || 'Doğru olanı seç'}</div><div class="q">${s.q}</div>${s.say ? `<button class="btn soft" id="sp" style="margin-bottom:12px">🔊 Dinle</button>` : ''}<div class="opts">${order.map(i => `<button class="opt" data-i="${i}">${s.o[i]}</button>`).join('')}</div>`;
      if (s.say) { $('#sp').onclick = () => say(s.say); say(s.say); }
      let sel = null; const b = checkBtn(foot, () => {
        const ok = sel === s.a; result(ok);
        stage.querySelectorAll('.opt').forEach(o => { o.disabled = true; const i = +o.dataset.i; if (i === s.a) o.classList.add('ok'); else if (i === sel) o.classList.add('no'); });
        fb(stage, ok, (ok ? praise() + ' ' : 'Doğrusu: <b>' + s.o[s.a] + '</b>. ') + (s.why || ''));
        if (s.speak !== false) { const t = s.o[s.a].replace(/<[^>]+>/g, ''); if (/[a-z]/i.test(t) && !/[ğışçöüİ]/.test(t)) say((s.full || t)); }
        contBtn(foot, next);
      });
      stage.querySelectorAll('.opt').forEach(o => o.onclick = () => { stage.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); o.classList.add('sel'); sel = +o.dataset.i; b.disabled = false; });
    },
    listen(s, stage, foot, next, result) { STEPS.mc(Object.assign({ k: 'Dinle ve seç', q: s.q || 'Ne duydun?' }, s), stage, foot, next, result); },
    fill(s, stage, foot, next, result) {
      const parts = s.q.split('___');
      stage.innerHTML = `<div class="kicker">${s.k || 'Boşluğu doldur'}</div><div class="q">${parts[0]}<span class="hl2">____</span>${parts[1] || ''}</div>${s.hint ? `<p class="ui" style="color:var(--muted)">İpucu: ${s.hint}</p>` : ''}${s.tr ? `<p class="ui" style="font-size:.9rem;color:var(--ink2)">🇹🇷 ${esc(s.tr)}</p>` : ''}<input class="txt" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz">`;
      const inp = $('#in'); setTimeout(() => inp.focus(), 50);
      const b = checkBtn(foot, () => {
        const ok = check(inp.value, s.a); result(ok); inp.disabled = true;
        const full = s.q.replace('___', s.a[0]);
        fb(stage, ok, (ok ? praise() + ' ' : `Doğrusu: <b>${esc(s.a[0])}</b><br>`) + `<i>${esc(full)}</i>` + (s.why ? '<br>' + s.why : ''));
        say(full.replace(/<[^>]+>/g, '')); contBtn(foot, next);
      });
      inp.oninput = () => b.disabled = !inp.value.trim();
      inp.onkeydown = e => { if (e.key === 'Enter' && !b.disabled) b.click(); };
    },
    order(s, stage, foot, next, result) {
      const words = s.a.replace(/[.?!]$/, '').split(' ');
      const punct = (s.a.match(/[.?!]$/) || [''])[0];
      const pool = shuffle(words.map((w, i) => ({ w, i })));
      const picked = [];
      stage.innerHTML = `<div class="kicker">Cümleyi kur</div><div class="q" style="font-size:1.2rem">🇹🇷 ${esc(s.tr)}</div><div class="chips" id="ans"></div><div class="row wrap" id="pool"></div>`;
      const ans = $('#ans'), pl = $('#pool');
      const draw = () => {
        ans.innerHTML = picked.map((p, k) => `<button class="chip" data-k="${k}">${esc(p.w)}</button>`).join('');
        pl.innerHTML = pool.map((p, k) => `<button class="chip ${picked.includes(p) ? 'used' : ''}" data-p="${k}">${esc(p.w)}</button>`).join('');
        ans.querySelectorAll('.chip').forEach(c => c.onclick = () => { picked.splice(+c.dataset.k, 1); draw(); });
        pl.querySelectorAll('.chip').forEach(c => c.onclick = () => { picked.push(pool[+c.dataset.p]); draw(); });
        b.disabled = picked.length !== words.length;
      };
      const b = checkBtn(foot, () => {
        const got = picked.map(p => p.w).join(' ');
        const ok = norm(got) === norm(s.a) || (s.alt || []).some(a => norm(a) === norm(got)); result(ok);
        fb(stage, ok, (ok ? praise() + ' ' : 'Doğru sıra:<br>') + `<i>${esc(s.a)}</i>` + (s.why ? '<br>' + s.why : ''));
        say(s.a); pl.innerHTML = ''; ans.querySelectorAll('.chip').forEach(c => c.onclick = null); contBtn(foot, next);
      });
      draw();
    },
    match(s, stage, foot, next, result) {
      const L = shuffle(s.pairs.map((p, i) => ({ t: p[0], i }))), R = shuffle(s.pairs.map((p, i) => ({ t: p[1], i })));
      let a = null, mistakes = 0, left = s.pairs.length;
      stage.innerHTML = `<div class="kicker">Eşleştir</div><div class="q" style="font-size:1.2rem">${s.q || 'İngilizceyi Türkçesiyle eşleştir'}</div><div class="match">${L.map((x, k) => `<button class="opt" data-s="L" data-i="${x.i}" style="grid-column:1;grid-row:${k + 1}">${esc(x.t)}</button>`).join('')}${R.map((x, k) => `<button class="opt" data-s="R" data-i="${x.i}" style="grid-column:2;grid-row:${k + 1}">${esc(x.t)}</button>`).join('')}</div>`;
      foot.innerHTML = '';
      stage.querySelectorAll('.opt').forEach(o => o.onclick = () => {
        if (o.dataset.s === 'L') say(o.textContent);
        if (!a || a.dataset.s === o.dataset.s) { stage.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); a = o; o.classList.add('sel'); return; }
        if (a.dataset.i === o.dataset.i) { [a, o].forEach(x => { x.classList.remove('sel'); x.classList.add('ok', 'gone'); }); left--; a = null; if (!left) { result(mistakes < 2); fb(stage, true, mistakes ? `Bitti! (${mistakes} hata)` : praise()); contBtn(foot, next); } }
        else { mistakes++; const b2 = a; [b2, o].forEach(x => x.classList.add('no')); setTimeout(() => [b2, o].forEach(x => x.classList.remove('no', 'sel')), 500); a = null; }
      });
    },
    write(s, stage, foot, next, result) {
      stage.innerHTML = `<div class="kicker">${s.k || 'İngilizceye çevir — yazarak'}</div><div class="q">🇹🇷 ${esc(s.q)}</div>${s.hint ? `<p class="ui" style="color:var(--muted)">İpucu: ${s.hint}</p>` : ''}<textarea class="txt" id="in" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="İngilizce yaz…" style="min-height:90px"></textarea>`;
      const inp = $('#in'); setTimeout(() => inp.focus(), 50);
      const b = checkBtn(foot, () => {
        const ok = check(inp.value, s.a); inp.disabled = true;
        const best = closest(inp.value, s.a);
        if (ok) { result(true); fb(stage, true, praise() + ` <i>${esc(best)}</i>` + (s.why ? '<br>' + s.why : '')); say(best); contBtn(foot, next); return; }
        fb(stage, false, `Örnek cevap: <b>${esc(s.a[0])}</b><div class="diffline">Senin cevabınla karşılaştırma: ${diffHtml(inp.value, best)}</div>${s.a.length > 1 ? `<small>Diğer doğru yollar: ${s.a.slice(1, 3).map(esc).join(' · ')}</small>` : ''}${s.why ? '<br>' + s.why : ''}`);
        say(s.a[0]);
        foot.innerHTML = `<div class="row"><button class="btn soft" id="mine" style="flex:1">Benimki de doğru ✓</button><button class="btn" id="go" style="flex:1">Anladım ›</button></div>`;
        $('#mine').onclick = () => { result(true); next(); };
        $('#go').onclick = () => { result(false); next(); };
      });
      inp.oninput = () => b.disabled = !inp.value.trim();
    }
  };

  /* ---------- Tekrar kartları ---------- */
  let cardSession = null;
  function cardsView() {
    if (cardSession) return runCards();
    const due = dueCards(), all = Object.keys(S.cards);
    const learned = all.filter(id => S.cards[id].reps >= 3).length;
    app.innerHTML = top('Kartlar') + `
      <div class="card hero fancy"><div class="kicker">Aralıklı tekrar</div><div class="big">${due.length}</div><p class="ui">kart bugün seni bekliyor</p>
      <div class="row" style="justify-content:center;gap:8px"><span class="pill">Toplam ${all.length}</span><span class="pill gold">Öğrenilmiş ${learned}</span></div>
      <div class="row mt"><button class="btn block" id="go" ${due.length ? '' : 'disabled'} style="flex:1">Tekrara başla</button></div>
      <div class="row mt"><button class="btn ghost" id="type" style="flex:1" ${due.length ? '' : 'disabled'}>✒️ Yazarak tekrar</button><button class="btn soft" id="extra" style="flex:1" ${all.length ? '' : 'disabled'}>➕ Ekstra 10 kart</button></div></div>
      <div class="card explain"><h3>Nasıl çalışır?</h3><p>Kartı gör, anlamını <b>sesli</b> söylemeye çalış, sonra çevir. Ne kadar kolay hatırladığını dürüstçe seç. Zorlandığın kartlar sık, kolay olanlar seyrek gelir — böylece beynin unutmadan hemen önce hatırlar.</p><p class="tip">Sınav klasik olduğu için haftada birkaç kez <b>“Yazarak tekrar”</b> modunu kullan: Türkçesini görür, İngilizcesini yazarsın.</p></div>
      ${all.length ? '' : '<div class="card center"><p>Henüz kartın yok. İlk dersini bitirince kelimeler buraya gelecek. Sözlük’ten de grup ekleyebilirsin.</p><a class="btn" href="#/lessons">Derslere git</a></div>'}`;
    const start = (ids, typing) => { cardSession = { ids: shuffle(ids).slice(0, 40), i: 0, typing, n: 0, again: 0 }; nav('cards'); runCards(); };
    $('#go').onclick = () => start(due, false);
    $('#type').onclick = () => start(due, true);
    $('#extra').onclick = () => start(shuffle(all).sort((a, b) => S.cards[a].due - S.cards[b].due).slice(0, 10), false);
  }
  function runCards() {
    const cs = cardSession;
    if (cs.i >= cs.ids.length) {
      const n = cs.n; cardSession = null;
      ping('Kart tekrari', `🃏 ${n} kart tekrar etti${cs.typing ? ' (yazarak)' : ''}.`, 'flower_playing_cards');
      const after = () => { app.innerHTML = top('Kartlar') + `<div class="card hero fancy"><div class="bigemo">🌙</div><h2>Tekrar bitti</h2><p class="ui">${n} kart tekrar edildi. Hafızan sana teşekkür ediyor.</p><a class="btn" href="#/home">Ana sayfa</a> <a class="btn ghost" href="#/lessons">Derse geç</a></div>`; nav('cards'); };
      if (n >= 12 && Math.random() < 0.6) showQuote('end', 'Tekrarı bitirdin').then(after); else after();
      return;
    }
    const id = cs.ids[cs.i], d = cardData(id);
    if (!d) { cs.i++; return runCards(); }
    const pct = cs.i / cs.ids.length * 100;
    app.innerHTML = `<div class="player"><div class="bar"><button class="iconbtn" id="x">✕</button><div class="progressbar"><i style="width:${pct}%"></i></div><small class="ui">${cs.i + 1}/${cs.ids.length}</small></div><div class="stage" id="st"></div><div class="foot" id="foot"></div></div>`;
    $('#x').onclick = () => { cardSession = null; location.hash = '#/home'; };
    const st = $('#st'), foot = $('#foot');
    const rateBar = () => {
      foot.innerHTML = `<div class="rate">${[['Tekrar', 'soft'], ['Zor', 'soft'], ['İyi', ''], ['Kolay', 'sage']].map(([t, c], g) => `<button class="btn ${c}" data-g="${g}">${t}<small>${preview(id, g)}</small></button>`).join('')}</div>`;
      foot.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = +b.dataset.g; rate(id, g); cs.n++; if (g === 0) cs.ids.push(id); cs.i++; runCards(); });
    };
    if (!cs.typing) {
      st.innerHTML = `<div class="kicker">${d.sentence ? 'Cümle' : 'Kelime'} · İngilizcesi ne demek?</div>
        <div class="flip" id="fl"><div class="in"><div class="f"><div class="emo">${d.emo || ''}</div><div class="w" style="${d.sentence ? 'font-size:1.6rem' : ''}">${esc(d.front)}</div>${d.pr ? `<div class="p">/${esc(d.pr)}/</div>` : ''}</div><div class="b"><div class="w" style="${d.sentence ? 'font-size:1.4rem' : ''}">${esc(d.back)}</div>${d.ex ? `<div class="exs">${esc(d.ex)}</div>` : ''}</div></div></div>
        <div class="center"><button class="btn soft" id="sp">🔊 Dinle</button></div>`;
      say(d.front);
      $('#sp').onclick = e => { e.stopPropagation(); say(d.front + (d.ex ? '. ' + d.ex : '')); };
      const flip = () => { $('#fl').classList.add('on'); rateBar(); };
      $('#fl').onclick = flip;
      foot.innerHTML = `<button class="btn block" id="show">Cevabı göster</button>`; $('#show').onclick = flip;
    } else {
      st.innerHTML = `<div class="kicker">Yazarak tekrar</div><div class="q">🇹🇷 ${esc(d.back)}</div>${d.emo ? `<div class="bigemo">${d.emo}</div>` : ''}<input class="txt" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="İngilizcesini yaz">`;
      const inp = $('#in'); setTimeout(() => inp.focus(), 50);
      foot.innerHTML = `<button class="btn block" id="go">Kontrol et</button>`;
      const go = () => {
        const answers = [d.front].concat(d.front.split(/\s*[\/,]\s*/)).map(x => x.replace(/\(.*?\)/g, '').trim()).filter(Boolean);
        const ok = check(inp.value, answers); inp.disabled = true;
        fb(st, ok, ok ? praise() + ` <b>${esc(d.front)}</b>` : `Doğrusu: <b>${esc(d.front)}</b>` + (inp.value ? `<div class="diffline">${diffHtml(inp.value, d.front)}</div>` : ''));
        say(d.front); rateBar();
        if (!ok) foot.querySelectorAll('[data-g="2"],[data-g="3"]').forEach(b => b.classList.add('hide'));
      };
      $('#go').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    }
  }

  /* ---------- Yazma pratiği ---------- */
  let writeSession = null;
  function writeBank(onlyDone) {
    const items = [];
    LESSONS.forEach(l => { if (onlyDone && !S.done[l.id]) return; l.steps.forEach((s, i) => { if (s.t === 'write') items.push({ id: l.id + ':' + i, s, l }); }); (l.extraWrite || []).forEach((s, i) => items.push({ id: l.id + ':x' + i, s: Object.assign({ t: 'write' }, s), l })); });
    return items;
  }
  function writeView() {
    if (writeSession) return runWrite();
    const doneItems = writeBank(true), all = writeBank(false);
    const weak = all.filter(x => S.writes[x.id] && S.writes[x.id].ok < S.writes[x.id].n);
    app.innerHTML = top('Yazma') + `
      <div class="card hero fancy"><div class="kicker">Klasik sınava hazırlık</div><div class="big">Yazan unutmaz.</div><p class="ui">Türkçe cümleyi gör, İngilizcesini kendin yaz. Hatalarını kelime kelime gösteririm.</p>
      <button class="btn block" id="a" ${doneItems.length ? '' : 'disabled'}>Bitirdiğim derslerden 10 cümle (${doneItems.length})</button>
      <button class="btn ghost block mt" id="w" ${weak.length ? '' : 'disabled'}>Zorlandığım cümleler (${weak.length})</button>
      <button class="btn soft block mt" id="all">Tüm derslerden karışık</button></div>
      <a class="card lesson-item" href="#/exam"><span class="ic">📝</span><span class="sp"><div class="tt">Klasik Sınav Provası</div><div class="st">Gerçek sınav gibi kâğıt: çeviri, boşluk doldurma, soru-cevap ve paragraf yazma. Sonunda cevap anahtarı ve puan.</div></span><span>›</span></a>
      ${S.exams.length ? `<div class="card"><h3>Önceki provalar</h3>${S.exams.slice(-5).reverse().map(e => `<div class="wordrow"><span class="sp">${new Date(e.at).toLocaleDateString('tr-TR')}</span><b>${e.score}/100</b></div>`).join('')}</div>` : ''}`;
    const start = list => { writeSession = { list: shuffle(list).slice(0, 10), i: 0, ok: 0 }; nav('write'); runWrite(); };
    $('#a').onclick = () => start(doneItems); $('#w').onclick = () => start(weak); $('#all').onclick = () => start(all);
  }
  function runWrite() {
    const ws = writeSession;
    if (ws.i >= ws.list.length) {
      writeSession = null;
      ping('Yazma pratigi', `✒️ Yazma pratiği yaptı: ${ws.list.length} cümlenin ${ws.ok} tanesi doğru.`, 'pen');
      app.innerHTML = top('Yazma') + `<div class="card hero fancy"><div class="bigemo">✒️</div><h2>${ws.ok}/${ws.list.length}</h2><p class="ui">Yanlışlar “Zorlandığım cümleler” listesine eklendi.</p><a class="btn" href="#/write">Yazma sayfası</a></div>`; nav('write');
      return;
    }
    const it = ws.list[ws.i];
    app.innerHTML = `<div class="player"><div class="bar"><button class="iconbtn" id="x">✕</button><div class="progressbar"><i style="width:${ws.i / ws.list.length * 100}%"></i></div><small class="ui">${ws.i + 1}/${ws.list.length}</small></div><div class="stage" id="st"></div><div class="foot" id="foot"></div></div>`;
    $('#x').onclick = () => { writeSession = null; location.hash = '#/write'; route(); };
    $('#st').insertAdjacentHTML('beforebegin', `<small class="ui muted">${esc(it.l.title)}</small>`);
    STEPS.write(it.s, $('#st'), $('#foot'), () => { ws.i++; runWrite(); }, ok => { const w = S.writes[it.id] = S.writes[it.id] || { n: 0, ok: 0 }; w.n++; if (ok) { w.ok++; ws.ok++; } save(); });
  }

  /* ---------- Klasik sınav provası ---------- */
  function examView() {
    const pool = LESSONS.filter(l => S.done[l.id]);
    const src = pool.length >= 3 ? pool : LESSONS;
    const W = [], F = [], O = [];
    src.forEach(l => l.steps.forEach(s => { if (s.t === 'write') W.push(s); if (s.t === 'fill') F.push(s); }));
    COURSE.units.forEach(u => (u.open || []).forEach(o => { if (src.some(l => l.unit === u)) O.push(o); }));
    const paper = { w: shuffle(W).slice(0, 8), f: shuffle(F).slice(0, 8), o: shuffle(O).slice(0, 3) };
    const pts = { w: 6, f: 4, o: 6 };
    const totalRaw = paper.w.length * pts.w + paper.f.length * pts.f + paper.o.length * pts.o;
    let h = `<div class="player"><div class="bar"><button class="iconbtn" id="x">✕</button><b class="sp">Klasik Sınav Provası</b></div>
      <div class="card fancy"><div class="kicker">${pool.length >= 3 ? 'Bitirdiğin derslerden' : 'Tüm müfredattan'} · Süre önerisi: 40 dk</div><p class="ui" style="font-size:.9rem">Kâğıda yazar gibi cevapla. Bitince “Teslim et”e bas; cevap anahtarı açılır, otomatik puanlanır, istersen kendi puanını düzeltirsin.</p></div>`;
    h += `<h3>A) Aşağıdaki cümleleri İngilizceye çeviriniz. <small>(${pts.w}’şar puan)</small></h3>` + paper.w.map((s, i) => `<div class="card" data-k="w${i}"><b>${i + 1}.</b> ${esc(s.q)}<textarea class="txt mt" style="min-height:70px"></textarea><div class="key"></div></div>`).join('');
    h += `<h3>B) Boşlukları uygun kelime/fiil biçimiyle doldurunuz. <small>(${pts.f}’er puan)</small></h3>` + paper.f.map((s, i) => `<div class="card" data-k="f${i}"><b>${i + 1}.</b> ${s.q.replace('___', '<span class="hl2">______</span>')} ${s.hint ? `<small>${s.hint}</small>` : ''}<input class="txt mt" autocapitalize="off"><div class="key"></div></div>`).join('');
    if (paper.o.length) h += `<h3>C) Soruları İngilizce cevaplayınız / kısa paragraf yazınız. <small>(${pts.o}’şar puan)</small></h3>` + paper.o.map((o, i) => `<div class="card" data-k="o${i}"><b>${i + 1}.</b> ${o.q}${o.tr ? `<br><small>🇹🇷 ${esc(o.tr)}</small>` : ''}<textarea class="txt mt"></textarea><div class="key"></div></div>`).join('');
    h += `<div class="foot" id="foot"><button class="btn block" id="sub">Teslim et</button></div></div>`;
    app.innerHTML = h;
    $('#x').onclick = () => { if (confirm('Sınavdan çıkılsın mı?')) location.hash = '#/write'; };
    $('#sub').onclick = () => {
      let got = 0;
      const marks = [];
      document.querySelectorAll('[data-k]').forEach(card => {
        const k = card.dataset.k, t = k[0], i = +k.slice(1), inp = card.querySelector('.txt'), v = inp.value; inp.disabled = true;
        const key = card.querySelector('.key');
        if (t === 'o') {
          const o = paper.o[i];
          key.innerHTML = `<div class="feedback ok" style="background:#fff6e6;color:var(--ink)"><b>Örnek cevap:</b><br><i>${esc(o.model)}</i>${o.tips ? `<br><small>${o.tips}</small>` : ''}</div><label class="check mt">Kendi puanın: <select data-p="${k}">${[0, 2, 4, 6].map(p => `<option ${p === (v.trim().split(/\s+/).length >= 8 ? 4 : v.trim() ? 2 : 0) ? 'selected' : ''}>${p}</option>`).join('')}</select> / ${pts.o}</label>`;
          return;
        }
        const s = paper[t][i], ok = check(v, s.a), max = pts[t];
        if (ok) got += max;
        const best = closest(v, s.a);
        key.innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}">${ok ? '✓ Doğru' : '✗ Doğrusu: <b>' + esc(s.a[0]) + '</b>' + (v.trim() && t === 'w' ? `<div class="diffline">${diffHtml(v, best)}</div>` : '')}</div>${ok ? '' : `<label class="check mt"><input type="checkbox" data-fix="${max}"> Benim cevabım da doğru sayılır</label>`}`;
      });
      const calc = () => {
        let raw = got;
        document.querySelectorAll('[data-fix]').forEach(c => { if (c.checked) raw += +c.dataset.fix; });
        document.querySelectorAll('[data-p]').forEach(sel => raw += +sel.value);
        return Math.round(raw / totalRaw * 100);
      };
      document.querySelector('.player .bar').insertAdjacentHTML('afterend', `<div class="card fancy center"><div class="kicker">Puanın</div><div style="font-family:var(--serif);font-size:2.6rem;color:var(--wine);line-height:1.1" id="sc">${calc()}</div><small>Aşağıda cevap anahtarı var. “Benim cevabım da doğru” kutularını ve kendi puanlarını değiştirdikçe güncellenir.</small></div>`);
      $('#foot').innerHTML = `<button class="btn block" id="fin">Kaydet ve bitir</button>`;
      document.querySelectorAll('[data-fix],[data-p]').forEach(el => el.onchange = () => $('#sc').textContent = calc());
      window.scrollTo({ top: 0, behavior: 'smooth' });
      $('#fin').onclick = () => {
        const sc = calc(); S.exams.push({ at: Date.now(), score: sc }); save();
        ping('Sinav provasi', `📝 Klasik sınav provası çözdü: ${sc}/100.`, 'memo');
        showQuote('end', 'Sınav provası bitti').then(() => location.hash = '#/write');
      };
    };
  }

  /* ---------- Sözlük ---------- */
  let dictTab = 0;
  function dictView() {
    const groups = [{ cat: 'Derslerdeki kelimeler', words: Object.values(LESSONS.reduce((m, l) => { (l.vocab || []).forEach(w => m[w[0]] = w); return m; }, {})) }].concat(WORDS);
    app.innerHTML = top('Sözlük') + `<div class="search"><input class="txt" id="q" placeholder="🔎 İngilizce ya da Türkçe ara…" autocapitalize="off"></div><div class="tabs" id="tabs">${groups.map((g, i) => `<button data-i="${i}" class="${i === dictTab ? 'on' : ''}">${esc(g.cat)} <small>${g.words.length}</small></button>`).join('')}</div><div id="addg"></div><div id="list"></div>`;
    const list = $('#list');
    const draw = () => {
      const q = $('#q').value.trim().toLowerCase();
      let ws = q ? groups.flatMap(g => g.words).filter((w, i, a) => a.findIndex(x => x[0] === w[0]) === i).filter(w => w[0].toLowerCase().includes(q) || w[1].toLowerCase().includes(q)) : groups[dictTab].words;
      $('#addg').innerHTML = !q && dictTab > 0 ? `<button class="btn soft block" id="ag">➕ Bu grubu tekrar kartlarıma ekle</button>` : '';
      const ag = $('#ag'); if (ag) ag.onclick = () => { let n = 0; groups[dictTab].words.forEach(w => { if (!S.cards['v:' + w[0]]) { addCard('v:' + w[0]); n++; } }); save(); toast(n ? `${n} kart eklendi 🌷` : 'Bu grup zaten kartlarında'); };
      list.innerHTML = ws.slice(0, 400).map(w => `<div class="wordrow" data-say="${esc(w[0])}"><span style="font-size:1.4rem;width:32px;text-align:center">${w[3] || '·'}</span><span class="sp"><div class="e">${esc(w[0])} ${w[2] ? `<small class="muted ui">/${esc(w[2])}/</small>` : ''}</div><div class="t2">${esc(w[1])}</div></span><span>🔊</span></div>`).join('') || '<p class="muted center">Bulunamadı.</p>';
      bindSay(list);
    };
    $('#q').oninput = draw;
    $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => { dictTab = +b.dataset.i; $('#tabs').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    draw();
  }

  /* ---------- Rapor ---------- */
  function report() {
    let h = top('İlerleme') + `<div class="card"><h3>Ünite ünite</h3>`;
    COURSE.units.forEach(u => { const dn = u.lessons.filter(l => S.done[l.id]).length; h += `<div class="mt"><div class="row"><span class="sp">${u.num}. ${esc(u.title)}</span><small>${dn}/${u.lessons.length}</small></div><div class="progressbar"><i style="width:${dn / u.lessons.length * 100}%"></i></div></div>`; });
    h += `</div><div class="card"><h3>Son 14 gün</h3>`;
    for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * DAY), m = Math.round((S.days[today(d)] || 0) / 60); h += `<div class="row ui" style="font-size:.85rem;margin:4px 0"><span style="width:90px">${d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' })}</span><div class="progressbar sp"><i style="width:${Math.min(100, m / 60 * 100)}%"></i></div><span style="width:46px;text-align:right">${m} dk</span></div>`; }
    h += `</div><div class="card ui" style="font-size:.9rem">Toplam puan: <b>${S.xp}</b><br>Kart sayısı: <b>${Object.keys(S.cards).length}</b><br>Sınav provası: <b>${S.exams.length}</b>${S.exams.length ? ` (son: ${S.exams[S.exams.length - 1].score}/100)` : ''}</div>${shareNote()}`;
    app.innerHTML = h;
  }

  /* ---------- Ayarlar ---------- */
  function settings() {
    app.innerHTML = top('Ayarlar') + `
      ${shareReady() ? `<div class="card"><h3>İlerleme paylaşımı</h3><p class="ui" style="font-size:.92rem">Açıkken, ders bitirdiğinde, kart tekrar ettiğinde ve çalışma oturumun bittiğinde <b>${esc(C.fromName)}</b>’e kısa bir bildirim gider (ör. “✅ Present Simple dersini bitirdi”). Yazdığın cevapların içeriği gönderilmez.</p>
      <label class="check"><input type="checkbox" id="sh" ${S.share ? 'checked' : ''}> Paylaşım açık</label>${S.queue.length && shareReady() ? `<p class="ui muted" style="font-size:.8rem">${S.queue.length} kayıt gönderilmeyi bekliyor.</p>` : ''}</div>` : ''}
      <div class="card"><h3>Ses</h3><p class="ui" style="font-size:.9rem">Seçili ses: <b>${VOICE ? esc(VOICE.name) : 'cihaz varsayılanı'}</b></p><button class="btn soft" id="t">🔊 Deneme: “Welcome to your English course.”</button></div>
      <div class="card"><h3>Telefona uygulama olarak ekle</h3><p class="ui" style="font-size:.9rem"><b>iPhone (Safari):</b> Paylaş ⬆️ → Ana Ekrana Ekle.<br><b>Android (Chrome):</b> ⋮ menü → Ana ekrana ekle / Uygulamayı yükle.<br>İlk açılıştan sonra internetsiz de çalışır.</p></div>
      <div class="card"><h3>Bir söz göster</h3><button class="btn gold" id="qq">✦ Rastgele bir not aç</button></div>
      <div class="card"><h3>Verilerim</h3><p class="ui" style="font-size:.85rem">İlerlemen bu cihazda saklanır.</p><div class="row wrap"><button class="btn soft" id="ex">Yedeği indir</button><label class="btn soft">Yedeği yükle<input type="file" id="im" accept=".json" hidden></label></div></div>`;
    if ($('#sh')) $('#sh').onchange = e => { if (!e.target.checked) ping('Paylasim kapatildi', '🔕 İlerleme paylaşımını kapattı.', 'no_bell'); S.share = e.target.checked; save(); toast(S.share ? 'Paylaşım açık' : 'Paylaşım kapalı'); if (S.share) ping('Paylasim acildi', '💌 İlerleme paylaşımını açtı.', 'love_letter'); };
    $('#t').onclick = () => say('Welcome to your English course.');
    $('#qq').onclick = () => showQuote('any');
    $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'ingilizce-yedek.json'; a.click(); };
    $('#im').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); Object.assign(S, o); save(); toast('Yedek yüklendi'); route(); } catch (er) { toast('Dosya okunamadı'); } }); };
  }

  /* ---------- Başlat ---------- */
  window.__app = { S, LESSONS, check, norm, cardData, dueCards, showQuote, route };
  route();
  pingStart(); flush();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
})();
