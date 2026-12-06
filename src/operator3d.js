// 3D operator for the profile page.
// Characters are real rigged models (CC0, Quaternius: Universal Base Characters, Fantasy Races,
// Universal Animation Library; Tomás Laulhé's robot), packed into /models by the build script.
// Clothing is fitted to each body by copying the body's own skinned mesh region by region, and the
// locs / afro hairstyles are generated on the character's scalp, so they fit every head.
//   Bundle: npx esbuild src/operator3d.js --bundle --format=esm --minify --outfile=operator3d.js
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const DEFAULT_OPERATOR = {
  species: "human", body: "m", height: 1, skin: "#c99b78", eyes: "#4a2f1d",
  hair: "locs", hairColor: "#24180f", beard: "none", brows: true,
  top: "tee", topColor: "#2e3542", vest: "none", vestColor: "#4f5a3c",
  pants: "pants", pantsColor: "#2a2f36", shoes: "#1b1d21", gloves: false,
  head: "none", headColor: "#2a2d33", eyewear: "none", accent: "#ef2d3a", aura: "none", pose: "idle",
};

const BASE = new URL("./models/", import.meta.url).href;
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = {};
const load = f => cache[f] ||= loader.loadAsync(BASE + f);
const modelFile = c => c.species === "robot" ? "robot.glb" : c.species === "human" ? `human_${c.body}.glb` : `${c.species}_${c.body === "f" ? "female" : "male"}.glb`;
const POSES = { idle: "Idle_Loop", talk: "Idle_Talking_Loop", pistol: "Pistol_Idle_Loop", sword: "Sword_Idle", crouch: "Crouch_Idle_Loop", sit: "Sitting_Idle_Loop", dance: "Dance_Loop", spell: "Spell_Simple_Idle_Loop" };
const ROBOT_POSES = { idle: "Idle", talk: "Wave", dance: "Dance", sit: "Sitting", pistol: "ThumbsUp", sword: "Punch", crouch: "Idle", spell: "Yes" };

const v3 = new THREE.Vector3();
// Body regions by the bone that moves each vertex most.
function partOf(name, y, head) {
  if (/^(hand|thumb|index|middle|ring|pinky)/.test(name)) return "hand";
  if (/^lowerarm/.test(name)) return "lowerarm";
  if (/^upperarm/.test(name)) return "upperarm";
  if (/^clavicle/.test(name)) return "clavicle";
  if (/^spine_0[23]/.test(name)) return "chest";
  if (/^spine_01/.test(name)) return "belly";
  if (/^pelvis/.test(name)) return "pelvis";
  if (/^thigh/.test(name)) return "thigh";
  if (/^calf/.test(name)) return y < .2 ? "ankle" : "calf";
  if (/^(foot|ball)/.test(name)) return "foot";
  if (/^neck/.test(name)) return "neck";
  if (/^Head/.test(name)) return y > head.brow ? "scalp" : "face";
  return "other";
}

// Per-vertex info for a skinned body: world (bind-pose) position, normal, region.
function analyze(body) {
  body.skeleton.pose(); body.updateMatrixWorld(true);
  const g = body.geometry, P = g.attributes.position, N = g.attributes.normal, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight;
  const n = P.count, wp = new Float32Array(n * 3), wn = new Float32Array(n * 3), bone = new Array(n);
  const nm = new THREE.Matrix3().getNormalMatrix(body.matrixWorld), nv = new THREE.Vector3();
  let headTop = -1e9; const hc = new THREE.Vector3(); let hn = 0;
  for (let i = 0; i < n; i++) {
    v3.fromBufferAttribute(P, i).applyMatrix4(body.matrixWorld); wp[i * 3] = v3.x; wp[i * 3 + 1] = v3.y; wp[i * 3 + 2] = v3.z;
    nv.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); wn[i * 3] = nv.x; wn[i * 3 + 1] = nv.y; wn[i * 3 + 2] = nv.z;
    let best = 0, bw = -1; for (let k = 0; k < 4; k++) { const w = SW.getComponent(i, k); if (w > bw) { bw = w; best = SI.getComponent(i, k); } }
    bone[i] = body.skeleton.bones[best].name;
    if (/^Head/.test(bone[i])) { headTop = Math.max(headTop, v3.y); hc.add(v3); hn++; }
  }
  hc.divideScalar(hn || 1);
  const head = { top: headTop, center: hc, brow: hc.y + (headTop - hc.y) * .28, scale: new THREE.Vector3().setFromMatrixScale(body.matrixWorld).x };
  const part = new Array(n); for (let i = 0; i < n; i++) part[i] = partOf(bone[i], wp[i * 3 + 1], head);
  return { wp, wn, part, head, n };
}

// A garment: the body's own triangles for the given regions, pushed out along the normals.
function garment(body, A, parts, offset, material, extra) {
  const idx = body.geometry.index.array, keep = [];
  const ok = i => parts.has(A.part[i]) && (!extra || extra(i));
  for (let t = 0; t < idx.length; t += 3) { const a = idx[t], b = idx[t + 1], c = idx[t + 2]; if ((ok(a) + ok(b) + ok(c)) >= 2) keep.push(a, b, c); }
  if (!keep.length) return null;
  const g = body.geometry.clone(); g.setIndex(keep);
  const P = g.attributes.position, N = g.attributes.normal;
  const pos = new Float32Array(P.count * 3), off = offset / A.head.scale;
  for (let i = 0; i < P.count; i++) { pos[i * 3] = P.getX(i) + N.getX(i) * off; pos[i * 3 + 1] = P.getY(i) + N.getY(i) * off; pos[i * 3 + 2] = P.getZ(i) + N.getZ(i) * off; }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.SkinnedMesh(g, material);
  m.position.copy(body.position); m.quaternion.copy(body.quaternion); m.scale.copy(body.scale);
  m.bind(body.skeleton, body.bindMatrix); m.castShadow = true; m.frustumCulled = false; m.userData.gen = true;
  body.parent.add(m); return m;
}

// Scalp sample points (world bind pose) for generated hair.
function scalpPoints(A, count, filter) {
  const pts = [];
  for (let i = 0; i < A.n; i++) if (A.part[i] === "scalp") {
    const p = new THREE.Vector3(A.wp[i * 3], A.wp[i * 3 + 1], A.wp[i * 3 + 2]), nn = new THREE.Vector3(A.wn[i * 3], A.wn[i * 3 + 1], A.wn[i * 3 + 2]);
    if (!filter || filter(p, nn)) pts.push([p, nn]);
  }
  if (pts.length <= count) return pts;
  const out = [pts[0]], d = pts.map(([p]) => p.distanceToSquared(pts[0][0]));
  while (out.length < count) { let bi = 0; for (let i = 1; i < pts.length; i++) if (d[i] > d[bi]) bi = i; out.push(pts[bi]); for (let i = 0; i < pts.length; i++) d[i] = Math.min(d[i], pts[i][0].distanceToSquared(pts[bi][0])); }
  return out;
}
const rnd = s => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };

// Locs: bumpy tapered tubes from the scalp. style = long | short | up
function locsGeometry(A, style) {
  const c = A.head.center, top = A.head.top, R = top - c.y;
  const roots = scalpPoints(A, style === "short" ? 90 : 75, p => !(p.z > c.z + R * .55 && p.y < top - R * .45));
  const geos = [];
  roots.forEach(([p, n], k) => {
    const r1 = rnd(k + 1), r2 = rnd(k + 7.3);
    const pts = [p.clone().addScaledVector(n, -.004), p.clone().addScaledVector(n, R * .12)];
    if (style === "up") {
      const gather = new THREE.Vector3(c.x, top + R * .55, c.z - R * .25);
      pts.push(p.clone().lerp(gather, .55).addScaledVector(n, R * .25), gather.clone().add(new THREE.Vector3((r1 - .5) * R * .5, (r2 - .2) * R * .35, (rnd(k + 3) - .5) * R * .5)));
      pts.push(pts[3].clone().add(new THREE.Vector3((r1 - .5) * R * .6, -R * (.25 + r2 * .35), (rnd(k + 5) - .7) * R * .4)));
    } else {
      const L = (style === "short" ? .35 : 1.15 + r1 * .35) * R * 2.2;
      const side = new THREE.Vector3(n.x, 0, n.z); if (side.lengthSq() < 1e-4) side.set(0, 0, -1); side.normalize();
      if (p.z > c.z) side.z = Math.min(side.z, -.2); // front locs fall to the sides and back, not over the face
      side.normalize();
      const swing = style === "short" ? .55 : .3;
      const a = pts[1].clone().addScaledVector(side, R * swing).add(new THREE.Vector3(0, -L * .25, 0));
      const b = a.clone().addScaledVector(side, R * .12).add(new THREE.Vector3((r2 - .5) * R * .15, -L * .45, 0));
      const e = b.clone().add(new THREE.Vector3((r1 - .5) * R * .12, -L * .3, (r2 - .5) * R * .1));
      [a, b, e].forEach(q => { const dv = q.clone().sub(c); const min = R * 1.05; if (dv.length() < min) q.copy(c).addScaledVector(dv.normalize(), min); });
      pts.push(a, b); if (style !== "short") pts.push(e);
    }
    const curve = new THREE.CatmullRomCurve3(pts), T = style === "short" ? 10 : 22, RS = 7;
    const rad = R * (style === "short" ? .085 : .075) * (.85 + r2 * .3);
    const g = new THREE.TubeGeometry(curve, T, rad, RS, false);
    const P = g.attributes.position, ctr = new THREE.Vector3();
    for (let i = 0; i <= T; i++) {
      curve.getPointAt(i / T, ctr);
      const taper = i === T ? .55 : 1 - Math.pow(i / T, 3) * .3, bump = 1 + .16 * Math.sin(i * 2.1 + k);
      for (let j = 0; j <= RS; j++) { const vi = i * (RS + 1) + j; v3.fromBufferAttribute(P, vi).sub(ctr).multiplyScalar(taper * bump).add(ctr); P.setXYZ(vi, v3.x, v3.y, v3.z); }
    }
    g.computeVertexNormals(); geos.push(g);
  });
  return mergeGeometries(geos);
}
// Afro: a soft, lumpy volume around the head, pulled in around the face.
function afroGeometry(A) {
  const c = A.head.center, R = A.head.top - c.y;
  const g = new THREE.IcosahedronGeometry(R * 1.55, 6), P = g.attributes.position, d = new THREE.Vector3();
  const ctr = c.clone().add(new THREE.Vector3(0, R * .3, -R * .12));
  for (let i = 0; i < P.count; i++) {
    d.fromBufferAttribute(P, i); const len = d.length(); d.normalize();
    let r = len * (1 + .045 * Math.sin(d.x * 23) * Math.sin(d.y * 19) * Math.sin(d.z * 21) + .03 * Math.sin(d.x * 61 + d.y * 47));
    if (d.z > .25 && d.y < .45) r = Math.min(r, R * (1.08 + Math.max(0, d.y) * .5));
    if (d.y < -.35) r = Math.min(r, R * 1.1);
    P.setXYZ(i, ctr.x + d.x * r, ctr.y + d.y * r, ctr.z + d.z * r);
  }
  g.computeVertexNormals(); return g;
}
const strip = g => { const x = g.index ? g.toNonIndexed() : g; ["uv", "uv1"].forEach(a => x.attributes[a] && x.deleteAttribute(a)); return x; };
// Glasses / shades frames, or a visor, in front of the eyes.
function eyewearGeometry(A, kind) {
  const c = A.head.center, R = A.head.top - c.y, y = c.y + R * .05, z = c.z + R * .93, gap = R * .36;
  if (kind === "visor") { const g = new THREE.SphereGeometry(R * 1.08, 32, 12, Math.PI * .18, Math.PI * .64, Math.PI * .4, Math.PI * .17); g.translate(c.x, c.y + R * .05, c.z + R * .05); return g; }
  const parts = [-1, 1].map(s => { const t = new THREE.TorusGeometry(R * .19, R * .022, 8, 28); t.translate(c.x + s * gap, y, z); return t; });
  const bridge = new THREE.CylinderGeometry(R * .02, R * .02, gap * .9, 6); bridge.rotateZ(Math.PI / 2); bridge.translate(c.x, y + R * .03, z + R * .02); parts.push(bridge);
  [-1, 1].forEach(s => { const arm = new THREE.CylinderGeometry(R * .018, R * .018, R * .95, 6); arm.rotateX(Math.PI / 2); arm.translate(c.x + s * (gap + R * .2), y + R * .02, z - R * .47); parts.push(arm); });
  return mergeGeometries(parts.map(strip));
}
function lensGeometry(A) {
  const c = A.head.center, R = A.head.top - c.y, y = c.y + R * .05, z = c.z + R * .93, gap = R * .36;
  return mergeGeometries([-1, 1].map(s => { const d = new THREE.CircleGeometry(R * .19, 24); d.translate(c.x + s * gap, y, z + R * .005); return strip(d); }));
}

// Attach a world-bind-pose mesh to the Head bone so it follows the animation.
function toHead(root, geo, mat) {
  const head = root.getObjectByName("Head"); const m = new THREE.Mesh(geo, mat); m.userData.gen = true;
  root.updateMatrixWorld(true); geo.applyMatrix4(head.matrixWorld.clone().invert()); m.castShadow = true; head.add(m); return m;
}
function tint(mat, col) { const m = mat.clone(); m.color = new THREE.Color(col); return m; }
const cloth = (col, o = {}) => new THREE.MeshStandardMaterial({ color: col, roughness: o.r ?? .82, metalness: o.m ?? 0 });

async function buildCharacter(c) {
  const g = await load(modelFile(c));
  const root = cloneSkinned(g.scene);
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
  if (c.species === "robot") {
    const wrap = new THREE.Group(); wrap.add(root); root.scale.setScalar(.42 * c.height);
    root.traverse(o => { if (o.isMesh && o.material) { const m = o.material.clone(); if (/Main/.test(m.name)) m.color = new THREE.Color(c.topColor); if (/Grey/.test(m.name)) m.color = new THREE.Color(c.vestColor); o.material = m; } });
    return { root: wrap, animRoot: root, clips: g.animations, robot: true };
  }
  const meshes = []; root.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
  const matName = o => (o.material && o.material.name) || "";
  const body = meshes.filter(o => !/Eye|Hair/i.test(matName(o)) && !/Horn/i.test(o.name)).sort((a, b) => b.geometry.attributes.position.count - a.geometry.attributes.position.count)[0];
  meshes.forEach(o => {
    const n = matName(o);
    if (o === body) o.material = tint(o.material, c.skin);
    else if (/Eye/i.test(n)) o.material = tint(o.material, c.eyes);
    else if (/Hair/i.test(n)) {
      const brow = /brow/i.test(o.name) || c.species === "human";
      o.visible = brow ? c.brows : c.hair === "native";
      o.material = tint(o.material, c.hairColor);
    }
  });
  const A = analyze(body), R = A.head.top - A.head.center.y;
  const hairMat = new THREE.MeshStandardMaterial({ color: c.hairColor, roughness: .88, metalness: 0 });

  // clothing
  const top = { tank: ["chest", "belly"], tee: ["chest", "belly", "clavicle", "upperarm"], long: ["chest", "belly", "clavicle", "upperarm", "lowerarm"], jacket: ["chest", "belly", "clavicle", "upperarm", "lowerarm", "neck"] }[c.top];
  if (top) garment(body, A, new Set(top), c.top === "jacket" ? .014 : .005, cloth(c.topColor, { r: c.top === "jacket" ? .6 : .85 }), c.top === "jacket" ? i => A.part[i] !== "neck" || A.wp[i * 3 + 1] < A.head.center.y - R * 1.1 : null);
  const legs = { pants: ["pelvis", "thigh", "calf", "ankle"], shorts: ["pelvis", "thigh"] }[c.pants];
  if (legs) garment(body, A, new Set(legs), .006, cloth(c.pantsColor));
  garment(body, A, new Set(["foot", "ankle"]), .012, cloth(c.shoes, { r: .55 }));
  if (c.gloves) garment(body, A, new Set(["hand"]), .004, cloth("#1e2126", { r: .6 }));
  if (c.vest !== "none") {
    const waist = A.head.center.y * .62;
    garment(body, A, new Set(["chest", "belly", "clavicle"]), c.vest === "carrier" ? .03 : .018, cloth(c.vestColor, { r: .9 }), i => A.wp[i * 3 + 1] > waist && (A.part[i] !== "clavicle" || Math.abs(A.wp[i * 3]) < .16));
  }
  if (c.head === "beanie") garment(body, A, new Set(["scalp"]), .016, cloth(c.headColor, { r: .95 }), i => A.wp[i * 3 + 1] > A.head.brow + R * .12);
  if (c.head === "helmet") garment(body, A, new Set(["scalp"]), .035, cloth(c.headColor, { r: .7, m: .1 }), i => A.wp[i * 3 + 1] > A.head.brow + R * .05);
  if (c.head === "hood") garment(body, A, new Set(["scalp", "neck"]), .03, cloth(c.topColor), i => !(A.wn[i * 3 + 2] > .45 && A.wp[i * 3 + 1] < A.head.top - R * .25));

  // hair
  const covered = c.head === "helmet" || c.head === "hood";
  if (/^locs/.test(c.hair) && !covered) toHead(root, locsGeometry(A, c.hair === "locs" ? "long" : c.hair === "locs_short" ? "short" : "up"), hairMat);
  else if (c.hair === "afro" && !covered && c.head !== "beanie") toHead(root, afroGeometry(A), hairMat);
  const file = { buzzed: c.body === "f" ? "hair_buzzedfemale.glb" : "hair_buzzed.glb", parted: "hair_simpleparted.glb", long: "hair_long.glb", buns: "hair_buns.glb" }[c.hair];
  const extras = [];
  if (/^locs|afro/.test(c.hair) && c.species === "human" && !covered) extras.push(c.body === "f" ? "hair_buzzedfemale.glb" : "hair_buzzed.glb");
  if (file && !(covered && c.hair !== "buzzed")) extras.push(file);
  if (c.beard === "full") extras.push("hair_beard.glb");
  const bones = {}; root.traverse(o => { if (o.isBone) bones[o.name] = o; });
  for (const f of extras) {
    const hg = await load(f);
    hg.scene.updateMatrixWorld(true);
    hg.scene.traverse(o => {
      if (!o.isSkinnedMesh) return;
      const m = new THREE.SkinnedMesh(o.geometry, tint(o.material, c.hairColor)); m.userData.shared = true;
      m.castShadow = true; m.frustumCulled = false; m.matrixAutoUpdate = false; m.matrix.copy(o.matrixWorld);
      m.bind(new THREE.Skeleton(o.skeleton.bones.map(b => bones[b.name] || b), o.skeleton.boneInverses), o.bindMatrix);
      root.add(m);
    });
  }
  if (c.eyewear !== "none") {
    if (c.eyewear === "visor") toHead(root, eyewearGeometry(A, "visor"), new THREE.MeshStandardMaterial({ color: c.accent, emissive: c.accent, emissiveIntensity: .5, transparent: true, opacity: .55, roughness: .05, metalness: .5, side: THREE.DoubleSide }));
    else {
      toHead(root, eyewearGeometry(A, c.eyewear), new THREE.MeshStandardMaterial({ color: "#151515", roughness: .3, metalness: .6 }));
      toHead(root, lensGeometry(A), new THREE.MeshStandardMaterial({ color: c.eyewear === "shades" ? "#050505" : "#ffffff", transparent: true, opacity: c.eyewear === "shades" ? .85 : .12, roughness: .05, metalness: .8 }));
    }
  }
  const wrap = new THREE.Group(); wrap.add(root); wrap.scale.setScalar(c.height);
  return { root: wrap, animRoot: root };
}

let animPromise = null;
const anims = () => animPromise ||= load("anims.glb").then(g => { const p = g.scene.getObjectByName("pelvis"); return { clips: g.animations, pelvisLen: p ? p.position.length() : 1 }; });
// Keep rotations, plus a scaled pelvis position (so sitting/crouching lowers the hips); drop the rest.
function retarget(clip, root, info) {
  const pel = root.getObjectByName("pelvis"), k = pel ? pel.position.length() / info.pelvisLen : 1;
  const tracks = clip.tracks.filter(t => t.name.endsWith(".quaternion") || t.name === "pelvis.position").map(t => {
    if (t.name !== "pelvis.position") return t;
    const c = t.clone(); for (let i = 0; i < c.values.length; i++) c.values[i] *= k; return c;
  });
  return new THREE.AnimationClip(clip.name, clip.duration, tracks);
}

export function mountOperator(el, cfg, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;
  const cam = new THREE.PerspectiveCamera(26, 1, .05, 50); cam.position.set(0, 1.05, 4.6); cam.lookAt(0, .95, 0);
  scene.add(new THREE.HemisphereLight(0xe8eeff, 0x202228, .6));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.6); key.position.set(2, 4, 3); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02;
  Object.assign(key.shadow.camera, { left: -1.4, right: 1.4, top: 2.4, bottom: -.3, near: .5, far: 12 }); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.4); rim.position.set(-3, 2.5, -3); scene.add(rim);
  const rimColor = new THREE.PointLight(0xffffff, 5, 6); rimColor.position.set(0, 1.5, -1.4); scene.add(rimColor);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.1, 64), new THREE.MeshStandardMaterial({ color: 0x121419, roughness: .85 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.02, 1.08, 96), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = .003; scene.add(ring);
  const auraM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false });
  const aura = new THREE.Mesh(new THREE.CylinderGeometry(.75, .95, 2.1, 48, 1, true), auraM); aura.position.y = 1.05; scene.add(aura);

  const holder = new THREE.Group(); scene.add(holder);
  let char = null, mixer = null, buildId = 0, alive = true;
  const setStage = c => {
    const acc = new THREE.Color(c.accent); ringM.color.copy(acc); rimColor.color.copy(acc);
    const auraCol = { none: null, gold: 0xf5c542, diamond: 0x7fd8ff, accent: acc.getHex() }[c.aura];
    aura.visible = auraCol != null; if (auraCol != null) auraM.color.set(auraCol);
    if (opts.tierColor) ringM.color.set(opts.tierColor);
  };
  const disposeChar = ch => ch.root.traverse(o => { if (o.isMesh) { if (o.userData.gen) o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); } });
  async function set(c) {
    const cur = { ...DEFAULT_OPERATOR, ...c }; setStage(cur);
    const my = ++buildId; opts.onLoading && opts.onLoading(true);
    try {
      const [built, an] = await Promise.all([buildCharacter(cur), cur.species === "robot" ? null : anims()]);
      if (my !== buildId || !alive) return;
      if (char) { holder.remove(char.root); disposeChar(char); }
      char = built; holder.add(char.root);
      mixer = new THREE.AnimationMixer(char.animRoot);
      let clip;
      if (char.robot) clip = THREE.AnimationClip.findByName(char.clips, ROBOT_POSES[cur.pose] || "Idle");
      else { const src = THREE.AnimationClip.findByName(an.clips, POSES[cur.pose] || POSES.idle); clip = src && retarget(src, char.animRoot, an); }
      if (clip) mixer.clipAction(clip).play();
      opts.onLoading && opts.onLoading(false);
    } catch (e) { opts.onError && opts.onError(e); }
  }
  set(cfg);

  let rotY = -.3, vel = 0, dragging = false, lastX = 0, lastTouch = 0;
  const cv = renderer.domElement; cv.style.touchAction = "pan-y"; cv.style.cursor = "grab";
  cv.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; });
  cv.addEventListener("pointermove", e => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * .012; rotY += vel; lastTouch = performance.now(); });
  const up = () => { dragging = false; cv.style.cursor = "grab"; };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  const size = () => { const w = el.clientWidth || 300, h = el.clientHeight || 400; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(size); ro.observe(el); size();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let raf = 0;
  const tick = () => {
    if (!alive) return;
    if (!el.isConnected) { dispose(); return; }
    const dt = Math.min(clock.getDelta(), .1), t = clock.elapsedTime;
    if (!dragging) { vel *= .92; rotY += vel; if (performance.now() - lastTouch > 2500 && !reduce) rotY += .002; }
    holder.rotation.y = rotY;
    if (mixer) mixer.update(reduce ? 0 : dt);
    aura.rotation.y = t * .3; auraM.opacity = .07 + Math.sin(t * 2) * .03;
    renderer.render(scene, cam);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  function dispose() {
    alive = false; cancelAnimationFrame(raf); ro.disconnect();
    pmrem.dispose(); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); cv.remove();
  }
  return {
    update: (c, o2 = {}) => { Object.assign(opts, o2); return set(c); },
    snapshot() {
      const w = cv.width, h = cv.height, saveRot = holder.rotation.y;
      holder.rotation.y = 0; holder.updateMatrixWorld(true);
      const head = char && char.root.getObjectByName("Head");
      const hp = head ? head.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3(0, 1.6, 0);
      const c2 = cam.clone(); c2.position.set(hp.x, hp.y + .03, hp.z + 1.2); c2.lookAt(hp.x, hp.y - .05, hp.z); c2.aspect = w / h; c2.updateProjectionMatrix();
      const auraWas = aura.visible; ring.visible = false; aura.visible = false; renderer.render(scene, c2);
      const s = Math.min(w, h), out = document.createElement("canvas"); out.width = out.height = 256;
      const g = out.getContext("2d"); g.fillStyle = "#16181d"; g.fillRect(0, 0, 256, 256);
      g.drawImage(cv, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 256, 256);
      ring.visible = true; aura.visible = auraWas; holder.rotation.y = saveRot; renderer.render(scene, cam);
      return out.toDataURL("image/jpeg", .9);
    },
    dispose,
  };
}

