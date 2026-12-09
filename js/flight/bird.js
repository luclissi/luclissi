// A small, rounded bird. It faces +Z; wings have two joints so the flap has a
// follow-through, and they tuck along the body when the bird lands.
import * as THREE from "three";

function mat(color, extra) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, metalness: 0.02 }, extra));
}

// A thin, bevelled plate drawn in (x, y) that ends up lying in the XZ plane (y → z).
function plate(draw, material, depth = 0.035) {
  const shape = new THREE.Shape();
  draw(shape);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 3, curveSegments: 18
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

// trailing edge with rounded feather scallops, from (x0, y) to (x1, y)
function scallops(s, x0, x1, y, n, depth) {
  const step = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const xa = x0 + step * i, xb = xa + step;
    s.quadraticCurveTo((xa + xb) / 2, y - depth, xb, y);
  }
}

export function createBird() {
  const root = new THREE.Group();   // placed and oriented by the flight
  const body = new THREE.Group();   // bobbing and pitch live here
  root.add(body);

  const cBody = mat("#b9e83f");
  const cBelly = mat("#fff1cf");
  const cWing = mat("#4f6bef", { side: THREE.DoubleSide });
  const cTip = mat("#2a3496", { side: THREE.DoubleSide });
  const cBeak = mat("#ff8a2a", { roughness: 0.4 });
  const cEye = mat("#0d0d18", { roughness: 0.15 });

  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 20), cBody);
  torso.scale.set(0.64, 0.6, 1.2);
  body.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.47, 28, 20), cBelly);
  belly.scale.set(0.55, 0.5, 1.0);
  belly.position.set(0, -0.1, 0.07);
  body.add(belly);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.37, 28, 20), cBody);
  head.position.set(0, 0.2, 0.56);
  body.add(head);
  const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 14), cBelly);
  cheek.scale.set(0.9, 0.7, 0.8);
  cheek.position.set(0, 0.08, 0.68);
  body.add(cheek);

  // soft tuft instead of a spiky crest
  [[0, 0.56, 0.5, 0.11], [0, 0.5, 0.38, 0.09]].forEach(([x, y, z, r]) => {
    const t = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), cTip);
    t.scale.set(0.8, 1.1, 1.3);
    t.position.set(x, y, z);
    body.add(t);
  });

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.27, 16), cBeak);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0.15, 0.96);
  body.add(beak);
  const beakTip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), cBeak);
  beakTip.position.set(0, 0.15, 1.08);
  body.add(beakTip);

  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.062, 16, 12), cEye);
    eye.position.set(0.21 * s, 0.3, 0.78);
    body.add(eye);
    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff" }));
    shine.position.set(0.225 * s, 0.33, 0.83);
    body.add(shine);
  });

  // rounded tail fan
  const tail = plate((sh) => {
    sh.moveTo(-0.1, 0.05);
    sh.lineTo(-0.26, -0.55);
    sh.quadraticCurveTo(-0.2, -0.72, -0.08, -0.66);
    sh.quadraticCurveTo(0, -0.78, 0.08, -0.66);
    sh.quadraticCurveTo(0.2, -0.72, 0.26, -0.55);
    sh.lineTo(0.1, 0.05);
    sh.closePath();
  }, cTip, 0.03);
  tail.position.set(0, 0.06, -0.48);
  tail.rotation.x = -0.16;
  body.add(tail);

  // Wings: shoulder pivot → inner wing → elbow pivot → outer wing (rounded feather edges).
  const wings = [-1, 1].map((s) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(0.24 * s, 0.14, 0.12);
    shoulder.scale.x = s;
    body.add(shoulder);
    shoulder.add(plate((sh) => {
      sh.moveTo(0, 0.28);
      sh.quadraticCurveTo(0.36, 0.3, 0.72, 0.2);
      sh.lineTo(0.72, -0.26);
      scallops(sh, 0.72, 0, -0.26, 4, 0.09);
      sh.closePath();
    }, cWing));
    const elbow = new THREE.Group();
    elbow.position.x = 0.7;
    shoulder.add(elbow);
    elbow.add(plate((sh) => {
      sh.moveTo(0, 0.2);
      sh.quadraticCurveTo(0.4, 0.17, 0.62, 0.02);
      sh.quadraticCurveTo(0.74, -0.1, 0.6, -0.24);
      scallops(sh, 0.6, 0, -0.27, 4, 0.08);
      sh.closePath();
    }, cTip));
    return { s, shoulder, elbow };
  });

  let phase = 0;
  const state = { flap: 0.3, fold: 0 };

  // flap: 0 (glide) … 1 (hard flapping). fold: 0 (open) … 1 (wings tucked, landed).
  function update(dt, flap, fold) {
    state.flap += (flap - state.flap) * Math.min(1, dt * 4);
    state.fold += (fold - state.fold) * Math.min(1, dt * 3);
    const f = state.flap, k = state.fold, open = 1 - k;

    phase += dt * (5 + f * 11) * (0.25 + 0.75 * open);
    const amp = (0.12 + f * 0.75) * open;
    const inner = Math.sin(phase) * amp + 0.12 * open;
    const outer = Math.sin(phase - 0.75) * amp * 0.9 + 0.06 * open;

    // tucked pose: wing drops along the flank (z), sweeps back (y), outer half folds over the inner one
    wings.forEach(({ s, shoulder, elbow }) => {
      shoulder.rotation.z = s * (inner - k * 1.05);
      shoulder.rotation.y = s * k * 1.42;
      elbow.rotation.z = s * outer * open;
      elbow.rotation.y = s * k * 2.85;
    });

    body.position.y = -Math.sin(phase) * 0.07 * amp;
    body.rotation.x = -Math.cos(phase) * 0.05 * amp;
    tail.rotation.x = -0.16 + Math.sin(phase * 0.5) * 0.05 * open;
  }

  // easter egg: a golden coat
  const coat = [[cBody, "#b9e83f", "#ffd34d"], [cWing, "#4f6bef", "#ffb43c"], [cTip, "#2a3496", "#c9781a"], [cBelly, "#fff1cf", "#fff6d8"]];
  function setGolden(on) {
    coat.forEach(([m, normal, gold]) => {
      m.color.set(on ? gold : normal);
      m.metalness = on ? 0.12 : 0.02;
      m.roughness = on ? 0.3 : 0.55;
      m.emissive.set(on ? "#6a4200" : "#000000");
    });
  }

  return { root, update, setGolden, feathers: [cWing, cTip] };
}
