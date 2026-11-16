/* Catalogo extra de itens 3D (primitivas Three.js) para o Designer. */
(function () {
  (window.DESIGNER_EXTRA = window.DESIGNER_EXTRA || []).push(function (K) {
    const {THREE, mat, RB, BX, CY, add, fin, rng} = K;
    const I = {};
    const SP = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);
    const CN = (r, h, s = 16) => new THREE.ConeGeometry(r, h, s);
    const TR = (R, r) => new THREE.TorusGeometry(R, r, 10, 28);
    const glowMat = c => { const m = new THREE.MeshStandardMaterial({color: c, emissive: c, emissiveIntensity: .3, roughness: .9, side: THREE.DoubleSide}); m.userData.glow = true; return m; };
    const glassMat = () => new THREE.MeshStandardMaterial({color: '#bfe3f0', transparent: true, opacity: .3, roughness: .1});
    const rot = (m, x = 0, y = 0, z = 0) => { m.rotation.x = x; m.rotation.y = y; m.rotation.z = z; return m; };
    // folha achatada: base em (x,y,z), comprimento len, direcao ang (yaw), tilt>0 pende
    const leaf = (g, m, x, y, z, len, ang, tilt, w) => {
      const s = add(g, SP(1, 10, 8), m, x + Math.sin(ang) * len * .5 * Math.cos(tilt), y - Math.sin(tilt) * len * .5, z + Math.cos(ang) * len * .5 * Math.cos(tilt));
      s.scale.set(w, .02, len * .5); s.rotation.order = 'YXZ'; s.rotation.y = ang; s.rotation.x = tilt; return s;
    };
    const pot = (g, c, r, h) => { add(g, CY(r, r * .75, h, 24), c, 0, h / 2, 0); };
    const soil = (g, r, h) => add(g, CY(r * .92, r * .92, .02, 20), mat('#3b2a1e', 1), 0, h, 0);

    // ---------------- INFANTIL ----------------
    I.berco = {cat: 'Infantil', name: 'Berço', emoji: '🍼', color: '#f2efe9', build: c => {
      const g = new THREE.Group(), f = mat(c, .6), mt = mat('#dfe9f2', .9);
      add(g, RB(.64, .04, 1.24, .01), f, 0, .3, 0);
      add(g, RB(.58, .12, 1.18, .05), mt, 0, .38, 0);
      [[-.31, -.61], [.31, -.61], [-.31, .61], [.31, .61]].forEach(p => add(g, CY(.025, .025, .98, 12), f, p[0], .49, p[1]));
      [-.31, .31].forEach(x => { add(g, BX(.04, .04, 1.24), f, x, .96, 0); add(g, BX(.04, .04, 1.24), f, x, .45, 0); for (let i = 0; i < 7; i++) add(g, CY(.01, .01, .5, 8), f, x, .7, -.5 + i * .167); });
      [-.61, .61].forEach(z => { add(g, BX(.64, .05, .04), f, 0, .96, z); add(g, BX(.64, .04, .04), f, 0, .45, z); });
      add(g, RB(.64, .3, .04, .01), f, 0, .75, -.61);
      add(g, SP(.07), mat('#f4c6d0', .9), 0, .46, .1);
      return fin(g, [f]); }};

    I.camainfantil = {cat: 'Infantil', name: 'Cama infantil', emoji: '🛏️', color: '#e8b25c', build: c => {
      const g = new THREE.Group(), f = mat(c, .6), mt = mat('#f4f1ea', .9), cv = mat('#8fc1e3', .9);
      add(g, RB(.9, .14, 1.7, .02), f, 0, .2, 0);
      [[-.42, -.8], [.42, -.8], [-.42, .8], [.42, .8]].forEach(p => add(g, BX(.06, .14, .06), f, p[0], .07, p[1]));
      add(g, RB(.84, .15, 1.62, .05), mt, 0, .35, 0);
      add(g, RB(.86, .06, 1.1, .03), cv, 0, .44, .25);
      add(g, RB(.9, .5, .05, .02), f, 0, .5, -.85);
      add(g, RB(.9, .34, .05, .02), f, 0, .42, .85);
      add(g, RB(.04, .2, 1.0, .01), f, -.44, .5, .3);
      add(g, RB(.5, .1, .3, .05), mat('#ffffff', .9), 0, .46, -.6);
      return fin(g, [f]); }};

    I.mesainfantil = {cat: 'Infantil', name: 'Mesinha com 2 cadeirinhas', emoji: '🪑', color: '#f0c05a', build: c => {
      const g = new THREE.Group(), f = mat(c, .6), w = mat('#d9b98a', .7);
      add(g, RB(.7, .04, .5, .02), w, 0, .5, 0);
      [[-.3, -.2], [.3, -.2], [-.3, .2], [.3, .2]].forEach(p => add(g, CY(.025, .025, .48, 10), f, p[0], .24, p[1]));
      [-.5, .5].forEach(x => {
        const z = x < 0 ? -1 : 1;
        add(g, RB(.28, .03, .28, .01), f, x * .0 + (x < 0 ? -.55 : .55) * 0, .28, 0);
      });
      // cadeirinhas (esquerda e direita da mesa)
      g.children.pop(); g.children.pop();
      [-1, 1].forEach(s => {
        const x = s * .55;
        add(g, RB(.28, .03, .28, .01), f, x, .28, 0);
        [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]].forEach(p => add(g, CY(.015, .015, .27, 8), f, x + p[0], .135, p[1]));
        add(g, RB(.03, .26, .28, .01), f, x + s * .13, .43, 0);
      });
      add(g, CY(.04, .04, .09, 12), mat('#e0645a', .6), 0, .565, 0);
      return fin(g, [f]); }};

    I.caixabrinquedos = {cat: 'Infantil', name: 'Caixa de brinquedos', emoji: '🧸', color: '#5aa6d6', build: c => {
      const g = new THREE.Group(), f = mat(c, .6), w = mat('#e9d9b8', .7);
      add(g, RB(.8, .4, .45, .02), f, 0, .22, 0);
      add(g, RB(.82, .04, .47, .01), w, 0, .44, 0);
      [[-.35, .2], [.35, .2], [-.35, -.2], [.35, -.2]].forEach(p => add(g, CY(.03, .03, .04, 10), w, p[0], .02, p[1]));
      add(g, BX(.12, .12, .01), mat('#f2c94c'), -.2, .24, .226);
      add(g, SP(.05), mat('#e0645a'), .2, .24, .24);
      add(g, BX(.09, .09, .09), mat('#7bc67b'), .0, .5, 0);
      add(g, SP(.06), mat('#e0645a', .5), .15, .52, .05);
      return fin(g, [f]); }};

    I.cavalinho = {cat: 'Infantil', name: 'Cavalinho de balanço', emoji: '🐴', color: '#b07a4a', build: c => {
      const g = new THREE.Group(), f = mat(c, .7), dk = mat('#5a3d28', .8), wh = mat('#f5f0e6', .8);
      [-.12, .12].forEach(x => { const m = add(g, TR(.55, .02), dk, x, .45, 0); m.rotation.y = Math.PI / 2; m.scale.set(1, 1, 1); });
      g.children.forEach(m => { m.rotation.z = Math.PI / 2; });
      // arcos: usa meio torus aproximado por 2 barras de apoio
      add(g, BX(.04, .04, .9), dk, -.12, .07, 0); add(g, BX(.04, .04, .9), dk, .12, .07, 0);
      add(g, RB(.2, .3, .6, .08), f, 0, .5, 0);
      add(g, CY(.07, .09, .4, 14), f, 0, .75, .3).rotation.x = -.5;
      add(g, RB(.13, .15, .24, .05), f, 0, .93, .42);
      add(g, CN(.025, .08, 8), dk, -.04, 1.03, .35); add(g, CN(.025, .08, 8), dk, .04, 1.03, .35);
      add(g, BX(.03, .22, .06), dk, 0, .88, .26);
      add(g, RB(.18, .04, .3, .02), mat('#c0392b', .7), 0, .67, -.02);
      add(g, BX(.03, .15, .06), wh, 0, .55, -.33);
      [-.12, .12].forEach(x => add(g, BX(.03, .25, .03), dk, x, .22, .15));
      return fin(g, [f]); }};

    I.cabana = {cat: 'Infantil', name: 'Cabana infantil', emoji: '⛺', color: '#f2e2c4', build: c => {
      const g = new THREE.Group(), f = mat(c, .95), w = mat('#c89a64', .7), fl = mat('#e57f84', .9);
      add(g, BX(1.1, .03, 1.1), fl, 0, .015, 0);
      [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]].forEach(p => {
        const m = add(g, CY(.015, .015, 1.3, 8), w, p[0] * .55, .65, p[1] * .55);
        m.rotation.z = -p[0] * .42; m.rotation.x = p[1] * .42;
      });
      const m = add(g, CN(.78, 1.3, 4), f, 0, .68, 0); m.rotation.y = Math.PI / 4;
      add(g, CN(.05, .1, 8), mat('#e57f84'), 0, 1.38, 0);
      add(g, BX(.3, .4, .02), mat('#2b2420', .9), 0, .22, .43).rotation.x = .0;
      add(g, SP(.08), mat('#fff', .9), -.3, .3, .43);
      add(g, SP(.1), mat('#f6c85f', .9), .35, .08, .4);
      return fin(g, [f]); }};

    // ---------------- LAVANDERIA ----------------
    const washer = (c, front) => {
      const g = new THREE.Group(), f = mat(c, .35, .1), dk = mat('#2b2b2e', .4, .5), gl = glassMat();
      add(g, RB(.6, .85, .6, .03), f, 0, .425, 0);
      add(g, BX(.6, .1, .02), mat('#d6d8da', .4), 0, .8, .3);
      add(g, CY(.03, .03, .03, 16), dk, .2, .8, .32).rotation.x = Math.PI / 2;
      add(g, BX(.1, .03, .01), mat('#4aa3df'), -.12, .8, .31);
      add(g, TR(.19, .025), dk, 0, .4, .31);
      add(g, CY(.18, .18, .02, 28), gl, 0, .4, .31).rotation.x = Math.PI / 2;
      if (front) add(g, CY(.13, .13, .03, 24), mat('#555a60', .5), 0, .4, .27).rotation.x = Math.PI / 2;
      else add(g, BX(.2, .04, .01), dk, 0, .5, .31);
      return fin(g, [f]);
    };
    I.lavadora = {cat: 'Lavanderia', name: 'Máquina de lavar', emoji: '🧺', color: '#f4f5f6', build: c => washer(c, true)};
    I.secadora = {cat: 'Lavanderia', name: 'Secadora', emoji: '🌀', color: '#e9ecef', build: c => washer(c, false)};

    I.tanque = {cat: 'Lavanderia', name: 'Tanque', emoji: '🚰', color: '#e8e8e6', build: c => {
      const g = new THREE.Group(), f = mat(c, .4), m = mat('#b9bec2', .25, .8);
      add(g, RB(.5, .8, .5, .02), f, 0, .4, 0);
      add(g, RB(.6, .1, .55, .03), f, 0, .85, 0);
      add(g, RB(.5, .05, .42, .02), mat('#cfd3d6', .3), 0, .91, .0);
      add(g, RB(.18, .04, .32, .02), mat('#d9dcde', .35), .0, .92, .0);
      add(g, CY(.02, .02, .2, 10), m, .0, 1.0, -.22);
      add(g, CY(.015, .015, .12, 10), m, 0, 1.1, -.17).rotation.x = Math.PI / 2;
      add(g, CY(.02, .02, .06, 10), m, -.1, 1.0, -.22); add(g, CY(.02, .02, .06, 10), m, .1, 1.0, -.22);
      add(g, RB(.58, .5, .5, .03), f, .0, .25, .0);
      add(g, BX(.22, .035, .26), mat('#d9dcde', .5), -.2, .92, .12);
      return fin(g, [f]); }};

    I.varal = {cat: 'Lavanderia', name: 'Varal de chão', emoji: '👕', color: '#d9dde0', build: c => {
      const g = new THREE.Group(), f = mat(c, .35, .7), cl = [mat('#e57f84'), mat('#7fb7e5'), mat('#f2d06b')];
      [-1, 1].forEach(s => {
        add(g, CY(.012, .012, .8, 8), f, s * .3, .2, .0).rotation.z = s * .5;
        add(g, CY(.012, .012, .8, 8), f, s * .3, .2, -.0);
      });
      g.children.length = 0;
      [-.35, .35].forEach(z => {
        add(g, CY(.012, .012, 1.0, 8), f, 0, .5, z * .5);
        add(g, CY(.012, .012, .9, 8), f, -.4, .45, z).rotation.z = .1;
        add(g, CY(.012, .012, .9, 8), f, .4, .45, z).rotation.z = -.1;
        add(g, BX(.9, .02, .02), f, 0, .9, z);
        add(g, BX(.9, .02, .02), f, 0, .1, z);
      });
      for (let i = 0; i < 6; i++) add(g, BX(.7 / 6, .004, .7), f, -.4 + i * .16, .9, 0);
      for (let i = 0; i < 3; i++) add(g, BX(.18, .45, .015), cl[i], -.25 + i * .25, .65, 0);
      add(g, BX(.9, .02, .02), f, 0, .5, 0);
      return fin(g, [f]); }};

    I.tabuapassar = {cat: 'Lavanderia', name: 'Tábua de passar', emoji: '👔', color: '#8fb4d9', build: c => {
      const g = new THREE.Group(), f = mat(c, .9), mt = mat('#2b2b2e', .4, .6);
      add(g, RB(.38, .03, 1.2, .1), f, 0, .88, 0);
      add(g, RB(.34, .015, 1.15, .1), mat('#f2f2f2', .9), 0, .9, 0);
      [-1, 1].forEach(s => {
        add(g, CY(.012, .012, 1.0, 8), mt, s * .12, .45, .1).rotation.x = .3;
        add(g, CY(.012, .012, 1.0, 8), mt, s * .12, .45, -.1).rotation.x = -.3;
      });
      add(g, BX(.3, .02, .02), mt, 0, .1, .2); add(g, BX(.3, .02, .02), mt, 0, .1, -.2);
      add(g, RB(.1, .08, .18, .03), mat('#c0392b', .4), .0, .96, -.4);
      add(g, BX(.1, .02, .22), mt, 0, .93, -.4);
      return fin(g, [f]); }};

    // ---------------- ELETRONICOS ----------------
    I.tv = {cat: 'Eletrônicos', name: 'TV com pé', emoji: '📺', color: '#1b1b1f', build: c => {
      const g = new THREE.Group(), f = mat(c, .3, .3), scr = new THREE.MeshStandardMaterial({color: '#0b0d12', roughness: .15, metalness: .4, emissive: '#10243a', emissiveIntensity: .25}), dk = mat('#2b2b2e', .4, .6);
      add(g, RB(1.25, .72, .04, .01), f, 0, .85, 0);
      add(g, BX(1.2, .67, .005), scr, 0, .85, .023);
      add(g, BX(.3, .02, .2), dk, 0, .01, 0);
      add(g, BX(.06, .45, .03), dk, 0, .24, -.02);
      add(g, BX(.04, .04, .02), mat('#52c76a'), .55, .5, .02);
      return fin(g, [f]); }};

    I.arcondicionado = {cat: 'Eletrônicos', name: 'Ar-condicionado split', emoji: '❄️', color: '#f3f4f5', mount: 'wall', y: 2.2, build: c => {
      const g = new THREE.Group(), f = mat(c, .35), dk = mat('#2b2b2e', .5);
      add(g, RB(.9, .28, .2, .06), f, 0, .14, .1);
      add(g, BX(.8, .02, .12), dk, 0, .04, .17);
      add(g, BX(.7, .015, .06), mat('#cfd3d6', .5), 0, .03, .19);
      add(g, BX(.05, .015, .01), mat('#4aa3df'), .3, .17, .205);
      add(g, BX(.02, .02, .01), mat('#52c76a'), .36, .17, .205);
      for (let i = 0; i < 5; i++) add(g, BX(.7, .003, .1), mat('#e1e4e6'), 0, .06 + i * .0, .13).position.y = .06;
      g.children.length = 5;
      return fin(g, [f]); }};

    I.ventilador = {cat: 'Eletrônicos', name: 'Ventilador de coluna', emoji: '🌬️', color: '#2f3238', build: c => {
      const g = new THREE.Group(), f = mat(c, .45, .3), lt = mat('#c6cacf', .4, .4);
      add(g, CY(.17, .19, .03, 28), f, 0, .015, 0);
      add(g, CY(.02, .02, 1.0, 10), lt, 0, .53, 0);
      add(g, CY(.06, .06, .14, 16), f, 0, 1.05, -.02).rotation.x = Math.PI / 2;
      add(g, TR(.19, .01), lt, 0, 1.17, .02);
      add(g, TR(.12, .005), lt, 0, 1.17, .025);
      add(g, CY(.19, .19, .004, 28), mat('#dfe3e6', .3, .1), 0, 1.17, .015).rotation.x = Math.PI / 2;
      const hub = add(g, CY(.03, .03, .03, 10), f, 0, 1.17, .04); hub.rotation.x = Math.PI / 2;
      for (let i = 0; i < 3; i++) { const a = i * 2.094; const b = add(g, SP(1), mat('#8aa4bd', .5), Math.cos(a) * .08, 1.17 + Math.sin(a) * .08, .035); b.scale.set(.05, .1, .005); b.rotation.z = a - 1.57; }
      add(g, CY(.17, .17, .02, 24), mat('#dfe3e6', .3), 0, 1.17, .1).rotation.x = Math.PI / 2;
      g.children[g.children.length - 1].scale.set(1, 1, .2);
      return fin(g, [f]); }};

    I.ventiladorteto = {cat: 'Eletrônicos', name: 'Ventilador de teto', emoji: '🪭', color: '#d9d2c4', mount: 'ceiling', build: c => {
      const g = new THREE.Group(), f = mat(c, .7), dk = mat('#3a3a3d', .4, .6), gl = glowMat('#fff3d6');
      add(g, CY(.06, .06, .03, 16), dk, 0, -.015, 0);
      add(g, CY(.012, .012, .25, 8), dk, 0, -.15, 0);
      add(g, CY(.09, .1, .1, 20), dk, 0, -.3, 0);
      for (let i = 0; i < 5; i++) { const a = i * 1.2566; const b = add(g, RB(.52, .008, .12, .04), f, Math.cos(a) * .35, -.32, Math.sin(a) * .35); b.rotation.y = -a; }
      add(g, CY(.1, .09, .09, 20), gl, 0, -.4, 0);
      g.userData.lamp = {x: 0, y: -.4, z: 0};
      return fin(g, [f, gl]); }};

    I.caixasom = {cat: 'Eletrônicos', name: 'Caixa de som torre', emoji: '🔊', color: '#25262a', build: c => {
      const g = new THREE.Group(), f = mat(c, .55), gr = mat('#101114', .9), mt = mat('#9a9ea3', .3, .8);
      add(g, RB(.28, 1.0, .28, .02), f, 0, .55, 0);
      add(g, BX(.34, .03, .34), mt, 0, .035, 0);
      [[.8, .09, .25], [.55, .12, .25], [.3, .08, .25]].forEach(v => {
        add(g, CY(v[1] + .015, v[1] + .015, .02, 24), mt, 0, v[0], .14).rotation.x = Math.PI / 2;
        add(g, CY(v[1], v[1], .02, 24), gr, 0, v[0], .15).rotation.x = Math.PI / 2;
        add(g, SP(v[1] * .35, 10, 8), mt, 0, v[0], .16);
      });
      add(g, BX(.04, .03, .005), mat('#4aa3df'), .1, .93, .141);
      return fin(g, [f]); }};

    I.aquecedor = {cat: 'Eletrônicos', name: 'Aquecedor', emoji: '🔥', color: '#d8dadc', build: c => {
      const g = new THREE.Group(), f = mat(c, .45, .2), dk = mat('#2b2b2e', .5);
      add(g, RB(.5, .62, .12, .02), f, 0, .45, 0);
      for (let i = 0; i < 8; i++) add(g, BX(.44, .02, .02), dk, 0, .22 + i * .065, .065);
      add(g, BX(.04, .46, .02), mat('#e4572e', .6, 0), .0, .45, .06);
      [-1, 1].forEach(s => { add(g, CY(.03, .03, .03, 12), dk, s * .2, .035, .02); add(g, BX(.03, .08, .06), dk, s * .2, .08, 0); });
      add(g, CY(.025, .025, .03, 12), dk, .18, .74, .05).rotation.x = Math.PI / 2;
      add(g, BX(.05, .01, .01), mat('#e4572e'), -.15, .74, .066);
      return fin(g, [f]); }};

    // ---------------- ILUMINACAO ----------------
    I.abajur = {cat: 'Iluminação', name: 'Abajur', emoji: '💡', color: '#f3e6c8', y: .55, build: c => {
      const g = new THREE.Group(), dk = mat('#3a3a3d', .4, .6), sh = glowMat(c);
      add(g, CY(.09, .1, .02, 24), dk, 0, .01, 0);
      add(g, SP(.07, 16, 12), mat('#b99a6a', .5), 0, .11, 0);
      add(g, CY(.012, .012, .18, 10), dk, 0, .24, 0);
      add(g, new THREE.CylinderGeometry(.09, .14, .2, 32, 1, true), sh, 0, .4, 0);
      g.userData.lamp = {x: 0, y: .38, z: 0};
      return fin(g, [sh]); }};

    I.pendente = {cat: 'Iluminação', name: 'Pendente', emoji: '🪔', color: '#f0c06a', mount: 'ceiling', build: c => {
      const g = new THREE.Group(), dk = mat('#222', .5), sh = glowMat(c), dm = mat('#f5e7b3', .4);
      add(g, CY(.05, .05, .02, 16), dk, 0, -.01, 0);
      add(g, CY(.004, .004, .9, 6), dk, 0, -.47, 0);
      add(g, CY(.03, .03, .05, 12), dk, 0, -.95, 0);
      add(g, new THREE.CylinderGeometry(.04, .22, .26, 32, 1, true), sh, 0, -1.1, 0);
      add(g, SP(.05), dm, 0, -1.08, 0);
      g.userData.lamp = {x: 0, y: -1.08, z: 0};
      return fin(g, [sh]); }};

    I.lustre = {cat: 'Iluminação', name: 'Lustre', emoji: '🕯️', color: '#fff0c8', mount: 'ceiling', build: c => {
      const g = new THREE.Group(), mt = mat('#b8964e', .3, .8), gl = glowMat(c);
      add(g, CY(.06, .06, .03, 16), mt, 0, -.015, 0);
      add(g, CY(.012, .012, .5, 8), mt, 0, -.28, 0);
      add(g, SP(.06), mt, 0, -.55, 0);
      add(g, CY(.04, .04, .3, 10), mt, 0, -.7, 0);
      add(g, TR(.3, .012), mt, 0, -.8, 0).rotation.x = Math.PI / 2;
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047, x = Math.cos(a) * .3, z = Math.sin(a) * .3;
        add(g, CY(.012, .012, .12, 8), mt, x, -.75, z);
        add(g, CY(.02, .02, .03, 10), mt, x, -.68, z);
        add(g, CN(.02, .08, 10), gl, x, -.64, z);
        add(g, SP(.025, 8, 6), mt, x, -.84, z);
      }
      g.userData.lamp = {x: 0, y: -.72, z: 0};
      return fin(g, [gl]); }};

    I.plafon = {cat: 'Iluminação', name: 'Plafon', emoji: '⚪', color: '#fff7e6', mount: 'ceiling', build: c => {
      const g = new THREE.Group(), mt = mat('#e8e8e8', .5), gl = glowMat(c);
      add(g, CY(.3, .3, .02, 36), mt, 0, -.01, 0);
      add(g, CY(.28, .28, .05, 36), gl, 0, -.045, 0);
      g.userData.lamp = {x: 0, y: -.06, z: 0};
      return fin(g, [gl]); }};

    I.arandela = {cat: 'Iluminação', name: 'Arandela', emoji: '🔆', color: '#ffe9b8', mount: 'wall', y: 1.7, build: c => {
      const g = new THREE.Group(), dk = mat('#2b2b2e', .4, .6), gl = glowMat(c);
      add(g, CY(.06, .06, .015, 20), dk, 0, .1, .008).rotation.x = Math.PI / 2;
      add(g, CY(.012, .012, .1, 8), dk, 0, .1, .06).rotation.x = Math.PI / 2;
      add(g, new THREE.CylinderGeometry(.07, .05, .16, 24, 1, true), gl, 0, .12, .13);
      add(g, CY(.05, .05, .01, 16), dk, 0, .04, .13);
      g.userData.lamp = {x: 0, y: .12, z: .13};
      return fin(g, [gl]); }};

    I.trilho = {cat: 'Iluminação', name: 'Trilho de spots', emoji: '🔦', color: '#f2f2f2', mount: 'ceiling', build: c => {
      const g = new THREE.Group(), dk = mat('#222226', .4, .5), sp = mat(c, .4), gl = glowMat('#fff4d2');
      add(g, BX(1.4, .02, .03), dk, 0, -.01, 0);
      for (let i = 0; i < 4; i++) {
        const x = -.5 + i * .33;
        add(g, CY(.01, .01, .08, 8), dk, x, -.06, 0);
        const s = add(g, CY(.045, .05, .12, 20), sp, x, -.15, .02); s.rotation.x = .3;
        add(g, CY(.04, .04, .01, 16), gl, x, -.21, .06).rotation.x = .3;
      }
      g.userData.lamp = {x: 0, y: -.2, z: .05};
      return fin(g, [sp, gl]); }};

    I.luminariaarco = {cat: 'Iluminação', name: 'Luminária de arco', emoji: '🌙', color: '#f2e6d0', build: c => {
      const g = new THREE.Group(), mb = mat('#d8d6d0', .3, .2), mt = mat('#2b2b2e', .4, .7), sh = glowMat(c);
      add(g, RB(.34, .08, .34, .02), mb, 0, .04, 0);
      add(g, CY(.012, .012, 1.7, 10), mt, -.05, .9, 0);
      const arc = add(g, new THREE.TorusGeometry(.85, .012, 8, 36, Math.PI / 2), mt, .8, 1.75, 0);
      arc.rotation.z = Math.PI / 2;
      add(g, CY(.012, .012, .1, 8), mt, 1.65, 1.78, 0);
      add(g, new THREE.CylinderGeometry(.1, .2, .18, 32, 1, true), sh, 1.65, 1.68, 0);
      add(g, SP(.04), mat('#fff6d6'), 1.65, 1.7, 0);
      g.userData.lamp = {x: 1.65, y: 1.68, z: 0};
      return fin(g, [sh]); }};

    // ---------------- PLANTAS ----------------
    I.palmeira = {cat: 'Plantas', name: 'Palmeira', emoji: '🌴', color: '#c9764f', build: c => {
      const g = new THREE.Group(), p = mat(c, .8), gr = mat('#2f7d3e', .8), tr = mat('#7a5a3a', .95), r = rng(11);
      pot(g, p, .22, .4); soil(g, .22, .4);
      add(g, CY(.04, .06, 1.2, 10), tr, 0, 1.0, 0).rotation.z = .04;
      for (let i = 0; i < 9; i++) leaf(g, gr, 0, 1.6, 0, .75 + r() * .3, i * 0.698 + r() * .3, .5 + r() * .6, .09);
      for (let i = 0; i < 4; i++) leaf(g, gr, 0, 1.62, 0, .5, i * 1.57 + .5, -.9, .07);
      return fin(g, [p]); }};

    I.cacto = {cat: 'Plantas', name: 'Cacto', emoji: '🌵', color: '#c98f5a', build: c => {
      const g = new THREE.Group(), p = mat(c, .85), gr = mat('#3f8d52', .8), fl = mat('#e65a8a');
      pot(g, p, .14, .22); soil(g, .14, .22);
      add(g, CY(.08, .09, .7, 16), gr, 0, .55, 0);
      add(g, SP(.08, 16, 10), gr, 0, .9, 0);
      add(g, CY(.04, .04, .18, 12), gr, .13, .62, 0).rotation.z = Math.PI / 2;
      add(g, CY(.04, .04, .22, 12), gr, .21, .72, 0);
      add(g, SP(.04, 10, 8), gr, .21, .83, 0);
      add(g, CY(.035, .035, .16, 12), gr, -.12, .55, 0).rotation.z = Math.PI / 2;
      add(g, CY(.035, .035, .18, 12), gr, -.19, .63, 0);
      add(g, SP(.035, 10, 8), gr, -.19, .72, 0);
      add(g, SP(.03, 8, 6), fl, 0, .98, 0);
      return fin(g, [p]); }};

    I.ficus = {cat: 'Plantas', name: 'Ficus/árvore', emoji: '🌳', color: '#d8c9b0', build: c => {
      const g = new THREE.Group(), p = mat(c, .85), tr = mat('#6d4c33', .95), r = rng(5);
      const gs = [mat('#2e7a3c', .8), mat('#3a8c47', .8), mat('#27693a', .8)];
      pot(g, p, .24, .4); soil(g, .24, .4);
      add(g, CY(.035, .05, 1.2, 10), tr, 0, 1.0, 0);
      add(g, CY(.02, .03, .5, 8), tr, .12, 1.5, 0).rotation.z = -.5;
      add(g, CY(.02, .03, .5, 8), tr, -.12, 1.5, 0).rotation.z = .5;
      for (let i = 0; i < 16; i++) {
        const a = r() * 6.28, h = 1.5 + r() * .7, rad = (h > 1.9 ? .15 : .3) * (.5 + r() * .5);
        add(g, SP(.15 + r() * .08, 10, 8), gs[i % 3], Math.cos(a) * rad, h, Math.sin(a) * rad);
      }
      return fin(g, [p]); }};

    I.samambaia = {cat: 'Plantas', name: 'Samambaia em suporte', emoji: '🌿', color: '#9c6b43', build: c => {
      const g = new THREE.Group(), p = mat(c, .85), wd = mat('#7a5a3a', .7), gr = mat('#3d9a4a', .8), gr2 = mat('#2d7f3c', .8), r = rng(3);
      [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(q => { add(g, CY(.012, .015, .6, 8), wd, q[0] * .75, .3, q[1] * .75).rotation.z = q[0] * .6; });
      add(g, CY(.24, .24, .02, 24), wd, 0, .6, 0);
      add(g, CY(.2, .15, .17, 24), p, 0, .7, 0);
      add(g, CY(.18, .18, .02, 20), mat('#3b2a1e', 1), 0, .78, 0);
      for (let i = 0; i < 14; i++) leaf(g, i % 2 ? gr : gr2, 0, .8, 0, .5 + r() * .25, i * .449 + r() * .2, .15 + r() * 1.1, .07);
      return fin(g, [p]); }};

    I.vasoflores = {cat: 'Plantas', name: 'Vaso de flores', emoji: '💐', color: '#f0f0ea', y: 0, build: c => {
      const g = new THREE.Group(), v = mat(c, .3), gr = mat('#3d8c4a', .8), r = rng(8);
      const fc = ['#e65a8a', '#f2c94c', '#f4f4f4', '#e0645a'];
      add(g, CY(.07, .05, .22, 20), v, 0, .11, 0);
      for (let i = 0; i < 9; i++) {
        const a = r() * 6.28, d = r() * .06, h = .3 + r() * .15, tilt = .2 + r() * .3;
        const x = Math.cos(a) * (d + h * .5 * Math.sin(tilt)), z = Math.sin(a) * (d + h * .5 * Math.sin(tilt));
        add(g, CY(.004, .004, h, 5), gr, x * .5, .22 + h / 2, z * .5).rotation.z = 0;
        add(g, SP(.035, 8, 6), mat(fc[i % 4], .7), x, .22 + h, z);
        add(g, SP(.012, 6, 5), mat('#f2c94c'), x, .22 + h + .02, z);
      }
      return fin(g, [v]); }};

    I.suculentas = {cat: 'Plantas', name: 'Trio de suculentas', emoji: '🪴', color: '#e8e2d6', build: c => {
      const g = new THREE.Group(), v = mat(c, .7), gr = [mat('#5aa86b', .7), mat('#7fbf8a', .7), mat('#3f8f5c', .7)];
      [[-.14, 0, .06, .08], [.0, .04, .08, .1], [.14, -.01, .06, .07]].forEach((q, k) => {
        add(g, CY(q[2], q[2] * .75, q[3], 18), v, q[0], q[3] / 2, q[1]);
        for (let i = 0; i < 8; i++) { const a = i * .785; leaf(g, gr[k], q[0], q[3] + .01, q[1], .09, a, -.6, .025); }
        add(g, SP(.03, 8, 6), gr[(k + 1) % 3], q[0], q[3] + .03, q[1]);
      });
      return fin(g, [v]); }};

    I.jardimvertical = {cat: 'Plantas', name: 'Jardim vertical', emoji: '🥬', color: '#4b3a2c', mount: 'wall', y: .6, build: c => {
      const g = new THREE.Group(), f = mat(c, .9), r = rng(21);
      const gs = [mat('#2e7a3c', .85), mat('#4a9e50', .85), mat('#6bb35a', .85), mat('#3a8c58', .85)];
      add(g, RB(1.2, 1.4, .06, .02), f, 0, .7, .03);
      for (let i = 0; i < 28; i++) {
        const x = -.5 + (i % 6) * .2 + r() * .06, y = .15 + Math.floor(i / 6) * .27 + r() * .05;
        add(g, SP(.07 + r() * .04, 8, 6), gs[i % 4], x, y, .1 + r() * .04);
      }
      return fin(g, [f]); }};

    // ---------------- DECORACAO ----------------
    I.tapeteredondo = {cat: 'Decoração', name: 'Tapete redondo', emoji: '⭕', color: '#c9b79c', build: c => {
      const g = new THREE.Group(), f = mat(c, 1), a = mat('#8c6f55', 1), b = mat('#efe6d6', 1);
      add(g, CY(1.0, 1.0, .015, 48), f, 0, .0075, 0);
      add(g, CY(.75, .75, .017, 48), b, 0, .0085, 0);
      add(g, CY(.5, .5, .019, 40), a, 0, .0095, 0);
      add(g, CY(.25, .25, .021, 32), b, 0, .0105, 0);
      return fin(g, [f]); }};

    I.passadeira = {cat: 'Decoração', name: 'Passadeira', emoji: '🟫', color: '#6f8fa8', build: c => {
      const g = new THREE.Group(), f = mat(c, 1), s = mat('#f1ece0', 1);
      add(g, BX(.8, .015, 2.4), f, 0, .0075, 0);
      add(g, BX(.7, .017, .03), s, 0, .0085, 1.1); add(g, BX(.7, .017, .03), s, 0, .0085, -1.1);
      add(g, BX(.03, .017, 2.2), s, .33, .0085, 0); add(g, BX(.03, .017, 2.2), s, -.33, .0085, 0);
      add(g, BX(.3, .019, .3), s, 0, .0095, 0).rotation.y = .785;
      for (let i = 0; i < 12; i++) { add(g, BX(.02, .012, .06), s, -.37 + i * .067, .006, 1.22); add(g, BX(.02, .012, .06), s, -.37 + i * .067, .006, -1.22); }
      return fin(g, [f]); }};

    I.quadrogrande = {cat: 'Decoração', name: 'Quadro grande', emoji: '🖼️', color: '#2b2b2e', mount: 'wall', y: 1.2, build: c => {
      const g = new THREE.Group(), f = mat(c, .5);
      add(g, RB(1.2, .8, .035, .005), f, 0, .4, .018);
      add(g, BX(1.1, .7, .01), mat('#f6f1e7', .9), 0, .4, .038);
      add(g, BX(1.0, .6, .005), mat('#2f5d8a', .9), 0, .4, .045);
      add(g, SP(.2, 20, 12), mat('#e8a35a', .9), -.2, .5, .05).scale.set(1, 1, .05);
      add(g, BX(.8, .08, .005), mat('#8fb4d9', .9), 0, .15, .05);
      add(g, BX(.5, .1, .006), mat('#cf5a4a', .9), .15, .3, .052);
      return fin(g, [f]); }};

    I.trioquadros = {cat: 'Decoração', name: 'Trio de quadros', emoji: '🎨', color: '#1f1f22', mount: 'wall', y: 1.3, build: c => {
      const g = new THREE.Group(), f = mat(c, .5), cs = ['#d9a066', '#6a8caf', '#9dbf9c'];
      [[-.38, .0, .3, .45], [0, .0, .3, .45], [.38, .0, .3, .45]].forEach((q, i) => {
        add(g, RB(q[2], q[3], .03, .005), f, q[0], .3 + (i === 1 ? .08 : 0), .016);
        add(g, BX(q[2] - .05, q[3] - .05, .008), mat('#f6f1e7', .9), q[0], .3 + (i === 1 ? .08 : 0), .033);
        add(g, SP(.07 + i * .01, 12, 8), mat(cs[i], .9), q[0], .3 + (i === 1 ? .08 : 0), .038).scale.set(1, 1, .05);
        add(g, BX(.18, .04, .005), mat(cs[(i + 1) % 3], .9), q[0], .2 + (i === 1 ? .08 : 0), .038);
      });
      return fin(g, [f]); }};

    I.espelhoredondo = {cat: 'Decoração', name: 'Espelho redondo', emoji: '🪞', color: '#b8964e', mount: 'wall', y: 1.3, build: c => {
      const g = new THREE.Group(), f = mat(c, .3, .7), gl = new THREE.MeshStandardMaterial({color: '#cfe4ee', roughness: .05, metalness: .9});
      add(g, CY(.4, .4, .02, 40), f, 0, .4, .01).rotation.x = Math.PI / 2;
      add(g, CY(.37, .37, .015, 40), gl, 0, .4, .02).rotation.x = Math.PI / 2;
      add(g, TR(.38, .02), f, 0, .4, .025);
      return fin(g, [f]); }};

    I.relogio = {cat: 'Decoração', name: 'Relógio de parede', emoji: '🕒', color: '#2b2b2e', mount: 'wall', y: 1.8, build: c => {
      const g = new THREE.Group(), f = mat(c, .4), fc = mat('#f6f2e8', .8), hd = mat('#111', .5);
      add(g, CY(.17, .17, .04, 36), f, 0, .17, .02).rotation.x = Math.PI / 2;
      add(g, CY(.15, .15, .01, 36), fc, 0, .17, .045).rotation.x = Math.PI / 2;
      for (let i = 0; i < 12; i++) { const a = i * .5236; add(g, BX(.01, .025, .004), hd, Math.sin(a) * .125, .17 + Math.cos(a) * .125, .052).rotation.z = -a; }
      add(g, BX(.012, .1, .004), hd, 0, .21, .055);
      add(g, BX(.01, .13, .004), hd, .05, .19, .06).rotation.z = -1.1;
      add(g, SP(.012, 8, 6), mat('#c0392b'), 0, .17, .062);
      return fin(g, [f]); }};

    I.vasodecor = {cat: 'Decoração', name: 'Vaso decorativo', emoji: '🏺', color: '#2e5d73', build: c => {
      const g = new THREE.Group(), v = mat(c, .25), gd = mat('#c9a24e', .3, .7);
      add(g, CY(.08, .08, .02, 20), v, 0, .01, 0);
      const b = add(g, SP(1, 24, 16), v, 0, .27, 0); b.scale.set(.17, .24, .17);
      add(g, CY(.06, .09, .14, 20), v, 0, .55, 0);
      add(g, TR(.065, .012), gd, 0, .62, 0).rotation.x = Math.PI / 2;
      add(g, TR(.14, .008), gd, 0, .27, 0).rotation.x = Math.PI / 2;
      return fin(g, [v]); }};

    I.livros = {cat: 'Decoração', name: 'Pilha de livros', emoji: '📚', color: '#8c3b3b', build: c => {
      const g = new THREE.Group(), r = rng(4), cs = [mat(c, .8), mat('#2f5d8a', .8), mat('#d9c9a0', .8), mat('#3d6b4a', .8), mat('#b8964e', .8)];
      let y = 0;
      for (let i = 0; i < 5; i++) {
        const h = .03 + r() * .03;
        add(g, BX(.26 - r() * .04, h, .19 - r() * .02), cs[i], (r() - .5) * .03, y + h / 2, 0).rotation.y = (r() - .5) * .4;
        add(g, BX(.25, h * .6, .18), mat('#f1ece0', .9), (r() - .5) * .01, y + h / 2, .0).rotation.y = 0;
        g.children.pop();
        y += h;
      }
      add(g, SP(.035, 10, 8), mat('#2b2b2e', .4), .0, y + .035, 0);
      return fin(g, [cs[0]]); }};

    I.velas = {cat: 'Decoração', name: 'Conjunto de velas', emoji: '🕯️', color: '#f4ecdc', build: c => {
      const g = new THREE.Group(), w = mat(c, .7), fl = glowMat('#ffb347'), tr = mat('#b8964e', .3, .7);
      add(g, CY(.12, .12, .015, 24), tr, 0, .0075, 0);
      [[0, .0, .06, .26], [-.07, .04, .04, .18], [.07, .03, .045, .13]].forEach(q => {
        add(g, CY(q[2], q[2], q[3], 16), w, q[0], .015 + q[3] / 2, q[1]);
        add(g, SP(.015, 8, 6), fl, q[0], .015 + q[3] + .015, q[1]).scale.set(1, 1.8, 1);
      });
      g.userData.lamp = {x: 0, y: .31, z: 0};
      return fin(g, [w, fl]); }};

    I.piano = {cat: 'Decoração', name: 'Piano vertical', emoji: '🎹', color: '#1d1d20', build: c => {
      const g = new THREE.Group(), f = mat(c, .25, .1), ky = mat('#f5f2ea', .4), bk = mat('#111', .4);
      add(g, RB(1.5, 1.25, .6, .02), f, 0, .72, -.05);
      add(g, RB(1.56, .06, .66, .01), f, 0, 1.37, -.05);
      add(g, RB(1.5, .1, .1, .01), f, 0, .72, .3);
      add(g, BX(1.4, .03, .3), f, 0, .75, .35);
      add(g, BX(1.34, .02, .24), ky, 0, .775, .37);
      for (let i = 0; i < 14; i++) add(g, BX(.018, .02, .14), bk, -.6 + i * .092, .79, .33);
      add(g, BX(1.2, .3, .02), mat('#2b2b2e', .6), 0, 1.0, .26);
      [-.65, .65].forEach(x => add(g, BX(.1, .5, .5), f, x, .25, .0));
      add(g, BX(1.4, .6, .5), f, 0, .3, -.05);
      [-.3, .3].forEach(x => add(g, BX(.04, .04, .22), mat('#b8964e', .3, .8), x, .1, .2));
      add(g, RB(.5, .04, .3, .05), mat('#2b2b2e', .8), 0, .45, .85);
      [[-.2, .7], [.2, .7], [-.2, 1.0], [.2, 1.0]].forEach(p => add(g, CY(.015, .015, .45, 8), bk, p[0], .22, p[1]));
      return fin(g, [f]); }};

    I.violao = {cat: 'Decoração', name: 'Violão no suporte', emoji: '🎸', color: '#c68a4d', build: c => {
      const g = new THREE.Group(), w = mat(c, .45), dk = mat('#2b2b2e', .4, .6), nk = mat('#5a3d28', .6);
      add(g, BX(.3, .02, .25), dk, 0, .01, 0);
      add(g, CY(.012, .012, .5, 8), dk, 0, .26, -.05);
      add(g, BX(.3, .02, .03), dk, 0, .35, .05);
      const b1 = add(g, SP(1, 20, 14), w, 0, .42, .0); b1.scale.set(.14, .16, .045);
      const b2 = add(g, SP(1, 20, 14), w, 0, .6, 0); b2.scale.set(.11, .12, .045);
      add(g, CY(.04, .04, .005, 16), mat('#111', .8), 0, .52, .045).rotation.x = Math.PI / 2;
      add(g, BX(.04, .5, .02), nk, 0, .95, -.0);
      add(g, BX(.06, .1, .02), nk, 0, 1.25, 0);
      add(g, BX(.12, .02, .03), dk, 0, .62, .0);
      return fin(g, [w]); }};

    I.escultura = {cat: 'Decoração', name: 'Escultura abstrata', emoji: '🗿', color: '#d8a24a', build: c => {
      const g = new THREE.Group(), f = mat(c, .3, .7), bs = mat('#2b2b2e', .5), st = mat('#e8e4dc', .5);
      add(g, CY(.14, .16, .1, 24), bs, 0, .05, 0);
      add(g, new THREE.TorusGeometry(.18, .04, 12, 32), f, 0, .38, 0);
      const t2 = add(g, new THREE.TorusGeometry(.14, .03, 12, 32), st, 0, .5, 0); t2.rotation.y = 1.4;
      add(g, SP(.07, 16, 12), f, .08, .7, 0);
      add(g, CY(.02, .03, .3, 10), f, 0, .28, 0);
      return fin(g, [f]); }};

    // ---------------- ACADEMIA ----------------
    I.esteira = {cat: 'Academia', name: 'Esteira', emoji: '🏃', color: '#2b2e34', build: c => {
      const g = new THREE.Group(), f = mat(c, .45, .3), bt = mat('#17181b', .9), dk = mat('#9aa0a6', .3, .8);
      add(g, RB(.75, .14, 1.6, .03), f, 0, .2, .0);
      add(g, BX(.55, .02, 1.35), bt, 0, .28, 0);
      [-1, 1].forEach(s => { add(g, BX(.06, .03, 1.4), dk, s * .31, .285, 0); add(g, CY(.03, .03, .8, 10), dk, s * .31, .85, -.7); });
      [-1, 1].forEach(s => add(g, BX(.05, .9, .05), f, s * .35, .65, -.68));
      add(g, RB(.75, .05, .08, .01), f, 0, 1.12, -.68);
      add(g, RB(.5, .2, .06, .02), mat('#111', .4), 0, 1.0, -.62).rotation.x = -.4;
      add(g, BX(.35, .06, .005), mat('#2a6f4a'), 0, 1.0, -.59).rotation.x = -.4;
      [-1, 1].forEach(s => add(g, CY(.03, .03, .05, 10), f, s * .3, .05, .7));
      add(g, BX(.55, .3, .2), f, 0, .3, -.78);
      return fin(g, [f]); }};

    I.bike = {cat: 'Academia', name: 'Bicicleta ergométrica', emoji: '🚴', color: '#c0392b', build: c => {
      const g = new THREE.Group(), f = mat(c, .4, .3), dk = mat('#2b2b2e', .4, .6), gy = mat('#9aa0a6', .3, .8);
      add(g, BX(.1, .05, .9), dk, 0, .025, 0);
      add(g, BX(.6, .05, .1), dk, 0, .025, .4); add(g, BX(.6, .05, .1), dk, 0, .025, -.4);
      const fl = add(g, CY(.17, .17, .1, 24), f, 0, .3, .3); fl.rotation.z = Math.PI / 2;
      add(g, RB(.1, .75, .1, .02), f, 0, .45, -.1).rotation.x = .25;
      add(g, RB(.1, .1, .5, .02), f, 0, .75, .12);
      add(g, CY(.02, .02, .5, 8), gy, 0, .9, -.18).rotation.x = .15;
      add(g, RB(.2, .06, .26, .03), mat('#111', .7), 0, 1.15, -.22);
      add(g, CY(.02, .02, .55, 8), gy, 0, .9, .3).rotation.x = -.3;
      add(g, CY(.02, .02, .5, 8), dk, 0, 1.18, .42).rotation.z = Math.PI / 2;
      add(g, RB(.12, .08, .04, .01), mat('#111'), 0, 1.15, .35);
      add(g, BX(.03, .03, .35), gy, .1, .3, .3);
      add(g, BX(.03, .03, .35), gy, -.1, .3, .3);
      add(g, BX(.1, .02, .1), dk, .12, .3, .45); add(g, BX(.1, .02, .1), dk, -.12, .3, .15);
      return fin(g, [f]); }};

    I.halteres = {cat: 'Academia', name: 'Rack de halteres', emoji: '🏋️', color: '#2b2e34', build: c => {
      const g = new THREE.Group(), f = mat(c, .45, .3), dk = mat('#17181b', .5, .4), gy = mat('#9aa0a6', .3, .8);
      [-.55, .55].forEach(x => add(g, BX(.06, .75, .45), f, x, .45, 0));
      [.15, .55].forEach(y => add(g, BX(1.2, .04, .45), f, 0, y, 0));
      add(g, BX(1.2, .04, .45), f, 0, .08, 0);
      [.2, .6].forEach((y, r) => {
        for (let i = 0; i < 4; i++) {
          const x = -.4 + i * .27, s = .045 + i * .008;
          add(g, CY(.012, .012, .13, 8), gy, x, y + .02 + s * 0 + .02, .0).rotation.z = Math.PI / 2;
          [-1, 1].forEach(q => add(g, CY(s + .02, s + .02, .06, 14), dk, x + q * .07, y + .02 + s * 0 + .02, 0).rotation.z = Math.PI / 2);
        }
      });
      return fin(g, [f]); }};

    I.bolapilates = {cat: 'Academia', name: 'Bola de pilates', emoji: '🔵', color: '#4aa3df', build: c => {
      const g = new THREE.Group(), f = mat(c, .55);
      add(g, SP(.325, 28, 20), f, 0, .325, 0);
      add(g, CY(.03, .03, .01, 12), mat('#2b2b2e'), 0, .648, 0);
      return fin(g, [f]); }};

    I.tapeteyoga = {cat: 'Academia', name: 'Tapete de yoga', emoji: '🧘', color: '#8a5ab8', build: c => {
      const g = new THREE.Group(), f = mat(c, .9);
      add(g, BX(.62, .01, 1.75), f, 0, .005, 0);
      add(g, CY(.05, .05, .62, 20), f, 0, .05, .95).rotation.z = Math.PI / 2;
      add(g, BX(.62, .002, .08), mat('#f1ece0', .9), 0, .011, -.8);
      return fin(g, [f]); }};

    I.supino = {cat: 'Academia', name: 'Banco de supino', emoji: '🏋️', color: '#1f2227', build: c => {
      const g = new THREE.Group(), f = mat(c, .45, .3), pd = mat('#c0392b', .7), gy = mat('#9aa0a6', .3, .8), dk = mat('#17181b', .5, .4);
      add(g, RB(.28, .08, 1.15, .03), pd, 0, .45, .1);
      add(g, RB(.28, .08, .3, .03), pd, 0, .65, -.55).rotation.x = .0;
      g.children[g.children.length - 1].position.y = .56;
      add(g, BX(.06, .06, 1.1), f, 0, .38, .1);
      [-1, 1].forEach(s => { add(g, BX(.06, .4, .06), f, s * .0, .18, s * .3 + .1); add(g, BX(.5, .04, .06), f, 0, .02, s * .3 + .1); });
      [-1, 1].forEach(s => { add(g, BX(.05, .6, .05), f, s * .5, .65, -.45); add(g, BX(.04, .06, .12), gy, s * .5, 1.0, -.45); add(g, BX(.5, .04, .06), f, s * .5, .02, -.45); });
      add(g, CY(.012, .012, 1.8, 10), gy, 0, 1.05, -.45).rotation.z = Math.PI / 2;
      [-1, 1].forEach(s => [.7, .78].forEach((x, i) => add(g, CY(.17 - i * .03, .17 - i * .03, .04, 20), dk, s * x, 1.05, -.45).rotation.z = Math.PI / 2));
      return fin(g, [pd]); }};

    // ---------------- AREA EXTERNA ----------------
    I.mesajardim = {cat: 'Área Externa', name: 'Mesa com guarda-sol e 4 cadeiras', emoji: '⛱️', color: '#d84a4a', build: c => {
      const g = new THREE.Group(), tb = mat('#8c6a48', .7), mt = mat('#2b2b2e', .4, .7), sh = mat(c, .9);
      sh.side = THREE.DoubleSide;
      add(g, CY(.55, .55, .04, 32), tb, 0, .73, 0);
      add(g, CY(.04, .05, .72, 12), mt, 0, .36, 0);
      add(g, CY(.25, .25, .03, 20), mt, 0, .015, 0);
      add(g, CY(.015, .015, 1.9, 8), mt, 0, 1.55, 0);
      add(g, CN(1.1, .3, 8), sh, 0, 2.35, 0);
      add(g, SP(.03, 8, 6), mt, 0, 2.52, 0);
      [0, 1, 2, 3].forEach(i => {
        const a = i * 1.5708, x = Math.sin(a) * .9, z = Math.cos(a) * .9, c1 = new THREE.Group();
        const sub = new THREE.Group();
        add(sub, RB(.42, .05, .42, .01), tb, 0, .45, 0);
        [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]].forEach(p => add(sub, CY(.016, .016, .45, 8), mt, p[0], .225, p[1]));
        add(sub, RB(.42, .35, .04, .01), tb, 0, .7, -.2).rotation.x = -.1;
        sub.position.set(x, 0, z); sub.rotation.y = a + Math.PI; g.add(sub);
      });
      return fin(g, [sh]); }};

    I.espreguicadeira = {cat: 'Área Externa', name: 'Espreguiçadeira', emoji: '🏖️', color: '#f2efe4', build: c => {
      const g = new THREE.Group(), cs = mat(c, .85), wd = mat('#b88a5a', .7), mt = mat('#2b2b2e', .4, .6);
      add(g, RB(.65, .06, .9, .01), cs, 0, .3, .4);
      const bk = add(g, RB(.65, .06, .8, .01), cs, 0, .62, -.45); bk.rotation.x = .85;
      add(g, RB(.5, .09, .2, .04), mat('#4aa3df', .9), 0, .75, -.7).rotation.x = .85;
      [-1, 1].forEach(s => {
        add(g, BX(.05, .05, 1.0), wd, s * .33, .27, .4);
        add(g, BX(.05, .05, .85), wd, s * .33, .6, -.45).rotation.x = .85;
        add(g, BX(.05, .27, .05), wd, s * .33, .135, .82);
        add(g, BX(.05, .3, .05), wd, s * .33, .15, .0);
      });
      [-1, 1].forEach(s => add(g, CY(.02, .02, .06, 10), mt, s * .33, .02, .82));
      return fin(g, [cs]); }};

    I.churrasqueira = {cat: 'Área Externa', name: 'Churrasqueira', emoji: '🍖', color: '#b4543a', build: c => {
      const g = new THREE.Group(), br = mat(c, .95), gr = mat('#2b2b2e', .6, .5), dk = mat('#17181b', .9), ct = mat('#cfcfcb', .5);
      add(g, BX(1.2, .85, .7), br, 0, .425, 0);
      add(g, RB(1.3, .05, .8, .01), ct, 0, .875, 0);
      add(g, BX(1.0, .2, .5), dk, 0, .97, .0);
      for (let i = 0; i < 9; i++) add(g, CY(.006, .006, .5, 5), gr, -.4 + i * .1, 1.08, 0).rotation.x = Math.PI / 2;
      add(g, BX(.9, .01, .01), gr, 0, 1.08, .24); add(g, BX(.9, .01, .01), gr, 0, 1.08, -.24);
      add(g, BX(.8, 1.0, .5), br, 0, 1.45, -.2).scale.set(1, 1, .6);
      add(g, BX(1.0, .08, .6), br, 0, 1.9, -.25);
      add(g, CY(.14, .2, 1.0, 14), br, 0, 2.4, -.25).scale.set(1, 1, 1);
      add(g, BX(.5, .35, .02), dk, 0, .5, .36);
      add(g, BX(.8, .05, .02), gr, 0, .8, .36);
      return fin(g, [br]); }};

    I.bancojardim = {cat: 'Área Externa', name: 'Banco de jardim', emoji: '🪑', color: '#a5764a', build: c => {
      const g = new THREE.Group(), w = mat(c, .75), mt = mat('#2b2b2e', .4, .7);
      for (let i = 0; i < 4; i++) add(g, BX(1.4, .03, .07), w, 0, .45, -.1 + i * .1);
      for (let i = 0; i < 3; i++) add(g, BX(1.4, .06, .03), w, 0, .6 + i * .12, -.25).rotation.x = -.15;
      [-1, 1].forEach(s => {
        add(g, BX(.04, .45, .04), mt, s * .65, .22, .15);
        add(g, BX(.04, .45, .04), mt, s * .65, .22, -.2);
        add(g, BX(.04, .45, .04), mt, s * .65, .72, -.28).rotation.x = -.15;
        add(g, BX(.04, .04, .45), mt, s * .65, .55, -.02);
        add(g, BX(.06, .04, .45), w, s * .7, .6, -.02);
      });
      return fin(g, [w]); }};

    I.bicicleta = {cat: 'Área Externa', name: 'Bicicleta', emoji: '🚲', color: '#2f78c4', build: c => {
      const g = new THREE.Group(), f = mat(c, .4, .3), dk = mat('#17181b', .6), gy = mat('#9aa0a6', .3, .8);
      [-.55, .55].forEach(z => { add(g, TR(.33, .025), dk, 0, .35, z).rotation.y = Math.PI / 2; add(g, TR(.3, .005), gy, 0, .35, z).rotation.y = Math.PI / 2; add(g, SP(.03, 8, 6), gy, 0, .35, z); });
      add(g, CY(.015, .015, .7, 8), f, 0, .62, 0).rotation.x = Math.PI / 2;
      add(g, CY(.015, .015, .45, 8), f, 0, .6, -.2).rotation.x = .45;
      add(g, CY(.015, .015, .62, 8), f, 0, .58, .22).rotation.x = -.55;
      add(g, CY(.015, .015, .55, 8), f, 0, .5, -.32).rotation.x = -.7;
      add(g, CY(.012, .012, .3, 8), f, 0, .5, .55).rotation.x = -.3;
      add(g, CY(.012, .012, .45, 8), gy, 0, 1.0, .36).rotation.z = Math.PI / 2;
      add(g, CY(.012, .012, .4, 8), f, 0, .85, .42).rotation.x = -.2;
      add(g, RB(.1, .04, .2, .02), dk, 0, .92, -.28);
      add(g, CY(.06, .06, .02, 14), gy, 0, .27, .05).rotation.z = Math.PI / 2;
      add(g, BX(.04, .02, .16), dk, .08, .22, .05); add(g, BX(.04, .02, .16), dk, -.08, .32, .05);
      return fin(g, [f]); }};

    I.vasogrande = {cat: 'Área Externa', name: 'Vaso grande com arbusto', emoji: '🪴', color: '#b0724a', build: c => {
      const g = new THREE.Group(), p = mat(c, .85), r = rng(14);
      const gs = [mat('#2e7a3c', .85), mat('#3d8c47', .85), mat('#27693a', .85)];
      add(g, CY(.32, .22, .6, 28), p, 0, .3, 0);
      add(g, CY(.34, .34, .05, 28), p, 0, .62, 0);
      add(g, CY(.3, .3, .02, 24), mat('#3b2a1e', 1), 0, .62, 0);
      for (let i = 0; i < 20; i++) {
        const a = r() * 6.28, d = r() * .22, h = .85 + r() * .55;
        add(g, SP(.14 + r() * .1, 10, 8), gs[i % 3], Math.cos(a) * d, h, Math.sin(a) * d);
      }
      return fin(g, [p]); }};

    // ---------------- PETS ----------------
    I.camapet = {cat: 'Pets', name: 'Cama de pet', emoji: '🐶', color: '#c89a78', build: c => {
      const g = new THREE.Group(), f = mat(c, 1), cu = mat('#f1e6d6', 1);
      add(g, CY(.35, .33, .12, 32), f, 0, .06, 0);
      add(g, TR(.3, .08), f, 0, .12, 0).rotation.x = Math.PI / 2;
      add(g, CY(.27, .27, .06, 28), cu, 0, .1, 0);
      add(g, SP(.05, 8, 6), mat('#b8794a', .8), .1, .15, .08);
      return fin(g, [f]); }};

    I.arranhador = {cat: 'Pets', name: 'Arranhador de gato', emoji: '🐱', color: '#d8c6a4', build: c => {
      const g = new THREE.Group(), f = mat(c, .95), rope = mat('#b08c5a', 1), pd = mat('#7f8aa3', .95);
      add(g, RB(.5, .06, .5, .01), pd, 0, .03, 0);
      add(g, CY(.05, .05, 1.0, 14), rope, -.1, .56, -.1);
      add(g, CY(.05, .05, .5, 14), rope, .12, .31, .1);
      add(g, RB(.45, .04, .45, .01), pd, -.05, .83, -.05);
      add(g, RB(.4, .04, .36, .01), pd, .14, .6, .12);
      add(g, RB(.4, .08, .4, .02), f, -.1, 1.1, -.1);
      const nest = add(g, CY(.2, .17, .14, 22), f, -.1, 1.08, -.1);
      add(g, CY(.14, .14, .04, 18), pd, -.1, 1.14, -.1);
      add(g, SP(.04, 8, 6), mat('#e0645a'), .3, .55, .2);
      add(g, CY(.003, .003, .3, 4), mat('#444'), .28, .7, .2);
      add(g, BX(.5, .3, .5), f, .0, .15, 0).scale.set(.0001, .0001, .0001);
      return fin(g, [f]); }};

    I.comedouro = {cat: 'Pets', name: 'Comedouro duplo', emoji: '🍖', color: '#c0c4c8', build: c => {
      const g = new THREE.Group(), st = mat(c, .3, .8), bs = mat('#2b2b2e', .6);
      add(g, RB(.5, .035, .25, .015), bs, 0, .0175, 0);
      [-.12, .12].forEach((x, i) => {
        add(g, CY(.09, .06, .06, 24), st, x * 1.0, .065, 0);
        add(g, CY(.075, .075, .01, 20), mat(i ? '#6fa8dc' : '#b8794a', .8), x, .092, 0);
        add(g, TR(.088, .008), st, x, .095, 0).rotation.x = Math.PI / 2;
      });
      add(g, BX(.04, .01, .03), mat('#e0645a'), 0, .04, .13);
      return fin(g, [st]); }};

    I.casinha = {cat: 'Pets', name: 'Casinha de cachorro', emoji: '🏠', color: '#b86a4a', build: c => {
      const g = new THREE.Group(), w = mat(c, .8), rf = mat('#4a3a32', .9), dk = mat('#17130f', .9);
      add(g, BX(.7, .06, .9), mat('#8c6a48', .8), 0, .03, 0);
      add(g, BX(.66, .5, .02), w, 0, .31, .43);
      add(g, BX(.66, .5, .02), w, 0, .31, -.43);
      add(g, BX(.02, .5, .86), w, .33, .31, 0); add(g, BX(.02, .5, .86), w, -.33, .31, 0);
      add(g, BX(.66, .5, .02), w, 0, .31, .43);
      g.children.pop();
      [-1, 1].forEach(s => add(g, BX(.66, .5, .02), w, 0, .31, s * .43));
      const gb = add(g, new THREE.CylinderGeometry(.01, .33, .01, 3), w, 0, .6, .43); gb.scale.set(1, 1, 1);
      g.children.pop();
      add(g, CN(.33, .26, 3), w, 0, .69, .43).rotation.y = 0;
      add(g, CN(.33, .26, 3), w, 0, .69, -.43);
      [-1, 1].forEach(s => { const r = add(g, BX(.04, .02, .98), rf, s * .2, .66, 0); r.rotation.z = -s * .5; r.scale.set(8, 1, 1); });
      add(g, CY(.17, .17, .03, 24), dk, 0, .22, .445).rotation.x = Math.PI / 2;
      add(g, BX(.34, .2, .03), dk, 0, .13, .445);
      add(g, BX(.34, .02, .03), mat('#a85a3a'), 0, .35, .46);
      return fin(g, [w]); }};

    I.aquario = {cat: 'Pets', name: 'Aquário com móvel', emoji: '🐠', color: '#6b4a32', build: c => {
      const g = new THREE.Group(), f = mat(c, .7), gl = glassMat(), wt = new THREE.MeshStandardMaterial({color: '#4aa3df', transparent: true, opacity: .25, roughness: .1}), r = rng(9);
      add(g, RB(1.0, .6, .4, .015), f, 0, .3, 0);
      add(g, BX(.4, .46, .02), mat('#5a3d28', .7), -.24, .3, .205);
      add(g, BX(.4, .46, .02), mat('#5a3d28', .7), .24, .3, .205);
      add(g, BX(.04, .06, .02), mat('#c9a24e', .3, .8), -.04, .3, .22);
      add(g, BX(.04, .06, .02), mat('#c9a24e', .3, .8), .04, .3, .22);
      add(g, BX(.96, .03, .36), mat('#2b2b2e', .6), 0, .615, 0);
      add(g, BX(.9, .05, .3), mat('#d9c9a0', 1), 0, .66, 0);
      add(g, BX(.9, .45, .3), wt, 0, .91, 0);
      add(g, BX(.92, .47, .32), gl, 0, .91, 0);
      add(g, BX(.96, .03, .36), mat('#2b2b2e', .6), 0, 1.16, 0);
      add(g, BX(.8, .03, .2), mat('#f2f2f2', .6), 0, 1.19, 0);
      add(g, CN(.08, .2, 6), mat('#7a756c', .9), .25, .78, -.05);
      for (let i = 0; i < 3; i++) add(g, CY(.005, .005, .22 + r() * .1, 4), mat('#3d9a4a', .8), -.3 + i * .05, .83, -.08);
      add(g, SP(.04, 8, 6), mat('#f2994a', .6), -.1, .95, .02).scale.set(1.5, 1, .5);
      add(g, SP(.035, 8, 6), mat('#f2c94c', .6), .12, .88, .05).scale.set(1.5, 1, .5);
      g.userData.lamp = {x: 0, y: 1.17, z: 0};
      return fin(g, [f]); }};

    return I;
  });
})();
