/* =========================================================
   IMAJ — Células de solda em 3D (dentro do catálogo de produtos)
   Cada célula com "modelo3d" no content.js ganha um palco 3D logo abaixo
   das especificações. Cada passo (uma rolada) dispara uma animação.
   As animações de cada célula ficam aqui, em PERFIS (c01, c03, c04):
   medidas do robô, estações, mesa giratória, posicionadores, barreira e teto.
   Os textos ficam no content.js (celulas[].modelo3d.passos).
   Os modelos (assets/3d/celula-0X.glb) foram preparados com
   site-imaj-ferramentas/celula.cs: cada vértice traz o centro da sua peça
   (_peca), usado na montagem e na vista explodida, e as partes móveis vêm
   em grupos separados (robo, teto, mesa, pos1, pos2, bar1, bar2).
   ========================================================= */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const RAD = THREE.MathUtils.degToRad;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const M4 = () => new THREE.Matrix4();
const ease = { io: (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out: (k) => 1 - Math.pow(1 - k, 3), lin: (k) => k };
const suave = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/* =========================================================
   PERFIS DAS CÉLULAS
   Medidas em metros, Y para cima, frente da célula (lado do operador) em +Z.
   ========================================================= */

/* ---------- Célula 01 · MODWELDING 110 1R6: duas estações fixas a 110° ---------- */
function perfilC01(k) {
  const MESA_Y = 1.001;
  const ESTACOES = [{ x: -0.915, z: 1.59, ang: -55 }, { x: 0.915, z: 1.59, ang: 55 }];
  const est = ESTACOES.map((s) => {
    const g = new THREE.Group(); g.position.set(s.x, MESA_Y, s.z); g.rotation.y = RAD(s.ang); k.scene.add(g);
    const e = k.peca(g, { comp: 0.46, larg: 0.32, alma: 0.13, oz: 0.03, lado: -1, cordao: 0.38, troca: 'afunda' });
    e.marca = k.marca(g, 1.0, 0.8, 0.004);
    return e;
  });
  // ângulo de 110° entre as estações
  const diag = new THREE.Group(); diag.position.set(0, 1.07, 0.955); k.scene.add(diag);
  const matDiag = new THREE.MeshBasicMaterial({ color: 0xff4d57, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const arco = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.515, 72, 1, RAD(-145), RAD(110)), matDiag); arco.rotation.x = -Math.PI / 2; diag.add(arco);
  ESTACOES.forEach((s) => {
    const len = Math.hypot(s.x, s.z - 0.955);
    const raio = new THREE.Mesh(new THREE.PlaneGeometry(0.012, len), matDiag);
    raio.rotation.x = -Math.PI / 2; raio.rotation.z = RAD(s.ang); raio.position.set(s.x / 2, 0, (s.z - 0.955) / 2); diag.add(raio);
  });
  k.cortina([[[-0.704, 2.374], [-1.739, 1.647]], [[0.704, 2.374], [1.739, 1.647]]], 1.03, 12, 0.066);

  const F = k.F;
  const ciclo = [];
  [0, 1].forEach((s) => {
    ciclo.push(F.ir(() => k.acima(est[s], 0), 1.5));
    ciclo.push(F.ir(() => k.no(est[s], 0), 0.5, null, { est: s, trabalho: true }));
    ciclo.push(F.soldar(est[s], 3.4, s));
    ciclo.push(F.ir(() => k.acima(est[s], 1), 0.4, null, { est: s, trabalho: true }));
    ciclo.push(F.ja(() => { est[s].troca = performance.now() + 1600; }));
  });

  return {
    estacoes: est,
    robo: {
      J1: { x: 0, z: 0.955 }, J2: { y: 1.325, z: 1.065 }, J3: { y: 1.865, z: 1.065 }, J5: { y: 2.165, z: 1.66 }, PONTA: { y: 2.073, z: 1.919 }, PHI: -48,
      elo: (x, y, z) => y < 1.04 ? 0 : y < 1.45 ? 1 : (y < 1.85 && z < 1.25) ? 2 : z < 1.55 ? 3 : 4,
    },
    // mangueira do alimentador de arame (no antebraço) até o tambor (na base giratória)
    cabos: [{ peca: [0.116, 1.757, 0.494], cor: '353535', elos: [3, 1], pontas: [[0.0, 2.09, 0.80], [0.225, 1.41, 0.505]] }],
    chao: [0, 1.2], sombra: [6.5, 5.2],
    expl: { modo: 0, c: [0, 1.2], d: [1, 1], r: [0.95, 1.2], dist: 1.15 },
    soldaPassos: [2, 3],
    ciclo,
    rotulos: [
      { p: [-0.915, 1.06, 1.59], t: 'Estação 1', passos: [1, 2], est: 0 },
      { p: [0.915, 1.06, 1.59], t: 'Estação 2', passos: [1, 2], est: 1 },
      { p: [0, 1.08, 1.53], t: '110°', passos: [1], grande: true },
      { p: [-1.22, 1.62, 2.02], t: 'Cortina de luz', passos: [3] },
      { p: [1.22, 1.62, 2.02], t: 'Cortina de luz', passos: [3] },
      { p: [0, 1.45, 2.47], t: 'IHM', passos: [3] },
      { p: [0.5, 1.17, 2.48], t: 'Botoeiras', passos: [3] },
      { p: [-1.47, 1.15, 0.24], t: 'Painel elétrico', passos: [4], ex: [-1.47, 0.8, 0.33] },
      { p: [-0.805, 1.45, 0.1], t: 'Cilindro de gás', passos: [4], ex: [-0.805, 0.25, 0.39] },
      { robo: true, t: 'Robô de solda', passos: [4] },
    ],
    irPara(i, antes) {
      const { E, tw, cam } = k;
      switch (i) {
        case 0: k.descanso({ t1: 0, a2: 0, a3: 0, a5: 0 }, 1); tw(E, { orbita: 1 }, 1.2); cam(6.4, 3.6, 7.6, 0, 0.85, 1.15, antes < 0 ? 2.8 : 1.8); break;
        case 1: k.descanso(null, 0); tw(E, { est: 1 }, 1.0, { delay: 0.5 }); cam(0.01, 9.6, 5.4, 0, 0.9, 1.3, 1.9); break;
        case 2: tw(E, { est: 1 }, 0.8); cam(1.6, 9.0, 5.3, -0.1, 0.9, 1.45, 1.8); break;
        case 3: tw(E, { cort: 1 }, 1.0, { delay: 0.6 }); cam(4.0, 2.7, 9.8, 0, 1.15, 1.7, 1.8); break;
        case 4: k.descanso({ t1: 0.35, a2: 0, a3: 0, a5: 0 }, 0.5); tw(E, { ex: 1 }, 1.8, { delay: 0.2, ease: 'out' }); tw(E, { orbita: 1 }, 1.2); cam(-9.8, 7.0, -6.6, -0.1, 0.95, 1.1, 2.0); break;
      }
    },
    // no passo das estações o robô aponta para uma e depois para a outra
    alvoDescanso(t) { if (k.atual() === 1) return k.acima(est[Math.sin(t * 0.5) > 0 ? 0 : 1], 0.5); return null; },
    quadro(agora, dt, t) {
      const { E } = k;
      est.forEach((e, s) => {
        const aqui = E.solda && k.fase().est === s && k.fase().trabalho;
        e.marca.color.setHex(!E.solda ? 0xff4d57 : (aqui ? 0xff6a1a : 0x2ecc71));
        e.marca.opacity = E.est * (0.55 + 0.2 * Math.sin(t * 2.4 + s * 1.5));
      });
      matDiag.opacity = (k.atual() === 1 ? E.est : 0) * 0.85; diag.visible = matDiag.opacity > 0.01;
    },
    chaoFaisca: () => MESA_Y + 0.012,
  };
}

/* ---------- Célula 03 · MODWELDING 2P 1R6: mesa giratória com eixo externo por estação ---------- */
function perfilC03(k) {
  const MESA = [0, 0.78];                          // eixo vertical da mesa giratória (x, z)
  const POS = [{ g: 'pos2', z: -0.13 }, { g: 'pos1', z: 1.69 }];   // eixo de cada posicionador (y 0.765)
  const EIXO_Y = 0.765, TOPO = 0.719, INCL = RAD(28);
  const est = POS.map((p, s) => {
    const G = k.grupo(p.g);
    const g = new THREE.Group(); g.position.set(-0.03, TOPO, p.z); G.add(g);
    const e = k.peca(g, { comp: 1.5, larg: 0.78, alma: 0.16, oz: 0, lado: s === 0 ? -1 : 1, cordao: 1.1, troca: 'iça' });
    e.G = G; e.zEixo = p.z; e.incl = 0; e.sinal = s === 0 ? 1 : -1;
    return e;
  });
  k.cortina([[[-1.9, 2.49], [1.915, 2.49]]], 0.36, 15, 0.068);
  const { E, F } = k;
  E.mesa = 0;   // giro da mesa (de 180 em 180 graus a cada troca)
  const CASA = { t1: 0, a2: -1.21, a3: 0.066, a5: 1.224 };   // robô recolhido para trás, longe da mesa que gira
  const ciclo = [];
  [0, 1].forEach((s) => {
    const e = est[s];
    ciclo.push(F.ir(() => k.acima(e, 0), 1.4, (f) => { e.incl = f * INCL; }));
    ciclo.push(F.ir(() => k.no(e, 0), 0.5, null, { est: s, trabalho: true }));
    ciclo.push(F.soldar(e, 4.2, s));
    ciclo.push(F.ir(() => k.acima(e, 1), 0.4, null, { est: s, trabalho: true }));
    ciclo.push(F.ir(() => CASA, 1.1, (f) => { e.incl = (1 - f) * INCL; }));
    ciclo.push(F.acao(2.6, (f) => { E.mesa = (s + ease.io(f)) * Math.PI; }, { girando: true }));
    ciclo.push(F.ja(() => { e.troca = performance.now() + 900; }));
  });

  return {
    estacoes: est,
    robo: {
      J1: { x: 0, z: -1.601 }, J2: { y: 1.001, z: -1.359 }, J3: { y: 1.778, z: -1.448 }, J5: { y: 1.409, z: -0.429 }, PONTA: { y: 1.013, z: -0.157 }, PHI: -55,
      elo: (x, y, z) => y < 0.74 ? 0 : z > -0.47 ? 4 : y < 1.16 ? 1 : (y < 1.72 && z < -1.25) ? 2 : 3,
    },
    chao: [0, 0.1], sombra: [6.5, 7.5],
    expl: { modo: 1, c: [0.06, 0], d: [2.1, 2.66], r: [0.9, 0.98], dist: 1.1 },
    teto: { chamines: [[0, 2.93, -0.035]] },
    soldaPassos: [1, 2],
    ciclo,
    estado(s) { if (k.fase().girando) return 'Girando'; return null; },
    rotulos: [
      { segue: () => est[0].centro(), t: 'Estação 1', passos: [1], est: 0 },
      { segue: () => est[1].centro(), t: 'Estação 2', passos: [1], est: 1 },
      { p: [1.3, 1.05, -0.13], t: 'Eixo externo', passos: [2] },
      { p: [0, 1.75, 0.79], t: 'Divisória na mesa', passos: [2] },
      { p: [-1.1, 1.45, 2.5], t: 'Cortina de luz', passos: [3] },
      { p: [0.6, 0.95, 1.69], t: 'Área de carga', passos: [3] },
      { p: [0, 3.0, -0.035], t: 'Saída para exaustão', passos: [4], teto: true },
      { p: [1.78, 1.75, -2.14], t: 'Fonte de solda', passos: [5], ex: [1.78, 1.1, -2.14] },
      { p: [1.77, 1.85, -1.3], t: 'Painel elétrico', passos: [5], ex: [1.77, 1.0, -1.3] },
      { robo: true, t: 'Robô de solda', passos: [5] },
    ],
    irPara(i, antes) {
      const { tw, cam } = k;
      switch (i) {
        case 0: k.descanso({ t1: 0, a2: 0, a3: 0, a5: 0 }, 1); tw(E, { orbita: 1 }, 1.2); cam(7.6, 4.6, 8.6, 0, 0.9, 0.1, antes < 0 ? 2.8 : 1.8); break;
        case 1: cam(6.2, 10.2, 7.6, 0, 0.7, 0.2, 1.9); break;
        case 2: cam(3.6, 6.6, 2.4, 0, 0.8, -0.45, 1.9); break;
        case 3: k.descanso(CASA, 0); cam(3.9, 2.5, 9.2, 0, 1.0, 1.7, 1.8); tw(E, { cort: 1 }, 1.0, { delay: 0.6 }); break;
        case 4: k.descanso(CASA, 0); cam(7.4, 5.4, 7.8, 0, 1.6, 0.1, 1.9); break;
        case 5: k.descanso({ t1: 0.5, a2: -0.2, a3: -0.4, a5: 0.9 }, 0.5); tw(E, { ex: 1 }, 1.8, { delay: 0.2, ease: 'out' }); tw(E, { orbita: 1 }, 1.2); cam(8.6, 6.0, -7.4, 0.3, 1.0, -0.4, 2.0); break;
      }
    },
    // ao sair da solda: a mesa termina o giro e as peças voltam para a horizontal
    parar() { k.tw(E, { mesa: Math.round(E.mesa / Math.PI) * Math.PI }, 1.0); est.forEach((e) => k.tw(e, { incl: 0 }, 0.8)); },
    antes() {
      const mm = k.pivo('y', [MESA[0], 0, MESA[1]], E.mesa);
      k.grupo('mesa').matrix.copy(mm);
      est.forEach((e) => { e.G.matrix.copy(mm).multiply(k.pivo('x', [0, EIXO_Y, e.zEixo], e.sinal * e.incl)); });
    },
    quadro() { },
    chaoFaisca: (e) => e.ponto(0.5).y - 0.012,
  };
}

/* ---------- Célula 04 · MODWELDING 2P 1R6: robô no centro, posicionadores e barreira móvel ---------- */
function perfilC04(k) {
  const POS = [{ g: 'pos1', z: -1.213 }, { g: 'pos2', z: 1.215 }];
  const EIXO_Y = 0.99, TOPO = 0.985, INCL = RAD(26), CURSO = 0.55;
  const est = POS.map((p, s) => {
    const G = k.grupo(p.g);
    const g = new THREE.Group(); g.position.set(-0.05, TOPO, p.z); G.add(g);
    const e = k.peca(g, { comp: 1.6, larg: 0.72, alma: 0.16, oz: 0, lado: s === 0 ? 1 : -1, cordao: 1.1, troca: 'iça' });
    e.G = G; e.zEixo = p.z; e.incl = 0; e.sinal = s === 0 ? -1 : 1;
    e.marca = k.marca(k.scene, 2.5, 1.0, 0.012, [-0.05, 0, p.z]);
    return e;
  });
  k.cortina([[[-1.605, -2.385], [1.455, -2.385]], [[-1.605, 2.385], [1.455, 2.385]]], 0.36, 15, 0.068);
  const { E, F } = k;
  E.b1 = 0; E.b2 = 1;   // barreiras: 0 = embaixo, 1 = em cima (no modelo, a 1 está embaixo e a 2 em cima)
  const CASA = { t1: Math.PI / 2, a2: -0.2, a3: -0.87, a5: 1.24 };
  const ciclo = [];
  [0, 1].forEach((s) => {
    const e = est[s], outra = 1 - s;
    ciclo.push(F.ir(() => CASA, 1.0));
    // a barreira sobe atrás do robô e isola a estação em que o operador vai trabalhar
    ciclo.push(F.acao(1.1, (f) => { const a = ease.io(f); if (s === 0) { E.b2 = Math.max(E.b2, a); E.b1 = Math.min(E.b1, 1 - a); } else { E.b1 = Math.max(E.b1, a); E.b2 = Math.min(E.b2, 1 - a); } }, { barreira: true }));
    ciclo.push(F.ja(() => { est[outra].troca = performance.now() + 700; }));
    ciclo.push(F.ir(() => k.acima(e, 0), 1.5, (f) => { e.incl = f * INCL; }));
    ciclo.push(F.ir(() => k.no(e, 0), 0.5, null, { est: s, trabalho: true }));
    ciclo.push(F.soldar(e, 4.2, s));
    ciclo.push(F.ir(() => k.acima(e, 1), 0.4, null, { est: s, trabalho: true }));
    ciclo.push(F.ir(() => k.acima(e, 0.5, 0.35), 0.7, (f) => { e.incl = (1 - f) * INCL; }));
  });
  const barAlta = () => (E.b1 > E.b2 ? -0.52 : 0.52);

  return {
    estacoes: est,
    robo: {
      J1: { x: 0, z: 0 }, J2: { y: 1.30, z: 0.242 }, J3: { y: 1.988, z: 0.626 }, J5: { y: 1.506, z: 1.609 }, PONTA: { y: 1.027, z: 1.738 }, PHI: -55,
      elo: (x, y, z) => y < 1.0 ? 0 : z > 1.5 ? 4 : (y < 1.45 && z < 0.33) ? 1 : (y < 1.95 && z < 0.75) ? 2 : 3,
    },
    chao: [0, 0], sombra: [6.5, 7.0],
    expl: { modo: 1, c: [-0.15, 0], d: [1.76, 2.46], r: [0.93, 0.985], dist: 1.1 },
    teto: { chamines: [[-0.075, 3.26, 1.25], [-0.075, 3.26, -1.25]] },
    soldaPassos: [1, 2, 3],
    ciclo,
    rotulos: [
      { segue: () => est[0].centro(0.25), t: 'Estação 1', passos: [1], est: 0 },
      { segue: () => est[1].centro(0.25), t: 'Estação 2', passos: [1], est: 1 },
      { segue: () => V3(-0.1, 1.15 + 0.55 * Math.max(E.b1, E.b2), barAlta()), t: 'Barreira móvel', passos: [2] },
      { p: [-0.1, 1.45, -2.385], t: 'Cortina de luz', passos: [2] },
      { p: [-0.1, 1.45, 2.385], t: 'Cortina de luz', passos: [2] },
      { segue: () => V3(1.45, 1.3, k.fase().est === 1 ? 1.215 : -1.213), t: 'Posicionador', passos: [3] },
      { p: [-0.075, 3.32, 1.25], t: 'Saída para exaustão', passos: [4], teto: true },
      { p: [-0.075, 3.32, -1.25], t: 'Saída para exaustão', passos: [4], teto: true },
      { p: [2.1, 1.7, -1.05], t: 'Painel elétrico', passos: [5], ex: [2.1, 0.9, -1.05] },
      { p: [1.98, 1.75, -1.95], t: 'Fonte de solda', passos: [5], ex: [1.98, 1.1, -1.95] },
      { robo: true, t: 'Robô de solda', passos: [5] },
    ],
    irPara(i, antes) {
      const { tw, cam } = k;
      switch (i) {
        case 0: k.descanso({ t1: 0, a2: 0, a3: 0, a5: 0 }, 1); tw(E, { orbita: 1 }, 1.2); cam(7.4, 4.6, 7.8, 0, 0.9, 0, antes < 0 ? 2.8 : 1.8); break;
        case 1: tw(E, { est: 1 }, 1.0, { delay: 0.4 }); cam(7.6, 9.6, 3.8, 0.1, 0.8, -0.1, 1.9); break;
        case 2: cam(8.2, 8.0, 3.4, 0.2, 0.9, -0.15, 1.9); break;
        case 3: cam(2.4, 6.4, -5.6, 0.1, 0.9, -0.7, 1.9); break;
        case 4: k.descanso(CASA, 0); cam(8.0, 6.0, 7.8, 0, 1.7, 0, 1.9); break;
        case 5: k.descanso({ t1: 2.2, a2: -0.2, a3: -0.5, a5: 1.0 }, 0.5); tw(E, { ex: 1 }, 1.8, { delay: 0.2, ease: 'out' }); tw(E, { orbita: 1 }, 1.2); cam(9.6, 7.0, -8.0, 0.3, 1.0, -0.3, 2.0); break;
      }
    },
    parar() { est.forEach((e) => k.tw(e, { incl: 0 }, 0.8)); },
    antes() {
      est.forEach((e) => { e.G.matrix.copy(k.pivo('x', [0, EIXO_Y, e.zEixo], e.sinal * e.incl)); });
      k.grupo('bar1').matrix.makeTranslation(0, E.b1 * CURSO, 0);
      k.grupo('bar2').matrix.makeTranslation(0, (E.b2 - 1) * CURSO, 0);
    },
    quadro(agora, dt, t) {
      est.forEach((e, s) => {
        const aqui = E.solda && k.fase().est === s && k.fase().trabalho;
        e.marca.color.setHex(!E.solda ? 0xff4d57 : (aqui ? 0xff6a1a : 0x2ecc71));
        e.marca.opacity = (k.atual() === 1 ? E.est : 0) * (0.5 + 0.2 * Math.sin(t * 2.4 + s * 1.5));
      });
    },
    chaoFaisca: (e) => e.ponto(0.5).y - 0.012,
  };
}

/* ---------- Célula 02 · duas estações com posicionador e portas automáticas ---------- */
function perfilC02(k) {
  const EIXO = { y: 0.455, z: 0.25 }, TOPO = 0.675, INCL = RAD(20);   // eixo horizontal (X) de cada posicionador
  const PORTA_TOPO = 2.02, PORTA_ALT = 1.935;                          // portas de enrolar: sobem até o rolo no alto
  const POS = [{ g: 'pos1', x: -0.75, porta: 'porta1' }, { g: 'pos2', x: 0.75, porta: 'porta2' }];
  const { E, F } = k;
  const est = POS.map((p, s) => {
    const G = k.grupo(p.g);
    const g = new THREE.Group(); g.position.set(p.x, TOPO, EIXO.z); G.add(g);
    const e = k.peca(g, { comp: 0.5, larg: 0.38, alma: 0.1, oz: 0.02, lado: -1, cordao: 0.4, troca: 'iça' });
    e.G = G; e.incl = 0; e.x = p.x; e.porta = k.grupo(p.porta);
    e.marca = k.marca(G, 0.76, 0.6, TOPO + 0.004, [p.x, 0, EIXO.z]);
    return e;
  });
  E.d1 = 0; E.d2 = 0;   // portas: 0 = fechada, 1 = aberta
  const CASA = { t1: 0, a2: -0.3, a3: -0.25, a5: 0.55 };   // robô recolhido entre as estações
  let ativa = 0;
  const ciclo = [];
  [0, 1].forEach((s) => {
    const e = est[s], outra = 1 - s, dS = s ? 'd2' : 'd1', dO = s ? 'd1' : 'd2';
    // a porta da estação que vai ser soldada desce; a da outra sobe para o operador trocar a peça
    ciclo.push(F.acao(1.4, (f) => { const a = ease.io(f); E[dS] = Math.min(E[dS], 1 - a); E[dO] = Math.max(E[dO], a); }, { portas: true, fecha: s }));
    ciclo.push(F.ja(() => { est[outra].troca = performance.now() + 400; }));
    ciclo.push(F.ir(() => k.acima(e, 0), 1.3, (f) => { e.incl = f * INCL; }));
    ciclo.push(F.ir(() => k.no(e, 0), 0.5, null, { est: s, trabalho: true }));
    ciclo.push(F.soldar(e, 4.0, s));
    ciclo.push(F.ir(() => k.acima(e, 1), 0.4, null, { est: s, trabalho: true }));
    ciclo.push(F.ir(() => CASA, 1.0, (f) => { e.incl = (1 - f) * INCL; }));
  });
  const portaY = (d) => PORTA_TOPO - PORTA_ALT * (1 - 0.94 * d) * 0.55;

  return {
    estacoes: est,
    robo: {
      J1: { x: 0, z: -0.30 }, J2: { y: 0.523, z: -0.110 }, J3: { y: 1.123, z: -0.176 }, J5: { y: 1.376, z: 0.494 }, PONTA: { y: 1.233, z: 0.601 }, PHI: -52,
      elo: (x, y, z) => y < 0.3 ? 0 : y < 0.56 ? 1 : y < 1.05 ? 2 : z > 0.49 ? 4 : 3,
    },
    // cabos: tocha (do antebraço ao punho), mangueira do alimentador até o tambor de arame e cabos do braço
    cabos: [
      { peca: [0.006, 1.302, 0.207], elos: [3, 4], trecho: (x, y, z) => suave(0.43, 0.53, z) },
      { peca: [0.110, 0.978, -0.716], elos: [3, 1], pontas: [[0.0, 1.30, -0.42], [0.2, 0.635, -0.69]] },
      { peca: [-0.150, 0.803, -0.250], elos: [1, 2, 3], trecho: (x, y, z) => suave(0.42, 0.62, y) + suave(1.02, 1.2, y) },
      { peca: [-0.175, 0.658, -0.224], elos: [1, 2], trecho: (x, y, z) => suave(0.42, 0.62, y) },
    ],
    chao: [0, 0], sombra: [5.0, 4.4],
    expl: { modo: 1, c: [0, 0.01], d: [1.45, 1.16], r: [0.9, 0.98], dist: 1.0 },
    teto: { chamines: [[-0.5, 2.93, 0.15], [0.5, 2.93, 0.15]] },
    soldaPassos: [1, 2, 3],
    ciclo,
    estado(s) { const f = k.fase(); if (f.portas) return s === f.fecha ? 'Porta descendo' : 'Porta subindo'; return null; },
    rotulos: [
      { segue: () => est[0].centro(0.16), t: 'Estação 1', passos: [1], est: 0 },
      { segue: () => est[1].centro(0.16), t: 'Estação 2', passos: [1], est: 1 },
      { segue: () => V3(est[ativa].x, 0.55, 0.45), t: 'Posicionador', passos: [2] },
      { segue: () => V3(-0.88, portaY(E.d1), 1.12), t: 'Porta automática', passos: [3] },
      { segue: () => V3(0.88, portaY(E.d2), 1.12), t: 'Porta automática', passos: [3] },
      { p: [0, 1.48, 1.17], t: 'IHM', passos: [3] },
      { p: [-0.5, 2.98, 0.15], t: 'Saída para exaustão', passos: [4], teto: true },
      { p: [0.5, 2.98, 0.15], t: 'Saída para exaustão', passos: [4], teto: true },
      { p: [-1.17, 1.3, -1.37], t: 'Painel elétrico', passos: [5], ex: [-1.17, 0.7, -1.37] },
      { p: [-0.65, 1.62, -1.35], t: 'Cilindro de gás', passos: [5], ex: [-0.65, 0.8, -1.35] },
      { robo: true, t: 'Robô de solda', passos: [5] },
    ],
    irPara(i, antes) {
      const { tw, cam } = k;
      if (i !== 1 && i !== 2 && i !== 3) { tw(E, { d1: 0, d2: 0 }, 1.0); }
      switch (i) {
        case 0: k.descanso({ t1: 0, a2: 0, a3: 0, a5: 0 }, 1); tw(E, { orbita: 1 }, 1.2); cam(5.4, 3.4, 6.2, 0, 0.9, 0, antes < 0 ? 2.8 : 1.8); break;
        case 1: tw(E, { est: 1 }, 1.0, { delay: 0.4 }); cam(0.01, 8.4, 3.3, 0, 0.4, -0.05, 1.9); break;
        case 2: cam(2.5, 6.2, 2.2, 0.25, 0.5, 0.0, 1.9); break;
        case 3: cam(3.0, 2.2, 6.9, 0.1, 1.0, 0.5, 1.8); break;
        case 4: k.descanso(CASA, 0); cam(5.0, 4.4, 5.4, 0, 1.6, 0, 1.9); break;
        case 5: k.descanso({ t1: 0.6, a2: -0.2, a3: -0.3, a5: 0.7 }, 0.5); tw(E, { ex: 1 }, 1.8, { delay: 0.2, ease: 'out' }); tw(E, { orbita: 1 }, 1.2); cam(-7.0, 5.2, -6.8, 0, 0.9, -0.2, 2.0); break;
      }
    },
    parar() { est.forEach((e) => k.tw(e, { incl: 0 }, 0.8)); },
    antes() {
      est.forEach((e, s) => {
        e.G.matrix.copy(k.pivo('x', [0, EIXO.y, EIXO.z], -e.incl));
        const d = s ? E.d2 : E.d1, sy = 1 - 0.94 * d;
        e.porta.matrix.makeTranslation(0, PORTA_TOPO, 0).multiply(M4().makeScale(1, sy, 1)).multiply(M4().makeTranslation(0, -PORTA_TOPO, 0));
      });
    },
    quadro(agora, dt, t) {
      const f = k.fase(); if (f.est != null) ativa = f.est;
      est.forEach((e, s) => {
        const aqui = E.solda && f.est === s && f.trabalho;
        e.marca.color.setHex(!E.solda ? 0xff4d57 : (aqui ? 0xff6a1a : 0x2ecc71));
        e.marca.opacity = (k.atual() === 1 ? E.est : 0) * (0.5 + 0.2 * Math.sin(t * 2.4 + s * 1.5));
      });
    },
    chaoFaisca: (e) => e.ponto(0.5).y - 0.012,
  };
}

const PERFIS = { c01: perfilC01, c02: perfilC02, c03: perfilC03, c04: perfilC04 };

/* =========================================================
   PALCO: liga a rolagem da página aos passos do motor 3D.
   O app.js monta o palco (.palco-celula) da célula escolhida e avisa
   com o evento "celula3d:montar"; ao trocar de célula, o palco antigo é desmontado.
   ========================================================= */
let atualPalco = null;
function montar(sec) {
  if (atualPalco) { atualPalco.destruir(); atualPalco = null; }
  if (sec && sec.isConnected) atualPalco = iniciar(sec);
}
document.addEventListener('celula3d:montar', (e) => montar(e.detail));
const secInicial = document.querySelector('.palco-celula');
if (secInicial) montar(secInicial);

function iniciar(sec) {
  const cena = sec.querySelector('.rb-cena');
  const passos = [...sec.querySelectorAll('.rb-passo')];
  const botoes = [...sec.querySelectorAll('.rb-prog button')];
  const botoesTeto = [...sec.querySelectorAll('[data-teto]')];
  const N = passos.length;
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const perfil = PERFIS[sec.dataset.perfil];
  const ouvintes = [];
  const ouvir = (alvo, ev, fn, op) => { alvo.addEventListener(ev, fn, op); ouvintes.push([alvo, ev, fn, op]); };
  let motor = null, io = null, morto = false;
  const destruir = () => {
    morto = true;
    ouvintes.forEach(([a, ev, fn, op]) => a.removeEventListener(ev, fn, op));
    if (io) io.disconnect();
    cancelAnimationFrame(anim);
    if (motor) motor.destruir();
    motor = null;
  };

  try { const c = document.createElement('canvas'); if (!perfil || !(c.getContext('webgl2') || c.getContext('webgl'))) return { destruir }; } catch (e) { return { destruir }; }
  sec.classList.add('rb-3d');

  /* ---------- passo atual pela rolagem ---------- */
  let passo = 0;
  const alturaUtil = () => sec.offsetHeight - innerHeight;
  const topoSec = () => sec.getBoundingClientRect().top + scrollY;
  const yDoPasso = (i) => topoSec() + (i + 0.5) / N * alturaUtil();
  function lerPasso() {
    const p = (scrollY - topoSec()) / Math.max(1, alturaUtil());
    const i = Math.max(0, Math.min(N - 1, Math.floor(p * N)));
    if (i !== passo) mudar(i);
  }
  function mudar(i) {
    passo = i;
    passos.forEach((el, k) => el.classList.toggle('ativo', k === i));
    botoes.forEach((el, k) => el.classList.toggle('ativo', k === i));
    sec.dataset.passo = i;
    if (motor) motor.irPara(i);
  }
  ouvir(window, 'scroll', lerPasso, { passive: true });
  ouvir(window, 'resize', lerPasso);

  let anim = null;
  function rolarPara(y, dur = 750) {
    cancelAnimationFrame(anim);
    const y0 = scrollY, t0 = performance.now();
    const passoAnim = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = ease.io(k);
      scrollTo(0, y0 + (y - y0) * e);
      if (k < 1) anim = requestAnimationFrame(passoAnim);
    };
    anim = requestAnimationFrame(passoAnim);
  }
  botoes.forEach((b, i) => ouvir(b, 'click', () => rolarPara(yDoPasso(i))));

  // no computador: cada rolada do mouse = um passo
  if (!reduzido && matchMedia('(pointer: fine)').matches) {
    let travado = 0;
    ouvir(window, 'wheel', (e) => {
      const r = sec.getBoundingClientRect();
      if (r.top > 2 || r.bottom < innerHeight - 2 || Math.abs(e.deltaY) < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1, alvo = passo + dir;
      if (alvo < 0 || alvo >= N) return;
      e.preventDefault();
      const agora = performance.now();
      if (agora < travado) { travado = Math.max(travado, agora + 180); return; }
      travado = agora + 1000;
      rolarPara(yDoPasso(alvo));
    }, { passive: false });
  }

  // com teto / sem teto
  const marcarTeto = (on) => botoesTeto.forEach((b) => { const at = (b.dataset.teto === '1') === on; b.classList.toggle('ativo', at); b.setAttribute('aria-pressed', at); });
  botoesTeto.forEach((b) => ouvir(b, 'click', () => { if (motor) motor.teto(b.dataset.teto === '1'); }));

  /* ---------- carrega o 3D quando o palco se aproxima ---------- */
  io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting || morto) return;
    io.disconnect();
    try { motor = criarMotor(cena, sec.querySelector('.rb-rotulos'), perfil, reduzido, marcarTeto); } catch (e) { falhar(e); return; }
    motor.carregar(sec.dataset.modelo)
      .then(() => { if (morto) return; cena.classList.add('pronto'); motor.irPara(passo, true); }).catch(falhar);
  }, { rootMargin: '1000px 0px' });
  io.observe(sec);
  function falhar(e) { if (morto) return; console.warn('Célula 3D indisponível:', e); sec.classList.remove('rb-3d'); if (motor) motor.destruir(); motor = null; }
  lerPasso();
  return { destruir };
}

/* =========================================================
   MOTOR 3D
   ========================================================= */
function criarMotor(cena, caixaRot, fabricaPerfil, reduzido, aoMudarTeto) {
  const W = () => cena.clientWidth, H = () => cena.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  cena.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.6;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  const alvoCam = new THREE.Vector3();

  scene.add(new THREE.HemisphereLight(0xc4ccff, 0x0a0e24, 0.8));
  const chave = new THREE.DirectionalLight(0xffffff, 2.2); chave.position.set(4, 7, 6); scene.add(chave);
  const recorte = new THREE.DirectionalLight(0x9fb0ff, 0.9); recorte.position.set(-6, 4, -4); scene.add(recorte);
  const contra = new THREE.PointLight(0xff6a73, 30, 14, 1.4); contra.position.set(3.5, 3.2, -2.5); scene.add(contra);

  /* ---------- estado animável ---------- */
  const E = {
    mont: 1, robo: 1,          // montagem: 1 = longe, 0 = no lugar
    ex: 0,                     // vista explodida
    est: 0,                    // marcações das estações
    cort: 0,                   // feixes da cortina de luz
    teto: 0,                   // teto: 0 = fora, 1 = no lugar
    solda: 0,                  // ciclo de produção ligado
    orbita: 0, idle: 1,
    cx: 6, cy: 4, cz: 7, ax: 0, ay: 1, az: 1.2,
  };
  const U = {
    uMont: { value: 1 }, uExpl: { value: 0 },
    uMin: { value: new THREE.Vector3() }, uMax: { value: new THREE.Vector3(1, 1, 1) },
    uEx: { value: new THREE.Vector4(0, 1.2, 1, 1) }, uEx2: { value: new THREE.Vector4(0, 0.95, 1.2, 1.15) },
  };

  /* ---------- tweens ---------- */
  let tweens = [];
  function tw(obj, props, dur, op = {}) {
    if (reduzido) dur = Math.min(dur, 0.35);
    const t = { obj, from: {}, to: { ...props }, dur: dur * 1000, delay: (op.delay || 0) * (reduzido ? 0 : 1000), ease: ease[op.ease || 'io'], t0: performance.now(), done: op.done };
    tweens = tweens.filter((x) => { if (x.obj !== obj) return true; for (const p in props) { delete x.to[p]; delete x.from[p]; } return Object.keys(x.to).length > 0; });
    tweens.push(t); return t;
  }
  function atualizaTweens(agora) {
    tweens = tweens.filter((t) => {
      const dt = agora - t.t0 - t.delay; if (dt < 0) return true;
      if (!t.iniciado) { t.iniciado = true; for (const p in t.to) t.from[p] = t.obj[p]; }
      const k = Math.min(1, dt / t.dur), e = t.ease(k);
      for (const p in t.to) t.obj[p] = t.from[p] + (t.to[p] - t.from[p]) * e;
      if (k >= 1) { if (t.done) t.done(); return false; }
      return true;
    });
  }
  const cam = (x, y, z, ax, ay, az, dur = 1.8) => tw(E, { cx: x, cy: y, cz: z, ax, ay, az }, dur);

  /* ---------- materiais: cores do modelo + deslocamento por peça (montagem e vista explodida) ---------- */
  const SHADER_TOPO = `#include <common>
    attribute vec4 _peca;
    uniform float uMont, uExpl;
    uniform vec3 uMin, uMax;
    uniform vec4 uEx, uEx2;`;
  const SHADER_POS = `
    vec3 cPeca = mix(uMin, uMax, _peca.xyz);
    vec3 nPeca = _peca.xyz;
    vec2 dir = cPeca.xz - uEx.xy;
    // montagem: as peças caem de cima, primeiro as de baixo
    float atraso = nPeca.y * 0.5 + _peca.w * 0.2;
    float k = clamp((1.0 - uMont - atraso) / 0.3, 0.0, 1.0);
    k = 1.0 - pow(1.0 - k, 3.0);
    vec3 desl = (1.0 - k) * vec3(dir.x * 0.6, 4.5 + _peca.w * 2.0, dir.y * 0.6);
    // vista explodida: as paredes se abrem para fora, o miolo fica no lugar
    float lado = smoothstep(0.04, 0.14, nPeca.y);
    float rr; vec2 dn;
    if (uEx2.x < 0.5) { rr = length(dir); dn = dir / max(rr, 0.001); }
    else { vec2 q = abs(dir) / uEx.zw; rr = max(q.x, q.y); dn = q.x > q.y ? vec2(sign(dir.x), 0.0) : vec2(0.0, sign(dir.y)); }
    float fora = smoothstep(uEx2.y, uEx2.z, rr) * lado;
    desl += uExpl * vec3(dn.x * fora * uEx2.w, nPeca.y * 0.3 * fora, dn.y * fora * uEx2.w);
    vec4 mvPosition = modelMatrix * vec4(transformed, 1.0);
    mvPosition.xyz += desl;
    mvPosition = viewMatrix * mvPosition;
    gl_Position = projectionMatrix * mvPosition;`;
  // o mesmo cálculo em JS, para os rótulos acompanharem as peças
  function deslocExpl(p) {
    const ex = cfg.expl, mn = U.uMin.value, mx = U.uMax.value;
    const ny = (p[1] - mn.y) / (mx.y - mn.y), dx = p[0] - ex.c[0], dz = p[2] - ex.c[1];
    let rr, nx, nz;
    if (!ex.modo) { rr = Math.hypot(dx, dz) || 1; nx = dx / rr; nz = dz / rr; }
    else { const qx = Math.abs(dx) / ex.d[0], qz = Math.abs(dz) / ex.d[1]; rr = Math.max(qx, qz); nx = qx > qz ? Math.sign(dx) : 0; nz = qx > qz ? 0 : Math.sign(dz); }
    const fora = suave(ex.r[0], ex.r[1], rr) * suave(0.04, 0.14, ny) * E.ex;
    return V3(nx * fora * ex.dist, ny * 0.3 * fora, nz * fora * ex.dist);
  }
  const matsCache = {};
  const descartar = [];
  function material(orig, peca) {
    const chaveM = orig.name + (peca ? '|p' : '');
    if (matsCache[chaveM]) return matsCache[chaveM];
    const vidro = orig.name === 'vidro';
    const m = new THREE.MeshStandardMaterial({
      color: orig.color, metalness: vidro ? 0.2 : 0.18, roughness: vidro ? 0.1 : 0.55,
      transparent: vidro, opacity: vidro ? 0.45 : 1, depthWrite: !vidro, side: THREE.DoubleSide,
    });
    if (peca) {
      m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, U);
        s.vertexShader = s.vertexShader.replace('#include <common>', SHADER_TOPO).replace('#include <project_vertex>', SHADER_POS);
      };
      m.customProgramCacheKey = () => 'celula-peca';
    }
    descartar.push(m);
    return (matsCache[chaveM] = m);
  }

  /* ---------- grupos móveis do modelo (mesa, posicionadores, barreiras, teto) ---------- */
  const grupos = {};
  function grupo(nome) {
    if (!grupos[nome]) { const g = new THREE.Group(); g.matrixAutoUpdate = false; g.name = nome; scene.add(g); grupos[nome] = g; }
    return grupos[nome];
  }
  // rotação em torno de um eixo ('x' ou 'y') que passa pelo ponto p
  function pivo(eixo, p, ang) {
    const r = eixo === 'x' ? M4().makeRotationX(ang) : M4().makeRotationY(ang);
    return M4().makeTranslation(p[0], p[1], p[2]).multiply(r).multiply(M4().makeTranslation(-p[0], -p[1], -p[2]));
  }

  /* ---------- peças de trabalho e cordões ---------- */
  const matChapa = new THREE.MeshStandardMaterial({ color: 0x9aa1ab, metalness: 0.75, roughness: 0.35 });
  descartar.push(matChapa);
  // o: comp (x), larg (z), alma (altura da nervura), oz (posição da nervura), lado (-1/+1: lado do cordão), cordao (comprimento), troca ('afunda' ou 'iça')
  function peca(pai, o) {
    const g = new THREE.Group(); pai.add(g);
    const base = new THREE.Mesh(new THREE.BoxGeometry(o.comp, 0.012, o.larg), matChapa); base.position.y = 0.006; g.add(base);
    const alma = new THREE.Mesh(new THREE.BoxGeometry(o.comp * 0.92, o.alma, 0.012), matChapa); alma.position.set(0, 0.012 + o.alma / 2, o.oz); g.add(alma);
    const mc = new THREE.MeshStandardMaterial({ color: 0x4a4d52, metalness: 0.5, roughness: 0.5, emissive: 0xff7a1a, emissiveIntensity: 0 });
    descartar.push(mc);
    const cordao = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 1, 10), mc);
    cordao.rotation.z = Math.PI / 2; cordao.visible = false; g.add(cordao);
    const zc = o.oz + o.lado * (0.006 + 0.004), L = o.cordao;
    const ini = V3(-L / 2, 0.016, zc), fim = V3(L / 2, 0.016, zc);
    const e = {
      g, ini, fim, cordao, mc, calor: 0, troca: 0, sobe: 0, modoTroca: o.troca,
      ponto: (f) => ini.clone().lerp(fim, f).applyMatrix4(g.matrixWorld),
      centro: (h = 0.2) => V3(0, h, o.oz).applyMatrix4(g.matrixWorld),
      cordaoAte(f) { const len = Math.max(0.0001, L * f); cordao.scale.set(1, len, 1); cordao.position.set(-L / 2 + len / 2, 0.016, zc); cordao.visible = true; },
    };
    e.base = g.position.clone();
    return e;
  }
  // marcação luminosa de uma estação
  function marca(pai, w, h, y, pos) {
    const m = new THREE.MeshBasicMaterial({ map: texturaMoldura(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xff4d57 });
    descartar.push(m);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.rotation.x = -Math.PI / 2;
    if (pos) p.position.set(pos[0], y, pos[2]); else p.position.y = y;
    pai.add(p);
    return m;
  }
  // feixes da cortina de luz: pares de colunas [[x, z], [x, z]]
  const feixes = [];
  function cortina(pares, y0, n, dy) {
    pares.forEach(([a, b]) => {
      for (let i = 0; i < n; i++) {
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const m = new THREE.MeshBasicMaterial({ color: 0xff3846, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        descartar.push(m);
        const l = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.007), m);
        l.position.set((a[0] + b[0]) / 2, y0 + i * dy, (a[1] + b[1]) / 2); l.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
        scene.add(l); feixes.push({ l, i });
      }
    });
  }

  /* ---------- sequência de produção (robô, mesa, barreiras...) ---------- */
  const JR = { t1: 0, a2: 0, a3: 0, a5: 0 };   // juntas atuais
  const JT = { t1: 0, a2: 0, a3: 0, a5: 0 };   // pose de descanso (fora da produção)
  const ciclo = { lista: [], i: 0, t0: 0, fase: {}, ligado: false, de: null, alvo: null };
  const desdobra = (a, ref) => { const r = { ...a }; r.t1 = ref.t1 + Math.atan2(Math.sin(a.t1 - ref.t1), Math.cos(a.t1 - ref.t1)); return r; };
  const F = {
    // leva o robô até uma pose (calculada no início da fase); "junto" anima outra coisa ao mesmo tempo
    ir: (pose, dur, junto, extra) => Object.assign({ tipo: 'ir', pose, dur, junto }, extra),
    soldar: (e, dur, s) => ({
      tipo: 'soldar', dur, est: s, trabalho: true,
      ini() { e.calor = 1; e.cordaoAte(0); },
      passo(k, t) {
        const q = e.ponto(k);
        Object.assign(JR, desdobra(ik(q.x, q.y + 0.002 * Math.sin(t * 40), q.z, PHI + 0.05 * Math.sin(t * 9)), JR));
        e.cordaoAte(k); e.calor = 1; arcoEst = e; return true;
      },
    }),
    acao: (dur, fn, extra) => Object.assign({ tipo: 'acao', dur, fn }, extra),
    ja: (fn) => ({ tipo: 'acao', dur: 0, fn }),
  };
  let arcoEst = null;
  function entrar(agora) {
    const f = ciclo.lista[ciclo.i]; ciclo.fase = f; ciclo.t0 = agora; ciclo.de = { ...JR }; ciclo.alvo = null;
    if (f.ini) f.ini(agora);
  }
  function cicloPasso(agora, t) {
    let arcoOn = false, guarda = 0;
    while (ciclo.ligado && guarda++ < 20) {
      const f = ciclo.fase, k = f.dur ? Math.min(1, (agora - ciclo.t0) / (f.dur * 1000)) : 1;
      if (f.tipo === 'ir') {
        if (!ciclo.alvo) ciclo.alvo = desdobra(f.pose(), ciclo.de);
        const e = ease.io(k); for (const p in JR) JR[p] = ciclo.de[p] + (ciclo.alvo[p] - ciclo.de[p]) * e;
        if (f.junto) f.junto(e);
      } else if (f.tipo === 'soldar') arcoOn = f.passo(k, t);
      else if (f.tipo === 'acao') f.fn(k);
      if (k < 1) break;
      ciclo.i = (ciclo.i + 1) % ciclo.lista.length; entrar(agora);
    }
    return arcoOn;
  }

  /* ---------- perfil da célula ---------- */
  let atual = -1;
  const kit = {
    scene, E, tw, cam, F, grupo, pivo, peca, marca, cortina,
    fase: () => (E.solda ? ciclo.fase : {}),
    atual: () => atual,
    acima: (e, f, h = 0.14) => { const q = e.ponto(f); return ik(q.x, q.y + h, q.z, PHI); },
    no: (e, f) => { const q = e.ponto(f); return ik(q.x, q.y, q.z, PHI); },
    descanso: (pose, idle) => { if (pose) Object.assign(JT, pose); tw(E, { idle }, 1.2); },
  };
  const cfg = fabricaPerfil(kit);
  U.uEx.value.set(cfg.expl.c[0], cfg.expl.c[1], cfg.expl.d[0], cfg.expl.d[1]);
  U.uEx2.value.set(cfg.expl.modo, cfg.expl.r[0], cfg.expl.r[1], cfg.expl.dist);
  ciclo.lista = cfg.ciclo;

  /* ---------- chão ---------- */
  const PISO = -0.05;
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: texturaGrade(), transparent: true, depthWrite: false }));
  chao.rotation.x = -Math.PI / 2; chao.position.set(cfg.chao[0], PISO, cfg.chao[1]); scene.add(chao);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(cfg.sombra[0], cfg.sombra[1]), new THREE.MeshBasicMaterial({ map: texturaRadial('rgba(0,0,0,0.7)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }));
  sombra.rotation.x = -Math.PI / 2; sombra.position.set(cfg.chao[0], PISO + 0.002, cfg.chao[1]); scene.add(sombra);
  descartar.push(chao.material, sombra.material);

  /* ---------- robô: separado em elos pelo centro de cada peça ---------- */
  const { J1, J2, J3, J5, PONTA } = cfg.robo;
  const PHI = RAD(cfg.robo.PHI);
  const pecasRobo = [];     // { malha, base (matriz original), elo }
  const rotX = (p, a) => M4().makeTranslation(0, p.y, p.z).multiply(M4().makeRotationX(a)).multiply(M4().makeTranslation(0, -p.y, -p.z));
  function matrizesElos(j) {
    const m1 = M4().makeTranslation(J1.x, 0, J1.z).multiply(M4().makeRotationY(j.t1)).multiply(M4().makeTranslation(-J1.x, 0, -J1.z));
    const m2 = m1.clone().multiply(rotX(J2, j.a2));
    const m3 = m2.clone().multiply(rotX(J3, j.a3));
    const m4 = m3.clone().multiply(rotX(J5, j.a5));
    return [M4(), m1, m2, m3, m4];
  }
  /* cabos que passam de um elo para outro (ex.: mangueira do alimentador de arame até o tambor).
     O cabo é a própria peça do modelo (achada pelo centro e, se dada, pela cor), deformada a cada quadro.
       elos: [e0, e1, ...]  elos por onde o cabo passa, na ordem
       pontas: [p0, p1]     com dois elos: cada vértice segue o elo da ponta mais próxima e o meio se dobra
       trecho(x, y, z)      ou: posição no cabo (0 = elos[0], 1 = elos[1], 2 = elos[2]...) na pose do modelo */
  const cabos = (cfg.cabos || []).map((c) => ({ ...c, pos: [], nor: [] }));
  function separaCabos(o, mn, mx) {
    const geo = o.geometry, pc = geo.attributes._peca;
    if (!cabos.length || !pc || !geo.index) return;
    const cor = o.material.color.getHexString(), idx = geo.index.array, fica = [];
    const P = geo.attributes.position, N = geo.attributes.normal, nm = new THREE.Matrix3().getNormalMatrix(o.matrixWorld);
    const passo = [0, 1, 2].map((a) => (mx.getComponent(a) - mn.getComponent(a)) / 255 * 0.6 + 0.002);
    const w = new THREE.Vector3();
    for (let k = 0; k < idx.length; k += 3) {
      const v = idx[k], c0 = [pc.getX(v), pc.getY(v), pc.getZ(v)].map((n, a) => mn.getComponent(a) + n * (mx.getComponent(a) - mn.getComponent(a)));
      const c = cabos.find((c) => (!c.cor || c.cor === cor) && c.peca.every((p, a) => Math.abs(p - c0[a]) < passo[a]));
      if (!c) { fica.push(idx[k], idx[k + 1], idx[k + 2]); continue; }
      for (let j = 0; j < 3; j++) {
        w.fromBufferAttribute(P, idx[k + j]).applyMatrix4(o.matrixWorld); c.pos.push(w.x, w.y, w.z);
        w.fromBufferAttribute(N, idx[k + j]).applyMatrix3(nm).normalize(); c.nor.push(w.x, w.y, w.z);
      }
      c.material = o.material;
    }
    if (fica.length !== idx.length) { geo.setIndex(fica); geo.index.needsUpdate = true; }
  }
  function montaCabos() {
    for (const c of cabos) {
      if (!c.pos.length) { console.warn('cabo não encontrado no modelo', c.peca); continue; }
      c.base = new Float32Array(c.pos); c.nBase = new Float32Array(c.nor); c.pos = c.nor = null;
      const n = c.base.length / 3; c.seg = new Uint8Array(n); c.peso = new Float32Array(n);
      const p = new THREE.Vector3(), ult = c.elos.length - 1;
      const A = c.pontas && V3(...c.pontas[0]), B = c.pontas && V3(...c.pontas[1]);
      for (let i = 0; i < n; i++) {
        p.fromArray(c.base, i * 3);
        let s;
        if (c.trecho) s = c.trecho(p.x, p.y, p.z);
        else { const da = p.distanceTo(A), db = p.distanceTo(B), u = da / (da + db); s = u * u * (3 - 2 * u); }
        s = Math.max(0, Math.min(ult, s));
        const g = Math.min(ult - 1, Math.floor(s)); c.seg[i] = Math.max(0, g); c.peso[i] = ult ? s - c.seg[i] : 0;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(c.base), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(c.nBase), 3));
      c.malha = new THREE.Mesh(g, material(c.material, false)); c.malha.frustumCulled = false; scene.add(c.malha);
      descartar.push(g);
    }
  }
  function moveCabos(ME, dy) {
    for (const c of cabos) {
      if (!c.malha) continue;
      const Ms = c.elos.map((e) => ME[e].elements);
      const P = c.malha.geometry.attributes.position.array, N = c.malha.geometry.attributes.normal.array, B0 = c.base, N0 = c.nBase;
      for (let i = 0, n = c.peso.length; i < n; i++) {
        const k = i * 3, x = B0[k], y = B0[k + 1], z = B0[k + 2], w = c.peso[i];
        const a = Ms[c.seg[i]], b = Ms[Math.min(Ms.length - 1, c.seg[i] + 1)];
        const ax = a[0] * x + a[4] * y + a[8] * z + a[12], ay = a[1] * x + a[5] * y + a[9] * z + a[13], az = a[2] * x + a[6] * y + a[10] * z + a[14];
        const bx = b[0] * x + b[4] * y + b[8] * z + b[12], by = b[1] * x + b[5] * y + b[9] * z + b[13], bz = b[2] * x + b[6] * y + b[10] * z + b[14];
        P[k] = ax + (bx - ax) * w; P[k + 1] = ay + (by - ay) * w + dy; P[k + 2] = az + (bz - az) * w;
        const nx = N0[k], ny = N0[k + 1], nz = N0[k + 2];
        const ux = a[0] * nx + a[4] * ny + a[8] * nz, uy = a[1] * nx + a[5] * ny + a[9] * nz, uz = a[2] * nx + a[6] * ny + a[10] * nz;
        const vx = b[0] * nx + b[4] * ny + b[8] * nz, vy = b[1] * nx + b[5] * ny + b[9] * nz, vz = b[2] * nx + b[6] * ny + b[10] * nz;
        N[k] = ux + (vx - ux) * w; N[k + 1] = uy + (vy - uy) * w; N[k + 2] = uz + (vz - uz) * w;
      }
      c.malha.geometry.attributes.position.needsUpdate = true; c.malha.geometry.attributes.normal.needsUpdate = true;
    }
  }
  // geometria no plano do braço (pose do modelo): q = distância horizontal ao eixo J1, y = altura
  const P2 = { q: J2.z - J1.z, y: J2.y };
  const A1v = { q: J3.z - J2.z, y: J3.y - J2.y }, L1 = Math.hypot(A1v.q, A1v.y), A0 = Math.atan2(A1v.y, A1v.q);
  const L2v = { q: J5.z - J3.z, y: J5.y - J3.y }, L2 = Math.hypot(L2v.q, L2v.y), G0 = Math.atan2(L2v.y, L2v.q);
  const FERR = { q: PONTA.z - J5.z, y: PONTA.y - J5.y }, LF = Math.hypot(FERR.q, FERR.y), B0 = Math.atan2(FERR.y, FERR.q);
  // cinemática inversa: bico da tocha em (x, y, z) com a tocha inclinada phi (rad, negativo = para baixo)
  function ik(x, y, z, phi) {
    const t1 = Math.atan2(x - J1.x, z - J1.z), r = Math.hypot(x - J1.x, z - J1.z);
    const wq = r - LF * Math.cos(phi), wy = y - LF * Math.sin(phi);
    const dq = wq - P2.q, dy = wy - P2.y, D = Math.hypot(dq, dy);
    const ce = Math.max(-1, Math.min(1, (D * D - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
    const e = Math.acos(ce);
    const a1 = Math.atan2(dy, dq) + Math.atan2(L2 * Math.sin(e), L1 + L2 * Math.cos(e));   // ângulo do braço
    const a2 = A0 - a1;
    const a3 = G0 - (a1 - e) - a2;
    const a5 = B0 - phi - a2 - a3;
    return { t1, a2, a3, a5 };
  }

  /* ---------- arco, faíscas e fumaça ---------- */
  const arcoLuz = new THREE.PointLight(0xb8d4ff, 0, 3.5, 1.6); scene.add(arcoLuz);
  const arcoSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texturaRadial('rgba(235,245,255,1)', 'rgba(120,170,255,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  scene.add(arcoSprite); descartar.push(arcoSprite.material);
  const NF = 260;
  const fPos = new Float32Array(NF * 3), fCor = new Float32Array(NF * 3), fVel = new Float32Array(NF * 3), fVida = new Float32Array(NF), fChao = new Float32Array(NF);
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3)); fGeo.setAttribute('color', new THREE.BufferAttribute(fCor, 3));
  const faiscas = new THREE.Points(fGeo, new THREE.PointsMaterial({ size: 0.034, map: texturaRadial('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  faiscas.frustumCulled = false; scene.add(faiscas); descartar.push(faiscas.material, fGeo);
  let fProx = 0;
  function soltaFaisca(p, chaoY) {
    const i = fProx; fProx = (fProx + 1) % NF;
    fPos[i * 3] = p.x; fPos[i * 3 + 1] = p.y; fPos[i * 3 + 2] = p.z; fChao[i] = chaoY;
    const ang = Math.random() * Math.PI * 2, v = 0.5 + Math.random() * 1.6, up = 0.4 + Math.random() * 1.4;
    fVel[i * 3] = Math.cos(ang) * v; fVel[i * 3 + 1] = up; fVel[i * 3 + 2] = Math.sin(ang) * v;
    fVida[i] = 0.25 + Math.random() * 0.6;
  }
  // fumaça: sobe do arco (sem teto) ou sai pelas chaminés da exaustão (com teto)
  const texFumaca = texturaRadial('rgba(210,215,228,0.9)', 'rgba(210,215,228,0)');
  const fumaca = Array.from({ length: 40 }, () => {
    const m = new THREE.SpriteMaterial({ map: texFumaca, transparent: true, depthWrite: false, opacity: 0 });
    const s = new THREE.Sprite(m); s.visible = false; scene.add(s); descartar.push(m);
    return { s, vida: 1, vel: V3(0, 0, 0), tam: 0.2, cresce: 0.8, forca: 0.3 };
  });
  let fuProx = 0, fuAcum = 0;
  function soltaFumaca(p, chamine) {
    const f = fumaca[fuProx]; fuProx = (fuProx + 1) % fumaca.length;
    f.s.position.copy(p); f.vida = 0; f.s.visible = true;
    f.vel.set((Math.random() - 0.5) * 0.12, chamine ? 0.55 + Math.random() * 0.25 : 0.22 + Math.random() * 0.12, (Math.random() - 0.5) * 0.12);
    f.tam = chamine ? 0.22 : 0.06; f.cresce = chamine ? 1.3 : 0.45; f.forca = chamine ? 0.42 : 0.28;
  }

  /* ---------- rótulos (HTML sobre o canvas) ---------- */
  const ROTULOS = cfg.rotulos.map((r) => {
    const el = document.createElement('div'); el.className = 'rb-rotulo' + (r.grande ? ' c3-angulo' : '');
    el.innerHTML = '<i></i><span>' + (r.est != null ? '<b>' + r.t + '</b><em></em>' : r.t) + '</span>';
    caixaRot.appendChild(el); return Object.assign(r, { el, op: 0, em: el.querySelector('em') });
  });

  /* ---------- carregamento ---------- */
  const celula = new THREE.Group(); scene.add(celula);
  function carregar(url) {
    return new Promise((ok, erro) => {
      new GLTFLoader().load(url, (g) => {
        const cx = (g.parser.json.extras || {}).caixa || [-2, -0.05, -0.2, 2, 2.3, 2.6];
        U.uMin.value.set(cx[0], cx[1], cx[2]); U.uMax.value.set(cx[3], cx[4], cx[5]);
        g.scene.updateMatrixWorld(true);
        const raiz = g.scene.getObjectByName('celula');
        const rob = g.scene.getObjectByName('robo');
        if (!raiz || !rob) { erro(new Error('modelo sem os grupos esperados')); return; }
        const mn = U.uMin.value, mx = U.uMax.value;
        raiz.children.forEach((gr) => {
          if (gr.name === 'robo') return;
          const destino = gr.name === 'estrutura' ? celula : grupo(gr.name);
          gr.traverse((o) => {
            if (!o.isMesh) return;
            separaCabos(o, mn, mx);
            const m = new THREE.Mesh(o.geometry, material(o.material, true));
            m.matrixAutoUpdate = false; m.matrix.copy(o.matrixWorld); m.frustumCulled = false; destino.add(m);
          });
        });
        // o robô é dividido em elos (cada triângulo vai para o elo da sua peça)
        rob.traverse((o) => {
          if (!o.isMesh) return;
          separaCabos(o, mn, mx);
          const geo = o.geometry, pc = geo.attributes._peca, idx = geo.index.array;
          const listas = Array.from({ length: 5 }, () => []);
          for (let k = 0; k < idx.length; k += 3) {
            const v = idx[k];
            const e = cfg.robo.elo(mn.x + pc.getX(v) * (mx.x - mn.x), mn.y + pc.getY(v) * (mx.y - mn.y), mn.z + pc.getZ(v) * (mx.z - mn.z));
            listas[e].push(idx[k], idx[k + 1], idx[k + 2]);
          }
          listas.forEach((l, e) => {
            if (!l.length) return;
            const ng = new THREE.BufferGeometry();
            ng.setAttribute('position', geo.attributes.position); ng.setAttribute('normal', geo.attributes.normal);
            ng.setIndex(l);
            const m = new THREE.Mesh(ng, material(o.material, false));
            m.matrixAutoUpdate = false; m.frustumCulled = false; scene.add(m);
            pecasRobo.push({ malha: m, base: o.matrixWorld.clone(), elo: e });
          });
        });
        montaCabos();
        if (grupos.teto) grupos.teto.visible = false;
        redimensionar(); ro = new ResizeObserver(redimensionar); ro.observe(cena);
        renderer.setAnimationLoop(quadro);
        ok();
      }, undefined, erro);
    });
  }
  let ro = null;

  function redimensionar() {
    const w = W(), h = H(); if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // no computador a célula fica à direita do texto; no celular, na parte de cima
    if (w > 900) camera.setViewOffset(w, h, -w * 0.17, h * 0.02, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    camera.fov = w > 900 ? 30 : 42;
    camera.updateProjectionMatrix();
  }

  let visivel = true;
  const ioVis = new IntersectionObserver((es) => { visivel = es[0].isIntersecting; }); ioVis.observe(cena);

  /* ---------- teto: escolha do visitante (Com teto / Sem teto) ---------- */
  let tetoEscolha = false, tetoForcado = null;
  function aplicaTeto() {
    if (!cfg.teto) return;
    const on = tetoForcado != null ? tetoForcado : tetoEscolha;
    tw(E, { teto: on ? 1 : 0 }, on ? 1.6 : 1.2, { ease: on ? 'out' : 'io' });
    aoMudarTeto(on);
  }

  /* ---------- os passos ---------- */
  function irPara(i, primeira) {
    if (i === atual) return; const antes = atual; atual = i;
    cena.dataset.passo = i;
    tw(E, { ex: 0, est: 0, cort: 0, orbita: 0 }, 0.8);
    if (i !== 0 && E.mont > 0.001) { tw(E, { mont: 0 }, 1.2, { ease: 'out' }); tw(E, { robo: 0 }, 1.0, { ease: 'out' }); }
    if (i === 0 && (antes < 0 || primeira)) { E.mont = 1; E.robo = 1; tw(E, { mont: 0 }, 3.2, { ease: 'lin', delay: 0.2 }); tw(E, { robo: 0 }, 1.3, { delay: 2.4, ease: 'out' }); }
    else if (i === 0) tw(E, { mont: 0, robo: 0 }, 0.8);
    const soldando = cfg.soldaPassos.includes(i);
    if (soldando && !E.solda) { E.solda = 1; ciclo.ligado = true; ciclo.i = 0; entrar(performance.now()); }
    if (!soldando && E.solda) { E.solda = 0; ciclo.ligado = false; if (cfg.parar) cfg.parar(); }
    if (!soldando) kit.descanso(null, 0);
    // o passo do teto mostra a célula fechada e a vista explodida, aberta; nos outros vale a escolha do visitante
    const noPasso = (f) => cfg.rotulos.some((r) => f(r) && r.passos.includes(i));
    tetoForcado = noPasso((r) => r.teto) ? true : noPasso((r) => r.ex) ? false : null;
    aplicaTeto();
    cfg.irPara(i, antes);
  }
  function teto(on) { tetoEscolha = on; tetoForcado = null; aplicaTeto(); }

  /* ---------- quadro a quadro ---------- */
  const v = new THREE.Vector3(), ponta = new THREE.Vector3();
  let ultimo = performance.now();
  function quadro(agora) {
    const dtReal = Math.min(2, (agora - ultimo) / 1000), dt = Math.min(0.05, dtReal); ultimo = agora;
    if (!visivel) return;
    atualizaTweens(agora);
    const t = agora / 1000;

    U.uMont.value = E.mont; U.uExpl.value = E.ex;

    // partes móveis da célula (mesa, posicionadores, barreiras) e teto
    if (cfg.antes) cfg.antes(agora, dt, t);
    if (grupos.teto) {
      grupos.teto.visible = E.teto > 0.002;
      grupos.teto.matrix.makeTranslation(0, (1 - E.teto) * 3.2 + E.ex * 0.9, 0);
    }
    for (const n in grupos) grupos[n].matrixWorldNeedsUpdate = true;
    scene.updateMatrixWorld();

    // robô: ciclo de produção ou pose de descanso
    let arcoOn = false; arcoEst = null;
    if (E.solda && ciclo.ligado) arcoOn = cicloPasso(agora, t);
    else {
      const f = 1 - Math.exp(-dtReal * 2.5), id = E.idle;
      let alvo = { t1: JT.t1 + id * 0.25 * Math.sin(t * 0.4), a2: JT.a2 + id * 0.08 * Math.sin(t * 0.55), a3: JT.a3 + id * 0.1 * Math.sin(t * 0.5 + 1), a5: JT.a5 + id * 0.15 * Math.sin(t * 0.6) };
      const outro = cfg.alvoDescanso && cfg.alvoDescanso(t);
      if (outro) alvo = outro;
      alvo = desdobra(alvo, JR);
      for (const p in JR) JR[p] += (alvo[p] - JR[p]) * f;
    }
    const ME = matrizesElos(JR);
    const queda = E.robo > 0.001 ? M4().makeTranslation(0, (1 - ease.out(1 - E.robo)) * 4.5, 0) : null;
    for (const pr of pecasRobo) {
      pr.malha.matrix.multiplyMatrices(ME[pr.elo], pr.base);
      if (queda) pr.malha.matrix.premultiply(queda);
      pr.malha.matrixWorldNeedsUpdate = true;
    }
    moveCabos(ME, queda ? queda.elements[13] : 0);
    ponta.set(J1.x, PONTA.y, PONTA.z).applyMatrix4(ME[4]);

    // arco, faíscas e luz
    const flick = arcoOn ? 0.6 + 0.4 * Math.random() : 0;
    arcoLuz.position.copy(ponta); arcoLuz.intensity = flick * 9;
    arcoSprite.position.copy(ponta); arcoSprite.material.opacity = flick; arcoSprite.scale.setScalar(0.16 + flick * 0.2);
    if (arcoOn && !reduzido) { const cy = cfg.chaoFaisca(arcoEst); for (let n = 0; n < 6; n++) soltaFaisca(ponta, cy); }
    for (let i = 0; i < NF; i++) {
      if (fVida[i] <= 0) { fCor[i * 3] = fCor[i * 3 + 1] = fCor[i * 3 + 2] = 0; continue; }
      fVida[i] -= dt; fVel[i * 3 + 1] -= 9.8 * dt;
      fPos[i * 3] += fVel[i * 3] * dt; fPos[i * 3 + 1] += fVel[i * 3 + 1] * dt; fPos[i * 3 + 2] += fVel[i * 3 + 2] * dt;
      if (fPos[i * 3 + 1] < fChao[i]) { fPos[i * 3 + 1] = fChao[i]; fVel[i * 3 + 1] *= -0.35; fVel[i * 3] *= 0.6; fVel[i * 3 + 2] *= 0.6; }
      const b = Math.min(1, fVida[i] * 2.2);
      fCor[i * 3] = b; fCor[i * 3 + 1] = b * (0.55 + 0.4 * b); fCor[i * 3 + 2] = b * b * 0.5;
    }
    fGeo.attributes.position.needsUpdate = true; fGeo.attributes.color.needsUpdate = true;

    // fumaça
    if (arcoOn && !reduzido) {
      fuAcum += dt;
      const comTeto = cfg.teto && E.teto > 0.6;
      const intervalo = comTeto ? 0.16 : 0.12;
      while (fuAcum > intervalo) {
        fuAcum -= intervalo;
        if (comTeto) cfg.teto.chamines.forEach((c) => soltaFumaca(V3(c[0], c[1] + (1 - E.teto) * 3.2, c[2]), true));
        else if (E.teto < 0.3) soltaFumaca(ponta.clone().add(V3(0, 0.05, 0)), false);
      }
    }
    fumaca.forEach((f) => {
      if (!f.s.visible) return;
      f.vida += dt / 2.6; if (f.vida >= 1) { f.s.visible = false; return; }
      f.s.position.addScaledVector(f.vel, dt); f.vel.x += (Math.random() - 0.5) * dt * 0.2;
      f.s.scale.setScalar(f.tam + f.vida * f.cresce);
      f.s.material.opacity = f.forca * Math.min(1, f.vida * 6) * Math.pow(1 - f.vida, 1.4);
    });

    // estações: cordão esfriando e troca de peça
    cfg.estacoes.forEach((e) => {
      if (!(arcoOn && arcoEst === e)) e.calor = Math.max(0, e.calor - dt * 0.35);
      e.mc.emissiveIntensity = e.calor * e.calor * 2.4;
      if (e.troca && agora > e.troca) { e.troca = 0; e.sobe = 1; }
      if (e.sobe > 0) {
        e.sobe = Math.max(0, e.sobe - dt * 0.8);
        const f = e.sobe > 0.5 ? (1 - e.sobe) * 2 : e.sobe * 2;    // 0 → 1 → 0
        if (e.modoTroca === 'afunda') e.g.position.y = e.base.y - f * 0.14;
        else { e.g.position.y = e.base.y + f * 0.45; e.g.scale.setScalar(Math.max(0.001, 1 - f)); }
        if (e.sobe < 0.5) e.cordao.visible = false;
      }
    });
    if (cfg.quadro) cfg.quadro(agora, dt, t);

    // feixes da cortina de luz: uma onda que sobe
    feixes.forEach((f) => { f.l.material.opacity = E.cort * (0.18 + 0.82 * Math.pow(0.5 + 0.5 * Math.sin(t * 3.2 - f.i * 0.55), 6)); f.l.visible = E.cort > 0.01; });

    // câmera (com uma volta lenta quando "orbita")
    let cx = E.cx, cz = E.cz;
    if (E.orbita > 0) {
      const a = Math.sin(t * 0.12) * 0.28 * E.orbita, c = Math.cos(a), s = Math.sin(a);
      const x = (cx - E.ax) * c + (cz - E.az) * s, z = -(cx - E.ax) * s + (cz - E.az) * c; cx = E.ax + x; cz = E.az + z;
    }
    // tela em pé (celular): afasta a câmera para a célula caber na largura
    const afasta = camera.aspect < 1.2 ? Math.min(1.75, 1.0 / camera.aspect) : 1;
    camera.position.set(E.ax + (cx - E.ax) * afasta, E.ay + (E.cy - E.ay) * afasta, E.az + (cz - E.az) * afasta); alvoCam.set(E.ax, E.ay, E.az); camera.lookAt(alvoCam);

    renderer.render(scene, camera);

    // rótulos
    const w = W(), h = H();
    ROTULOS.forEach((r) => {
      const alvoOp = r.passos.includes(atual) && E.mont < 0.05 && (!r.teto || E.teto > 0.8) ? 1 : 0;
      r.op += (alvoOp - r.op) * (1 - Math.exp(-dtReal * 6));
      if (r.est != null && r.em) {
        let txt = '';
        if (E.solda) {
          const ex = cfg.estado && cfg.estado(r.est);
          txt = ex || (ciclo.fase.est === r.est && ciclo.fase.trabalho ? 'Soldando' : 'Carregando');
        }
        if (r.em.textContent !== txt) { r.em.textContent = txt; r.el.classList.toggle('c3-soldando', txt === 'Soldando'); r.el.classList.toggle('c3-carregando', txt === 'Carregando'); }
      }
      if (r.robo) v.copy(ponta).add(V3(0, 0.2, 0));
      else if (r.segue) v.copy(r.segue());
      else { v.set(...r.p); if (r.ex) v.add(deslocExpl(r.ex)); if (r.teto) v.y += (1 - E.teto) * 3.2; }
      v.project(camera);
      r.el.style.transform = 'translate(' + ((v.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - v.y) / 2 * h).toFixed(1) + 'px)';
      r.el.style.opacity = r.op.toFixed(3);
    });
  }

  function destruir() {
    renderer.setAnimationLoop(null);
    if (ro) ro.disconnect();
    ioVis.disconnect();
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    descartar.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    pmrem.dispose();
    renderer.dispose(); renderer.forceContextLoss();
    renderer.domElement.remove();
    caixaRot.innerHTML = '';
  }

  if (/debug/.test(location.search)) window.__cel = { E, JR, JT, ik, cam, ciclo, cfg, scene, camera, renderer, grupos, irPara: (i) => irPara(i), matrizesElos, pecasRobo, teto, cabos };
  return { carregar, irPara, teto, destruir };
}

/* ---------- texturas desenhadas em canvas ---------- */
function texturaRadial(c1, c2) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texturaMoldura() {
  const c = document.createElement('canvas'); c.width = 500; c.height = 400; const g = c.getContext('2d');
  const gr = g.createRadialGradient(250, 200, 20, 250, 200, 260); gr.addColorStop(0, 'rgba(255,255,255,0.28)'); gr.addColorStop(1, 'rgba(255,255,255,0.05)');
  g.fillStyle = gr; g.beginPath(); g.roundRect(8, 8, 484, 384, 26); g.fill();
  g.strokeStyle = 'rgba(255,255,255,1)'; g.lineWidth = 7; g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texturaGrade() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const passo = S / 32;
  for (let i = 0; i <= 32; i++) {
    g.strokeStyle = i % 4 === 0 ? 'rgba(140,155,230,0.32)' : 'rgba(140,155,230,0.12)'; g.lineWidth = i % 4 === 0 ? 2 : 1;
    g.beginPath(); g.moveTo(i * passo, 0); g.lineTo(i * passo, S); g.stroke();
    g.beginPath(); g.moveTo(0, i * passo); g.lineTo(S, i * passo); g.stroke();
  }
  g.globalCompositeOperation = 'destination-in';
  const gr = g.createRadialGradient(S / 2, S / 2, S * 0.05, S / 2, S / 2, S / 2); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
