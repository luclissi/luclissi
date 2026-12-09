// Sky, time-of-day palette, clouds, particles and floating islands.
import * as THREE from "three";

/* ---------- small helpers ---------- */
export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const matCache = new Map();
export function M(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial(Object.assign({ color, flatShading: false, roughness: 0.8, metalness: 0 }, opts)));
  }
  return matCache.get(key);
}

let glowTex = null;
export function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grd.addColorStop(0.6, "rgba(255,255,255,0.12)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

export function glowSprite(color, size, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false
  }));
  s.scale.setScalar(size);
  return s;
}

/* ---------- time-of-day palette ---------- */
// The journey goes dawn → bright day → golden afternoon → sunset → night (contact under the stars).
const KEYS = [
  { p: 0.0, top: "#1c2a6e", mid: "#7b62ad", hor: "#ffb28a", bottom: "#5a4a8a", sun: "#ffcf9e", sunI: 2.2, hemi: 1.1, stars: 0.35, elev: 0.05, night: 0.15 },
  { p: 0.2, top: "#2c62c8", mid: "#6aa4ea", hor: "#d4ecff", bottom: "#8fb6e6", sun: "#fff2da", sunI: 3.0, hemi: 1.6, stars: 0, elev: 0.42, night: 0 },
  { p: 0.52, top: "#3160c2", mid: "#85a8e2", hor: "#ffe2b4", bottom: "#a9a9d6", sun: "#fff0cf", sunI: 2.8, hemi: 1.5, stars: 0, elev: 0.3, night: 0 },
  { p: 0.78, top: "#3a2878", mid: "#b2578f", hor: "#ff9a62", bottom: "#6b3d78", sun: "#ffb06c", sunI: 2.3, hemi: 1.1, stars: 0.12, elev: 0.04, night: 0.25 },
  { p: 0.93, top: "#0a0f2e", mid: "#272259", hor: "#5b3f7c", bottom: "#1c1840", sun: "#b8c6ff", sunI: 1.0, hemi: 0.7, stars: 1, elev: 0.28, night: 1 },
  { p: 1.0, top: "#070b24", mid: "#1d1b4a", hor: "#4a3770", bottom: "#141232", sun: "#b8c6ff", sunI: 0.9, hemi: 0.65, stars: 1, elev: 0.3, night: 1 }
];
const COLOR_KEYS = ["top", "mid", "hor", "bottom", "sun"];
const parsed = KEYS.map((k) => {
  const o = Object.assign({}, k);
  COLOR_KEYS.forEach((c) => (o[c] = new THREE.Color(k[c])));
  return o;
});

export function samplePalette(p, out) {
  p = Math.min(1, Math.max(0, p));
  let i = 0;
  while (i < parsed.length - 2 && p > parsed[i + 1].p) i++;
  const a = parsed[i], b = parsed[i + 1];
  let t = (p - a.p) / (b.p - a.p);
  t = t * t * (3 - 2 * t);
  COLOR_KEYS.forEach((c) => out[c].copy(a[c]).lerp(b[c], t));
  ["sunI", "hemi", "stars", "elev", "night"].forEach((n) => (out[n] = a[n] + (b[n] - a[n]) * t));
  return out;
}

export function newPalette() {
  const o = {};
  COLOR_KEYS.forEach((c) => (o[c] = new THREE.Color()));
  return o;
}

/* ---------- sky dome ---------- */
export function createSky() {
  const uniforms = {
    top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() },
    bottom: { value: new THREE.Color() }, sunColor: { value: new THREE.Color() },
    sunDir: { value: new THREE.Vector3(0, 0.2, -1).normalize() },
    stars: { value: 0 }, time: { value: 0 }, night: { value: 0 }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 top, mid, hor, bottom, sunColor, sunDir;
      uniform float stars, time, night;
      varying vec3 vDir;
      float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(hor, mid, smoothstep(0.0, 0.22, h));
        col = mix(col, top, smoothstep(0.22, 0.85, h));
        col = mix(col, bottom, smoothstep(0.0, -0.3, h));
        float s = max(dot(d, normalize(sunDir)), 0.0);
        float disc = smoothstep(mix(0.9993, 0.9996, night), mix(0.9997, 0.9999, night), s);
        col += sunColor * (disc * mix(2.4, 1.4, night) + pow(s, 14.0) * 0.32 + pow(s, 3.0) * 0.1 * (1.0 - night));
        if (stars > 0.001) {
          vec3 sp = d * 260.0;
          vec3 cell = floor(sp);
          float r = hash(cell);
          float dist = length(fract(sp) - 0.5);
          float tw = 0.65 + 0.35 * sin(time * 2.2 + r * 80.0);
          float st = step(0.985, r) * smoothstep(0.32, 0.0, dist) * tw;
          col += vec3(1.0, 0.96, 0.9) * st * stars * smoothstep(0.02, 0.25, h);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

/* ---------- clouds ---------- */
// Puffy low-poly clouds as one instanced mesh, kept clear of the flight path.
export function createClouds(path, rnd, { count = 80, seaCount = 220 } = {}) {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", flatShading: false, roughness: 1, emissive: "#ffffff", emissiveIntensity: 0.3 });
  const puffs = [];
  const p = new THREE.Vector3(), tan = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < count; i++) {
    const t = rnd();
    path.getPointAt(t, p);
    path.getTangentAt(t, tan);
    side.crossVectors(tan, up).normalize();
    const dir = rnd() < 0.5 ? -1 : 1;
    const lateral = (38 + rnd() * 110) * dir;
    const cx = p.x + side.x * lateral, cz = p.z + side.z * lateral + (rnd() - 0.5) * 20;
    const cy = p.y + (rnd() < 0.7 ? -14 - rnd() * 18 : 8 + rnd() * 22);
    // cumulus: an overlapping base row plus smaller puffs piled on top
    const n = 5 + Math.floor(rnd() * 4);
    const scale = 2.2 + rnd() * 3.2;
    for (let j = 0; j < n; j++) {
      const u = (j - (n - 1) / 2) / ((n - 1) / 2);              // −1 … 1 along the cloud
      const s = scale * (1 - Math.abs(u) * 0.45) * (0.85 + rnd() * 0.3);
      puffs.push([cx + u * scale * n * 0.32, cy + (rnd() - 0.5) * scale * 0.15, cz + (rnd() - 0.5) * scale * 0.8, s * 1.15, s * 0.8, s]);
      if (Math.abs(u) < 0.7) {
        const t = s * (0.7 + rnd() * 0.25);
        puffs.push([cx + u * scale * n * 0.28 + (rnd() - 0.5) * scale * 0.4, cy + s * 0.55, cz + (rnd() - 0.5) * scale * 0.5, t, t * 0.9, t]);
      }
    }
  }
  // the cloud sea under the islands
  const box = new THREE.Box3();
  path.getPoints(60).forEach((q) => box.expandByPoint(q));
  for (let i = 0; i < seaCount; i++) {
    const x = box.min.x - 220 + rnd() * (box.max.x - box.min.x + 440);
    const z = box.min.z - 160 + rnd() * (box.max.z - box.min.z + 320);
    const s = 9 + rnd() * 14;
    puffs.push([x, -46 + rnd() * 8, z, s * 1.4, s * 0.55, s]);
  }

  const mesh = new THREE.InstancedMesh(geo, mat, puffs.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  puffs.forEach((c, i) => {
    e.set(rnd() * 3, rnd() * 3, rnd() * 3);
    q.setFromEuler(e);
    m.compose(v.set(c[0], c[1], c[2]), q, sc.set(c[3], c[4], c[5]));
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  return { mesh, material: mat };
}

/* ---------- floating particles / fireflies ---------- */
export function createParticles(path, rnd, count = 900) {
  const pos = new Float32Array(count * 3), seed = new Float32Array(count);
  const p = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    path.getPointAt(rnd(), p);
    pos[i * 3] = p.x + (rnd() - 0.5) * 70;
    pos[i * 3 + 1] = p.y + (rnd() - 0.5) * 40;
    pos[i * 3 + 2] = p.z + (rnd() - 0.5) * 70;
    seed[i] = rnd();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  const uniforms = { time: { value: 0 }, night: { value: 0 }, pr: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute float seed;
      uniform float time, night, pr;
      varying float vA; varying float vS;
      void main() {
        vec3 p = position;
        p.x += sin(time * 0.4 + seed * 40.0) * 1.6;
        p.y += sin(time * 0.6 + seed * 70.0) * 1.2;
        p.z += cos(time * 0.3 + seed * 20.0) * 1.6;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float dist = -mv.z;
        vA = smoothstep(180.0, 30.0, dist) * smoothstep(0.5, 4.0, dist);
        vA *= mix(0.45, 0.6 + 0.4 * sin(time * 3.0 + seed * 90.0), night);
        vS = seed;
        gl_PointSize = mix(0.22, 0.42, night) * pr * (420.0 / dist) * (0.6 + seed * 0.8);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform float night;
      varying float vA; varying float vS;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        vec3 day = vec3(1.0, 0.97, 0.9);
        vec3 fly = mix(vec3(1.0, 0.85, 0.4), vec3(0.6, 1.0, 0.7), step(0.7, vS));
        gl_FragColor = vec4(mix(day, fly, night), a * vA);
      }`
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return { points, uniforms };
}

/* ---------- floating island: smooth rounded rock + grass lip ---------- */
// A smooth, periodic wobble of the radius: organic outline, no spikes.
function wobbleFn(rnd) {
  const a1 = rnd() * 6.28, a2 = rnd() * 6.28, a3 = rnd() * 6.28;
  return (a, y) => 1 + 0.055 * Math.sin(3 * a + a1) + 0.035 * Math.sin(5 * a + a2 + y * 0.35) + 0.02 * Math.sin(8 * a + a3 + y * 0.6);
}

// Revolve a profile (bottom → top) around Y, then apply the wobble to the radius.
function smoothLathe(profilePts, samples, segments, wob) {
  const spline = new THREE.SplineCurve(profilePts.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.LatheGeometry(spline.getPoints(samples), segments);
  const pos = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const k = wob(Math.atan2(v.z, v.x), v.y);
    pos.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

function shade(hex, dl, ds = 0) {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, ds, dl);
  return "#" + c.getHexString();
}

export function createTree(rnd, palette) {
  const g = new THREE.Group();
  const trunkH = 0.8 + rnd() * 0.5;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, trunkH, 10), M("#6b4a3a"));
  trunk.position.y = trunkH / 2;
  g.add(trunk);
  const leaf = palette[Math.floor(rnd() * palette.length)];
  if (rnd() < 0.68) {
    // broadleaf: a few overlapping soft spheres
    const r = 0.7 + rnd() * 0.25;
    const blobs = [[0, 0.35, 0, r, 0], [r * 0.55, 0.05, 0.15, r * 0.7, 0.05], [-r * 0.5, 0.1, -0.2, r * 0.72, -0.04], [0.1, 0.75, -0.1, r * 0.62, 0.07]];
    blobs.forEach(([x, y, z, br, dl]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(br, 20, 14), M(shade(leaf, dl)));
      b.position.set(x, trunkH + y, z);
      g.add(b);
    });
  } else {
    // cypress: tall, rounded capsule
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.2, 8, 18), M(shade(leaf, -0.03)));
    b.position.y = trunkH + 0.75;
    g.add(b);
  }
  g.scale.setScalar(0.85 + rnd() * 0.5);
  g.rotation.y = rnd() * 6.28;
  return g;
}

// Island with its top at y = 0. `clear` keeps the centre free for the emblem.
export function createIsland(rnd, { radius = 6, grass = "#86c45a", rock = "#8a6a5a", leaves = ["#4f9a4a", "#6cbf5a", "#3f8a55"], trees = 4, clear = 0.5 } = {}) {
  const g = new THREE.Group();
  const r = radius, h = radius * 1.3;
  const wob = wobbleFn(rnd);

  // rock: a rounded, bulb-like underside (no tip)
  const rockGeo = smoothLathe([
    [0.001, -h], [r * 0.2, -h * 0.97], [r * 0.4, -h * 0.88], [r * 0.58, -h * 0.74], [r * 0.74, -h * 0.56],
    [r * 0.87, -h * 0.37], [r * 0.96, -h * 0.19], [r * 0.995, -h * 0.07], [r * 0.975, -0.05]
  ], 48, 56, wob);
  const colors = [], c = new THREE.Color(), soil = new THREE.Color("#6e5040"), base = new THREE.Color(rock), deep = new THREE.Color("#3a2c40");
  const pos = rockGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), t = Math.min(1, -y / h);
    if (t < 0.1) c.copy(soil).lerp(base, t / 0.1);
    else c.copy(base).lerp(deep, Math.pow((t - 0.1) / 0.9, 1.3) * 0.85);
    const band = 0.94 + 0.06 * Math.sin(y * 2.2 + Math.atan2(pos.getZ(i), pos.getX(i)) * 2);
    c.multiplyScalar(band);
    colors.push(c.r, c.g, c.b);
  }
  rockGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.add(new THREE.Mesh(rockGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })));

  // grass: flat top that rolls over the edge like a lip
  const capGeo = smoothLathe([
    [r * 0.985, -r * 0.07], [r * 1.025, -r * 0.035], [r * 1.02, -r * 0.008], [r * 0.95, 0.0], [r * 0.5, 0.0], [0.001, 0.0]
  ], 24, 56, wob);
  g.add(new THREE.Mesh(capGeo, M(grass, { roughness: 0.92 })));

  for (let i = 0; i < trees; i++) {
    const a = rnd() * Math.PI * 2, rr = r * (clear + 0.15 + rnd() * (0.8 - clear - 0.15));
    const t = createTree(rnd, leaves);
    t.position.set(Math.cos(a) * rr, 0, Math.sin(a) * rr);
    g.add(t);
  }
  // smooth pebbles
  const pebble = new THREE.SphereGeometry(1, 16, 12);
  for (let i = 0; i < 4; i++) {
    const a = rnd() * Math.PI * 2, rr = r * (0.62 + rnd() * 0.28);
    const s = new THREE.Mesh(pebble, M(shade("#9a8f8a", (rnd() - 0.5) * 0.1)));
    const k = 0.22 + rnd() * 0.25;
    s.scale.set(k * 1.3, k * 0.7, k);
    s.position.set(Math.cos(a) * rr, k * 0.25, Math.sin(a) * rr);
    s.rotation.y = rnd() * 3;
    g.add(s);
  }
  // little flowers dotted on the grass
  const flowerCols = ["#ffffff", "#ffe066", "#ff9ad5", "#c7b6ff"].map((x) => new THREE.Color(x));
  const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshStandardMaterial({ roughness: 0.6 }), 14);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 14; i++) {
    const a = rnd() * Math.PI * 2, rr = r * (0.55 + rnd() * 0.38);
    m4.makeTranslation(Math.cos(a) * rr, 0.06, Math.sin(a) * rr);
    flowers.setMatrixAt(i, m4);
    flowers.setColorAt(i, flowerCols[i % flowerCols.length]);
  }
  g.add(flowers);
  // a couple of small rounded stones floating under the island
  for (let i = 0; i < 2; i++) {
    const s = new THREE.Mesh(pebble, M(shade(rock, -0.04)));
    const k = r * (0.1 + rnd() * 0.07);
    s.scale.set(k * 1.2, k, k * 1.1);
    s.position.set((rnd() - 0.5) * r * 1.8, -h * (0.45 + rnd() * 0.35), (rnd() - 0.5) * r * 1.8);
    g.add(s);
  }
  return g;
}
