// Tiny modelling kit shared by the emblems.
import * as THREE from "three";
import { M, glowSprite } from "./world.js";

export { THREE, M, glowSprite };

export function box(w, h, d, color, opts) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof color === "string" ? M(color, opts) : color);
}
// Round things get enough segments for smooth shading (3 and 7 sides are kept on purpose).
export function cyl(rt, rb, h, seg, color, opts) {
  const n = seg === 3 || seg === 7 ? seg : Math.max(seg, 16);
  return new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, n), typeof color === "string" ? M(color, opts) : color);
}
export function sph(r, color, opts, w = 20, h = 16) {
  return new THREE.Mesh(new THREE.SphereGeometry(r, Math.max(w, 16), Math.max(h, 12)), typeof color === "string" ? M(color, opts) : color);
}
export function at(mesh, x, y, z) {
  mesh.position.set(x, y, z);
  return mesh;
}
export function basic(color, opts) {
  return new THREE.MeshBasicMaterial(Object.assign({ color }, opts));
}
export function glow(color, intensity = 0.6) {
  return M(color, { emissive: color, emissiveIntensity: intensity, roughness: 0.4 });
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function screen(w, h, tex) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
}

export function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// Expanding, fading ring lying flat (or facing +z when vertical = true).
export function pulseRing(color, maxScale = 3, vertical = false) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40), mat);
  if (!vertical) ring.rotation.x = -Math.PI / 2;
  return {
    mesh: ring,
    update(t, offset = 0, speed = 0.6) {
      const k = (t * speed + offset) % 1;
      ring.scale.setScalar(0.3 + k * maxScale);
      mat.opacity = (1 - k) * 0.75;
    }
  };
}

// Simple person: body + head.
export function person(color = "#f4efe6") {
  const g = new THREE.Group();
  g.add(at(cyl(0.16, 0.22, 0.6, 16, color), 0, 0.3, 0));
  g.add(at(sph(0.15, "#f1c7a3", undefined, 8, 6), 0, 0.75, 0));
  return g;
}

// Pole with a small light that blooms at night.
export function lamp(color = "#ffd27a") {
  const g = new THREE.Group();
  g.add(at(cyl(0.05, 0.07, 1.6, 5, "#3b3350"), 0, 0.8, 0));
  const bulb = at(sph(0.14, glow(color, 1.2)), 0, 1.65, 0);
  g.add(bulb);
  const halo = glowSprite(color, 2.4, 0);
  halo.position.y = 1.65;
  g.add(halo);
  g.userData.halo = halo;
  return g;
}
