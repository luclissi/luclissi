// Emblems 1–5: Pertin, Hipercombo, digital signature, news portal, promotions.
// Each returns { group, update(t, night) }. Island top is y = 0; the front faces +Z.
import { THREE, M, box, cyl, sph, at, basic, glow, canvasTex, screen, roundRect, pulseRing, person, glowSprite } from "./kit.js";

/* ---------- Pertin: live map + pin + street vendors ---------- */
export function pin() {
  const g = new THREE.Group();
  const mapTex = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = "#fff1dd"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#bfe3a6"; c.fillRect(300, 60, 150, 120);
    c.fillStyle = "#9fd3ff"; c.beginPath(); c.moveTo(0, 390); c.bezierCurveTo(160, 330, 300, 470, 512, 400); c.lineTo(512, 440); c.bezierCurveTo(300, 510, 160, 370, 0, 430); c.fill();
    c.strokeStyle = "#ffffff"; c.lineWidth = 16;
    [90, 210, 330].forEach((x) => { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); });
    [110, 250].forEach((y) => { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); });
    c.strokeStyle = "#ffd29a"; c.lineWidth = 22; c.beginPath(); c.moveTo(0, 40); c.lineTo(w, 330); c.stroke();
    ["#ff6a1a", "#ff6a1a", "#ffb000", "#ff6a1a"].forEach((col, i) => {
      const x = [150, 270, 400, 60][i], y = [180, 70, 300, 300][i];
      c.fillStyle = col; c.beginPath(); c.arc(x, y, 14, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill();
    });
  });
  const map = new THREE.Mesh(new THREE.CircleGeometry(4.3, 40), new THREE.MeshStandardMaterial({ map: mapTex, roughness: 1 }));
  map.rotation.x = -Math.PI / 2;
  map.position.y = 0.03;
  g.add(map);

  const orange = M("#ff6a1a", { emissive: "#ff6a1a", emissiveIntensity: 0.25, flatShading: false, roughness: 0.45 });
  const pinG = new THREE.Group();
  const head = sph(1, orange, undefined, 24, 16);
  head.position.y = 1.85;
  pinG.add(head);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2, 24), orange);
  tip.rotation.x = Math.PI;
  tip.position.y = 0.7;
  pinG.add(tip);
  pinG.add(at(sph(0.42, "#ffffff", { flatShading: false }, 16, 12), 0, 1.85, 0.68));
  pinG.add(at(sph(0.42, "#ffffff", { flatShading: false }, 16, 12), 0, 1.85, -0.68));
  pinG.position.y = 0.4;
  g.add(pinG);
  const halo = glowSprite("#ff8a3c", 5, 0.35);
  halo.position.y = 2.6;
  g.add(halo);

  const rings = [pulseRing("#ff6a1a", 4), pulseRing("#ff6a1a", 4)];
  rings.forEach((r) => { r.mesh.position.y = 0.06; g.add(r.mesh); });

  // street stalls with striped awnings
  const stall = (x, z, rot, c1) => {
    const s = new THREE.Group();
    s.add(at(box(1.1, 0.7, 0.7, "#f4e3c8"), 0, 0.35, 0));
    for (let i = 0; i < 4; i++) {
      const stripe = box(0.3, 0.06, 0.95, i % 2 ? "#ffffff" : c1);
      stripe.position.set(-0.45 + i * 0.3, 1.15, 0.1);
      stripe.rotation.x = 0.25;
      s.add(stripe);
    }
    [-0.5, 0.5].forEach((px) => s.add(at(cyl(0.03, 0.03, 0.5, 4, "#6b4a3a"), px, 0.95, -0.3)));
    s.position.set(x, 0, z); s.rotation.y = rot;
    return s;
  };
  g.add(stall(-2.6, 1.2, 0.6, "#ff6a1a"));
  g.add(stall(2.5, -1.5, -0.9, "#2bb673"));
  g.add(stall(-1.8, -2.6, 2.6, "#2f80ed"));

  // food truck
  const truck = new THREE.Group();
  truck.add(at(box(1.9, 1.05, 0.95, "#ffd23f"), 0, 0.72, 0));
  truck.add(at(box(0.6, 0.7, 0.93, "#ffd23f"), 1.2, 0.55, 0));
  truck.add(at(box(0.05, 0.4, 0.8, "#2a3a5a"), 1.51, 0.72, 0));
  truck.add(at(box(1.0, 0.4, 0.05, "#3a2f4a"), -0.2, 0.85, 0.48));
  truck.add(at(box(1.1, 0.05, 0.35, "#ff6a1a"), -0.2, 1.1, 0.62));
  [[-0.6, 0.48], [-0.6, -0.48], [1.1, 0.48], [1.1, -0.48]].forEach(([x, z]) => {
    const w = cyl(0.2, 0.2, 0.14, 10, "#222");
    w.rotation.x = Math.PI / 2;
    truck.add(at(w, x, 0.2, z));
  });
  truck.position.set(2.3, 0, 2.0);
  truck.rotation.y = -0.5;
  g.add(truck);

  const people = [person("#ffffff"), person("#7fd0ff"), person("#ffd23f")];
  people.forEach((p, i) => { p.scale.setScalar(0.9); g.add(p); });

  return {
    group: g,
    update(t, night) {
      pinG.position.y = 0.4 + Math.abs(Math.sin(t * 2.2)) * 0.6;
      pinG.rotation.y = t * 0.8;
      halo.material.opacity = 0.25 + night * 0.6;
      halo.position.y = pinG.position.y + 1.9;
      rings[0].update(t, 0); rings[1].update(t, 0.5);
      people.forEach((p, i) => {
        const a = t * 0.35 + i * 2.1;
        p.position.set(Math.cos(a) * (1.6 + i * 0.35), 0, Math.sin(a) * (1.6 + i * 0.35));
        p.rotation.y = -a;
      });
    }
  };
}

/* ---------- Hipercombo: neon arcade cabinet + floating blocks ---------- */
export function arcade() {
  const g = new THREE.Group();
  const neonPink = basic("#ff3cd2"), neonCyan = basic("#22e6ff");

  const scr = canvasTex(256, 320, (c, w, h) => {
    const grd = c.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, "#14062e"); grd.addColorStop(1, "#2b0a4a");
    c.fillStyle = grd; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(255,60,210,0.45)"; c.lineWidth = 2;
    for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(0, 200 + i * i * 1.6); c.lineTo(w, 200 + i * i * 1.6); c.stroke(); }
    for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(w / 2 + i * 8, 200); c.lineTo(w / 2 + i * 60, h); c.stroke(); }
    c.font = "bold 38px monospace"; c.textAlign = "center";
    c.shadowColor = "#ff3cd2"; c.shadowBlur = 16; c.fillStyle = "#ff8ef0"; c.fillText("HIPER", w / 2, 70);
    c.shadowColor = "#22e6ff"; c.fillStyle = "#9ff6ff"; c.fillText("COMBO", w / 2, 112);
    c.shadowBlur = 0;
    const cols = ["#ff3cd2", "#22e6ff", "#ffe93c", "#7dff6a"];
    [[60, 150], [76, 150], [92, 150], [76, 134], [160, 160], [176, 160], [176, 144], [192, 144]].forEach(([x, y], i) => {
      c.fillStyle = cols[Math.floor(i / 4) % 4 + (i > 3 ? 1 : 0)]; c.fillRect(x, y, 15, 15);
    });
    c.fillStyle = "#ffe93c"; c.font = "16px monospace"; c.fillText("PRESS START", w / 2, 190);
  });
  const marq = canvasTex(256, 64, (c, w, h) => {
    c.fillStyle = "#0e0520"; c.fillRect(0, 0, w, h);
    c.font = "bold 34px monospace"; c.textAlign = "center"; c.textBaseline = "middle";
    c.shadowColor = "#ff3cd2"; c.shadowBlur = 18; c.fillStyle = "#ffd6f7"; c.fillText("HIPERCOMBO", w / 2, h / 2 + 2);
  });

  const cab = new THREE.Group();
  const shell = "#1c0f36";
  cab.add(at(box(1.9, 3.6, 1.5, shell), 0, 1.8, 0));
  cab.add(at(box(2.0, 0.7, 1.7, shell), 0, 3.75, 0.05));
  const m = screen(1.8, 0.45, marq); m.position.set(0, 3.75, 0.91); cab.add(m);
  const panel = box(2.0, 0.25, 0.9, "#2a1650");
  panel.position.set(0, 1.75, 0.95); panel.rotation.x = 0.35; cab.add(panel);
  const s = screen(1.5, 1.6, scr); s.position.set(0, 2.75, 0.76); s.rotation.x = -0.12; cab.add(s);
  const stick = at(cyl(0.04, 0.04, 0.35, 6, "#ddd"), -0.45, 2.0, 1.0); cab.add(stick);
  cab.add(at(sph(0.11, "#ff2b4a", undefined, 10, 8), -0.45, 2.18, 1.0));
  ["#22e6ff", "#ff3cd2", "#ffe93c"].forEach((col, i) => cab.add(at(cyl(0.09, 0.09, 0.08, 10, glow(col, 0.8)), 0.15 + i * 0.28, 1.93, 0.98 - i * 0.02)));
  [-0.97, 0.97].forEach((x, i) => cab.add(at(box(0.05, 3.6, 0.05, i ? neonCyan : neonPink), x, 1.8, 0.76)));
  cab.add(at(box(1.9, 0.05, 0.05, neonPink), 0, 0.04, 0.76));
  g.add(cab);

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.07, 6, 64), neonPink);
  ringA.rotation.x = -Math.PI / 2; ringA.position.y = 0.08; g.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.05, 6, 64), neonCyan);
  ringB.rotation.x = -Math.PI / 2; ringB.position.y = 0.08; g.add(ringB);

  const halo = glowSprite("#ff3cd2", 9, 0.45); halo.position.y = 2.6; g.add(halo);
  const halo2 = glowSprite("#22e6ff", 6, 0.3); halo2.position.set(0, 3.8, 1); g.add(halo2);

  // floating tetromino-ish neon blocks
  const shapes = [[[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [0, 1], [1, 1], [2, 1]]];
  const colors = ["#ff3cd2", "#22e6ff", "#ffe93c", "#7dff6a", "#9b5cff"];
  const cubeGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
  const blocks = shapes.map((sh, i) => {
    const b = new THREE.Group();
    const mat = M(colors[i], { emissive: colors[i], emissiveIntensity: 0.9, roughness: 0.3, flatShading: false });
    sh.forEach(([x, y]) => b.add(at(new THREE.Mesh(cubeGeo, mat), x * 0.45, y * 0.45, 0)));
    g.add(b);
    return b;
  });

  return {
    group: g,
    update(t, night) {
      blocks.forEach((b, i) => {
        const a = t * 0.5 + (i / blocks.length) * Math.PI * 2;
        b.position.set(Math.cos(a) * 3.4, 3 + Math.sin(t * 1.3 + i) * 0.7 + i * 0.25, Math.sin(a) * 3.4);
        b.rotation.set(t * 0.7 + i, t * 0.9, 0);
      });
      const flick = 0.85 + Math.sin(t * 9) * 0.05 + (Math.sin(t * 23) > 0.97 ? -0.4 : 0);
      neonPink.color.setRGB(1 * flick, 0.235 * flick, 0.82 * flick);
      halo.material.opacity = (0.35 + night * 0.45) * flick;
      halo2.material.opacity = 0.2 + night * 0.4;
      ringA.rotation.z = t * 0.2; ringB.rotation.z = -t * 0.3;
    }
  };
}

/* ---------- Digital signature: document + pen + check seal ---------- */
export function signature() {
  const g = new THREE.Group();
  const doc = canvasTex(320, 420, (c, w, h) => {
    c.fillStyle = "#fffdf8"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#4fd1c5"; c.fillRect(0, 0, w, 14);
    c.fillStyle = "#2b2f45"; c.font = "bold 22px sans-serif"; c.fillText("CONTRACT", 28, 56);
    c.fillStyle = "#c9cbd6";
    for (let i = 0; i < 9; i++) c.fillRect(28, 82 + i * 22, i % 3 === 2 ? 170 : 260, 8);
    c.strokeStyle = "#9aa0b4"; c.lineWidth = 2; c.beginPath(); c.moveTo(28, 350); c.lineTo(200, 350); c.stroke();
    c.strokeStyle = "#1d4ed8"; c.lineWidth = 4; c.lineCap = "round"; c.beginPath();
    c.moveTo(34, 340); c.bezierCurveTo(60, 290, 70, 360, 92, 320); c.bezierCurveTo(110, 290, 115, 350, 140, 330); c.bezierCurveTo(160, 315, 175, 335, 196, 322); c.stroke();
    c.fillStyle = "#4fd1c5"; c.beginPath(); c.arc(258, 340, 34, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 7; c.beginPath(); c.moveTo(242, 340); c.lineTo(254, 352); c.lineTo(276, 326); c.stroke();
  });
  const paper = new THREE.Group();
  paper.add(at(box(2.7, 3.5, 0.08, "#f4f1ea"), 0, 0, 0));
  const face = screen(2.6, 3.4, doc); face.position.z = 0.045; paper.add(face);
  paper.position.set(-0.4, 2.3, 0);
  paper.rotation.set(-0.12, 0.25, 0.04);
  g.add(paper);
  // second page behind
  const back = box(2.7, 3.5, 0.06, "#e7e2d8");
  back.position.set(-0.1, 2.25, -0.35); back.rotation.set(-0.1, 0.4, -0.05);
  g.add(back);
  // stand
  g.add(at(box(0.25, 1.0, 0.25, "#3b3350"), -0.4, 0.5, -0.3));

  const pen = new THREE.Group();
  pen.add(at(cyl(0.11, 0.11, 1.8, 10, "#1d2b64", { flatShading: false, roughness: 0.3, metalness: 0.4 }), 0, 0.9, 0));
  pen.add(at(cyl(0.12, 0.12, 0.3, 10, "#d4a944", { metalness: 0.8, roughness: 0.3 }), 0, 1.5, 0));
  const nib = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.35, 10), M("#d4a944", { metalness: 0.8, roughness: 0.3 }));
  nib.rotation.x = Math.PI; nib.position.y = -0.17; pen.add(nib);
  g.add(pen);

  const seal = new THREE.Group();
  const disc = cyl(0.75, 0.75, 0.16, 24, glow("#4fd1c5", 0.35));
  disc.rotation.x = Math.PI / 2; seal.add(disc);
  const ck1 = box(0.16, 0.45, 0.1, "#ffffff"); ck1.position.set(-0.15, -0.08, 0.1); ck1.rotation.z = 0.8; seal.add(ck1);
  const ck2 = box(0.16, 0.8, 0.1, "#ffffff"); ck2.position.set(0.14, 0.06, 0.1); ck2.rotation.z = -0.6; seal.add(ck2);
  g.add(seal);

  // envelope orbiting (email / WhatsApp delivery)
  const env = new THREE.Group();
  env.add(box(0.9, 0.6, 0.06, "#ffffff"));
  const flap = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.32, 4), M("#e8eef8"));
  flap.rotation.set(Math.PI / 2, Math.PI / 4, 0); flap.scale.set(1.2, 1, 0.12); flap.position.set(0, 0.14, 0.04);
  env.add(flap);
  g.add(env);
  const bubble = sph(0.35, glow("#25d366", 0.3), undefined, 10, 8);
  g.add(bubble);

  return {
    group: g,
    update(t) {
      const a = t * 2.4;
      pen.position.set(-0.9 + Math.sin(a) * 0.5 + (t % 3) * 0.12, 1.0 + Math.cos(a * 1.7) * 0.12, 0.7);
      pen.rotation.set(0.35, 0, -0.55);
      seal.position.set(1.9, 3.6 + Math.sin(t * 1.4) * 0.25, 0.6);
      seal.rotation.y = Math.sin(t * 0.9) * 0.6;
      env.position.set(Math.cos(t * 0.6) * 3.2, 2.2 + Math.sin(t * 1.1) * 0.4, Math.sin(t * 0.6) * 3.2);
      env.rotation.y = -t * 0.6;
      bubble.position.set(Math.cos(t * 0.6 + Math.PI) * 3.2, 2.6 + Math.cos(t * 1.2) * 0.4, Math.sin(t * 0.6 + Math.PI) * 3.2);
    }
  };
}

/* ---------- News portal: phone + tablet + magazine stack + play button ---------- */
export function news() {
  const g = new THREE.Group();
  const newsScreen = (title, accent) => canvasTex(240, 440, (c, w, h) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
    c.fillStyle = accent; c.fillRect(0, 0, w, 52);
    c.fillStyle = "#1b1b2a"; c.font = "bold 24px serif"; c.fillText(title, 16, 36);
    const grd = c.createLinearGradient(0, 70, w, 200);
    grd.addColorStop(0, "#7b62ad"); grd.addColorStop(1, "#ffb28a");
    c.fillStyle = grd; c.fillRect(14, 66, w - 28, 120);
    c.fillStyle = "#ffffff"; c.beginPath(); c.moveTo(w / 2 - 14, 106); c.lineTo(w / 2 + 18, 126); c.lineTo(w / 2 - 14, 146); c.fill();
    c.fillStyle = "#1b1b2a"; c.font = "bold 18px sans-serif"; c.fillText("Breaking: city of", 14, 214); c.fillText("the future opens", 14, 236);
    c.fillStyle = "#c9cbd6";
    for (let i = 0; i < 6; i++) c.fillRect(14, 254 + i * 18, i % 2 ? 150 : 205, 8);
    c.fillStyle = "#ffd166"; c.fillRect(14, 372, 96, 54); c.fillStyle = "#9fd3ff"; c.fillRect(124, 372, 100, 54);
  });
  const phone = new THREE.Group();
  phone.add(box(1.35, 2.55, 0.14, "#1b1b2a", { roughness: 0.3 }));
  const ps = screen(1.2, 2.32, newsScreen("THE DAILY", "#ffd166")); ps.position.z = 0.075; phone.add(ps);
  phone.position.set(0.9, 1.9, 0.6); phone.rotation.set(-0.1, -0.3, 0.05);
  g.add(phone);

  const tablet = new THREE.Group();
  tablet.add(box(2.4, 3.1, 0.12, "#2a2a3a", { roughness: 0.3 }));
  const ts = screen(2.2, 2.9, canvasTex(300, 400, (c, w, h) => {
    const grd = c.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, "#ff9a62"); grd.addColorStop(1, "#3a2878");
    c.fillStyle = grd; c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff"; c.font = "bold 54px serif"; c.fillText("MAG", 22, 70);
    c.font = "bold 20px sans-serif"; c.fillText("ISSUE 42 · DIGITAL", 24, 100);
    c.fillStyle = "rgba(255,255,255,0.9)"; c.beginPath(); c.arc(200, 250, 70, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#3a2878"; c.font = "bold 26px sans-serif"; c.fillText("Web &", 160, 245); c.fillText("Mobile", 158, 275);
  }));
  ts.position.z = 0.065; tablet.add(ts);
  tablet.position.set(-1.0, 2.0, -0.3); tablet.rotation.set(-0.08, 0.35, -0.04);
  g.add(tablet);
  g.add(at(box(0.3, 0.6, 0.3, "#3b3350"), -1.0, 0.3, -0.5));
  g.add(at(box(0.3, 0.5, 0.3, "#3b3350"), 0.9, 0.25, 0.4));

  const stackCols = ["#ffd166", "#ffffff", "#ff7a59", "#9fd3ff", "#ffffff", "#7b62ad"];
  stackCols.forEach((col, i) => {
    const p = box(1.5, 0.12, 1.05, col);
    p.position.set(2.6, 0.06 + i * 0.13, -1.6);
    p.rotation.y = (i % 2 ? 0.18 : -0.12) + i * 0.03;
    g.add(p);
  });

  const play = new THREE.Group();
  const disc = cyl(0.8, 0.8, 0.14, 28, glow("#ffd166", 0.5));
  disc.rotation.x = Math.PI / 2; play.add(disc);
  const tri = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.16, 3), M("#1b1b2a"));
  tri.rotation.set(Math.PI / 2, 0, -Math.PI / 2); tri.position.set(0.06, 0, 0.06); play.add(tri);
  g.add(play);

  return {
    group: g,
    update(t) {
      play.position.set(-2.6, 3.8 + Math.sin(t * 1.5) * 0.3, 1.2);
      play.rotation.y = Math.sin(t * 0.8) * 0.5;
      phone.position.y = 1.9 + Math.sin(t * 1.1) * 0.08;
    }
  };
}

/* ---------- Promotions: gift box that pops + prize wheel + confetti ---------- */
export function gift() {
  const g = new THREE.Group();
  const giftG = new THREE.Group();
  giftG.add(at(box(2, 1.8, 2, "#ff5d73"), 0, 0.9, 0));
  giftG.add(at(box(0.36, 1.82, 2.02, "#ffe066"), 0, 0.9, 0));
  giftG.add(at(box(2.02, 1.82, 0.36, "#ffe066"), 0, 0.9, 0));
  const lid = new THREE.Group();
  lid.add(at(box(2.2, 0.45, 2.2, "#ff6f84"), 0, 0, 0));
  lid.add(at(box(0.38, 0.47, 2.22, "#ffe066"), 0, 0, 0));
  lid.add(at(box(2.22, 0.47, 0.38, "#ffe066"), 0, 0, 0));
  [-1, 1].forEach((s) => {
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.12, 6, 12), M("#ffe066"));
    bow.position.set(0.3 * s, 0.45, 0); bow.rotation.set(0, 0, s * 0.6);
    lid.add(bow);
  });
  giftG.add(lid);
  giftG.position.set(-0.9, 0, 0.6);
  g.add(giftG);
  const burst = glowSprite("#ffe066", 4, 0);
  burst.position.set(-0.9, 2.2, 0.6);
  g.add(burst);

  const wheelTex = canvasTex(256, 256, (c, w, h) => {
    const cols = ["#ff5d73", "#ffe066", "#4fd1c5", "#7b62ad", "#ff9a62", "#5ee38a", "#6aa4ff", "#ffffff"];
    for (let i = 0; i < 8; i++) {
      c.fillStyle = cols[i]; c.beginPath(); c.moveTo(128, 128);
      c.arc(128, 128, 126, (i / 8) * Math.PI * 2, ((i + 1) / 8) * Math.PI * 2); c.fill();
    }
    c.fillStyle = "#1b1b2a"; c.beginPath(); c.arc(128, 128, 18, 0, Math.PI * 2); c.fill();
  });
  const wheel = new THREE.Group();
  const wheelFace = new THREE.Mesh(new THREE.CircleGeometry(1.4, 40), new THREE.MeshStandardMaterial({ map: wheelTex, roughness: 0.6 }));
  wheelFace.position.z = 0.09;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.1, 6, 40), M("#ffe066", { metalness: 0.5, roughness: 0.4 }));
  const wheelBack = cyl(1.4, 1.4, 0.16, 40, "#2b2140");
  wheelBack.rotation.x = Math.PI / 2;
  wheel.add(wheelFace, rim, wheelBack);
  const wheelHolder = new THREE.Group();
  wheelHolder.add(wheel);
  wheel.position.y = 3.0;
  wheelHolder.add(at(box(0.25, 3.0, 0.25, "#3b3350"), 0, 1.5, -0.2));
  const pointer = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.45, 4), M("#1b1b2a"));
  pointer.rotation.x = Math.PI; pointer.position.set(0, 4.55, 0.15);
  wheelHolder.add(pointer);
  wheelHolder.position.set(1.9, 0, -0.8);
  wheelHolder.rotation.y = -0.35;
  g.add(wheelHolder);

  // confetti
  const N = 60;
  const confetti = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.16, 0.24), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N);
  const cols = ["#ff5d73", "#ffe066", "#4fd1c5", "#7b62ad", "#5ee38a", "#6aa4ff"].map((c) => new THREE.Color(c));
  const seeds = [];
  for (let i = 0; i < N; i++) { confetti.setColorAt(i, cols[i % cols.length]); seeds.push([Math.random(), Math.random(), Math.random()]); }
  confetti.frustumCulled = false;
  g.add(confetti);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);

  // coins
  const coins = [0, 1, 2].map((i) => {
    const c = cyl(0.32, 0.32, 0.08, 16, "#ffcc33", { metalness: 0.7, roughness: 0.3, emissive: "#664400", emissiveIntensity: 0.3 });
    g.add(c);
    return c;
  });

  return {
    group: g,
    update(t) {
      const cycle = (t % 4) / 4;
      const pop = cycle < 0.5 ? Math.sin((cycle / 0.5) * Math.PI) : 0;
      lid.position.y = 1.95 + pop * 1.3;
      lid.rotation.z = pop * 0.35;
      burst.material.opacity = pop * 0.8;
      wheel.rotation.z = -t * 1.6;
      for (let i = 0; i < N; i++) {
        const [a, b, c] = seeds[i];
        const k = (t * (0.18 + a * 0.12) + b) % 1;
        const ang = c * Math.PI * 2 + t * 0.3;
        const r = 0.5 + a * 2.8;
        v.set(-0.9 + Math.cos(ang) * r, 6 - k * 6, 0.6 + Math.sin(ang) * r);
        e.set(t * 3 + a * 9, t * 2 + b * 9, c * 9);
        q.setFromEuler(e);
        m4.compose(v, q, one);
        confetti.setMatrixAt(i, m4);
      }
      confetti.instanceMatrix.needsUpdate = true;
      coins.forEach((c, i) => {
        const a = t * 0.9 + i * 2.1;
        c.position.set(Math.cos(a) * 3.3, 1.6 + Math.sin(t * 2 + i) * 0.5, Math.sin(a) * 3.3);
        c.rotation.set(Math.PI / 2, 0, t * 3 + i);
      });
    }
  };
}
