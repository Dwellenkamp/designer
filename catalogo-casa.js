(function () {
  (window.DESIGNER_EXTRA = window.DESIGNER_EXTRA || []).push(function (K) {
    const {THREE, mat, RB, BX, CY, add, fin, rng} = K;
    const I = {};
    const PI = Math.PI;
    const G = () => new THREE.Group();
    const wood = '#8a6a4a', dark = '#3b2a1e';
    const metalM = () => mat('#b9bec4', .35, .8);
    const glassM = () => new THREE.MeshStandardMaterial({color: '#cfe8f2', transparent: true, opacity: .3, roughness: .1});
    const skyM = () => new THREE.MeshStandardMaterial({color: '#bfe0f5', emissive: '#7fb8e0', emissiveIntensity: .45, transparent: true, opacity: .75, roughness: .2});
    const hz = (m, rz) => { m.rotation.z = rz === undefined ? PI / 2 : rz; return m; };
    const hx = m => { m.rotation.x = PI / 2; return m; };
    const legs4 = (g, m, w, d, h, r) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => add(g, CY(r, r * .8, h, 10), m, a * (w / 2 - r - .02), h / 2, b * (d / 2 - r - .02)));
    const bar = (g, m, x, y, z, len) => hz(add(g, CY(.012, .012, len, 8), m, x, y, z));

    // ---------- Sala de Estar ----------
    function sofaBase(g, f, leg, w, d) {
      add(g, RB(w, .28, d, .07), f, 0, .26, 0);
      add(g, RB(w, .5, .22, .08), f, 0, .62, -d / 2 + .11);
      [-1, 1].forEach(s => add(g, RB(.2, .5, d, .08), f, s * (w / 2 - .1), .37, 0));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => add(g, CY(.035, .025, .12, 12), leg, a * (w / 2 - .12), .06, b * (d / 2 - .1)));
    }
    I.sofa2 = {cat: 'Sala de Estar', name: 'Sofá 2 lugares', emoji: '🛋️', color: '#5f7f6e', build: c => { const g = G(), f = mat(c, .92), leg = mat(dark, .5);
      sofaBase(g, f, leg, 1.6, .9); [-.4, .4].forEach(x => add(g, RB(.58, .14, .62, .06), f, x, .46, .08)); [-.4, .4].forEach(x => add(g, RB(.5, .3, .14, .06), f, x, .66, -.26));
      return fin(g, [f]); }};
    I.sofacanto = {cat: 'Sala de Estar', name: 'Sofá de canto em L', emoji: '🛋️', color: '#8a8f99', build: c => { const g = G(), f = mat(c, .92), leg = mat(dark, .5);
      add(g, RB(2.6, .28, .9, .07), f, 0, .26, -.5); add(g, RB(.9, .28, 1.0, .07), f, 850 / 1000, .26, .45);
      add(g, RB(2.6, .5, .22, .08), f, 0, .62, -.84); add(g, RB(.22, .5, 1.0, .08), f, 1.19, .62, .45);
      add(g, RB(.2, .5, .9, .08), f, -1.2, .37, -.5);
      [-.8, 0, .8].forEach(x => add(g, RB(.8, .14, .66, .06), f, x, .46, -.45)); add(g, RB(.66, .14, .8, .06), f, .85, .46, .5);
      [[-1.2, -.8], [1.2, -.8], [-1.2, -.1], [.5, .9], [1.2, .9]].forEach(([x, z]) => add(g, CY(.035, .025, .12, 12), leg, x, .06, z));
      return fin(g, [f]); }};
    I.chaise = {cat: 'Sala de Estar', name: 'Chaise longue', emoji: '🛋️', color: '#b98a8a', build: c => { const g = G(), f = mat(c, .9), leg = mat(dark, .5);
      add(g, RB(.8, .3, 1.7, .1), f, 0, .27, 0); add(g, RB(.8, .45, .2, .1), f, 0, .6, -.75);
      const r = add(g, RB(.8, .3, .5, .12), f, 0, .62, -.55); r.rotation.x = -.5;
      add(g, RB(.7, .1, 1.3, .06), f, 0, .47, .15);
      [[-.32, -.75], [.32, -.75], [-.32, .75], [.32, .75]].forEach(([x, z]) => add(g, CY(.03, .02, .12, 10), leg, x, .06, z));
      return fin(g, [f]); }};
    I.sofacama = {cat: 'Sala de Estar', name: 'Sofá-cama', emoji: '🛏️', color: '#6d7b8d', build: c => { const g = G(), f = mat(c, .92), leg = mat(dark, .5), m2 = mat('#e9e4da', .95);
      sofaBase(g, f, leg, 1.9, .9); [-.45, .45].forEach(x => add(g, RB(.8, .14, .62, .06), f, x, .46, .08)); [-.45, .45].forEach(x => add(g, RB(.8, .3, .14, .06), f, x, .66, -.26));
      add(g, RB(1.5, .08, .12, .03), m2, 0, .5, .42); add(g, CY(.03, .03, .5, 10), mat('#888', .4, .6), -.9, .12, .45).rotation.z = PI / 2;
      return fin(g, [f]); }};
    I.pufe = {cat: 'Sala de Estar', name: 'Pufe redondo', emoji: '⚪', color: '#c9a45c', build: c => { const g = G(), f = mat(c, .95), b = mat('#e8dcc8', .9);
      add(g, CY(.24, .26, .4, 28), f, 0, .22, 0); add(g, CY(.25, .25, .04, 28), b, 0, .42, 0); add(g, CY(.26, .26, .03, 28), mat(dark, .6), 0, .015, 0);
      return fin(g, [f]); }};
    I.banco = {cat: 'Sala de Estar', name: 'Banco estofado', emoji: '🪑', color: '#7a5c8a', build: c => { const g = G(), f = mat(c, .9), leg = mat(dark, .5);
      add(g, RB(1.1, .12, .4, .05), f, 0, .42, 0); add(g, BX(1.0, .05, .32), mat('#ddd', .9), 0, .35, 0);
      [[-.5, -.14], [.5, -.14], [-.5, .14], [.5, .14]].forEach(([x, z]) => add(g, CY(.025, .018, .34, 10), leg, x, .17, z));
      return fin(g, [f]); }};
    I.mesacentroredonda = {cat: 'Sala de Estar', name: 'Mesa de centro redonda', emoji: '⚪', color: '#a5835a', build: c => { const g = G(), f = mat(c, .55), m = mat('#2b2b2b', .4, .6);
      add(g, CY(.45, .45, .04, 36), f, 0, .42, 0); add(g, CY(.35, .35, .03, 36), f, 0, .18, 0);
      [0, 1, 2].forEach(i => { const a = i * 2 * PI / 3; add(g, CY(.015, .015, .42, 8), m, Math.sin(a) * .32, .21, Math.cos(a) * .32); });
      return fin(g, [f]); }};
    I.mesalateral = {cat: 'Sala de Estar', name: 'Mesa lateral', emoji: '🪑', color: '#8a6a4a', build: c => { const g = G(), f = mat(c, .6), m = mat('#2b2b2b', .4, .6);
      add(g, CY(.25, .25, .03, 28), f, 0, .5, 0); add(g, CY(.2, .2, .02, 28), f, 0, .22, 0);
      [0, 1, 2].forEach(i => { const a = i * 2 * PI / 3; add(g, CY(.012, .012, .5, 8), m, Math.sin(a) * .17, .25, Math.cos(a) * .17); });
      return fin(g, [f]); }};
    I.console = {cat: 'Sala de Estar', name: 'Aparador console', emoji: '🪑', color: '#7b5a3c', build: c => { const g = G(), f = mat(c, .6), m = mat('#c9a45c', .3, .8);
      add(g, RB(1.2, .04, .32, .015), f, 0, .8, 0); add(g, RB(1.1, .14, .28, .02), f, 0, .7, 0);
      [-.28, .28].forEach(x => { add(g, BX(.5, .1, .01), mat('#6b4a2c', .6), x, .7, .145); add(g, CY(.012, .012, .02, 8), m, x, .7, .16).rotation.x = PI / 2; });
      legs4(g, f, 1.2, .32, .78, .022); return fin(g, [f]); }};
    I.paineltv = {cat: 'Sala de Estar', name: 'Painel com TV', emoji: '📺', mount: 'wall', y: .5, color: '#5b4636', build: c => { const g = G(), f = mat(c, .65), tv = mat('#0e0e12', .2, .3), sc = mat('#1b2635', .1, .2);
      add(g, BX(2.2, 1.6, .04), f, 0, .8, .02); add(g, BX(1.2, .7, .03), tv, 0, 1.0, .055); add(g, BX(1.14, .64, .01), sc, 0, 1.0, .075);
      add(g, BX(2.0, .3, .35), mat('#ececec', .6), 0, .15, .2); add(g, BX(.6, .015, .015), mat('#c9a45c', .4, .8), 0, 1.45, .045);
      add(g, BX(.3, .05, .02), mat('#333', .5), 0, .72, .055);
      return fin(g, [f]); }};
    I.lareira = {cat: 'Sala de Estar', name: 'Lareira', emoji: '🔥', color: '#a9a39a', build: c => { const g = G(), f = mat(c, .9), fire = new THREE.MeshStandardMaterial({color: '#ff7a1a', emissive: '#ff5a00', emissiveIntensity: 1}), blk = mat('#1a1a1a', .9);
      add(g, BX(1.4, 1.1, .5), f, 0, .55, -.05); add(g, BX(.9, .65, .02), blk, 0, .5, .215); add(g, BX(1.6, .06, .6), mat('#6b4a2c', .6), 0, 1.13, 0);
      add(g, BX(.3, .2, .02), fire, 0, .3, .225); add(g, BX(.5, .05, .12), mat('#5a3a1a', .8), 0, .18, .15); add(g, BX(1.45, .1, .55), mat('#777', .8), 0, .05, 0);
      add(g, CY(.18, .22, .9, 16), f, 0, 1.6, -.25); add(g, BX(.8, .03, .015), mat('#777', .5, .7), 0, .84, .22);
      return fin(g, [f]); }};
    I.biombo = {cat: 'Sala de Estar', name: 'Biombo', emoji: '🪟', color: '#c8a77a', build: c => { const g = G(), f = mat(c, .8), fr = mat('#4a3426', .6);
      [-.45, 0, .45].forEach((x, i) => { const z = i === 1 ? .12 : -.02; const p = add(g, BX(.44, 1.6, .03), f, x, .85, z); p.rotation.y = i === 1 ? 0 : (i === 0 ? .35 : -.35);
        const t = add(g, BX(.46, .04, .045), fr, x, 1.66, z); t.rotation.y = p.rotation.y; const b = add(g, BX(.46, .04, .045), fr, x, .05, z); b.rotation.y = p.rotation.y; });
      return fin(g, [f]); }};
    I.cortina = {cat: 'Sala de Estar', name: 'Cortina', emoji: '🪟', mount: 'wall', y: 0, color: '#e6dccb', build: c => { const g = G(), f = mat(c, .95), m = mat('#2b2b2b', .4, .6);
      hz(add(g, CY(.015, .015, 2.0, 10), m, 0, 2.5, .1)); [-1, 1].forEach(s => { add(g, CY(.03, .03, .05, 10), m, s * 1.0, 2.5, .1).rotation.z = PI / 2; });
      for (let i = 0; i < 12; i++) { const x = -.95 + i * .173; add(g, BX(.12, 2.35, .04 + (i % 2) * .05), f, x, 1.3, .08 + (i % 2) * .03); }
      return fin(g, [f]); }};
    I.aparador = {cat: 'Sala de Estar', name: 'Aparador baixo', emoji: '🪑', color: '#9b7a52', build: c => { const g = G(), f = mat(c, .6), d = mat('#6b4a2c', .6), m = mat('#c9a45c', .3, .8);
      add(g, RB(1.6, .6, .42, .02), f, 0, .5, 0); add(g, RB(1.64, .03, .45, .01), f, 0, .815, 0);
      [-.53, 0, .53].forEach(x => { add(g, BX(.5, .5, .01), d, x, .5, .215); add(g, BX(.02, .12, .015), m, x + .18, .5, .23); });
      [[-.7, -.15], [.7, -.15], [-.7, .15], [.7, .15]].forEach(([x, z]) => add(g, CY(.025, .015, .2, 10), d, x, .1, z));
      return fin(g, [f]); }};

    // ---------- Quarto ----------
    function bed(g, f, w, l, h) {
      const fr = mat(wood, .6), m = mat('#f2efe8', .95);
      add(g, RB(w, .22, l, .03), fr, 0, .22, 0); add(g, RB(w - .06, .2, l - .1, .08), m, 0, .43, .03); add(g, RB(w, .9, .08, .03), f, 0, .7, -l / 2 + .04);
      [-1, 1].forEach(s => add(g, RB(w * .4, .1, .3, .05), mat('#fff', .95), s * w * .24, .58, -l / 2 + .3));
    }
    I.camasolteiro = {cat: 'Quarto', name: 'Cama de solteiro', emoji: '🛏️', color: '#6f8fb0', build: c => { const g = G(), f = mat(c, .9), fr = mat(wood, .6);
      add(g, RB(.98, .2, 1.95, .03), fr, 0, .22, 0); add(g, RB(.92, .2, 1.88, .08), mat('#f2efe8', .95), 0, .43, .02); add(g, RB(.98, .85, .06, .03), f, 0, .68, -.95);
      add(g, RB(.98, .45, .06, .03), f, 0, .45, .95); add(g, RB(.8, .1, .35, .05), mat('#fff', .95), 0, .58, -.7); add(g, RB(.94, .04, .9, .02), f, 0, .535, .45);
      legs4(g, fr, .98, 1.95, .12, .03); return fin(g, [f]); }};
    I.beliche = {cat: 'Quarto', name: 'Beliche', emoji: '🛏️', color: '#c98a4a', build: c => { const g = G(), f = mat(c, .7), m = mat('#e9edf2', .95);
      [[-.46, -.95], [.46, -.95], [-.46, .95], [.46, .95]].forEach(([x, z]) => add(g, BX(.06, 1.7, .06), f, x, .85, z));
      [.3, 1.1].forEach(y => { add(g, BX(.98, .05, 1.98), f, 0, y, 0); add(g, RB(.9, .14, 1.9, .06), m, 0, y + .1, 0); add(g, RB(.7, .08, .3, .04), mat('#fff', .95), 0, y + .2, -.7); });
      [-.46, .46].forEach(x => { add(g, BX(.03, .22, 1.0), f, x, 1.32, .2); }); add(g, BX(.03, .22, 1.9), f, .46, .5, 0);
      for (let i = 0; i < 4; i++) add(g, BX(.04, .03, .04), f, .46 + .03, .35 + i * .24, .96).rotation.z = 0;
      add(g, BX(.8, .03, .03), f, 0, 1.55, 0); return fin(g, [f]); }};
    I.comoda = {cat: 'Quarto', name: 'Cômoda', emoji: '🗄️', color: '#c2a27c', build: c => { const g = G(), f = mat(c, .6), d = mat('#a98a64', .6), m = mat('#2b2b2b', .4, .7);
      add(g, RB(1.1, .8, .5, .02), f, 0, .5, 0); add(g, RB(1.14, .03, .54, .01), f, 0, .915, 0);
      [.25, .5, .75].forEach(y => { add(g, BX(1.02, .22, .01), d, 0, y + .1, .255); [-.2, .2].forEach(x => hz(add(g, CY(.01, .01, .08, 8), m, x, y + .1, .275))); });
      [[-.5, -.2], [.5, -.2], [-.5, .2], [.5, .2]].forEach(([x, z]) => add(g, CY(.03, .02, .12, 10), mat(dark, .5), x, .06, z));
      return fin(g, [f]); }};
    I.penteadeira = {cat: 'Quarto', name: 'Penteadeira com espelho e banqueta', emoji: '🪞', color: '#e6d9cf', build: c => { const g = G(), f = mat(c, .55), m = mat('#c9a45c', .3, .8), mir = mat('#cfdde6', .05, .9), p = mat('#c98a9a', .9);
      add(g, RB(1.0, .04, .45, .015), f, 0, .75, 0); [-.45, .45].forEach(x => add(g, BX(.05, .74, .4), f, x, .37, 0)); add(g, BX(.85, .12, .4), f, 0, .66, 0);
      add(g, BX(.18, .1, .01), mat('#cdbfb2', .6), .2, .66, .205); add(g, CY(.012, .012, .03, 8), m, .2, .66, .215).rotation.x = PI / 2;
      add(g, CY(.35, .35, .03, 28), mir, 0, 1.28, -.19).rotation.x = PI / 2; add(g, CY(.37, .37, .02, 28), m, 0, 1.28, -.2).rotation.x = PI / 2;
      add(g, CY(.17, .17, .06, 20), p, 0, .45, .6); [[-.12,.48],[.12,.48],[-.12,.72],[.12,.72]].forEach(([x,z]) => add(g, CY(.016, .012, .42, 8), mat(dark, .5), x, .21, z));
      return fin(g, [f]); }};
    I.arara = {cat: 'Quarto', name: 'Arara de roupas', emoji: '👗', color: '#303030', build: c => { const g = G(), f = mat(c, .4, .7), cl = ['#c85a5a', '#5a7ac8', '#e0c46a', '#7aa88a', '#d0d0d0'];
      [-.5, .5].forEach(x => { add(g, BX(.04, 1.6, .04), f, x, .8, 0); add(g, BX(.04, .04, .5), f, x, .04, 0); });
      hz(add(g, CY(.012, .012, 1.0, 8), f, 0, 1.55, 0)); const r = rng(7);
      cl.forEach((col, i) => add(g, BX(.06, .6 + r() * .3, .35), mat(col, .9), -.4 + i * .2, 1.2 - r() * .15, 0));
      return fin(g, [f]); }};
    I.bau = {cat: 'Quarto', name: 'Baú pé de cama', emoji: '📦', color: '#8a5a3a', build: c => { const g = G(), f = mat(c, .7), m = mat('#c9a45c', .3, .8), up = mat('#d8cdbd', .9);
      add(g, RB(1.5, .42, .45, .02), f, 0, .25, 0); add(g, RB(1.5, .08, .45, .04), up, 0, .5, 0); add(g, BX(1.52, .03, .03), m, 0, .3, .23); add(g, BX(.08, .1, .02), m, 0, .42, .235);
      [-.7, .7].forEach(x => { add(g, BX(.05, .3, .46), m, x, .25, 0); add(g, CY(.025, .02, .06, 8), mat(dark, .5), x, .03, 0); });
      return fin(g, [f]); }};
    I.espelhochao = {cat: 'Quarto', name: 'Espelho de chão', emoji: '🪞', color: '#6b4a2c', build: c => { const g = G(), f = mat(c, .6), mir = mat('#cfdde6', .05, .9);
      const a = add(g, RB(.6, 1.7, .04, .02), f, 0, .95, 0); a.rotation.x = -.12; const b = add(g, BX(.52, 1.62, .015), mir, 0, .95, .02); b.rotation.x = -.12;
      [-.25, .25].forEach(x => add(g, BX(.04, .04, .45), f, x, .02, -.18)); const s = add(g, BX(.04, 1.0, .03), f, 0, .5, -.24); s.rotation.x = .45; s.position.set(0, .6, -.22);
      return fin(g, [f]); }};

    // ---------- Sala de Jantar ----------
    function chair(g, f, lg, x, z, ry) {
      const c = G(); add(c, RB(.42, .05, .42, .02), f, 0, .45, 0); add(c, RB(.4, .4, .04, .02), f, 0, .72, -.2);
      [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(([a, b]) => add(c, CY(.018, .014, .44, 8), lg, a, .22, b));
      c.position.set(x, 0, z); c.rotation.y = ry; g.add(c);
    }
    I.mesaredonda = {cat: 'Sala de Jantar', name: 'Mesa redonda', emoji: '🍽️', color: '#9b7a52', build: c => { const g = G(), f = mat(c, .55), m = mat('#2b2b2b', .4, .6);
      add(g, CY(.55, .55, .04, 40), f, 0, .75, 0); add(g, CY(.06, .08, .7, 16), f, 0, .38, 0); add(g, CY(.3, .34, .04, 28), f, 0, .02, 0); add(g, CY(.2, .2, .02, 28), m, 0, .76, 0);
      return fin(g, [f]); }};
    I.conjuntojantar = {cat: 'Sala de Jantar', name: 'Conjunto mesa + 6 cadeiras', emoji: '🍽️', color: '#8a6a4a', build: c => { const g = G(), f = mat(c, .55), ch = mat('#d9d2c5', .85), lg = mat(dark, .5);
      add(g, RB(1.8, .05, .9, .02), f, 0, .75, 0); [-.75, .75].forEach(x => { add(g, BX(.06, .72, .7), f, x, .36, 0); add(g, BX(.1, .05, .8), f, x, .03, 0); });
      add(g, BX(1.5, .04, .06), f, 0, .6, 0);
      [-.5, 0, .5].forEach(x => { chair(g, ch, lg, x, .68, PI); chair(g, ch, lg, x, -.68, 0); });
      return fin(g, [f]); }};
    I.banqueta = {cat: 'Sala de Jantar', name: 'Banqueta de bar', emoji: '🪑', color: '#2f2f33', build: c => { const g = G(), f = mat(c, .5, .5), s = mat('#c85a3a', .8);
      add(g, CY(.18, .18, .06, 24), s, 0, .72, 0); add(g, CY(.03, .03, .68, 10), f, 0, .36, 0); add(g, CY(.22, .24, .02, 24), f, 0, .01, 0);
      [-1, 1].forEach(t => add(g, CY(.012, .012, .3, 8), f, t * .15, .3, 0).rotation.z = t * .5); hz(add(g, CY(.012, .012, .3, 8), f, 0, .3, .1)).rotation.x = PI / 2;
      add(g, CY(.14, .14, .015, 20), f, 0, .22, 0); return fin(g, [f, s]); }};
    I.buffet = {cat: 'Sala de Jantar', name: 'Buffet', emoji: '🗄️', color: '#6b4a3a', build: c => { const g = G(), f = mat(c, .6), d = mat('#7d5a46', .6), m = mat('#c9a45c', .3, .8);
      add(g, RB(1.8, .75, .45, .02), f, 0, .5, 0); add(g, RB(1.84, .04, .48, .01), mat('#4a3426', .5), 0, .895, 0);
      [-.6, 0, .6].forEach((x, i) => { add(g, BX(.56, .62, .01), d, x, .5, .23); add(g, BX(.02, .14, .015), m, x + (i === 1 ? -.2 : (i === 0 ? .2 : -.2)), .5, .245); });
      [[-.8, -.15], [.8, -.15], [-.8, .15], [.8, .15]].forEach(([x, z]) => add(g, CY(.03, .018, .14, 10), f, x, .07, z));
      return fin(g, [f]); }};
    I.cristaleira = {cat: 'Sala de Jantar', name: 'Cristaleira', emoji: '🥂', color: '#6b4a3a', build: c => { const g = G(), f = mat(c, .6), gl = glassM(), sh = mat('#d8d2c8', .5);
      add(g, BX(1.0, .8, .45), f, 0, .4, 0); add(g, BX(1.0, .04, .45), f, 0, 1.9, 0); [-.48, .48].forEach(x => add(g, BX(.04, 1.1, .45), f, x, 1.35, 0)); add(g, BX(1.0, 1.1, .02), f, 0, 1.35, -.21);
      add(g, BX(.92, 1.05, .01), gl, 0, 1.35, .22); [1.1, 1.4, 1.7].forEach(y => add(g, BX(.92, .02, .4), sh, 0, y, 0));
      [-.25, .25].forEach(x => add(g, BX(.46, .7, .01), mat('#7d5a46', .6), x, .4, .23)); add(g, CY(.05, .04, .16, 12), mat('#9ec7d9', .2), -.2, 1.2, 0); add(g, CY(.04, .03, .12, 12), mat('#d9b27a', .2), .15, 1.5, 0);
      return fin(g, [f]); }};
    I.carrinhobar = {cat: 'Sala de Jantar', name: 'Carrinho bar', emoji: '🍸', color: '#c9a45c', build: c => { const g = G(), f = mat(c, .3, .85), w = mat('#7d5a46', .6), gl = mat('#9ec7d9', .2);
      [[-.4, -.2], [.4, -.2], [-.4, .2], [.4, .2]].forEach(([x, z]) => add(g, CY(.012, .012, .85, 8), f, x, .5, z));
      [.25, .6, .9].forEach(y => add(g, RB(.9, .03, .45, .01), w, 0, y, 0)); add(g, BX(.9, .1, .02), f, 0, .93, .22);
      [-.3, -.1, .15, .3].forEach((x, i) => add(g, CY(.04 - i * .003, .04, .22 + (i % 2) * .06, 12), mat(i % 2 ? '#3a6b4a' : '#6b3a3a', .2), x, .72, 0));
      add(g, CY(.05, .035, .1, 12), gl, 0, 1.0, 0); [-.3, .3].forEach(x => add(g, CY(.03, .03, .05, 12), mat('#222', .6), x, .03, .25).rotation.z = PI / 2);
      [[-.4, .24], [.4, .24]].forEach(([x, z]) => add(g, CY(.04, .04, .03, 12), mat('#222', .6), x, .03, z));
      return fin(g, [f]); }};

    // ---------- Cozinha ----------
    const stone = () => mat('#d8d5cf', .35);
    function cab(g, f, w, h, d, doors) {
      add(g, RB(w, h, d, .01), f, 0, h / 2, 0); const dm = mat('#f2f0ec', .5), hm = mat('#b9bec4', .35, .8);
      for (let i = 0; i < doors; i++) { const x = -w / 2 + (i + .5) * w / doors; add(g, BX(w / doors - .02, h - .08, .015), dm, x, h / 2, d / 2 + .008); hz(add(g, CY(.008, .008, .12, 8), hm, x + (w / doors) * .3 * (i % 2 ? -1 : 1), h - .12, d / 2 + .03), 0); }
    }
    I.armarioinferior = {cat: 'Cozinha', name: 'Armário inferior', emoji: '🗄️', color: '#7b8b6e', build: c => { const g = G(), f = mat(c, .6);
      add(g, BX(.8, .1, .56), mat('#222', .8), 0, .05, -.02); add(g, RB(.8, .72, .6, .01), f, 0, .46, 0); add(g, BX(.8, .004, .6), f, 0, .46, 0);
      [-.2, .2].forEach(x => { add(g, BX(.38, .66, .015), mat('#eceae4', .5), x, .46, .308); add(g, CY(.008, .008, .14, 8), metalM(), x + (x < 0 ? .15 : -.15), .7, .325); });
      add(g, RB(.84, .04, .64, .01), stone(), 0, .84, 0); return fin(g, [f]); }};
    I.armarioaereo = {cat: 'Cozinha', name: 'Armário aéreo', emoji: '🗄️', mount: 'wall', y: 1.5, color: '#f2f0ec', build: c => { const g = G(), f = mat(c, .55), hm = metalM();
      add(g, RB(.8, .7, .35, .01), f, 0, .35, .175); [-.2, .2].forEach(x => { add(g, BX(.38, .64, .015), mat('#ffffff', .5), x, .35, .357); add(g, CY(.008, .008, .12, 8), hm, x + (x < 0 ? .15 : -.15), .1, .375); });
      return fin(g, [f]); }};
    I.pia = {cat: 'Cozinha', name: 'Gabinete com pia e torneira', emoji: '🚰', color: '#6f7f8f', build: c => { const g = G(), f = mat(c, .6), mt = metalM(), st = mat('#9aa0a6', .3, .8);
      add(g, RB(1.2, .8, .6, .01), f, 0, .4, 0); add(g, RB(1.24, .04, .64, .01), stone(), 0, .82, 0); add(g, BX(.5, .01, .38), st, -.25, .845, .02);
      [-.3, .3].forEach(x => { add(g, BX(.56, .66, .015), mat('#eceae4', .5), x, .4, .308); add(g, CY(.008, .008, .12, 8), mt, x + (x < 0 ? .22 : -.22), .65, .325); });
      add(g, CY(.018, .018, .28, 10), mt, .15, .98, -.22); hz(add(g, CY(.013, .013, .2, 10), mt, .15, 1.11, -.13)).rotation.x = PI / 2; add(g, CY(.02, .02, .06, 10), mt, .15, 1.08, -.03); add(g, CY(.012, .012, .08, 8), mt, .2, .88, -.22);
      add(g, BX(.8, .03, .02), mt, 0, 1.0, -.29); return fin(g, [f]); }};
    I.fogao = {cat: 'Cozinha', name: 'Fogão', emoji: '🍳', color: '#e8e8e8', build: c => { const g = G(), f = mat(c, .35, .3), blk = mat('#1b1b1b', .4), mt = metalM();
      add(g, RB(.6, .88, .6, .01), f, 0, .44, 0); add(g, BX(.58, .02, .58), blk, 0, .89, 0); add(g, BX(.5, .38, .015), blk, 0, .4, .305); add(g, BX(.44, .3, .01), glassM(), 0, .4, .312);
      hz(add(g, CY(.012, .012, .46, 8), mt, 0, .62, .34)); [[-.14, -.14], [.14, -.14], [-.14, .14], [.14, .14]].forEach(([x, z]) => { add(g, CY(.07, .07, .015, 18), mt, x, .905, z); add(g, CY(.03, .03, .018, 14), blk, x, .91, z); });
      for (let i = 0; i < 4; i++) add(g, CY(.022, .022, .03, 12), blk, -.21 + i * .14, .8, .32).rotation.x = PI / 2; return fin(g, [f]); }};
    I.ilha = {cat: 'Cozinha', name: 'Ilha com cooktop', emoji: '🍳', color: '#4a5a6a', build: c => { const g = G(), f = mat(c, .55), blk = mat('#151515', .3), mt = metalM();
      add(g, RB(1.6, .88, .9, .01), f, 0, .44, 0); add(g, RB(1.7, .04, 1.0, .01), stone(), 0, .9, 0); add(g, BX(.6, .01, .5), blk, -.3, .925, 0);
      [[-.45, -.1], [-.15, -.1], [-.45, .12], [-.15, .12]].forEach(([x, z]) => add(g, CY(.065, .065, .006, 18), mt, x, .935, z));
      [-.5, 0, .5].forEach(x => { add(g, BX(.48, .7, .012), mat('#e9e6df', .5), x, .46, .456); add(g, CY(.008, .008, .12, 8), mt, x, .75, .47).rotation.z = PI / 2; });
      add(g, BX(1.6, .08, .1), mat('#222', .8), 0, .04, .45); return fin(g, [f]); }};
    I.coifa = {cat: 'Cozinha', name: 'Coifa', emoji: '💨', mount: 'wall', y: 1.6, color: '#b9bec4', build: c => { const g = G(), f = mat(c, .3, .8);
      add(g, BX(.6, .08, .45), f, 0, .04, .225); const t = add(g, CY(.12, .3, .3, 4), f, 0, .23, .2); t.rotation.y = PI / 4; t.scale.set(1, 1, .75);
      add(g, BX(.22, .8, .2), f, 0, .8, .11); add(g, BX(.5, .01, .35), mat('#222', .5), 0, .0, .225); [-.15, 0, .15].forEach(x => add(g, CY(.012, .012, .01, 8), mat('#222', .5), x, .0, .4));
      return fin(g, [f]); }};
    I.microondas = {cat: 'Cozinha', name: 'Micro-ondas', emoji: '📟', mount: 'floor', y: .9, color: '#c8c8c8', build: c => { const g = G(), f = mat(c, .35, .5), blk = mat('#151515', .3);
      add(g, RB(.5, .28, .38, .015), f, 0, .14, 0); add(g, BX(.34, .2, .01), blk, -.06, .14, .192); add(g, BX(.34, .2, .005), glassM(), -.06, .14, .198); add(g, BX(.1, .22, .01), mat('#2a2a2a', .5), .18, .14, .192);
      [0, 1, 2].forEach(i => add(g, CY(.012, .012, .015, 10), metalM(), .18, .06 + i * .08, .2).rotation.x = PI / 2); return fin(g, [f]); }};
    I.lavaloucas = {cat: 'Cozinha', name: 'Lava-louças', emoji: '🧼', color: '#d0d4d8', build: c => { const g = G(), f = mat(c, .35, .5), blk = mat('#1b1b1b', .4), mt = metalM();
      add(g, RB(.6, .84, .6, .01), f, 0, .42, 0); add(g, BX(.56, .1, .01), blk, 0, .78, .305); add(g, BX(.54, .66, .01), mat('#e2e5e8', .35, .5), 0, .38, .305); add(g, BX(.4, .02, .03), mt, 0, .7, .325);
      [-.15, 0, .15].forEach(x => add(g, CY(.012, .012, .01, 10), mt, x, .78, .312).rotation.x = PI / 2); add(g, BX(.3, .03, .01), mat('#4a90d9', .3), .1, .78, .312); return fin(g, [f]); }};
    I.bancada = {cat: 'Cozinha', name: 'Bancada', emoji: '🔲', color: '#d8d5cf', build: c => { const g = G(), f = mat(c, .3), b = mat('#4a4a4a', .7);
      add(g, RB(1.6, .04, .62, .01), f, 0, .88, 0); add(g, BX(1.5, .08, .54), b, 0, .82, 0); [-.7, .7].forEach(x => add(g, BX(.06, .78, .56), mat('#8a8a8a', .6), x, .39, 0)); add(g, BX(1.5, .04, .56), mat('#8a8a8a', .6), 0, .1, 0); add(g, BX(1.6, .1, .02), f, 0, .96, -.3);
      return fin(g, [f]); }};
    I.torreforno = {cat: 'Cozinha', name: 'Torre de forno', emoji: '♨️', color: '#e9e6df', build: c => { const g = G(), f = mat(c, .55), blk = mat('#151515', .3), mt = metalM();
      add(g, RB(.6, 2.2, .6, .01), f, 0, 1.1, 0); [.8, 1.4].forEach((y, i) => { add(g, BX(.54, .46, .01), blk, 0, y, .305); add(g, BX(.44, .3, .005), glassM(), 0, y - .02, .311); hz(add(g, CY(.01, .01, .44, 8), mt, 0, y + .17, .33)); });
      [0, 1, 2, 3].forEach(i => add(g, CY(.018, .018, .015, 10), mt, -.15 + i * .1, 1.7, .31).rotation.x = PI / 2); [.4, .1].forEach((y, i) => add(g, BX(.54, i ? .2 : .6, .012), mat('#f6f4ef', .5), 0, i ? 0.12 : .42, .305));
      add(g, BX(.54, .1, .02), blk, 0, 1.95, .3); return fin(g, [f]); }};

    // ---------- Banheiro ----------
    const ceram = () => mat('#f7f7f5', .15);
    I.vaso = {cat: 'Banheiro', name: 'Vaso sanitário', emoji: '🚽', color: '#f7f7f5', build: c => { const g = G(), f = mat(c, .15), mt = metalM();
      add(g, RB(.4, .3, .22, .06), f, 0, .45, -.32); add(g, CY(.18, .13, .38, 24), f, 0, .2, -.02).scale.set(1, 1, 1.35); const s = add(g, CY(.19, .19, .03, 24), mat('#ffffff', .2), 0, .4, .02); s.scale.set(1, 1, 1.35);
      add(g, CY(.14, .14, .01, 24), mat('#cfd8de', .1), 0, .395, .02).scale.set(1, 1, 1.3); add(g, RB(.38, .1, .2, .04), f, 0, .72, -.34); add(g, CY(.025, .025, .02, 12), mt, 0, .78, -.34);
      add(g, CY(.14, .14, .08, 20), f, 0, .04, -.1); return fin(g, [f]); }};
    I.piabanheiro = {cat: 'Banheiro', name: 'Gabinete com cuba', emoji: '🚰', color: '#8fa0a8', build: c => { const g = G(), f = mat(c, .55), mt = metalM(), ce = ceram();
      add(g, RB(.7, .5, .45, .01), f, 0, .55, 0); [-.17, .17].forEach(x => { add(g, BX(.32, .42, .01), mat('#eceae4', .5), x, .55, .228); add(g, CY(.008, .008, .1, 8), mt, x + (x < 0 ? .12 : -.12), .7, .24); });
      add(g, RB(.74, .04, .48, .01), mat('#d8d5cf', .3), 0, .82, 0); add(g, CY(.17, .13, .1, 24), ce, 0, .88, .02); add(g, CY(.016, .016, .2, 10), mt, 0, .94, -.17); hz(add(g, CY(.012, .012, .12, 10), mt, 0, 1.03, -.11)).rotation.x = PI / 2;
      [-.3, .3].forEach(x => add(g, CY(.02, .02, .3, 8), mat(dark, .5), x, .15, 0)); return fin(g, [f]); }};
    I.banheira = {cat: 'Banheiro', name: 'Banheira', emoji: '🛁', color: '#f7f7f5', build: c => { const g = G(), f = mat(c, .15), mt = metalM();
      add(g, RB(1.7, .55, .78, .2), f, 0, .28, 0); add(g, RB(1.5, .1, .6, .18), mat('#dfe7ec', .1), 0, .55, 0); add(g, CY(.02, .02, .3, 10), mt, -.78, .7, 0); hz(add(g, CY(.012, .012, .12, 10), mt, -.72, .84, 0)).rotation.z = PI / 2;
      [-.05, .05].forEach(z => add(g, CY(.018, .018, .03, 10), mt, -.78, .56, z * 3)); [-.7, .7].forEach(x => add(g, CY(.04, .03, .04, 10), mat('#cfcfcf', .4, .6), x, .02, 0));
      return fin(g, [f]); }};
    I.box = {cat: 'Banheiro', name: 'Box de chuveiro de vidro', emoji: '🚿', color: '#9aa0a6', build: c => { const g = G(), f = mat(c, .3, .8), gl = glassM(), ce = mat('#e9e9e6', .5);
      add(g, BX(.9, .04, .9), ce, 0, .02, 0); add(g, BX(.9, 2.0, .01), gl, 0, 1.02, .45); add(g, BX(.01, 2.0, .9), gl, .45, 1.02, 0);
      [[-.45, .45], [.45, .45], [.45, -.45]].forEach(([x, z]) => add(g, BX(.03, 2.04, .03), f, x, 1.02, z)); hz(add(g, CY(.012, .012, .9, 8), f, 0, 2.04, .45)); add(g, BX(.03, .5, .03), f, -.45, 1.0, -.45);
      add(g, CY(.012, .012, 1.0, 8), f, .4, 1.4, -.43); add(g, CY(.08, .08, .02, 16), f, .3, 2.0, -.35); add(g, BX(.2, .01, .01), f, .4, 1.95, -.4);
      return fin(g, [f]); }};
    I.espelhobanheiro = {cat: 'Banheiro', name: 'Espelho de banheiro', emoji: '🪞', mount: 'wall', y: 1.1, color: '#c9a45c', build: c => { const g = G(), f = mat(c, .3, .8), mir = mat('#cfdde6', .05, .9);
      add(g, BX(.7, .9, .02), f, 0, .45, .01); add(g, BX(.64, .84, .012), mir, 0, .45, .022); add(g, CY(.012, .012, .5, 8), f, 0, .94, .08).rotation.z = PI / 2; [-.2, 0, .2].forEach(x => add(g, CY(.03, .03, .04, 10), mat('#fffbe8', .3), x, .94, .08));
      return fin(g, [f]); }};
    I.toalheiro = {cat: 'Banheiro', name: 'Toalheiro com toalha', emoji: '🧖', mount: 'wall', y: 1.2, color: '#c9a45c', build: c => { const g = G(), f = mat(c, .3, .8), t = mat('#8fb8c9', .95);
      [-.28, .28].forEach(x => add(g, BX(.03, .03, .1), f, x, .1, .05)); hz(add(g, CY(.012, .012, .62, 8), f, 0, .1, .1)); add(g, BX(.5, .5, .02), t, 0, -.15, .12); add(g, BX(.5, .12, .05), t, 0, .12, .12);
      hz(add(g, CY(.012, .012, .62, 8), f, 0, .4, .1)); return fin(g, [f]); }};
    I.cesto = {cat: 'Banheiro', name: 'Cesto de roupa', emoji: '🧺', color: '#c8a77a', build: c => { const g = G(), f = mat(c, .9), dk = mat('#8a6a4a', .8);
      add(g, CY(.24, .2, .55, 24), f, 0, .3, 0); add(g, CY(.25, .25, .03, 24), dk, 0, .58, 0); for (let i = 0; i < 4; i++) add(g, CY(.245 - i * .012, .245 - i * .012, .015, 24), dk, 0, .12 + i * .13, 0);
      add(g, CY(.22, .22, .04, 24), mat('#e9dcc4', .95), 0, .57, 0); [-1, 1].forEach(s => add(g, BX(.04, .03, .03), dk, s * .25, .5, 0)); return fin(g, [f]); }};

    // ---------- Escritório ----------
    const deskLeg = () => mat('#2b2b2b', .4, .6);
    I.mesal = {cat: 'Escritório', name: 'Mesa em L', emoji: '🖥️', color: '#a98a64', build: c => { const g = G(), f = mat(c, .55), lg = deskLeg();
      add(g, RB(1.6, .04, .7, .01), f, 0, .74, 0); add(g, RB(.6, .04, .9, .01), f, .5, .74, .8); [[-.75, -.3], [.75, -.3], [-.75, .3]].forEach(([x, z]) => add(g, BX(.04, .72, .04), lg, x, .36, z));
      [[.75, 1.2], [.25, 1.2]].forEach(([x, z]) => add(g, BX(.04, .72, .04), lg, x, .36, z)); add(g, BX(.04, .72, .04), lg, .75, .36, .3); add(g, BX(.04, .72, .04), lg, .25, .36, .3);
      add(g, BX(1.4, .02, .02), lg, 0, .6, -.3); add(g, BX(.5, .15, .4), mat('#8a6f4f', .6), -.45, .62, 0); add(g, BX(.02, .02, .8), lg, .75, .6, .75); return fin(g, [f]); }};
    I.mesareuniao = {cat: 'Escritório', name: 'Mesa de reunião', emoji: '🪑', color: '#6b5a4a', build: c => { const g = G(), f = mat(c, .45), lg = deskLeg();
      add(g, RB(2.8, .05, 1.1, .08), f, 0, .75, 0); [-1, 1].forEach(s => { add(g, BX(.06, .7, .8), lg, s * 1.0, .37, 0); add(g, BX(.08, .04, 1.0), lg, s * 1.0, .02, 0); });
      add(g, BX(1.9, .04, .04), lg, 0, .6, 0); add(g, BX(.3, .005, .2), mat('#222', .4), 0, .78, 0); add(g, CY(.03, .03, .005, 12), mat('#aaa', .3, .8), 0, .78, 0); return fin(g, [f]); }};
    I.computador = {cat: 'Escritório', name: 'Computador', emoji: '🖥️', mount: 'floor', y: .75, color: '#202226', build: c => { const g = G(), f = mat(c, .35, .3), sc = mat('#0f1a28', .1, .2), kb = mat('#2d2f33', .6);
      add(g, BX(.6, .36, .03), f, 0, .45, -.1); add(g, BX(.56, .32, .01), sc, 0, .45, -.08); add(g, CY(.02, .02, .2, 10), f, 0, .1, -.12); add(g, CY(.12, .14, .015, 20), f, 0, .008, -.1);
      add(g, RB(.42, .02, .14, .01), kb, 0, .012, .15); add(g, RB(.06, .025, .1, .02), kb, .35, .014, .15); return fin(g, [f]); }};
    I.notebook = {cat: 'Escritório', name: 'Notebook', emoji: '💻', mount: 'floor', y: .75, color: '#b9bec4', build: c => { const g = G(), f = mat(c, .3, .7), sc = mat('#0f1a28', .1, .2);
      add(g, RB(.34, .018, .24, .008), f, 0, .01, 0); const l = add(g, RB(.34, .22, .012, .006), f, 0, .12, -.12); l.rotation.x = -.18; const s = add(g, BX(.31, .19, .004), sc, 0, .12, -.112); s.rotation.x = -.18;
      add(g, BX(.28, .003, .1), mat('#2d2f33', .6), 0, .02, .02); add(g, BX(.1, .003, .06), mat('#999', .4), 0, .02, .09); return fin(g, [f]); }};
    I.impressora = {cat: 'Escritório', name: 'Impressora', emoji: '🖨️', mount: 'floor', y: .75, color: '#d9d9d9', build: c => { const g = G(), f = mat(c, .45), blk = mat('#222', .5);
      add(g, RB(.44, .16, .34, .02), f, 0, .08, 0); add(g, BX(.38, .03, .2), blk, 0, .17, -.02); add(g, BX(.3, .005, .2), mat('#fff', .9), 0, .185, -.12).rotation.x = -.5; add(g, BX(.3, .02, .1), mat('#fff', .9), 0, .06, .17);
      add(g, BX(.12, .02, .04), mat('#4a90d9', .4), .12, .15, .171); add(g, CY(.008, .008, .01, 8), mat('#3c3', .3), .17, .12, .172); return fin(g, [f]); }};
    I.arquivo = {cat: 'Escritório', name: 'Arquivo/gaveteiro', emoji: '🗄️', color: '#8a9096', build: c => { const g = G(), f = mat(c, .45, .4), hm = metalM(), lb = mat('#f2f0e8', .8);
      add(g, RB(.45, 1.3, .55, .015), f, 0, .65, 0); [.18, .5, .82, 1.14].forEach((y, i) => { add(g, BX(.41, .28, .01), mat('#9aa0a6', .45, .4), 0, y, .28); add(g, BX(.2, .018, .02), hm, 0, y + .06, .295); add(g, BX(.12, .05, .005), lb, 0, y - .03, .286); });
      [-.18, .18].forEach(x => add(g, CY(.025, .025, .04, 10), mat('#222', .6), x, .02, .2)); return fin(g, [f]); }};
    I.prateleira = {cat: 'Escritório', name: 'Prateleira de parede com livros', emoji: '📚', mount: 'wall', y: 1.4, color: '#8a6a4a', build: c => { const g = G(), f = mat(c, .6), r = rng(11), cols = ['#a84a4a', '#4a6aa8', '#d0b04a', '#4a8a6a', '#8a5aa0', '#d0d0d0'];
      add(g, BX(1.2, .04, .22), f, 0, .02, .11); add(g, BX(1.2, .02, .01), f, 0, .1, .005); let x = -.55;
      for (let i = 0; i < 9; i++) { const w = .035 + r() * .03, h = .18 + r() * .1; add(g, BX(w, h, .15), mat(cols[i % 6], .8), x + w / 2, .04 + h / 2, .11); x += w + .005; }
      const b = add(g, BX(.04, .2, .15), mat('#6a6a6a', .8), x + .1, .15, .11); b.rotation.z = -.25; add(g, BX(.1, .02, .12), mat('#c9a45c', .4, .7), .4, .05, .11); return fin(g, [f]); }};

    // ---------- Portas e Janelas ----------
    I.porta = {cat: 'Portas e Janelas', name: 'Porta', emoji: '🚪', mount: 'wall', y: 0, color: '#a98a64', build: c => { const g = G(), lf = mat(c, .6), fr = mat('#efe9df', .6), hm = mat('#c9a45c', .3, .8);
      add(g, BX(.06, 2.1, .06), fr, -.48, 1.05, .03); add(g, BX(.06, 2.1, .06), fr, .48, 1.05, .03); add(g, BX(1.02, .06, .06), fr, 0, 2.13, .03);
      add(g, BX(.9, 2.05, .03), lf, 0, 1.025, .03); [1.5, .55].forEach(y => add(g, BX(.62, .7, .008), mat(c, .7), 0, y, .048));
      add(g, CY(.022, .022, .05, 12), hm, .36, 1.0, .06).rotation.x = PI / 2; add(g, BX(.12, .022, .022), hm, .3, 1.0, .08); add(g, CY(.03, .03, .01, 12), hm, .36, 1.0, .048).rotation.x = PI / 2;
      return fin(g, [lf]); }};
    I.portadupla = {cat: 'Portas e Janelas', name: 'Porta dupla', emoji: '🚪', mount: 'wall', y: 0, color: '#c8b496', build: c => { const g = G(), lf = mat(c, .6), fr = mat('#efe9df', .6), hm = mat('#c9a45c', .3, .8);
      add(g, BX(.06, 2.1, .06), fr, -.9, 1.05, .03); add(g, BX(.06, 2.1, .06), fr, .9, 1.05, .03); add(g, BX(1.86, .06, .06), fr, 0, 2.13, .03);
      [-.44, .44].forEach(x => { add(g, BX(.84, 2.05, .03), lf, x, 1.025, .03); [1.5, .55].forEach(y => add(g, BX(.56, .7, .008), mat(c, .7), x, y, .048)); add(g, BX(.04, .022, .022), hm, x + (x < 0 ? .3 : -.3), 1.0, .075); add(g, CY(.02, .02, .05, 12), hm, x + (x < 0 ? .33 : -.33), 1.0, .055).rotation.x = PI / 2; });
      add(g, BX(.008, 2.05, .04), mat('#555', .6), 0, 1.025, .035); return fin(g, [lf]); }};
    I.portacorrer = {cat: 'Portas e Janelas', name: 'Porta de correr de vidro', emoji: '🚪', mount: 'wall', y: 0, color: '#3a3a3e', build: c => { const g = G(), f = mat(c, .4, .6), sk = skyM();
      add(g, BX(2.0, .06, .06), f, 0, 2.1, .03); add(g, BX(2.0, .05, .06), f, 0, .025, .03); [-1, 1].forEach(s => add(g, BX(.05, 2.1, .06), f, s * .975, 1.05, .03));
      [[-.5, .042], [.5, .06]].forEach(([x, z]) => { add(g, BX(.96, 2.0, .01), sk, x, 1.05, z); add(g, BX(.04, 2.0, .03), f, x - .46, 1.05, z); add(g, BX(.04, 2.0, .03), f, x + .46, 1.05, z); add(g, BX(.96, .04, .03), f, x, 2.03, z); add(g, BX(.96, .04, .03), f, x, .07, z); });
      add(g, BX(.02, .2, .02), mat('#ccc', .3, .8), .03, 1.0, .09); return fin(g, [f]); }};
    function windowFrame(g, f, w, h, sk, bars) {
      add(g, BX(w, .05, .06), f, 0, h - .025, .03); add(g, BX(w, .05, .06), f, 0, .025, .03); [-1, 1].forEach(s => add(g, BX(.05, h, .06), f, s * (w / 2 - .025), h / 2, .03));
      add(g, BX(w - .08, h - .08, .008), sk, 0, h / 2, .03); add(g, BX(w + .08, .03, .09), f, 0, -.01, .045);
      for (let i = 1; i <= bars; i++) add(g, BX(.035, h - .08, .03), f, -w / 2 + i * w / (bars + 1), h / 2, .04);
    }
    I.janela = {cat: 'Portas e Janelas', name: 'Janela', emoji: '🪟', mount: 'wall', y: 1.0, color: '#f2f0ec', build: c => { const g = G(), f = mat(c, .5), sk = skyM();
      windowFrame(g, f, 1.2, 1.2, sk, 1); add(g, BX(1.12, .03, .03), f, 0, .6, .04); add(g, CY(.012, .012, .06, 8), mat('#888', .3, .8), .08, .6, .075).rotation.x = PI / 2; return fin(g, [f]); }};
    I.janelagrande = {cat: 'Portas e Janelas', name: 'Janela panorâmica', emoji: '🪟', mount: 'wall', y: .4, color: '#3a3a3e', build: c => { const g = G(), f = mat(c, .4, .6), sk = skyM();
      windowFrame(g, f, 2.4, 1.8, sk, 2); add(g, BX(2.3, .03, .03), f, 0, 1.4, .04); [-.4, .4].forEach(x => add(g, CY(.012, .012, .06, 8), mat('#888', .3, .8), x + .06, .9, .075).rotation.x = PI / 2); return fin(g, [f]); }};
    I.janelabasculante = {cat: 'Portas e Janelas', name: 'Janela basculante', emoji: '🪟', mount: 'wall', y: 1.6, color: '#e9e9e6', build: c => { const g = G(), f = mat(c, .45, .2), sk = skyM();
      add(g, BX(.6, .04, .06), f, 0, .39, .03); add(g, BX(.6, .04, .06), f, 0, .01, .03); [-1, 1].forEach(s => add(g, BX(.04, .4, .06), f, s * .28, .2, .03));
      for (let i = 0; i < 3; i++) { const p = add(g, BX(.5, .1, .006), sk, 0, .08 + i * .12, .04 + i * .005); p.rotation.x = -.35; add(g, BX(.5, .01, .01), f, 0, .13 + i * .12, .045).rotation.x = -.35; }
      add(g, BX(.7, .02, .08), f, 0, -.02, .045); return fin(g, [f]); }};

    return I;
  });
})();
