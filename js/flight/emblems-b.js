// Emblems 6–10 plus the take-off desk and the final nest tree.
import { THREE, M, box, cyl, sph, at, basic, glow, canvasTex, screen, roundRect, pulseRing, person, glowSprite, lamp } from "./kit.js";

/* ---------- Messaging: speech bubbles + typing dots + cluster helm ---------- */
export function chat() {
  const g = new THREE.Group();
  const bubble = (color, w) => {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, w, 6, 14), M(color, { flatShading: false, roughness: 0.5 }));
    body.rotation.z = Math.PI / 2; body.scale.set(1, 1, 0.55);
    b.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 16), M(color, { flatShading: false, roughness: 0.5 }));
    tail.position.set(-w / 2 - 0.1, -0.5, 0); tail.rotation.z = 0.7;
    b.add(tail);
    return b;
  };
  const b1 = bubble("#5ee38a", 1.4), b2 = bubble("#ffffff", 1.0), b3 = bubble("#6aa4ff", 1.6);
  b2.scale.x = -1;
  const dots = [0, 1, 2].map((i) => { const d = sph(0.12, "#7a7f99", undefined, 8, 6); d.position.set(-0.4 + i * 0.4, 0, 0.32); b2.add(d); return d; });
  g.add(b1, b2, b3);

  // helm-like cluster wheel (workflow engine on a cluster)
  const helm = new THREE.Group();
  const blue = M("#4a7cf0", { roughness: 0.5 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.12, 6, 7), blue);
  helm.add(rim);
  helm.add(cyl(0.3, 0.3, 0.26, 7, "#ffffff").rotateX(Math.PI / 2));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const spoke = box(0.12, 1.5, 0.12, "#ffffff");
    spoke.position.set(Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0);
    spoke.rotation.z = a - Math.PI / 2;
    helm.add(spoke);
    helm.add(at(sph(0.13, blue, undefined, 6, 5), Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0));
  }
  helm.position.set(-2.4, 2.2, -1.4);
  g.add(helm);
  g.add(at(box(0.25, 1.2, 0.25, "#3b3350"), -2.4, 0.6, -1.5));

  // little server rack
  const rack = new THREE.Group();
  rack.add(at(box(1.1, 1.9, 0.9, "#2a2f45"), 0, 0.95, 0));
  const leds = [];
  for (let i = 0; i < 5; i++) {
    rack.add(at(box(0.95, 0.04, 0.02, "#454c6a"), 0, 0.3 + i * 0.32, 0.46));
    const led = at(sph(0.05, basic("#5ee38a"), undefined, 6, 4), 0.32, 0.42 + i * 0.32, 0.47);
    rack.add(led); leds.push(led);
  }
  rack.position.set(2.4, 0, -1.6); rack.rotation.y = -0.4;
  g.add(rack);

  return {
    group: g,
    update(t) {
      b1.position.set(-0.6, 2.2 + Math.sin(t * 1.2) * 0.25, 0.8);
      b2.position.set(1.1, 3.6 + Math.sin(t * 1.2 + 1.5) * 0.25, 0.2);
      b3.position.set(-0.2, 5.0 + Math.sin(t * 1.2 + 3) * 0.25, -0.4);
      dots.forEach((d, i) => (d.position.y = Math.max(0, Math.sin(t * 6 - i * 0.8)) * 0.18));
      helm.rotation.z = t * 0.5;
      leds.forEach((l, i) => l.material.color.set(Math.sin(t * 7 + i * 1.7) > 0.2 ? "#5ee38a" : "#1f4a2f"));
    }
  };
}

/* ---------- IoT production line: conveyor + cable spools + gateway ---------- */
export function conveyor() {
  const g = new THREE.Group();
  const belt = new THREE.Group();
  belt.add(at(box(6.4, 0.3, 1.3, "#2a2f45"), 0, 1.0, 0));
  belt.add(at(box(6.4, 0.06, 1.1, "#151827"), 0, 1.17, 0));
  [-3.2, 3.2].forEach((x) => { const r = cyl(0.2, 0.2, 1.35, 10, "#8a90a8"); r.rotation.x = Math.PI / 2; belt.add(at(r, x, 1.0, 0)); });
  [-2.8, 0, 2.8].forEach((x) => [-0.5, 0.5].forEach((z) => belt.add(at(box(0.15, 0.85, 0.15, "#454c6a"), x, 0.42, z))));
  belt.rotation.y = 0.15;
  g.add(belt);

  const spoolCols = ["#7b9cff", "#ff9a62", "#5ee38a", "#ffd166"];
  const spools = spoolCols.map((col) => {
    const s = new THREE.Group();
    [-0.28, 0.28].forEach((z) => s.add(at(cyl(0.48, 0.48, 0.06, 14, "#c9b28f").rotateX(Math.PI / 2), 0, 0, z)));
    s.add(cyl(0.32, 0.32, 0.5, 14, col).rotateX(Math.PI / 2));
    belt.add(s);
    return s;
  });

  // machine with antenna
  const mach = new THREE.Group();
  mach.add(at(box(1.6, 2.0, 1.7, "#7b9cff"), 0, 1.0, 0));
  mach.add(at(box(1.62, 0.25, 1.72, "#4a5fb8"), 0, 1.9, 0));
  const panel = screen(0.9, 0.6, canvasTex(160, 110, (c, w, h) => {
    c.fillStyle = "#0b1226"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#5ee38a"; c.lineWidth = 3; c.beginPath();
    for (let x = 0; x <= w; x += 8) c.lineTo(x, 60 + Math.sin(x / 12) * 22 + (x % 24 ? 0 : -8));
    c.stroke();
    c.fillStyle = "#9fd3ff"; c.font = "14px monospace"; c.fillText("LIVE  98.4%", 8, 18);
  }));
  panel.position.set(0, 1.2, 0.86); mach.add(panel);
  const led = at(sph(0.09, basic("#ff4757"), undefined, 8, 6), 0.55, 1.75, 0.87); mach.add(led);
  mach.add(at(cyl(0.03, 0.03, 1.3, 5, "#c9cbd6"), 0.5, 2.6, -0.4));
  mach.add(at(sph(0.1, glow("#7b9cff", 1)), 0.5, 3.28, -0.4));
  const waves = [pulseRing("#9fb4ff", 2.2, true), pulseRing("#9fb4ff", 2.2, true)];
  waves.forEach((w) => { w.mesh.position.set(0.5, 3.28, -0.4); mach.add(w.mesh); });
  mach.position.set(-3.6, 0, 0.6); mach.rotation.y = 0.15;
  g.add(mach);

  // tiny cloud with a dashboard (the cloud end of the pipeline)
  const cloud = new THREE.Group();
  [[0, 0, 0, 0.8], [0.8, -0.1, 0, 0.6], [-0.75, -0.15, 0, 0.55], [0.3, 0.35, 0, 0.55]].forEach(([x, y, z, r]) => cloud.add(at(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), M("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.25 })), x, y, z)));
  cloud.position.set(2.6, 4.2, -0.5);
  g.add(cloud);

  return {
    group: g,
    update(t) {
      spools.forEach((s, i) => {
        const k = ((t * 0.25 + i / spools.length) % 1);
        s.position.set(-3 + k * 6, 1.68, 0);
        s.rotation.z = -t * 2;
        s.visible = k > 0.03 && k < 0.97;
      });
      led.material.color.set(Math.sin(t * 5) > 0 ? "#ff4757" : "#5a1d24");
      waves[0].update(t, 0, 0.8); waves[1].update(t, 0.5, 0.8);
      cloud.position.y = 4.2 + Math.sin(t * 0.9) * 0.25;
    }
  };
}

/* ---------- IoT packer: machine + robot arm + boxes on a ramp ---------- */
export function packer() {
  const g = new THREE.Group();
  const mach = new THREE.Group();
  mach.add(at(box(2.4, 2.3, 2.0, "#4a5a7a"), 0, 1.15, 0));
  mach.add(at(box(2.42, 0.22, 2.02, "#ff9a3c"), 0, 1.9, 0));
  mach.add(at(box(1.2, 1.0, 0.1, "#151827"), 0.3, 0.7, 1.0));
  const status = screen(0.7, 0.45, canvasTex(140, 90, (c, w, h) => {
    c.fillStyle = "#0b1226"; c.fillRect(0, 0, w, h);
    [30, 52, 40, 66, 58, 74].forEach((v, i) => { c.fillStyle = i === 5 ? "#ffd166" : "#5ee38a"; c.fillRect(10 + i * 21, h - v, 14, v - 8); });
  }));
  status.position.set(-0.75, 1.45, 1.01); mach.add(status);
  mach.position.set(-1.4, 0, -0.6);
  g.add(mach);

  const ramp = box(3.6, 0.18, 1.0, "#2a2f45");
  ramp.position.set(1.4, 0.45, 0.6); ramp.rotation.z = -0.08;
  g.add(ramp);
  const boxes = [0, 1, 2].map(() => {
    const b = new THREE.Group();
    b.add(box(0.75, 0.6, 0.75, "#c8935a"));
    b.add(at(box(0.77, 0.08, 0.2, "#e9d3a8"), 0, 0.3, 0));
    g.add(b);
    return b;
  });
  // pallet stack
  [[0, 0], [0.8, 0], [0.4, 0.62]].forEach(([x, y]) => {
    const b = new THREE.Group();
    b.add(box(0.75, 0.6, 0.75, "#b9814c"));
    b.add(at(box(0.77, 0.08, 0.2, "#e9d3a8"), 0, 0.3, 0));
    b.position.set(2.9 + x, 0.42 + y, -1.6);
    g.add(b);
  });
  g.add(at(box(1.8, 0.12, 1.0, "#8a6a4a"), 3.3, 0.06, -1.6));

  // robot arm
  const arm = new THREE.Group();
  arm.add(at(cyl(0.45, 0.55, 0.4, 10, "#ffd166"), 0, 0.2, 0));
  const shoulder = new THREE.Group(); shoulder.position.y = 0.45; arm.add(shoulder);
  shoulder.add(at(box(0.3, 1.6, 0.3, "#ff9a3c"), 0, 0.8, 0));
  const elbow = new THREE.Group(); elbow.position.y = 1.6; shoulder.add(elbow);
  elbow.add(at(sph(0.2, "#3b3350"), 0, 0, 0));
  elbow.add(at(box(0.24, 1.2, 0.24, "#ff9a3c"), 0, 0.6, 0));
  const claw = at(box(0.5, 0.12, 0.3, "#3b3350"), 0, 1.25, 0); elbow.add(claw);
  arm.position.set(1.2, 0, -1.4);
  g.add(arm);

  return {
    group: g,
    update(t) {
      boxes.forEach((b, i) => {
        const k = (t * 0.22 + i / 3) % 1;
        b.position.set(-0.2 + k * 3.4, 0.86 - k * 0.27, 0.6);
        b.visible = k < 0.96;
      });
      arm.rotation.y = Math.sin(t * 0.8) * 0.9;
      shoulder.rotation.z = 0.35 + Math.sin(t * 1.6) * 0.25;
      elbow.rotation.z = -1.2 + Math.sin(t * 1.6 + 1) * 0.3;
    }
  };
}

/* ---------- Indoor positioning: floor plan, beacons, risk zone, people ---------- */
export function beacon() {
  const g = new THREE.Group();
  g.add(at(box(7, 0.1, 5.4, "#eae6f2"), 0, 0.05, 0));
  const wall = "#b9b3cc";
  [[0, -2.65, 7, 0.15], [0, 2.65, 7, 0.15], [-3.45, 0, 0.15, 5.4], [3.45, 0, 0.15, 5.4], [0.6, -1.2, 0.15, 2.8], [-1.4, 0.8, 4.0, 0.15]].forEach(([x, z, w, d]) => g.add(at(box(w, 0.55, d, wall), x, 0.37, z)));

  const hazard = canvasTex(128, 128, (c, w, h) => {
    c.fillStyle = "rgba(242,95,92,0.55)"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(255,209,102,0.9)"; c.lineWidth = 10;
    for (let i = -h; i < w; i += 28) { c.beginPath(); c.moveTo(i, h); c.lineTo(i + h, 0); c.stroke(); }
  });
  const zone = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), new THREE.MeshBasicMaterial({ map: hazard, transparent: true, depthWrite: false }));
  zone.rotation.x = -Math.PI / 2; zone.position.set(2.0, 0.12, -1.3);
  g.add(zone);
  const zoneGlow = glowSprite("#f25f5c", 4, 0.25); zoneGlow.position.set(2.0, 0.6, -1.3); g.add(zoneGlow);

  const beacons = [[-2.8, -2.0], [2.9, 2.1], [-2.8, 2.1], [2.9, -2.0]].map(([x, z], i) => {
    const b = new THREE.Group();
    b.add(at(cyl(0.05, 0.05, 1.6, 5, "#3b3350"), 0, 0.8, 0));
    b.add(at(box(0.36, 0.08, 0.5, "#1d3f8a"), 0, 1.62, 0));
    b.add(at(sph(0.06, basic("#22e6ff"), undefined, 6, 4), 0.1, 1.7, 0.15));
    const ring = pulseRing("#22e6ff", 3.2);
    ring.mesh.position.y = 0.16;
    b.add(ring.mesh);
    b.position.set(x, 0, z);
    g.add(b);
    return { b, ring, off: i * 0.25 };
  });

  const people = [0, 1, 2].map(() => { const p = person("#f4efe6"); g.add(p); return p; });
  const bodyMat = people.map((p) => (p.children[0].material = p.children[0].material.clone()));
  const red = new THREE.Color("#f25f5c"), white = new THREE.Color("#f4efe6");

  const alert = new THREE.Group();
  const tri = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 3), M("#ffd166", { emissive: "#ffd166", emissiveIntensity: 0.4 }));
  tri.rotation.x = Math.PI / 2; tri.rotation.y = Math.PI / 2;
  alert.add(tri);
  alert.add(at(box(0.08, 0.32, 0.14, "#1b1b2a"), 0, 0.05, 0.02));
  alert.add(at(box(0.08, 0.08, 0.14, "#1b1b2a"), 0, -0.22, 0.02));
  alert.position.set(2.0, 3.2, -1.3);
  g.add(alert);

  return {
    group: g,
    update(t) {
      beacons.forEach(({ ring, off }) => ring.update(t, off, 0.55));
      const paths = [
        (a) => [Math.cos(a) * 1.6 + 1.2, Math.sin(a) * 1.2 - 1.0],
        (a) => [-2.0 + Math.sin(a) * 0.8, 1.6 + Math.cos(a) * 0.6],
        (a) => [Math.cos(a) * 2.4 - 0.4, 1.7 + Math.sin(a * 2) * 0.3]
      ];
      let inside = false;
      people.forEach((p, i) => {
        const a = t * (0.5 + i * 0.15) + i * 2;
        const [x, z] = paths[i](a);
        const [nx, nz] = paths[i](a + 0.05);
        p.position.set(x, 0.1, z);
        p.rotation.y = Math.atan2(nx - x, nz - z);
        const hit = x > 0.7 && x < 3.3 && z > -2.5 && z < -0.1;
        inside = inside || hit;
        bodyMat[i].color.copy(hit ? red : white);
        bodyMat[i].emissive.copy(red);
        bodyMat[i].emissiveIntensity = hit ? 0.6 : 0;
      });
      alert.visible = inside;
      alert.rotation.y = t * 2;
      zoneGlow.material.opacity = inside ? 0.55 + Math.sin(t * 10) * 0.2 : 0.18;
    }
  };
}

/* ---------- Vehicle cameras: bus on a ring road + roof camera + CCTV wall ---------- */
export function bus() {
  const g = new THREE.Group();
  const road = new THREE.Mesh(new THREE.RingGeometry(2.3, 3.5, 48), M("#3a3a4a", { flatShading: false }));
  road.rotation.x = -Math.PI / 2; road.position.y = 0.04;
  g.add(road);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const d = box(0.08, 0.02, 0.32, "#ffffff");
    d.position.set(Math.cos(a) * 2.9, 0.06, Math.sin(a) * 2.9); d.rotation.y = -a;
    g.add(d);
  }
  const busG = new THREE.Group();
  busG.add(at(box(1.15, 1.15, 3.0, "#48cae4"), 0, 0.85, 0));
  busG.add(at(box(1.18, 0.4, 2.6, "#1d2b64"), 0, 1.05, -0.1));
  busG.add(at(box(1.0, 0.5, 0.04, "#1d2b64"), 0, 1.05, 1.51));
  busG.add(at(box(1.17, 0.12, 3.02, "#ffffff"), 0, 0.5, 0));
  [[-0.58, 1.0], [0.58, 1.0], [-0.58, -1.0], [0.58, -1.0]].forEach(([x, z]) => { const w = cyl(0.24, 0.24, 0.14, 10, "#1b1b2a"); w.rotation.z = Math.PI / 2; busG.add(at(w, x, 0.26, z)); });
  [-0.35, 0.35].forEach((x) => busG.add(at(sph(0.08, basic("#fff7c2"), undefined, 6, 4), x, 0.55, 1.51)));
  const cam = new THREE.Group();
  cam.add(box(0.35, 0.25, 0.45, "#e8e8ef"));
  const lens = cyl(0.1, 0.1, 0.12, 10, "#1b1b2a"); lens.rotation.x = Math.PI / 2; lens.position.z = 0.27; cam.add(lens);
  const rec = at(sph(0.05, basic("#ff3b3b"), undefined, 6, 4), 0.12, 0.13, 0.12); cam.add(rec);
  cam.position.set(0, 1.55, 1.1);
  busG.add(cam);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 16, 1, true), new THREE.MeshBasicMaterial({ color: "#9ff6ff", transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
  cone.rotation.x = -Math.PI / 2; cone.position.set(0, 1.4, 2.4);
  busG.add(cone);
  g.add(busG);

  const wallTex = canvasTex(320, 220, (c, w, h) => {
    c.fillStyle = "#0b1226"; c.fillRect(0, 0, w, h);
    const tiles = [["#2b4a6b", "#48cae4"], ["#3a2f4a", "#ff9a62"], ["#25403a", "#5ee38a"], ["#40304f", "#c39bff"]];
    tiles.forEach(([bg, fg], i) => {
      const x = 10 + (i % 2) * 155, y = 30 + Math.floor(i / 2) * 95;
      c.fillStyle = bg; c.fillRect(x, y, 145, 85);
      c.fillStyle = fg; c.fillRect(x + 20, y + 40, 60, 26); c.fillRect(x + 90, y + 50, 30, 16);
      c.fillStyle = "rgba(255,255,255,0.7)"; c.font = "11px monospace"; c.fillText("CAM 0" + (i + 1), x + 6, y + 14);
    });
    c.fillStyle = "#ff3b3b"; c.beginPath(); c.arc(16, 15, 6, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#fff"; c.font = "bold 14px monospace"; c.fillText("REC", 28, 20);
  });
  const wall = new THREE.Group();
  wall.add(box(2.3, 1.65, 0.1, "#1b1b2a"));
  const ws = screen(2.15, 1.5, wallTex); ws.position.z = 0.06; wall.add(ws);
  wall.position.set(0, 3.6, -0.4);
  g.add(wall);
  const wallGlow = glowSprite("#48cae4", 4, 0.2); wallGlow.position.copy(wall.position); g.add(wallGlow);

  g.add(at(cyl(0.05, 0.05, 1.6, 5, "#3b3350"), 3.9, 0.8, 0.4));
  g.add(at(cyl(0.3, 0.3, 0.06, 14, "#48cae4").rotateX(Math.PI / 2), 3.9, 1.6, 0.4));

  return {
    group: g,
    update(t, night) {
      const a = t * 0.45;
      busG.position.set(Math.cos(a) * 2.9, 0.04, Math.sin(a) * 2.9);
      busG.rotation.y = -a + Math.PI;
      rec.visible = Math.sin(t * 6) > -0.2;
      wall.position.y = 3.6 + Math.sin(t * 1.1) * 0.12;
      wallGlow.material.opacity = 0.15 + night * 0.4;
    }
  };
}

/* ---------- Take-off: a desk with laptop and coffee (where it all starts) ---------- */
export function desk() {
  const g = new THREE.Group();
  g.add(at(box(3.4, 0.16, 1.8, "#a5714f"), 0, 1.4, 0));
  [[-1.5, -0.75], [1.5, -0.75], [-1.5, 0.75], [1.5, 0.75]].forEach(([x, z]) => g.add(at(box(0.14, 1.4, 0.14, "#7a5038"), x, 0.7, z)));
  const code = canvasTex(300, 200, (c, w, h) => {
    c.fillStyle = "#0f1222"; c.fillRect(0, 0, w, h);
    const cols = ["#c8f542", "#7b9cff", "#ff9a62", "#9fd3ff", "#ff7ac8"];
    for (let i = 0; i < 10; i++) {
      let x = 14 + (i % 3) * 14;
      for (let j = 0; j < 3; j++) { const len = 20 + ((i * 7 + j * 13) % 60); c.fillStyle = cols[(i + j) % cols.length]; c.fillRect(x, 14 + i * 18, len, 8); x += len + 8; }
    }
  });
  const lap = new THREE.Group();
  lap.add(at(box(1.6, 0.07, 1.1, "#c9cbd6", { metalness: 0.4, roughness: 0.4 }), 0, 0, 0));
  const lid = new THREE.Group();
  lid.add(at(box(1.6, 1.05, 0.06, "#c9cbd6", { metalness: 0.4, roughness: 0.4 }), 0, 0.52, 0));
  const scr = screen(1.45, 0.92, code); scr.position.set(0, 0.52, 0.035); lid.add(scr);
  lid.position.set(0, 0.03, -0.53); lid.rotation.x = -0.25;
  lap.add(lid);
  lap.position.set(-0.3, 1.52, 0.05);
  g.add(lap);
  const glowScreen = glowSprite("#7b9cff", 2.6, 0.25); glowScreen.position.set(-0.3, 2.1, 0.0); g.add(glowScreen);

  const mug = new THREE.Group();
  mug.add(at(cyl(0.2, 0.17, 0.4, 12, "#c8f542"), 0, 0.2, 0));
  mug.add(at(cyl(0.17, 0.17, 0.02, 12, "#4a2c1d"), 0, 0.39, 0));
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.035, 6, 10), M("#c8f542"));
  handle.position.set(0.22, 0.2, 0); mug.add(handle);
  mug.position.set(1.05, 1.48, 0.3);
  g.add(mug);
  const steam = [0, 1, 2].map((i) => { const s = glowSprite("#ffffff", 0.35, 0.3); g.add(s); return s; });

  g.add(at(cyl(0.45, 0.4, 0.12, 10, "#3b3350"), -0.3, 0.9, 1.5));
  g.add(at(cyl(0.07, 0.07, 0.9, 5, "#3b3350"), -0.3, 0.45, 1.5));
  const lampA = lamp(); lampA.position.set(2.6, 0, -1.6); g.add(lampA);

  // perch: where the bird sits before take-off (top edge of the laptop lid)
  const perch = new THREE.Object3D();
  perch.position.set(-0.3, 2.62, -0.62);
  g.add(perch);

  return {
    group: g, perch, lamps: [lampA],
    update(t, night) {
      steam.forEach((s, i) => {
        const k = (t * 0.4 + i / 3) % 1;
        s.position.set(1.05 + Math.sin(t * 2 + i) * 0.08, 1.95 + k * 0.9, 0.3);
        s.material.opacity = (1 - k) * 0.35;
        s.scale.setScalar(0.25 + k * 0.4);
      });
      glowScreen.material.opacity = 0.2 + night * 0.4;
    }
  };
}

/* ---------- Finale: a big tree with a nest, fairy lights and a mailbox ---------- */
export function nestTree() {
  const g = new THREE.Group();
  const bark = M("#6b4a3a");
  const trunk = cyl(0.55, 0.85, 5, 8, bark); trunk.position.y = 2.5; g.add(trunk);
  const branch = cyl(0.2, 0.34, 3.2, 6, bark);
  branch.position.set(1.65, 3.55, 0.35); branch.rotation.z = -1.15; g.add(branch);
  const branch2 = cyl(0.18, 0.3, 2.6, 6, bark);
  branch2.position.set(-1.1, 5.0, -0.2); branch2.rotation.z = 0.95; g.add(branch2);
  const leaves = ["#3f8a55", "#4f9a4a", "#5fae5a", "#2f7a4f"];
  [[-0.3, 7.4, -0.2, 2.5], [1.3, 7.6, -1.0, 1.6], [-2.0, 6.6, -0.3, 1.9], [0.2, 9.0, -0.5, 1.7], [-0.9, 6.3, 1.4, 1.5], [0.6, 6.2, -1.8, 1.6]].forEach(([x, y, z, r], i) => {
    const c = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), M(leaves[i % leaves.length]));
    c.position.set(x, y, z);
    g.add(c);
  });

  const nest = new THREE.Group();
  const bowl = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.22, 6, 14), M("#9a7550"));
  bowl.rotation.x = Math.PI / 2; nest.add(bowl);
  nest.add(at(cyl(0.5, 0.35, 0.25, 12, "#7a5a3c"), 0, -0.1, 0));
  [0, 1, 2, 3, 4].forEach((i) => {
    const twig = box(0.05, 0.05, 0.9, "#b8935f");
    const a = i * 1.3;
    twig.position.set(Math.cos(a) * 0.5, 0.05, Math.sin(a) * 0.5); twig.rotation.y = a + 0.6;
    nest.add(twig);
  });
  nest.position.set(3.1, 4.25, 0.4);
  g.add(nest);
  const perch = new THREE.Object3D(); perch.position.set(3.1, 4.57, 0.4); g.add(perch);

  // fairy lights draped around the canopy
  const bulbs = [];
  const cols = ["#ffd27a", "#ff9ad5", "#9fe0ff", "#c8f542"];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 4;
    const r = 2.6 + Math.sin(i) * 0.3;
    const y = 5.6 + i * 0.09 + Math.sin(a * 2) * 0.2;
    const s = glowSprite(cols[i % cols.length], 0.9, 0);
    s.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    g.add(s);
    g.add(at(sph(0.06, basic(cols[i % cols.length]), undefined, 5, 4), s.position.x, y, s.position.z));
    bulbs.push(s);
  }

  // mailbox — "send a message"
  const mail = new THREE.Group();
  mail.add(at(box(0.12, 1.2, 0.12, "#6b4a3a"), 0, 0.6, 0));
  const boxM = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.6, 4, 10), M("#ff5d73", { flatShading: false, roughness: 0.5 }));
  boxM.rotation.x = Math.PI / 2; boxM.position.y = 1.4; mail.add(boxM);
  const flag = new THREE.Group();
  flag.add(at(box(0.05, 0.5, 0.05, "#ffd166"), 0, 0.25, 0));
  flag.add(at(box(0.04, 0.2, 0.25, "#ffd166"), 0, 0.45, 0.12));
  flag.position.set(0.32, 1.35, -0.1);
  mail.add(flag);
  mail.position.set(-2.6, 0, 2.2); mail.rotation.y = 0.5;
  g.add(mail);

  const lamps = [lamp("#ffd27a"), lamp("#ff9ad5")];
  lamps[0].position.set(2.9, 0, 2.4); lamps[1].position.set(-3.4, 0, -1.4);
  lamps.forEach((l) => g.add(l));

  return {
    group: g, perch, lamps,
    update(t, night) {
      bulbs.forEach((b, i) => (b.material.opacity = night * (0.55 + 0.45 * Math.sin(t * 2 + i * 1.7))));
      flag.rotation.z = -Math.abs(Math.sin(t * 1.5)) * 1.2;
    }
  };
}
