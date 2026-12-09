/* ============================================================
   LUCCA ECCLISSI — 3D FLIGHT VIEW
   A small bird flies a scroll-driven route past one floating
   island per project: dawn at take-off, night at the contact nest.
   ============================================================ */
import * as THREE from "three";
import { PROJECTS, I18N } from "./flight/data.js";
import { createBird } from "./flight/bird.js";
import { seeded, createSky, samplePalette, newPalette, createClouds, createParticles, createIsland } from "./flight/world.js";
import * as EA from "./flight/emblems-a.js";
import * as EB from "./flight/emblems-b.js";

const EMBLEMS = Object.assign({}, EA, EB);
const ISLAND_STYLE = {
  pin: { grass: "#8fd16a" },
  arcade: { grass: "#2a1a4a", rock: "#3a2a5a", leaves: ["#7d4bd1", "#ff3cd2", "#22e6ff"], trees: 3 },
  signature: { grass: "#9ad27a" },
  news: { grass: "#a6d86e" },
  gift: { grass: "#8fd16a", leaves: ["#ff9ad5", "#ffb7e0", "#6cbf5a"] },
  chat: { grass: "#86c45a" },
  conveyor: { grass: "#b8bfcc", rock: "#7a7088", trees: 2, radius: 7 },
  packer: { grass: "#c2c7d0", rock: "#7a7088", trees: 2, radius: 6.8 },
  beacon: { grass: "#86c45a", radius: 6.6, trees: 3, clear: 0.72 },
  bus: { grass: "#86c45a", trees: 4, clear: 0.68 }
};

const $ = (id) => document.getElementById(id);
const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const UP = new THREE.Vector3(0, 1, 0);
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const damp = (dt, rate) => 1 - Math.exp(-dt * rate);
const setLoader = (pct) => { const b = $("loaderBar"); if (b) b.style.width = pct + "%"; };

try {
  init();
} catch (err) {
  console.error("[flight]", err);
  window.__flightFail && window.__flightFail();
}

function init() {
  setLoader(45);

  /* ---------- renderer / scene / camera ---------- */
  const canvas = $("scene");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  const isSmall = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isSmall ? 1.5 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#ffb28a", 70, 380);
  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 2000);

  const sky = createSky();
  scene.add(sky.mesh);
  const hemi = new THREE.HemisphereLight("#ffffff", "#444466", 1.2);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#ffffff", 2.5);
  // soft sun shadows, centred on the island nearest to the bird
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(isSmall ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 320 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const castShadows = (obj) => obj.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = !o.material.transparent;
    o.receiveShadow = true;
  });

  /* ---------- route: one island per stop ---------- */
  const S = PROJECTS.length + 2;          // take-off + projects + nest
  const rnd = seeded(20161);
  const anchors = [];
  for (let k = 0; k < S; k++) anchors.push(new THREE.Vector3(Math.sin(k * 1.15) * 20, Math.sin(k * 0.8) * 4, -k * 66));
  const dirAt = (k) => {
    const a = anchors[Math.max(0, k - 1)], b = anchors[Math.min(S - 1, k + 1)];
    return new THREE.Vector3().subVectors(b, a).setY(0).normalize();
  };
  const rightAt = (k) => new THREE.Vector3().crossVectors(dirAt(k), UP).normalize();

  const islands = [];      // { group, emblem, baseY, focus, side }
  const birdStops = [];    // where the bird is at each stop

  // take-off island with the desk
  {
    const dir = dirAt(0), right = rightAt(0);
    const group = createIsland(rnd, { radius: 6, grass: "#8fd16a", trees: 4, clear: 0.62 });
    const emblem = EMBLEMS.desk();
    group.add(emblem.group);
    group.position.copy(anchors[0]);
    group.lookAt(anchors[0].clone().add(right.clone().multiplyScalar(1)).add(dir.clone().multiplyScalar(0.7)));
    scene.add(group);
    group.updateMatrixWorld(true);
    const perch = emblem.perch.getWorldPosition(new THREE.Vector3());
    birdStops.push(perch.clone().add(new THREE.Vector3(0, 0.36, 0)));
    islands.push({ group, emblem, baseY: group.position.y, focus: perch.clone(), side: -1 });
  }

  // project islands
  PROJECTS.forEach((p, i) => {
    const k = i + 1;
    const side = k % 2 ? 1 : -1;                     // island to the right (+1) or left (−1) of the bird
    const style = ISLAND_STYLE[p.emblem] || {};
    const radius = style.radius || 6.4;
    const group = createIsland(rnd, Object.assign({ radius, clear: 0.62, trees: 4 }, style));
    const emblem = EMBLEMS[p.emblem]();
    group.add(emblem.group);
    group.position.copy(anchors[k]);
    const bird = anchors[k].clone().add(rightAt(k).multiplyScalar(-side * 11)).add(new THREE.Vector3(0, 5.2, 0));
    group.lookAt(bird.x, anchors[k].y, bird.z);     // emblem front (+Z) faces the passing bird
    scene.add(group);
    birdStops.push(bird);
    islands.push({ group, emblem, baseY: group.position.y, focus: anchors[k].clone().add(new THREE.Vector3(0, 2.6, 0)), side });
  });

  // final island with the nest tree
  let nestOut;
  {
    const k = S - 1, dir = dirAt(k);
    const group = createIsland(rnd, { radius: 8.5, grass: "#5fae5a", trees: 5, clear: 0.55 });
    const emblem = EMBLEMS.nestTree();
    group.add(emblem.group);
    group.position.copy(anchors[k]);
    group.lookAt(anchors[k].clone().sub(dir));
    scene.add(group);
    group.updateMatrixWorld(true);
    const perch = emblem.perch.getWorldPosition(new THREE.Vector3());
    nestOut = perch.clone().sub(anchors[k]).setY(0).normalize();
    birdStops.push(perch.clone().add(new THREE.Vector3(0, 0.3, 0)));
    islands.push({ group, emblem, baseY: group.position.y, focus: anchors[k].clone().add(new THREE.Vector3(0, 5, 0)), side: 1 });
  }

  // control points: stops + swoops in between + take-off climb + landing approach
  const pts = [];
  for (let k = 0; k < S; k++) {
    if (k === S - 1) pts.push(birdStops[k].clone().add(nestOut.clone().multiplyScalar(7)).add(new THREE.Vector3(0, 1.6, 0)));
    pts.push(birdStops[k].clone());
    if (k === 0) pts.push(birdStops[0].clone().add(dirAt(0).multiplyScalar(5)).add(new THREE.Vector3(0, 2.6, 0)));
    if (k < S - 2) {
      const mid = birdStops[k].clone().lerp(birdStops[k + 1], 0.5);
      mid.add(rightAt(k).multiplyScalar((rnd() - 0.5) * 18)).add(new THREE.Vector3(0, 5 + rnd() * 6, 0));
      pts.push(mid);
    }
  }
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  curve.arcLengthDivisions = 4000;

  // arc-length position (u) of each stop on the curve
  const stopU = [0];
  {
    const N = 4000, q = new THREE.Vector3();
    let from = 0;
    for (let k = 1; k < S - 1; k++) {
      let best = from, bestD = Infinity;
      for (let i = from; i <= N; i++) {
        const d = curve.getPointAt(i / N, q).distanceToSquared(birdStops[k]);
        if (d < bestD) { bestD = d; best = i; }
      }
      stopU.push(best / N);
      from = best + 1;
    }
    stopU.push(1);
  }

  // stop space s ∈ [0, S−1] → curve u, lingering near each stop
  function sToU(s) {
    const k = Math.min(S - 2, Math.floor(s));
    const f = s - k;
    const e = f - (0.82 * Math.sin(2 * Math.PI * f)) / (2 * Math.PI);
    return stopU[k] + (stopU[k + 1] - stopU[k]) * e;
  }

  setLoader(70);

  /* ---------- atmosphere ---------- */
  const clouds = createClouds(curve, rnd, { count: isSmall ? 34 : 52, seaCount: isSmall ? 150 : 230 });
  scene.add(clouds.mesh);
  const particles = createParticles(curve, rnd, isSmall ? 500 : 900);
  particles.uniforms.pr.value = renderer.getPixelRatio();
  scene.add(particles.points);

  /* ---------- bird ---------- */
  const bird = createBird();
  scene.add(bird.root);
  castShadows(bird.root);
  islands.forEach((isl) => castShadows(isl.group));

  /* ---------- easter egg: click the bird ---------- */
  // invisible, generous hit area so the small bird is easy to click
  const hitbox = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
  bird.root.add(hitbox);
  const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let trickStart = -10, eggClicks = 0, golden = false, audio = null;
  const featherGeo = new THREE.PlaneGeometry(0.16, 0.36);
  const feathers = [];

  function chirp() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.13].forEach((delay, i) => {
        const o = audio.createOscillator(), g = audio.createGain(), at0 = audio.currentTime + delay;
        o.type = "sine";
        o.frequency.setValueAtTime(2300 + i * 400, at0);
        o.frequency.exponentialRampToValueAtTime(3600 + i * 300, at0 + 0.08);
        g.gain.setValueAtTime(0.0001, at0);
        g.gain.exponentialRampToValueAtTime(0.05, at0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, at0 + 0.11);
        o.connect(g).connect(audio.destination);
        o.start(at0); o.stop(at0 + 0.12);
      });
    } catch (e) { /* no audio */ }
  }

  function featherBurst() {
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(featherGeo, new THREE.MeshStandardMaterial({ color: golden ? "#ffd34d" : bird.feathers[i % 2].color, side: THREE.DoubleSide, transparent: true }));
      m.position.copy(bird.root.position);
      m.userData = { v: new THREE.Vector3((Math.random() - 0.5) * 5, 1.5 + Math.random() * 3, (Math.random() - 0.5) * 5), spin: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6), life: 0 };
      scene.add(m);
      feathers.push(m);
    }
  }

  function toast(text) {
    let el = $("eggToast");
    if (!el) { el = document.createElement("div"); el.id = "eggToast"; el.className = "egg-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = text;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-on"), 3800);
  }

  function pickBird(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObject(hitbox, false).length > 0;
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (!pickBird(e)) return;
    trickStart = performance.now() / 1000;
    chirp();
    featherBurst();
    eggClicks++;
    if (eggClicks === 5) {
      golden = !golden;
      bird.setGolden(golden);
      toast(golden ? I18N[lang].eggGolden : I18N[lang].eggNormal);
      eggClicks = 0;
    }
  });
  if (finePointer) {
    canvas.addEventListener("pointermove", (e) => { canvas.style.cursor = pickBird(e) ? "pointer" : ""; }, { passive: true });
  }

  /* ---------- fixed camera poses for take-off and landing ---------- */
  const introPos = birdStops[0].clone().add(rightAt(0).multiplyScalar(6.4)).add(dirAt(0).multiplyScalar(5.4)).add(new THREE.Vector3(0, 1.8, 0));
  const introLook = birdStops[0].clone().add(rightAt(0).multiplyScalar(-1.2)).add(new THREE.Vector3(0, -0.4, 0));
  const endFocus = anchors[S - 1].clone().add(new THREE.Vector3(0, 5, 0));
  const endPos = endFocus.clone().add(nestOut.clone().multiplyScalar(28)).add(rightAt(S - 1).multiplyScalar(-7)).add(new THREE.Vector3(0, 2, 0));
  const endLook = endFocus.clone().add(new THREE.Vector3(0, 5, 0)).addScaledVector(nestOut, 2);

  /* ---------- UI ---------- */
  const ui = {
    intro: $("intro"), outro: $("outro"), card: $("pcard"), hint: $("hint"), next: $("nextBtn"),
    rail: $("rail"), counter: $("counter"), track: $("track"), lang: $("langToggle")
  };
  let lang = localStorage.getItem("le-lang") || ((navigator.language || "").slice(0, 2) === "pt" ? "pt" : "en");
  let shownCard = -1;

  const railBtns = [];
  for (let k = 0; k < S; k++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "rail__btn";
    const p = PROJECTS[k - 1];
    if (p) { b.style.setProperty("--c", p.color); if (p.kind === "personal") b.classList.add("is-personal"); }
    b.innerHTML = '<span class="rail__label"></span><span class="rail__dot"></span>';
    b.addEventListener("click", () => goTo(k));
    ui.rail.appendChild(b);
    railBtns.push(b);
  }

  // Long single words (e.g. "Posicionamento") can be wider than the card in the
  // display font: shrink the title only as much as needed so no word gets cut.
  function fitTitle() {
    const t = $("pcTitle");
    t.style.fontSize = "";
    let size = parseFloat(getComputedStyle(t).fontSize);
    while (t.scrollWidth > t.clientWidth + 1 && size > 16) {
      size -= 1;
      t.style.fontSize = size + "px";
    }
  }

  function renderCard(k) {
    const p = PROJECTS[k - 1];
    if (!p) return;
    const d = I18N[lang];
    ui.card.style.setProperty("--brand", p.color);
    $("pcIndex").textContent = String(k).padStart(2, "0") + " / " + String(PROJECTS.length).padStart(2, "0");
    const kind = $("pcKind");
    kind.textContent = p.kind === "personal" ? d.kindPersonal : d.kindClient;
    kind.classList.toggle("is-personal", p.kind === "personal");
    $("pcTitle").textContent = p.title[lang];
    fitTitle();
    $("pcDesc").textContent = p.desc[lang];
    $("pcTags").innerHTML = "";
    p.tags.forEach((t) => { const li = document.createElement("li"); li.textContent = t; $("pcTags").appendChild(li); });
    const link = $("pcLink");
    link.hidden = !p.url;
    if (p.url) { link.href = p.url; link.textContent = d.visit + " " + p.urlLabel + " ↗"; }
    ui.card.classList.toggle("side-left", k % 2 === 0);
    ui.card.classList.toggle("side-right", k % 2 === 1);
  }

  function applyLanguage(l) {
    lang = l;
    const d = I18N[l];
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    ui.lang.textContent = l === "en" ? "PT" : "EN";
    railBtns.forEach((b, k) => {
      const p = PROJECTS[k - 1];
      const label = p ? p.title[l] : k === 0 ? d.railStart : d.railEnd;
      b.querySelector(".rail__label").textContent = label;
      b.setAttribute("aria-label", label);
    });
    ui.next.setAttribute("aria-label", d.nextStop);
    if (shownCard > 0) renderCard(shownCard);
    localStorage.setItem("le-lang", l);
  }
  ui.lang.addEventListener("click", () => applyLanguage(lang === "en" ? "pt" : "en"));
  applyLanguage(lang);

  /* ---------- scroll → flight ---------- */
  let segPx = 0, maxScroll = 1;
  function layoutTrack() {
    segPx = Math.round(innerHeight * 1.15);
    ui.track.style.height = (segPx * (S - 1) + innerHeight) + "px";
    maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  }
  layoutTrack();

  const scrollS = () => Math.min(S - 1, Math.max(0, (scrollY / maxScroll) * (S - 1)));
  let pending = null, pendingTimer = 0;
  function goTo(k) {
    k = Math.max(0, Math.min(S - 1, k));
    pending = k;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(() => (pending = null), 1400);
    scrollTo({ top: (k / (S - 1)) * maxScroll, behavior: prefersReduced ? "auto" : "smooth" });
  }
  function step(delta) {
    const base = pending != null ? pending : Math.round(scrollS());
    goTo(base + delta);
  }
  ui.next.addEventListener("click", () => step(1));
  $("flyAgain").addEventListener("click", () => goTo(0));
  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (e.target && e.target.tagName) || "";
    const onControl = tag === "A" || tag === "BUTTON";
    if (["ArrowDown", "PageDown", "ArrowRight"].includes(e.key) || (e.key === " " && !onControl && !e.shiftKey)) { e.preventDefault(); step(1); }
    else if (["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key) || (e.key === " " && !onControl && e.shiftKey)) { e.preventDefault(); step(-1); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0); }
    else if (e.key === "End") { e.preventDefault(); goTo(S - 1); }
  });

  let mouseX = 0, mouseY = 0;
  if (finePointer && !prefersReduced) {
    addEventListener("pointermove", (e) => { mouseX = e.clientX / innerWidth - 0.5; mouseY = e.clientY / innerHeight - 0.5; }, { passive: true });
  }

  /* ---------- resize ---------- */
  let W = innerWidth, H = innerHeight;
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = W / H < 0.8 ? 68 : 55;
    camera.updateProjectionMatrix();
    layoutTrack();
    if (shownCard > 0) fitTitle();
  }
  addEventListener("resize", resize);
  document.fonts.ready.then(() => { if (shownCard > 0) fitTitle(); });
  resize();

  /* ---------- frame loop ---------- */
  const pal = newPalette();
  const P = new THREE.Vector3(), T = new THREE.Vector3(), T2 = new THREE.Vector3(), flatT = new THREE.Vector3();
  const chasePos = new THREE.Vector3(), chaseLook = new THREE.Vector3(), stopPos = new THREE.Vector3(), stopLook = new THREE.Vector3();
  const wantPos = new THREE.Vector3(), wantLook = new THREE.Vector3(), tmp = new THREE.Vector3(), right = new THREE.Vector3();
  const camLook = new THREE.Vector3(), camBase = new THREE.Vector3();
  let parX = 0, parY = 0;
  const sunDir = new THREE.Vector3();
  const cloudWhite = new THREE.Color("#ffffff"), cloudTint = new THREE.Color();

  let fs = scrollS(), lastFs = fs, roll = 0, speed = 0, viewX = 0, viewY = 0, started = false;
  let hintGone = fs > 0.15;
  let lastNow = performance.now(), elapsed = 0;
  const tick = () => { const now = performance.now(), d = (now - lastNow) / 1000; lastNow = now; return d; };
  const baseFlightPos = new THREE.Vector3();

  function frame() {
    const dt = Math.min(tick(), 0.05);
    const t = (elapsed += dt);

    // flight position follows the scroll with some inertia
    const target = scrollS();
    fs += (target - fs) * damp(dt, prefersReduced ? 12 : 3.2);
    if (Math.abs(target - fs) < 1e-4) fs = target;
    speed += ((Math.abs(fs - lastFs) / Math.max(dt, 1e-3)) - speed) * damp(dt, 6);
    lastFs = fs;
    const prog = fs / (S - 1);

    // bird on the curve
    const u = sToU(fs);
    curve.getPointAt(u, P);
    curve.getTangentAt(u, T);
    curve.getTangentAt(Math.min(1, u + 0.004), T2);
    const fold = Math.max(1 - smooth(0, 0.06, fs), smooth(S - 1.05, S - 1, fs));
    const idle = (1 - fold) * (1 - Math.min(1, speed * 3));
    baseFlightPos.copy(P);
    if (!prefersReduced) P.y += Math.sin(t * 2.1) * 0.18 * idle;
    flatT.copy(T).setY(0).normalize();
    tmp.copy(T).lerp(flatT, fold).normalize();
    bird.root.position.copy(P);
    bird.root.lookAt(tmp.add(P));
    const turn = Math.atan2(T.x * T2.z - T.z * T2.x, T.x * T2.x + T.z * T2.z);
    // bird's local +X is its left wing, so a right turn (turn > 0) needs a positive roll to bank right
    roll += (THREE.MathUtils.clamp(turn * 16, -0.38, 0.38) * (1 - fold) - roll) * damp(dt, 3);
    bird.root.rotateZ(roll);
    const trick = Math.min(1, Math.max(0, (performance.now() / 1000 - trickStart) / 0.9));
    if (trick > 0 && trick < 1) {
      const e = trick < 0.5 ? 2 * trick * trick : 1 - Math.pow(-2 * trick + 2, 2) / 2;
      bird.root.rotateZ(e * Math.PI * 2);
      bird.root.position.y += Math.sin(trick * Math.PI) * 0.9;
    }
    for (let i = feathers.length - 1; i >= 0; i--) {
      const f = feathers[i], d = f.userData;
      d.life += dt;
      d.v.y -= 3.2 * dt; d.v.multiplyScalar(1 - dt * 1.4);
      f.position.addScaledVector(d.v, dt);
      f.rotation.x += d.spin.x * dt; f.rotation.y += d.spin.y * dt; f.rotation.z += d.spin.z * dt;
      f.material.opacity = Math.max(0, 1 - d.life / 1.8);
      if (d.life > 1.8) { scene.remove(f); f.material.dispose(); feathers.splice(i, 1); }
    }
    const climb = THREE.MathUtils.clamp(T.y * 2, -0.4, 0.6);
    bird.update(dt, THREE.MathUtils.clamp(0.32 + speed * 2.2 + climb, 0.12, 1), fold);

    // camera: chase cam blended with a framed shot near each stop
    const k = Math.round(fs);
    const w = 1 - smooth(0.1, 0.46, Math.abs(fs - k));
    chasePos.copy(flatT).multiplyScalar(-8.5).add(P).addScaledVector(UP, 2.9);
    chaseLook.copy(T).multiplyScalar(8).add(P).addScaledVector(UP, 0.6);
    if (k === 0) { stopPos.copy(introPos); stopLook.copy(introLook); }
    else if (k === S - 1) { stopPos.copy(endPos); stopLook.copy(endLook); }
    else {
      const isl = islands[k];
      tmp.copy(P).sub(isl.focus).setY(0).normalize();
      stopPos.copy(P).addScaledVector(tmp, 7.4).addScaledVector(UP, 2.4).addScaledVector(flatT, -4.6);
      stopLook.copy(isl.focus).lerp(P, -0.14);
    }
    wantPos.copy(chasePos).lerp(stopPos, w);
    wantLook.copy(chaseLook).lerp(stopLook, w);
    if (W / H < 0.8) wantPos.addScaledVector(tmp.copy(wantPos).sub(wantLook).normalize(), 3);
    if (!started) { camBase.copy(wantPos); camLook.copy(wantLook); started = true; }
    const cr = damp(dt, prefersReduced ? 20 : 3.4);
    camBase.lerp(wantPos, cr);
    camLook.lerp(wantLook, cr);
    // pointer parallax: a small, smoothed offset on top of the base position (never accumulated)
    parX += (mouseX - parX) * damp(dt, 2.5);
    parY += (mouseY - parY) * damp(dt, 2.5);
    camera.position.copy(camBase);
    camera.lookAt(camLook);
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    camera.position.addScaledVector(right, parX * 0.8).addScaledVector(UP, -parY * 0.4);
    camera.lookAt(camLook);

    // composition: push the scene away from the overlay that is showing
    const mobile = W <= 760;
    const cardOn = k > 0 && k < S - 1 && w > 0.55;
    let wantX = 0, wantY = 0;
    if (k > 0 && k < S - 1) {
      if (mobile) wantY = H * 0.2 * w;
      else wantX = (k % 2 === 0 ? -1 : 1) * Math.min(200, W * 0.13) * w;
    } else if (k === 0) { wantX = mobile ? 0 : -W * 0.17 * w; wantY = mobile ? -H * 0.12 * w : 0; }
    else { wantX = mobile ? 0 : -W * 0.2 * w; wantY = -H * (mobile ? 0.12 : 0.06) * w; }
    viewX += (wantX - viewX) * damp(dt, 4);
    viewY += (wantY - viewY) * damp(dt, 4);
    camera.setViewOffset(W, H, viewX, viewY, W, H);

    // sky, light and fog follow the time of day
    samplePalette(prog, pal);
    sunDir.set(-0.95, pal.elev, -0.4).normalize();
    const su = sky.uniforms;
    su.top.value.copy(pal.top); su.mid.value.copy(pal.mid); su.hor.value.copy(pal.hor); su.bottom.value.copy(pal.bottom);
    su.sunColor.value.copy(pal.sun); su.sunDir.value.copy(sunDir);
    su.stars.value = pal.stars; su.night.value = pal.night; su.time.value = t;
    sky.mesh.position.copy(camera.position);
    scene.fog.color.copy(pal.hor);
    hemi.color.copy(pal.mid).lerp(cloudWhite, 0.45);
    hemi.groundColor.copy(pal.bottom);
    hemi.intensity = pal.hemi;
    sun.color.copy(pal.sun);
    sun.intensity = pal.sunI;
    const shadowAt = islands[Math.min(S - 1, Math.max(0, Math.round(fs)))].group.position;
    sun.target.position.copy(shadowAt);
    sun.position.copy(shadowAt).addScaledVector(sunDir, 150);
    cloudTint.copy(cloudWhite).lerp(pal.hor, 0.38);
    clouds.material.color.copy(cloudTint);
    clouds.material.emissive.copy(pal.hor).lerp(pal.top, pal.night * 0.5);
    clouds.material.emissiveIntensity = 0.22 + pal.night * 0.1;
    clouds.mesh.position.x = Math.sin(t * 0.03) * 6;
    particles.uniforms.time.value = t;
    particles.uniforms.night.value = pal.night;

    // islands breathe; only animate the ones that are near
    islands.forEach((isl, i) => {
      isl.group.position.y = isl.baseY + (prefersReduced ? 0 : Math.sin(t * 0.55 + i * 1.7) * 0.35);
      const near = Math.abs(fs - i) < 1.6;
      if (near && isl.emblem.update) isl.emblem.update(prefersReduced ? t * 0.3 : t, pal.night);
      if (isl.emblem.lamps) isl.emblem.lamps.forEach((l) => (l.userData.halo.material.opacity = pal.night * 0.9));
    });
    // the perched bird rides the island bob
    if (fold > 0.01) {
      const i = fs < 1 ? 0 : S - 1;
      bird.root.position.y += (islands[i].group.position.y - islands[i].baseY) * fold;
    }

    // overlays
    ui.intro.classList.toggle("is-on", fs < 0.42);
    ui.outro.classList.toggle("is-on", fs > S - 1.42);
    if (cardOn && k !== shownCard) { shownCard = k; renderCard(k); }
    ui.card.classList.toggle("is-on", cardOn);
    document.body.classList.toggle("card-on", cardOn);
    const active = Math.min(S - 1, Math.max(0, Math.round(fs)));
    railBtns.forEach((b, i) => b.classList.toggle("is-active", i === active));
    const projIdx = Math.min(PROJECTS.length, Math.max(0, Math.round(fs)));
    ui.counter.textContent = String(projIdx).padStart(2, "0") + " / " + String(PROJECTS.length).padStart(2, "0");
    if (!hintGone && fs > 0.15) { hintGone = true; ui.hint.classList.add("is-off"); }
    ui.next.classList.toggle("is-off", fs > S - 1.5);

    renderer.render(scene, camera);
  }

  if (/[?&]debug\b/.test(location.search)) window.__flightDebug = { camera, scene, curve, birdStops, introPos, introLook, endPos, endLook, islands, bird, getFs: () => fs };

  // first frame, then reveal
  frame();
  setLoader(100);
  window.__flightReady = true;
  requestAnimationFrame(() => document.body.classList.remove("is-loading"));
  renderer.setAnimationLoop(frame);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) renderer.setAnimationLoop(null);
    else { tick(); renderer.setAnimationLoop(frame); }
  });
  if (hintGone) ui.hint.classList.add("is-off");
}
