/* =========================================================
   IMAJ — Robô 3D da seção "Manutenção e treinamento"
   Cada passo (uma rolada) dispara uma animação diferente:
   0 montagem · 1 diagnóstico (scanner) · 2 preventiva (vista explodida)
   3 corretiva (zoom no eixo 3) · 4 treinamento (programa de paletização)
   5 marcas (volta de apresentação)
   Os textos ficam no content.js (robotica.passos).
   ========================================================= */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MODELO = 'assets/3d/robo-crp.glb';
const sec = document.getElementById('robotica');
if (sec) iniciar();

/* ---------- geometria do robô (metros, eixo Y para cima, frente em +Z) ---------- */
const A = { y: 0.6117, z: 0.2433 };   // eixo 2 (braço)
const B = { y: 1.5628, z: 0.2433 };   // eixo 3 (antebraço)
const R1 = { y: 0.8778, z: -0.2573 }; // pino inferior da biela
const T1 = { y: 1.8244, z: 0.5681 };  // pino do tirante no triângulo
const F1 = { y: 1.5628, z: 1.2895 };  // pino do punho
const FL = { y: 1.388, z: 1.530 };    // centro do flange (eixo 4)
const L1 = B.y - A.y, L2 = F1.z - B.z;

function iniciar() {
  const cena = document.getElementById('rbCena');
  const passos = [...sec.querySelectorAll('.rb-passo')];
  const botoes = [...sec.querySelectorAll('.rb-prog button')];
  const N = passos.length;
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // sem WebGL: fica a versão estática (textos empilhados)
  try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return; } catch (e) { return; }
  sec.classList.add('rb-3d');

  /* ---------- passo atual pela rolagem ---------- */
  let passo = 0, motor = null;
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
  addEventListener('scroll', lerPasso, { passive: true });
  addEventListener('resize', lerPasso);

  // rolagem suave até um passo
  let anim = null;
  function rolarPara(y, dur = 750) {
    cancelAnimationFrame(anim);
    const y0 = scrollY, t0 = performance.now();
    const passoAnim = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scrollTo(0, y0 + (y - y0) * e);
      if (k < 1) anim = requestAnimationFrame(passoAnim);
    };
    anim = requestAnimationFrame(passoAnim);
  }
  botoes.forEach((b, i) => b.addEventListener('click', () => rolarPara(yDoPasso(i))));

  // no computador: cada rolada do mouse = um passo
  if (!reduzido && matchMedia('(pointer: fine)').matches) {
    let travado = 0;
    addEventListener('wheel', (e) => {
      const r = sec.getBoundingClientRect();
      if (r.top > 2 || r.bottom < innerHeight - 2 || Math.abs(e.deltaY) < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1, alvo = passo + dir;
      if (alvo < 0 || alvo >= N) return;                     // nas pontas, rola normalmente
      e.preventDefault();
      const agora = performance.now();
      if (agora < travado) { travado = Math.max(travado, agora + 180); return; }
      travado = agora + 1000;
      rolarPara(yDoPasso(alvo));
    }, { passive: false });
  }

  /* ---------- carrega o 3D quando a seção se aproxima ---------- */
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    try { motor = criarMotor(cena, reduzido); } catch (e) { falhar(e); return; }
    motor.carregar().then(() => { cena.classList.add('pronto'); motor.irPara(passo, true); }).catch(falhar);
  }, { rootMargin: '1000px 0px' });
  io.observe(sec);
  function falhar(e) { console.warn('Robô 3D indisponível:', e); sec.classList.remove('rb-3d'); motor = null; }
  lerPasso();
}

/* =========================================================
   MOTOR 3D
   ========================================================= */
function criarMotor(cena, reduzido) {
  const W = () => cena.clientWidth, H = () => cena.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.localClippingEnabled = true;
  cena.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);
  const alvoCam = new THREE.Vector3();

  // luzes
  scene.add(new THREE.HemisphereLight(0xb9c4ff, 0x0a0e24, 0.7));
  const chave = new THREE.DirectionalLight(0xffffff, 2.4); chave.position.set(-3, 5, 4); scene.add(chave);
  const contra = new THREE.PointLight(0xff6a73, 18, 10, 1.4); contra.position.set(2.2, 2.6, -2); scene.add(contra);
  const azul = new THREE.PointLight(0x4f6bff, 22, 10, 1.4); azul.position.set(-2.5, 0.8, -1.5); scene.add(azul);

  /* ---------- chão: grade que some nas bordas + sombra de contato ---------- */
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ map: texturaGrade(), transparent: true, depthWrite: false }));
  chao.rotation.x = -Math.PI / 2; scene.add(chao);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: texturaRadial('rgba(0,0,0,0.75)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }));
  sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.002; scene.add(sombra);
  const anel = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.66, 96), new THREE.MeshBasicMaterial({ color: 0xe8323c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  anel.rotation.x = -Math.PI / 2; anel.position.y = 0.004; scene.add(anel);

  /* ---------- materiais ---------- */
  const mat = {
    // cor única do robô (azul CRP). Troque o número para mudar a cor.
    azul: () => new THREE.MeshStandardMaterial({ color: 0x1f6fd1, metalness: 0.35, roughness: 0.34 }),
  };
  const TIPO = { base: 'azul', giro: 'azul', braco: 'azul', antebraco: 'azul', biela: 'azul', triangulo: 'azul', tirante: 'azul', punho: 'azul', flange: 'azul' };
  // posições "explodidas" (vista de manutenção) e de montagem (entrada)
  const EXPL = {
    base: [0, -0.22, 0], giro: [0, 0, 0], braco: [0, 0.2, 0.1], biela: [-0.15, 0.22, -0.3],
    antebraco: [0, 0.45, 0.18], triangulo: [0, 0.64, -0.16], tirante: [0.12, 0.8, 0.18], punho: [0, 0.45, 0.5], flange: [0, 0.2, 0.62],
  };
  const MONT = {
    base: [0, -1.2, 0], giro: [0, 2.6, 0], braco: [1.6, 2.4, 0.4], biela: [-1.8, 2.2, -0.6], antebraco: [1.4, 3.2, 1.2],
    triangulo: [-1.4, 3.4, -0.4], tirante: [-0.6, 3.8, 1.4], punho: [1.2, 3.6, 2.2], flange: [1.2, 3.0, 2.6],
  };
  const ORDEM = ['base', 'giro', 'braco', 'biela', 'antebraco', 'triangulo', 'tirante', 'punho', 'flange'];

  const corpos = {};            // nome -> { grupo, mat, cor, fantasma }
  const robo = new THREE.Group(); scene.add(robo);
  const fantasmas = new THREE.Group(); fantasmas.visible = false; scene.add(fantasmas);
  const planoSolido = new THREE.Plane(new THREE.Vector3(0, -1, 0), 100);
  const planoFantasma = new THREE.Plane(new THREE.Vector3(0, 1, 0), -100);

  /* ---------- estado animável ---------- */
  const E = {
    t1: 0, t2: 0, t3: 0, t4: 0,            // ângulos dos eixos
    ex: 0,                                  // vista explodida (0..1)
    scan: 100, scanVis: 0,                  // altura do scanner e visibilidade
    rot: 0,                                 // opacidade dos rótulos
    foco: 0, ok: 0,                         // corretiva: destaque e "resolvido"
    flut: 0,                                // peças flutuando (treinamento)
    idle: 0,                                // amplitude do "respirar"
    orbita: 0,                              // volta lenta da câmera
    anel: 0,
    cx: -3.4, cy: 2.0, cz: 3.8, ax: 0, ay: 0.95, az: 0.35,
  };
  const mt = {}; ORDEM.forEach((k) => mt[k] = 1);   // montagem por peça (1 = longe)

  /* ---------- tweens ---------- */
  let tweens = [];
  const ease = { io: (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, out: (k) => 1 - Math.pow(1 - k, 3), back: (k) => { const c = 1.5; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); } };
  function tw(obj, props, dur, op = {}) {
    if (reduzido) dur = Math.min(dur, 0.35);
    const t = { obj, from: {}, to: props, dur: dur * 1000, delay: (op.delay || 0) * (reduzido ? 0 : 1000), ease: ease[op.ease || 'io'], t0: performance.now(), done: op.done };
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
  const cam = (x, y, z, ax, ay, az, dur = 1.6, op) => tw(E, { cx: x, cy: y, cz: z, ax, ay, az }, dur, op);

  /* ---------- cinemática (barras paralelas do paletizador) ---------- */
  const M = () => new THREE.Matrix4();
  const rotX = (p, a) => M().makeTranslation(0, p.y, p.z).multiply(M().makeRotationX(a)).multiply(M().makeTranslation(0, -p.y, -p.z));
  const tr = (x, y, z) => M().makeTranslation(x, y, z);
  function cinematica(t1, t2, t3, t4) {
    const By = A.y + L1 * Math.cos(t2), Bz = A.z + L1 * Math.sin(t2);
    const dBy = By - B.y, dBz = Bz - B.z;
    const Fy = By - L2 * Math.sin(t3), Fz = Bz + L2 * Math.cos(t3);
    const dFy = Fy - F1.y, dFz = Fz - F1.z;
    const local = {
      base: M(), giro: M(), braco: rotX(A, t2), biela: rotX(R1, t2),
      antebraco: tr(0, dBy, dBz).multiply(rotX(B, t3)), triangulo: tr(0, dBy, dBz),
      tirante: tr(0, dBy, dBz).multiply(rotX(T1, t3)), punho: tr(0, dFy, dFz),
      flange: tr(0, dFy, dFz).multiply(tr(0, 0, FL.z)).multiply(M().makeRotationY(t4)).multiply(tr(0, 0, -FL.z)),
    };
    return { local, J1: M().makeRotationY(t1), cotovelo: new THREE.Vector3(0, By, Bz), flange: new THREE.Vector3(0, FL.y + dFy, FL.z + dFz) };
  }
  // cinemática inversa: centro do flange em (x, y, z) -> ângulos
  function ik(x, y, z) {
    const t1 = Math.atan2(x, z), r = Math.hypot(x, z);
    const py = y - (FL.y - F1.y) - A.y, pz = r - (FL.z - F1.z) - A.z;
    const d = Math.hypot(py, pz);
    const cD = Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
    const D = Math.acos(cD);
    const a1 = Math.atan2(pz, py) - Math.atan2(L2 * Math.sin(D), L1 + L2 * Math.cos(D));
    return { t1, t2: a1, t3: a1 + D - Math.PI / 2 };
  }

  /* ---------- rótulos (HTML sobre o canvas) ---------- */
  const caixaRot = document.getElementById('rbRotulos');
  const ROTULOS = [
    { corpo: 'giro', p: [-0.2, 0.62, -0.38], n: 'J1', t: 'Redutor do giro · graxa' },
    { corpo: 'braco', p: [0.33, A.y, A.z], n: 'J2', t: 'Motor e redutor do braço' },
    { corpo: 'antebraco', p: [-0.33, B.y, B.z], n: 'J3', t: 'Motor e redutor do antebraço' },
    { corpo: 'biela', p: [0.17, 1.35, -0.28], n: '', t: 'Rolamentos das barras' },
    { corpo: 'flange', p: [0, FL.y - 0.03, FL.z], n: 'J4', t: 'Flange · rolamento e vedação' },
  ].map((r) => { const el = document.createElement('div'); el.className = 'rb-rotulo'; el.innerHTML = '<i></i><span>' + (r.n ? '<b>' + r.n + '</b>' : '') + r.t + '</span>'; caixaRot.appendChild(el); return Object.assign(r, { el }); });
  const fim = document.createElement('div'); fim.className = 'rb-rotulo rb-alerta'; fim.innerHTML = '<i></i><span><b class="falha">Falha no eixo 3</b><b class="resolvida">Eixo 3 liberado</b></span>'; caixaRot.appendChild(fim);

  /* ---------- objetos extras: scanner e anel de falha ---------- */
  const scanner = new THREE.Group(); scene.add(scanner);
  const disco = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: texturaRadial('rgba(232,50,60,0.55)', 'rgba(232,50,60,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  disco.rotation.x = -Math.PI / 2; scanner.add(disco);
  const aro = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.27, 128), new THREE.MeshBasicMaterial({ color: 0xff5a63, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  aro.rotation.x = -Math.PI / 2; scanner.add(aro);

  const alarme = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.012, 12, 96), new THREE.MeshBasicMaterial({ color: 0xe8323c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  alarme.rotation.y = Math.PI / 2; scene.add(alarme);
  const alarme2 = alarme.clone(); alarme2.material = alarme.material.clone(); scene.add(alarme2);

  /* ---------- carregamento ---------- */
  function carregar() {
    return new Promise((ok, erro) => {
      new GLTFLoader().load(MODELO, (g) => {
        g.scene.updateMatrixWorld(true);
        g.scene.traverse((o) => {
          if (!o.isMesh || !TIPO[o.name]) return;
          const nome = o.name, m = mat[TIPO[nome]]();
          m.clippingPlanes = [planoSolido];
          const malha = new THREE.Mesh(o.geometry, m);
          malha.matrixAutoUpdate = false; malha.matrix.copy(o.matrixWorld);
          const grupo = new THREE.Group(); grupo.matrixAutoUpdate = false; grupo.add(malha); robo.add(grupo);
          const fm = new THREE.MeshBasicMaterial({ color: 0xff4d57, wireframe: true, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, clippingPlanes: [planoFantasma] });
          const fant = new THREE.Mesh(o.geometry, fm); fant.matrixAutoUpdate = false; fant.matrix.copy(o.matrixWorld);
          const gf = new THREE.Group(); gf.matrixAutoUpdate = false; gf.add(fant); fantasmas.add(gf);
          corpos[nome] = { grupo, gf, mat: m, cor: m.color.clone() };
        });
        if (!corpos.giro) { erro(new Error('modelo sem as peças esperadas')); return; }
        redimensionar(); new ResizeObserver(redimensionar).observe(cena);
        renderer.setAnimationLoop(quadro);
        ok();
      }, undefined, erro);
    });
  }

  function redimensionar() {
    const w = W(), h = H(); if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // no computador o robô fica à direita do texto; no celular, na parte de cima
    if (w > 900) camera.setViewOffset(w, h, -w * 0.17, h * 0.05, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    camera.fov = w > 900 ? 32 : 44;
    camera.updateProjectionMatrix();
  }

  // só desenha quando a seção está na tela
  let visivel = true;
  new IntersectionObserver((es) => { visivel = es[0].isIntersecting; }).observe(cena);

  /* ---------- os 6 passos ---------- */
  let atual = -1, tPasso = 0;
  function irPara(i, primeira) {
    if (i === atual) return; const antes = atual; atual = i; tPasso = performance.now();
    // desliga o que é exclusivo de cada passo
    tw(E, { ex: 0, rot: 0, foco: 0, ok: 0, scanVis: 0, flut: 0, orbita: 0, anel: 0 }, 0.8);
    cena.dataset.passo = i;
    if (i !== 0) ORDEM.forEach((k, n) => { if (mt[k] > 0.001) tw(mt, { [k]: 0 }, 1.0, { delay: n * 0.06, ease: 'out' }); });
    switch (i) {
      case 0: { // MONTAGEM: as peças descem e se encaixam
        const de = antes < 0 || primeira;
        if (de) ORDEM.forEach((k, n) => tw(mt, { [k]: 0 }, 1.5, { delay: 0.15 + n * 0.11, ease: 'back' }));
        else ORDEM.forEach((k) => tw(mt, { [k]: 0 }, 0.8));
        tw(E, { t1: -0.35, t2: 0.05, t3: -0.05, t4: 0, idle: 1, anel: 1 }, 1.6);
        cam(-3.5, 2.1, 3.9, 0, 0.95, 0.35, de ? 2.6 : 1.6);
        break;
      }
      case 1: { // DIAGNÓSTICO: scanner varre o robô de baixo para cima
        tw(E, { t1: 0.5, t2: 0.12, t3: -0.18, t4: 0, idle: 0.3 }, 1.4);
        cam(4.6, 1.8, 4.0, 0, 1.0, 0.45, 1.6);
        E.scan = -0.05; tw(E, { scanVis: 1 }, 0.4);
        tw(E, { scan: 2.15 }, 2.6, { delay: 0.4, ease: 'io' });
        break;
      }
      case 2: { // PREVENTIVA: vista explodida com os pontos de manutenção
        tw(E, { t1: -0.25, t2: 0, t3: 0, t4: 0, idle: 0.12 }, 1.2);
        tw(E, { ex: 1 }, 1.6, { delay: 0.2, ease: 'out' });
        tw(E, { rot: 1 }, 0.6, { delay: 1.2 });
        cam(-8.4, 2.9, 3.6, 0, 1.3, 0.62, 1.8);
        break;
      }
      case 3: { // CORRETIVA: zoom no eixo 3, alarme vermelho que vira verde
        tw(E, { t1: -0.25, t2: 0.18, t3: -0.12, t4: 0, idle: 0.08 }, 1.2);
        tw(E, { foco: 1 }, 0.8, { delay: 0.6 });
        tw(E, { ok: 1 }, 0.6, { delay: 2.6 });
        cam(-5.0, 2.6, 3.0, -0.1, 1.3, 0.45, 1.8);
        break;
      }
      case 4: { // TREINAMENTO: o robô se abre peça por peça e a câmera dá a volta
        tw(E, { t1: 0.3, t2: 0, t3: 0, t4: 0, idle: 0 }, 1.2);
        tw(E, { ex: 1.15 }, 1.8, { delay: 0.1, ease: 'out' });
        tw(E, { flut: 1, orbita: 1 }, 1.4, { delay: 0.6 });
        cam(-5.6, 3.0, 4.5, 0, 1.3, 0.5, 1.8);
        break;
      }
      case 5: { // MARCAS: volta de apresentação
        tw(E, { t1: 0, t2: 0.08, t3: -0.1, t4: 0, idle: 1, anel: 1 }, 1.4);
        tw(E, { orbita: 1 }, 1.2);
        cam(-4.2, 0.9, 4.8, 0, 1.05, 0.35, 1.8);
        break;
      }
    }
  }

  /* ---------- quadro a quadro ---------- */
  const v = new THREE.Vector3(), mTmp = new THREE.Matrix4(), q = new THREE.Quaternion();
  let ultimo = performance.now();
  function quadro(agora) {
    const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
    if (!visivel) return;
    atualizaTweens(agora);
    const t = agora / 1000;

    // "respirar" leve quando parado
    const id = E.idle;
    const j = { t1: E.t1 + id * 0.18 * Math.sin(t * 0.45), t2: E.t2 + id * 0.05 * Math.sin(t * 0.7), t3: E.t3 + id * 0.06 * Math.sin(t * 0.55 + 1), t4: E.t4 + id * 0.4 * Math.sin(t * 0.5) };
    if (E.orbita > 0) j.t1 += E.orbita * 0.6 * Math.sin(t * 0.6);

    const K = cinematica(j.t1, j.t2, j.t3, j.t4);
    for (const nome in corpos) {
      const c = corpos[nome], ex = EXPL[nome], mo = MONT[nome], m = mt[nome];
      const fl = E.flut * 0.06 * Math.sin(t * 1.3 + ORDEM.indexOf(nome) * 0.9);
      const off = tr(ex[0] * E.ex + mo[0] * m, ex[1] * E.ex + mo[1] * m + fl, ex[2] * E.ex + mo[2] * m);
      const g = c.grupo.matrix;
      if (nome === 'base') g.copy(off);
      else g.copy(K.J1).multiply(off).multiply(K.local[nome]);
      if (m > 0.001) { // giro durante a montagem
        mTmp.makeRotationY(m * 2.2 * (ORDEM.indexOf(nome) % 2 ? 1 : -1)); g.premultiply(mTmp);
      }
      c.grupo.matrixWorldNeedsUpdate = true;
      c.gf.matrix.copy(g); c.gf.matrixWorldNeedsUpdate = true;
      // corretiva: escurece o resto e acende o braço
      const destaque = nome === 'braco' || nome === 'antebraco';
      c.mat.color.copy(c.cor).multiplyScalar(1 - E.foco * (destaque ? 0 : 0.55));

    }

    // scanner
    planoSolido.constant = E.scanVis > 0.01 ? E.scan : 100;
    planoFantasma.constant = -(E.scanVis > 0.01 ? E.scan : 100);
    fantasmas.visible = E.scanVis > 0.01;
    scanner.visible = E.scanVis > 0.01; scanner.position.y = E.scan;
    disco.material.opacity = aro.material.opacity = E.scanVis * (0.75 + 0.25 * Math.sin(t * 9));
    if (atual === 1 && E.scan > 2.1 && !tweens.some((x) => x.to.scan !== undefined)) { // repete a varredura
      tw(E, { scan: -0.05 }, 2.2, { delay: 0.8 });
    } else if (atual === 1 && E.scan < 0 && !tweens.some((x) => x.to.scan !== undefined)) {
      tw(E, { scan: 2.15 }, 2.6, { delay: 0.6 });
    }

    // anel no chão
    anel.material.opacity = E.anel * (0.35 + 0.25 * Math.sin(t * 2));
    anel.scale.setScalar(1 + 0.04 * Math.sin(t * 2));

    // alarme no eixo 3
    v.set(-0.36, K.cotovelo.y, K.cotovelo.z).applyMatrix4(K.J1);
    alarme.position.copy(v); alarme2.position.copy(v);
    q.setFromRotationMatrix(K.J1); alarme.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)); alarme2.quaternion.copy(alarme.quaternion);
    const pulso = (t * 1.2) % 1;
    alarme.material.color.setRGB(0.91 * (1 - E.ok) + 0.18 * E.ok, 0.2 * (1 - E.ok) + 0.8 * E.ok, 0.24 * (1 - E.ok) + 0.44 * E.ok);
    alarme2.material.color.copy(alarme.material.color);
    alarme.material.opacity = E.foco * 0.9; alarme.scale.setScalar(1);
    alarme2.material.opacity = E.foco * (1 - pulso) * 0.8 * (1 - E.ok * 0.7); alarme2.scale.setScalar(1 + pulso * 0.9);

    // câmera
    let cx = E.cx, cz = E.cz;
    if (E.orbita > 0) { const a = t * 0.12 * E.orbita; const c = Math.cos(a), s = Math.sin(a); const x = cx * c + cz * s, z = -cx * s + cz * c; cx = x; cz = z; }
    camera.position.set(cx, E.cy, cz); alvoCam.set(E.ax, E.ay, E.az); camera.lookAt(alvoCam);

    renderer.render(scene, camera);

    // rótulos
    const w = W(), h = H();
    ROTULOS.forEach((r) => {
      v.set(...r.p).applyMatrix4(corpos[r.corpo].grupo.matrix).project(camera);
      r.el.style.transform = 'translate(' + ((v.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - v.y) / 2 * h).toFixed(1) + 'px)';
      r.el.style.opacity = E.rot;
    });
    v.copy(alarme.position).project(camera);
    fim.style.transform = 'translate(' + ((v.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - v.y) / 2 * h).toFixed(1) + 'px)';
    fim.style.opacity = E.foco; fim.classList.toggle('ok', E.ok > 0.5);
  }

  if (/debug/.test(location.search)) window.__robo = { E, cam, mt };
  return { carregar, irPara };
}

/* ---------- texturas desenhadas em canvas ---------- */
function texturaRadial(c1, c2) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texturaGrade() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const passo = S / 32;
  for (let i = 0; i <= 32; i++) {
    g.strokeStyle = i % 4 === 0 ? 'rgba(140,155,230,0.35)' : 'rgba(140,155,230,0.13)'; g.lineWidth = i % 4 === 0 ? 2 : 1;
    g.beginPath(); g.moveTo(i * passo, 0); g.lineTo(i * passo, S); g.stroke();
    g.beginPath(); g.moveTo(0, i * passo); g.lineTo(S, i * passo); g.stroke();
  }
  g.globalCompositeOperation = 'destination-in';
  const gr = g.createRadialGradient(S / 2, S / 2, S * 0.05, S / 2, S / 2, S / 2); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
