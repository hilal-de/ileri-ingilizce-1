// 3D sahneler (three.js r128) — parmakla çevrilebilen öğretici modeller.
window.Scenes = (function () {
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COL = { wine: 0x7b1e2e, gold: 0xc9a062, cream: 0xfff6e6, ink: 0x2a1c15, sage: 0x6f8a6a, rose: 0xd98c8c, sky: 0x8fb3c9, sea: 0x3f6e8c, land: 0x8aa66f, steel: 0xb8bcc2 };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .55, metalness: .08 }, o));

  function label(text, o = {}) {
    const fs = o.size || 46, pad = 18, c = document.createElement('canvas'), g = c.getContext('2d');
    const font = `${o.italic ? 'italic ' : ''}600 ${fs}px "Cormorant Garamond", Georgia, serif`;
    g.font = font; const w = Math.ceil(g.measureText(text).width) + pad * 2, h = fs + pad * 1.3;
    c.width = w; c.height = h; g.font = font;
    if (o.bg !== 'none') { g.fillStyle = o.bg || 'rgba(255,250,241,.92)'; const r = 14; g.beginPath(); g.moveTo(r, 0); g.arcTo(w, 0, w, h, r); g.arcTo(w, h, 0, h, r); g.arcTo(0, h, 0, 0, r); g.arcTo(0, 0, w, 0, r); g.fill(); g.strokeStyle = 'rgba(180,138,74,.8)'; g.lineWidth = 3; g.stroke(); }
    g.fillStyle = o.color || '#7b1e2e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2);
    const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
    const k = (o.scale || 1) * 0.0085; s.scale.set(w * k, h * k, 1); s.renderOrder = 10; return s;
  }

  // Zaman çizgisi: farklı zamanları gösterir
  function timeline(S, mode) {
    const G = new THREE.Group(); S.scene.add(G);
    S.cam.position.set(0, 2.2, 6.2);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 7, 24), mat(COL.ink)); rod.rotation.z = Math.PI / 2; G.add(rod);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.16, .4, 24), mat(COL.ink)); tip.rotation.z = -Math.PI / 2; tip.position.x = 3.6; G.add(tip);
    const now = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.6, 12), mat(COL.wine, { emissive: 0x3a0a12 })); now.position.y = .4; G.add(now);
    const nl = label('NOW · şimdi'); nl.position.set(0, 1.45, 0); G.add(nl);
    const pl = label('PAST · geçmiş', { color: '#5b4636' }); pl.position.set(-2.6, -.6, 0); G.add(pl);
    const fl = label('FUTURE · gelecek', { color: '#5b4636' }); fl.position.set(2.6, -.6, 0); G.add(fl);
    const orb = (x, c, r = .2) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat(c, { metalness: .3, roughness: .3 })); m.position.set(x, 0, 0); G.add(m); return m; };
    const anim = [];
    if (mode === 'simple') { // tekrar eden alışkanlık: her yerde noktalar
      [-3, -2, -1, 0, 1, 2, 3].forEach((x, i) => { const o = orb(x, COL.gold, .16); anim.push(t => o.position.y = Math.abs(Math.sin(t * 2 + i * .7)) * .35); });
      const l = label('every day ↻ her gün', { italic: true }); l.position.set(0, -1.3, 0); G.add(l);
    } else if (mode === 'cont') {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.6, .22, .22), mat(COL.rose)); G.add(bar);
      anim.push(t => { bar.scale.x = 1 + Math.sin(t * 2) * .12; });
      const l = label('am/is/are + -ing  (şu an)', { italic: true }); l.position.set(0, -1.3, 0); G.add(l);
    } else if (mode === 'past') {
      const o = orb(-2, COL.wine, .26); anim.push(t => o.scale.setScalar(1 + Math.sin(t * 3) * .1));
      const l = label('yesterday · dün (bitti ✓)', { italic: true }); l.position.set(-2, .85, 0); G.add(l);
    } else if (mode === 'perfect') {
      const o = orb(-2.2, COL.gold, .2);
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.2, 0, 0), new THREE.Vector3(-1.1, 1.6, 0), new THREE.Vector3(0, 0, 0));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, .05, 8), mat(COL.wine)); G.add(tube);
      const ball = orb(0, COL.wine, .12); anim.push(t => { const p = curve.getPoint((t * .4) % 1); ball.position.copy(p); });
      const l = label('geçmişten → şimdiye bağ', { italic: true }); l.position.set(-1.6, -1.3, 0); G.add(l);
    } else if (mode === 'pastperf') {
      const a = orb(-3.0, COL.gold, .22), b = orb(-1.0, COL.wine, .22);
      const la = label('1. had left', { color: '#6b4c1a' }); la.position.set(-3.0, .75, 0); G.add(la);
      const lb = label('2. arrived'); lb.position.set(-1.0, 1.15, 0); G.add(lb);
      anim.push(t => { a.position.y = Math.sin(t * 2) * .12; b.position.y = Math.sin(t * 2 + 1.5) * .12; });
      const l = label('geçmişten daha önce', { italic: true }); l.position.set(-2, -1.3, 0); G.add(l);
    } else if (mode === 'future') {
      const o = orb(2, COL.sage, .24); anim.push(t => o.position.y = Math.sin(t * 2) * .2);
      const l = label('tomorrow · yarın', { italic: true }); l.position.set(2, .8, 0); G.add(l);
    }
    S.tick = t => anim.forEach(f => f(t));
  }

  const B = {
    tl_simple: S => timeline(S, 'simple'), tl_cont: S => timeline(S, 'cont'), tl_past: S => timeline(S, 'past'),
    tl_perfect: S => timeline(S, 'perfect'), tl_pastperf: S => timeline(S, 'pastperf'), tl_future: S => timeline(S, 'future'),
    globe(S) { // dünya ve uçak — uçuş rezervasyonu
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, 1.2, 5.2);
      const earth = new THREE.Mesh(new THREE.SphereGeometry(1.4, 48, 32), mat(COL.sea, { roughness: .7 })); G.add(earth);
      for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.18 + Math.random() * .28, 12, 8), mat(COL.land)); const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1); p.position.setFromSphericalCoords(1.33, ph, th); p.scale.set(1, .35, 1); p.lookAt(0, 0, 0); earth.add(p); }
      const plane = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, .6, 16), mat(0xffffff)); body.rotation.z = Math.PI / 2; plane.add(body);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(.14, .02, .6), mat(COL.wine)); plane.add(wing);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(.1, .16, .02), mat(COL.wine)); tail.position.set(-.27, .08, 0); plane.add(tail);
      const orbit = new THREE.Group(); plane.position.set(0, 0, 1.95); plane.rotation.y = Math.PI / 2; orbit.add(plane); orbit.rotation.x = .5; G.add(orbit);
      const l1 = label('departure ✈'); l1.position.set(-1.6, 1.5, 0); G.add(l1);
      const l2 = label('arrival 🛬'); l2.position.set(1.6, -1.4, 0); G.add(l2);
      S.tick = t => { earth.rotation.y = t * .15; orbit.rotation.y = t * .6; };
    },
    hotel(S) {
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, 2.4, 6.4);
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.8, 1.4), mat(COL.cream)); base.position.y = .6; G.add(base);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.6, .2, 1.6), mat(COL.wine)); roof.position.y = 2.1; G.add(roof);
      const lights = [];
      for (let f = 0; f < 4; f++) for (let w = 0; w < 4; w++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.32, .38, .04), mat(0x3b4a5a, { emissive: 0x000000 })); m.position.set(-.84 + w * .56, -.35 + f * .62, .72); G.add(m); lights.push(m); }
      const door = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .05), mat(COL.gold, { metalness: .5 })); door.position.set(0, -.55, .73); G.add(door);
      const ground = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, .12, 48), mat(COL.sage)); ground.position.y = -.85; G.add(ground);
      const sign = label('HOTEL ★★★★'); sign.position.set(0, 2.55, .2); G.add(sign);
      const fl = ['ground floor', 'first floor', 'second floor', 'third floor'];
      fl.forEach((t, i) => { const l = label(t, { size: 34, color: '#5b4636' }); l.position.set(2.2, -.35 + i * .62, .6); G.add(l); });
      S.tick = t => lights.forEach((m, i) => { const on = Math.sin(t * .8 + i * 1.7) > .2; m.material.emissive.setHex(on ? 0xd9a441 : 0x000000); });
    },
    clock(S) {
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, .4, 5);
      const face = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, .18, 64), mat(COL.cream)); face.rotation.x = Math.PI / 2; G.add(face);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.62, .09, 16, 64), mat(COL.gold, { metalness: .6, roughness: .3 })); G.add(rim);
      for (let i = 1; i <= 12; i++) { const a = Math.PI / 2 - i * Math.PI / 6; const l = label(String(i), { size: 40, bg: 'none', color: '#2a1c15' }); l.position.set(Math.cos(a) * 1.28, Math.sin(a) * 1.28, .12); G.add(l); }
      const hand = (len, w, c) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, .04), mat(c)); m.position.y = len / 2; g.add(m); g.position.z = .14; G.add(g); return g; };
      const h = hand(.8, .09, COL.ink), m = hand(1.15, .06, COL.wine);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 12), mat(COL.gold)); cap.position.z = .18; G.add(cap);
      let last = '';
      S.tick = t => {
        const mins = (Math.floor(t * 12) * 5) % 720; const hh = Math.floor(mins / 60), mm = mins % 60;
        m.rotation.z = -mm / 60 * Math.PI * 2; h.rotation.z = -(hh + mm / 60) / 12 * Math.PI * 2;
        const H = hh === 0 ? 12 : hh, txt = mm === 0 ? `${H} o'clock` : mm === 30 ? `half past ${H}` : mm === 15 ? `quarter past ${H}` : mm === 45 ? `quarter to ${H % 12 + 1}` : mm < 30 ? `${mm} past ${H}` : `${60 - mm} to ${H % 12 + 1}`;
        if (txt !== last) { last = txt; if (S._l) { G.remove(S._l); S._l.material.map.dispose(); S._l.material.dispose(); } S._l = label(txt, { size: 40 }); S._l.position.set(0, -2.1, .2); G.add(S._l); }
      };
    },
    kitchen(S) {
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, 2.2, 5.4);
      const stove = new THREE.Mesh(new THREE.BoxGeometry(3.2, .3, 2), mat(COL.ink)); stove.position.y = -.9; G.add(stove);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(.75, .65, .9, 40, 1, true), mat(COL.steel, { metalness: .8, roughness: .25, side: THREE.DoubleSide })); pot.position.set(-.6, -.3, 0); G.add(pot);
      const soup = new THREE.Mesh(new THREE.CircleGeometry(.72, 40), mat(0xc8642c)); soup.rotation.x = -Math.PI / 2; soup.position.set(-.6, .05, 0); G.add(soup);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(.18, .04, 8, 20, Math.PI), mat(COL.ink)); handle.position.set(.2, -.05, 0); handle.rotation.z = -Math.PI / 2; G.add(handle);
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .12, 40), mat(0x333333, { metalness: .5 })); pan.position.set(1.0, -.68, .2); G.add(pan);
      const egg = new THREE.Mesh(new THREE.CircleGeometry(.3, 32), mat(0xffffff)); egg.rotation.x = -Math.PI / 2; egg.position.set(1.0, -.61, .2); G.add(egg);
      const yolk = new THREE.Mesh(new THREE.SphereGeometry(.11, 20, 12), mat(0xf2b01e)); yolk.scale.y = .5; yolk.position.set(1.0, -.58, .2); G.add(yolk);
      const steam = [];
      for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .5 })); G.add(s); steam.push(s); }
      const l1 = label('a pot · tencere'); l1.position.set(-.6, 1.35, 0); G.add(l1);
      const l2 = label('a frying pan · tava'); l2.position.set(1.3, .1, .4); G.add(l2);
      S.tick = t => steam.forEach((s, i) => { const k = ((t * .35 + i / steam.length) % 1); s.position.set(-.6 + Math.sin(i * 2 + t) * .3, .1 + k * 1.3, Math.cos(i * 3) * .25); s.material.opacity = .5 * (1 - k); s.scale.setScalar(.6 + k * 1.4); });
    },
    letters(S) { // alfabe blokları
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, 1.6, 6);
      const cols = [COL.wine, COL.gold, COL.sage, COL.rose, COL.sky];
      const make = (ch, x, y, z, c) => {
        const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
        g.fillStyle = '#fff6e6'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#' + c.toString(16).padStart(6, '0'); g.font = 'italic 700 92px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 70);
        const tx = new THREE.CanvasTexture(cv);
        const m = new THREE.Mesh(new THREE.BoxGeometry(.8, .8, .8), new THREE.MeshStandardMaterial({ map: tx, roughness: .6 })); m.position.set(x, y, z); G.add(m); return m;
      };
      const bl = ['A', 'B', 'C', 'D', 'E'].map((ch, i) => make(ch, -1.8 + i * .9, 0, 0, cols[i]));
      const top = ['H', 'I'].map((ch, i) => make(ch, -.45 + i * .9, .9, 0, cols[i + 2]));
      S.tick = t => { bl.concat(top).forEach((b, i) => { b.rotation.y = Math.sin(t * .8 + i) * .4; b.position.y = (i < 5 ? 0 : .9) + Math.sin(t * 1.5 + i) * .06; }); };
    },
    book(S) { // açık kitap ve tüy kalem — okuma/yazma
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, 2.6, 4.6);
      const page = (side) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.5, .05, 2), mat(0xfffaf0)); m.position.x = side * .78; m.rotation.z = -side * .08; G.add(m); return m; };
      page(-1); page(1);
      const cover = new THREE.Mesh(new THREE.BoxGeometry(3.3, .06, 2.2), mat(COL.wine)); cover.position.y = -.08; G.add(cover);
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const ln = new THREE.Mesh(new THREE.BoxGeometry(1.1, .01, .03), mat(0x8a7461)); ln.position.set(s * .78, .04 + (s > 0 ? -.06 : .06) * 0, -.7 + i * .28); ln.rotation.z = -s * .08; G.add(ln); }
      const quill = new THREE.Group();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.02, .01, 1.6, 8), mat(COL.ink)); quill.add(shaft);
      const feather = new THREE.Mesh(new THREE.SphereGeometry(.25, 16, 12), mat(0xf5efe6)); feather.scale.set(.5, 2.4, .12); feather.position.y = .35; quill.add(feather);
      quill.position.set(.9, .8, .2); quill.rotation.z = -.5; G.add(quill);
      const l = label('read · write · learn', { italic: true }); l.position.set(0, 1.5, -.6); G.add(l);
      S.tick = t => { quill.position.x = .7 + Math.sin(t * 2) * .3; quill.position.z = .2 + Math.cos(t * 1.3) * .3; quill.rotation.x = Math.sin(t * 2) * .1; };
    },
    map(S) { // sokak haritası — yol tarifi
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, 4.2, 4.6);
      const ground = new THREE.Mesh(new THREE.BoxGeometry(5, .1, 4), mat(COL.land)); G.add(ground);
      const road = (w, d, x, z) => { const r = new THREE.Mesh(new THREE.BoxGeometry(w, .12, d), mat(0x5c5c5c)); r.position.set(x, .02, z); G.add(r); };
      road(5, .5, 0, 0); road(.5, 4, -1, 0); road(.5, 4, 1.3, 0);
      const bld = (x, z, h, c, t) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.8, h, .8), mat(c)); b.position.set(x, h / 2, z); G.add(b); if (t) { const l = label(t, { size: 34 }); l.position.set(x, h + .35, z); G.add(l); } };
      bld(-2, -1.1, 1, COL.cream, 'bank'); bld(.2, -1.1, .7, COL.rose, 'museum'); bld(2.1, 1.1, 1.3, COL.cream, 'hotel'); bld(.2, 1.1, .6, COL.gold, 'café'); bld(-2, 1.1, .5, COL.sky);
      const me = new THREE.Mesh(new THREE.ConeGeometry(.15, .4, 16), mat(COL.wine)); me.rotation.x = Math.PI; G.add(me);
      const path = [[-2.4, 0], [-1, 0], [-1, 0], [1.3, 0], [1.3, 1.1]];
      const you = label('you are here', { size: 30 }); G.add(you);
      S.tick = t => { const k = (t * .25) % 1, seg = Math.min(3, Math.floor(k * 4)), f = k * 4 - seg; const a = path[seg], b = path[seg + 1]; const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; me.position.set(x, .5 + Math.sin(t * 6) * .05, z); you.position.set(x, .95, z); };
    },
    heart(S) { // sevgi sahnesi: kalp ve yıldızlar
      const G = new THREE.Group(); S.scene.add(G); S.cam.position.set(0, .3, 5);
      const sh = new THREE.Shape(); sh.moveTo(0, -.9); sh.bezierCurveTo(-1.6, .2, -.8, 1.3, 0, .55); sh.bezierCurveTo(.8, 1.3, 1.6, .2, 0, -.9);
      const h = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: true, bevelThickness: .12, bevelSize: .1, bevelSegments: 6 }), mat(COL.wine, { roughness: .3, metalness: .2 })); h.position.z = -.2; G.add(h);
      const stars = []; for (let i = 0; i < 30; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.05 + Math.random() * .05), mat(COL.gold, { metalness: .7, roughness: .2 })); s.position.set((Math.random() - .5) * 5, (Math.random() - .5) * 3, (Math.random() - .5) * 2); G.add(s); stars.push(s); }
      S.tick = t => { h.rotation.y = Math.sin(t) * .5; const b = 1 + Math.max(0, Math.sin(t * 3)) * .06; h.scale.set(b, b, b); stars.forEach((s, i) => { s.rotation.y = t + i; s.position.y += Math.sin(t + i) * .002; }); };
    }
  };

  function mount(el, type) {
    if (!window.THREE) return () => { };
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { el.classList.add('hide'); return () => { }; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    el.prepend(renderer.domElement);
    const S = { scene: new THREE.Scene(), cam: new THREE.PerspectiveCamera(45, 1, .1, 100), tick: null };
    S.scene.add(new THREE.AmbientLight(0xffffff, .6));
    const dl = new THREE.DirectionalLight(0xfff1dc, .9); dl.position.set(3, 5, 4); S.scene.add(dl);
    const rim = new THREE.DirectionalLight(0xffc9b8, .35); rim.position.set(-4, 2, -3); S.scene.add(rim);
    (B[type] || B.book)(S);
    const pivot = new THREE.Group(); S.scene.children.slice().forEach(o => { if (o.type === 'Group') { S.scene.remove(o); pivot.add(o); } }); S.scene.add(pivot);
    S.cam.lookAt(0, 0, 0);
    let rotY = 0, rotX = 0, drag = null, vis = true, raf = 0, dead = false; const t0 = performance.now();
    function size() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); S.cam.aspect = w / h; S.cam.fov = w < 520 ? 52 : 45; S.cam.updateProjectionMatrix(); }
    const ro = new ResizeObserver(size); ro.observe(el); size();
    const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) loop(); }); io.observe(el);
    const c = renderer.domElement; c.style.touchAction = 'pan-y'; c.style.cursor = 'grab';
    c.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX }; });
    c.addEventListener('pointermove', e => { if (!drag) return; rotY = drag.ry + (e.clientX - drag.x) * .01; rotX = Math.max(-.5, Math.min(.5, drag.rx + (e.clientY - drag.y) * .005)); if (RM) draw(); });
    const up = () => drag = null; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', up);
    function draw() { const t = RM ? 2 : (performance.now() - t0) / 1000; if (S.tick) S.tick(t); pivot.rotation.y = rotY; pivot.rotation.x = rotX; renderer.render(S.scene, S.cam); }
    function loop() { if (dead || !vis) return; cancelAnimationFrame(raf); draw(); if (!RM) raf = requestAnimationFrame(loop); }
    loop();
    return function stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); S.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); renderer.dispose(); };
  }
  return { mount, names: Object.keys(B) };
})();
