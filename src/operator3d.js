// 3D operator for the profile page. Built entirely from simple shapes (no downloaded models), so every
// part can be recolored or swapped. Bundled with three.js into /operator3d.js by:
//   npx esbuild src/operator3d.js --bundle --format=esm --minify --outfile=operator3d.js
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const DEFAULT_OPERATOR = {
  build: "standard", skin: "#c68a5e", hair: "short", hairColor: "#2b1d14", beard: "none",
  head: "none", eyes: "none", mask: "none",
  jacket: "#2e3542", vest: "carrier", vestColor: "#4f5a3c", pants: "#2a2f36", boots: "#1b1d21",
  gloves: true, backpack: true, accent: "#ef2d3a", aura: "none", pose: "ready",
};

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? .75, metalness: o.m ?? .05, emissive: o.e || 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.t, opacity: o.t ?? 1 });
const capsule = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 16), m);
const rbox = (w, h, d, rad, m) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, rad), m);
const sphere = (r, m, o = {}) => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24, 0, Math.PI * 2, 0, o.theta ?? Math.PI), m);
const cyl = (rt, rb, h, m, seg = 20) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
const at = (mesh, x, y, z, rx = 0, ry = 0, rz = 0) => { mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz); mesh.castShadow = true; return mesh; };

// Returns { root, parts } where parts holds the pieces the idle animation moves.
function buildOperator(c) {
  const root = new THREE.Group(), parts = {};
  const W = c.build === "slim" ? .9 : c.build === "heavy" ? 1.14 : 1;
  const skin = mat(c.skin, { r: .6 }), hair = mat(c.hairColor, { r: .9 }), jacket = mat(c.jacket), pants = mat(c.pants);
  const vestM = mat(c.vestColor, { r: .85 }), boots = mat(c.boots, { r: .6 }), dark = mat("#15171b", { r: .5, m: .3 });
  const glove = c.gloves ? mat("#1e2126", { r: .7 }) : skin;
  const glow = mat(c.accent, { e: new THREE.Color(c.accent), ei: 1.6, r: .4 });
  const metal = mat("#3a3f47", { r: .35, m: .7 });

  // legs + boots
  [-1, 1].forEach(s => {
    const leg = new THREE.Group(); leg.position.set(s * .12 * W, .78, 0);
    leg.add(at(capsule(.1 * W, .5, pants), 0, -.34, 0));
    leg.add(at(rbox(.17 * W, .14, .3, .05, boots), 0, -.71, .04));
    leg.add(at(rbox(.13 * W, .1, .06, .03, dark), 0, -.25, .1)); // knee pad
    root.add(leg); parts["leg" + s] = leg;
  });
  // hips + belt
  root.add(at(rbox(.38 * W, .2, .24, .07, pants), 0, .82, 0));
  root.add(at(rbox(.4 * W, .06, .26, .02, dark), 0, .9, 0));
  root.add(at(rbox(.07, .05, .02, .01, metal), 0, .9, .135));

  const upper = new THREE.Group(); upper.position.y = .9; root.add(upper); parts.upper = upper;
  // torso
  upper.add(at(rbox(.46 * W, .5, .26, .1, jacket), 0, .25, 0));
  // vest
  if (c.vest === "carrier") {
    upper.add(at(rbox(.5 * W, .36, .32, .06, vestM), 0, .24, 0));
    [-.13, 0, .13].forEach(x => upper.add(at(rbox(.11 * W, .12, .07, .025, vestM), x * W, .12, .17)));
    upper.add(at(rbox(.2 * W, .03, .02, .01, glow), 0, .36, .165));
  } else if (c.vest === "rig") {
    upper.add(at(rbox(.44 * W, .16, .3, .05, vestM), 0, .14, .01));
    [-.12, .12].forEach(x => { upper.add(at(rbox(.05, .4, .02, .01, dark), x * W, .3, .14, 0, 0, x > 0 ? -.2 : .2)); });
  } else if (c.vest === "hoodie") {
    upper.add(at(new THREE.Mesh(new THREE.TorusGeometry(.13, .05, 10, 24), jacket), 0, .5, -.05, Math.PI / 2.4, 0, 0));
    upper.add(at(rbox(.26 * W, .12, .04, .03, mat(c.vestColor)), 0, .12, .13));
  }
  // shoulder patch
  upper.add(at(cyl(.045, .045, .012, glow), -.3 * W, .4, 0, 0, 0, Math.PI / 2));
  // backpack
  if (c.backpack) {
    upper.add(at(rbox(.36 * W, .42, .16, .05, vestM), 0, .25, -.2));
    upper.add(at(rbox(.3 * W, .14, .05, .03, vestM), 0, .12, -.29));
    upper.add(at(cyl(.025, .025, .22, dark), .15 * W, .5, -.22));
  }
  // arms
  [-1, 1].forEach(s => {
    const arm = new THREE.Group(); arm.position.set(s * .3 * W, .44, 0); upper.add(arm); parts["arm" + s] = arm;
    arm.add(at(sphere(.095 * W, c.vest === "carrier" ? vestM : jacket), 0, 0, 0));
    arm.add(at(capsule(.075 * W, .2, jacket), 0, -.17, 0));
    const fore = new THREE.Group(); fore.position.set(0, -.32, 0); arm.add(fore); parts["fore" + s] = fore;
    fore.add(at(capsule(.068 * W, .2, jacket), 0, -.12, 0));
    fore.add(at(sphere(.072 * W, glove), 0, -.29, 0));
    arm.rotation.z = s * .12;
  });

  // neck + head
  const headG = new THREE.Group(); headG.position.y = .55; upper.add(headG); parts.head = headG;
  headG.add(at(cyl(.07, .08, .12, skin), 0, .02, 0));
  const face = new THREE.Group(); face.position.y = .2; headG.add(face);
  const skull = at(sphere(.165, skin), 0, 0, 0); skull.scale.set(1, 1.1, 1.02); face.add(skull);
  const eye = mat("#101114", { r: .2 });
  [-1, 1].forEach(s => {
    face.add(at(sphere(.022, eye), s * .062, .02, .148));
    face.add(at(rbox(.06, .014, .02, .006, hair), s * .062, .066, .15, 0, 0, s * -.12)); // brows
    face.add(at(sphere(.035, skin), s * .165, 0, 0)); // ears
  });
  face.add(at(rbox(.03, .05, .04, .012, skin), 0, -.03, .16)); // nose
  face.add(at(rbox(.06, .012, .01, .005, mat("#6b3b33")), 0, -.09, .15)); // mouth

  // hair
  const top = (r, theta, m, sy = 1) => { const h = at(sphere(r, m, { theta }), 0, .01, -.005); h.scale.y = 1.1 * sy; return h; };
  if (c.hair === "short") face.add(top(.175, 1.25, hair));
  else if (c.hair === "buzz") face.add(top(.169, 1.15, hair));
  else if (c.hair === "long") { face.add(top(.178, 1.35, hair)); face.add(at(rbox(.3, .32, .1, .05, hair), 0, -.12, -.12)); }
  else if (c.hair === "bun") { face.add(top(.175, 1.25, hair)); face.add(at(sphere(.075, hair), 0, .12, -.16)); }
  else if (c.hair === "mohawk") face.add(at(rbox(.05, .1, .3, .02, hair), 0, .17, -.02));
  else if (c.hair === "locs") { face.add(top(.176, 1.3, hair)); for (let i = 0; i < 9; i++) { const a = Math.PI * (.15 + i * .0875) + Math.PI / 2; face.add(at(capsule(.022, .2, hair), Math.cos(a) * .15, -.1, -Math.abs(Math.sin(a)) * .13 - .02)); } }
  if (c.beard === "stubble") { const b = new THREE.Mesh(new THREE.SphereGeometry(.168, 32, 24, Math.PI * .1, Math.PI * .8, Math.PI * .55, Math.PI * .35), mat(c.hairColor, { t: .55 })); b.scale.set(1, 1.1, 1.02); face.add(b); }
  else if (c.beard === "full") { const b = new THREE.Mesh(new THREE.SphereGeometry(.172, 32, 24, Math.PI * .05, Math.PI * .9, Math.PI * .5, Math.PI * .42), hair); b.scale.set(1, 1.1, 1.05); face.add(b); }

  // mask
  if (c.mask === "balaclava") { const m = new THREE.Mesh(new THREE.SphereGeometry(.172, 32, 24, 0, Math.PI * 2, Math.PI * .52, Math.PI * .48), mat("#1d2024", { r: .95 })); m.scale.set(1, 1.1, 1.03); face.add(m); }
  else if (c.mask === "respirator") { face.add(at(rbox(.15, .1, .08, .04, dark), 0, -.07, .15)); [-1, 1].forEach(s => face.add(at(cyl(.035, .035, .05, metal), s * .08, -.09, .15, Math.PI / 2, 0, 0))); }

  // headgear
  if (c.head === "helmet") {
    const h = at(sphere(.205, vestM, { theta: 1.5 }), 0, .02, -.01); h.scale.y = 1.02; face.add(h);
    face.add(at(rbox(.12, .05, .03, .01, dark), 0, .15, .17)); // NVG mount
    [-1, 1].forEach(s => face.add(at(rbox(.02, .05, .12, .008, dark), s * .2, .04, 0)));
  } else if (c.head === "cap") {
    face.add(top(.182, 1.3, vestM));
    face.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .015, 24, 1, false, -Math.PI / 2, Math.PI), vestM), 0, .06, .1, 0, 0, 0));
    face.add(at(cyl(.02, .02, .012, glow), 0, .19, .07, Math.PI / 2.6, 0, 0));
  } else if (c.head === "beanie") {
    face.add(top(.185, 1.42, vestM, 1.08));
    face.add(at(new THREE.Mesh(new THREE.TorusGeometry(.178, .028, 10, 32), vestM), 0, .035, 0, Math.PI / 2, 0, 0));
  } else if (c.head === "headset") {
    face.add(at(new THREE.Mesh(new THREE.TorusGeometry(.19, .018, 10, 32, Math.PI), dark), 0, .01, 0, 0, Math.PI / 2, 0));
    [-1, 1].forEach(s => face.add(at(cyl(.06, .06, .05, dark), s * .18, 0, 0, 0, 0, Math.PI / 2)));
    face.add(at(capsule(.008, .14, dark), -.14, -.08, .1, Math.PI / 2, 0, .5));
    face.add(at(sphere(.018, glow), -.075, -.1, .16));
  }
  // eyewear
  if (c.eyes === "glasses") {
    [-1, 1].forEach(s => face.add(at(new THREE.Mesh(new THREE.TorusGeometry(.036, .006, 8, 24), dark), s * .062, .02, .165)));
    face.add(at(rbox(.04, .008, .008, .003, dark), 0, .025, .168));
  } else if (c.eyes === "goggles") {
    face.add(at(rbox(.27, .08, .07, .035, mat(c.accent, { t: .7, r: .1, m: .4, e: new THREE.Color(c.accent), ei: .4 })), 0, .03, .15));
    face.add(at(new THREE.Mesh(new THREE.TorusGeometry(.172, .014, 8, 40), dark), 0, .03, 0, Math.PI / 2, 0, 0));
  } else if (c.eyes === "nvg") {
    face.add(at(rbox(.12, .05, .06, .02, dark), 0, .11, .2));
    [-1, 1].forEach(s => { face.add(at(cyl(.03, .035, .12, dark), s * .045, .06, .26, Math.PI / 2, 0, 0)); face.add(at(cyl(.024, .024, .005, glow), s * .045, .06, .322, Math.PI / 2, 0, 0)); });
  } else if (c.eyes === "visor") {
    const v = new THREE.Mesh(new THREE.SphereGeometry(.19, 32, 16, Math.PI * .2, Math.PI * .6, Math.PI * .36, Math.PI * .22), mat(c.accent, { t: .55, r: .05, m: .6, e: new THREE.Color(c.accent), ei: .5 }));
    v.position.y = .01; face.add(v);
  }
  root.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return { root, parts };
}

export function mountOperator(el, cfg, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 50); cam.position.set(0, 1.25, 4.6); cam.lookAt(0, 1.02, 0);
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x20242c, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(2.5, 4, 3); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 2.5, bottom: -.5 }); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.6); rim.position.set(-3, 2.5, -3); scene.add(rim);
  const rimColor = new THREE.PointLight(0xffffff, 6, 6); rimColor.position.set(0, 1.4, -1.6); scene.add(rimColor);

  // platform
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.1, 64), new THREE.MeshStandardMaterial({ color: 0x111318, roughness: .9 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.02, 1.08, 96), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = .003; scene.add(ring);
  const auraM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false });
  const aura = new THREE.Mesh(new THREE.CylinderGeometry(.75, .95, 2.1, 48, 1, true), auraM); aura.position.y = 1.05; scene.add(aura);

  const holder = new THREE.Group(); scene.add(holder);
  let op = null, cur = null;
  const set = c => {
    cur = { ...DEFAULT_OPERATOR, ...c };
    if (op) { holder.remove(op.root); op.root.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); }
    op = buildOperator(cur); holder.add(op.root);
    const acc = new THREE.Color(cur.accent);
    ringM.color.copy(acc); rimColor.color.copy(acc);
    const auraCol = { none: null, gold: 0xf5c542, diamond: 0x7fd8ff, accent: acc.getHex() }[cur.aura];
    aura.visible = auraCol != null; if (auraCol != null) auraM.color.set(auraCol);
    if (opts.tierColor) ringM.color.set(opts.tierColor);
  };
  set(cfg);

  // drag to rotate (mouse, touch, pen); idle sway when untouched
  let rotY = -.35, vel = 0, dragging = false, lastX = 0, lastTouch = 0;
  const cv = renderer.domElement; cv.style.touchAction = "pan-y"; cv.style.cursor = "grab";
  cv.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; });
  cv.addEventListener("pointermove", e => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * .012; rotY += vel; lastTouch = performance.now(); });
  const up = () => { dragging = false; cv.style.cursor = "grab"; };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);

  const size = () => { const w = el.clientWidth || 300, h = el.clientHeight || 400; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(size); ro.observe(el); size();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, alive = true;
  const t0 = performance.now();
  const tick = now => {
    if (!alive) return;
    if (!el.isConnected) { dispose(); return; }
    const t = (now - t0) / 1000;
    if (!dragging) { vel *= .92; rotY += vel; if (now - lastTouch > 2500 && !reduce) rotY += .0025; }
    holder.rotation.y = rotY;
    if (op && !reduce) {
      const b = Math.sin(t * 1.6);
      op.parts.upper.position.y = .9 + b * .008;
      op.parts.upper.rotation.x = b * .012;
      op.parts.head.rotation.y = Math.sin(t * .45) * .22;
      op.parts.head.rotation.x = Math.sin(t * .7) * .04;
      const ready = cur.pose === "ready";
      [-1, 1].forEach(s => {
        op.parts["arm" + s].rotation.x = ready ? -.35 + b * .02 : Math.sin(t * 1.6 + s) * .04;
        op.parts["fore" + s].rotation.x = ready ? -.9 : -.15;
        op.parts["arm" + s].rotation.z = s * (ready ? .28 : .12);
      });
    }
    aura.rotation.y = t * .3; auraM.opacity = .07 + Math.sin(t * 2) * .03;
    renderer.render(scene, cam);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  function dispose() {
    alive = false; cancelAnimationFrame(raf); ro.disconnect();
    scene.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); cv.remove();
  }
  return {
    update: (c, o2 = {}) => { Object.assign(opts, o2); set(c); },
    // A square head-and-shoulders picture for the profile avatar.
    snapshot() {
      const w = cv.width, h = cv.height, saveRot = holder.rotation.y;
      holder.rotation.y = 0; const c2 = cam.clone(); c2.position.set(0, 1.62, 2.1); c2.lookAt(0, 1.5, 0); c2.aspect = w / h; c2.updateProjectionMatrix();
      const auraWas = aura.visible; ring.visible = false; aura.visible = false; renderer.render(scene, c2);
      const s = Math.min(w, h), out = document.createElement("canvas"); out.width = out.height = 256;
      const g = out.getContext("2d"); g.fillStyle = "#16181d"; g.fillRect(0, 0, 256, 256);
      g.drawImage(cv, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 256, 256);
      ring.visible = true; aura.visible = auraWas; holder.rotation.y = saveRot; renderer.render(scene, cam);
      return out.toDataURL("image/jpeg", .88);
    },
    dispose,
  };
}
