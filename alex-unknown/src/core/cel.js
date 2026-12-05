// Flat 2D animation-cel people inside the 3D world.
// Strict look: solid white circular face, thick dark outline, flat black oval eyes, separate brows,
// simple mouths, solid hair/clothes, narrow torso, thin black line limbs, small flat hands/feet.
// No gradients, highlights, shading or 3D volume on any character.
//
// drawToon(g, look, st) draws one character into a 512 x 1024 box (feet at y 1000).
// new Toon(look, opts) makes the camera-facing cut-out that casts a real shadow in the set.
import * as THREE from 'three';

export const INK = '#17141C';
const R2D = Math.PI / 180;
const HEAD_R = 142;

export const LOOKS = {
  alex: { body: '#7FD6B5', pants: '#26324F', hair: '#15151B', hairStyle: 'messy', hood: true, pocket: true, drawstrings: true },
  mother: { body: '#F2C24E', pants: '#3B3B48', hair: '#6B4A36', hairStyle: 'bob', collar: true },
  father: { body: '#314E7E', pants: '#4A4038', hair: '#3B2A22', hairStyle: 'short', collar: true },
  friend: { body: '#D6504A', pants: '#2B2B33', hair: '#E07A2E', hairStyle: 'spiky', zipper: true },
};

export function drawToon(g, look = {}, st = {}) {
  const L = { ...LOOKS.alex, ...look };
  const S = { mood: 'neutral', look: [0, 0], blink: 0, talk: 0, armL: [10, 4], armR: [10, 4], legs: 'stand', phase: 0, lean: 0, bob: 0, squash: 0, headTilt: 0, ...st };
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (S.flip) { g.translate(512, 0); g.scale(-1, 1); }
  g.translate(256, 1000); g.rotate((S.lean || 0) * R2D); g.translate(-256, -1000);

  const sit = S.legs === 'sit', jump = S.legs === 'jump';
  const by = (sit ? 210 : 0) + (S.bob || 0) + (jump ? -72 : 0);
  const sq = 1 + (S.squash || 0);
  const hipY = 690 + by * 0.92;
  const top = 382 + by, bot = 702 + by, shW = 76, waist = 52;

  // ---- legs: thin trouser lines, minimal feet ----
  const legPath = (sx, side) => {
    const p = new Path2D();
    if (sit) {
      p.moveTo(sx, hipY); p.quadraticCurveTo(sx + side * 26, hipY + 60, sx + side * 30, hipY + 150); p.lineTo(sx + side * 32, 990);
    } else if (S.legs === 'walk' || S.legs === 'run') {
      const amp = S.legs === 'run' ? 0.95 : 0.58;
      const a = Math.sin(S.phase + (side > 0 ? Math.PI : 0)) * amp;
      const lift = Math.max(0, -Math.cos(S.phase + (side > 0 ? Math.PI : 0))) * (S.legs === 'run' ? 74 : 36);
      p.moveTo(sx, hipY); p.quadraticCurveTo(sx + a * 16, hipY + 170 - lift * 0.5, sx + a * 30 + side * 6, 990 - lift);
    } else if (jump) {
      p.moveTo(sx, hipY); p.quadraticCurveTo(sx + side * 30, hipY + 150, sx + side * 18, 940);
    } else {
      p.moveTo(sx, hipY); p.quadraticCurveTo(sx + side * 5, hipY + 190, sx + side * 9, 990);
    }
    return p;
  };
  [-1, 1].forEach((side) => {
    const sx = 256 + side * 34;
    const p = legPath(sx, side);
    g.strokeStyle = INK; g.lineWidth = 21; g.stroke(p);
    g.strokeStyle = L.pants; g.lineWidth = 12; g.stroke(p);
    g.fillStyle = INK;
    g.beginPath(); g.ellipse(sx + side * 12, 991, 24, 11, 0, 0, Math.PI * 2); g.fill();
  });

  // ---- torso: narrow flat garment, no volume ----
  const body = new Path2D();
  body.moveTo(256 - shW, top + 8);
  body.bezierCurveTo(256 - shW - 4, top + 70, 256 - waist - 8, bot - 120, 256 - waist, bot - 22);
  body.quadraticCurveTo(256, bot + 8, 256 + waist, bot - 22);
  body.bezierCurveTo(256 + waist + 8, bot - 120, 256 + shW + 4, top + 70, 256 + shW, top + 8);
  body.quadraticCurveTo(256, top - 12, 256 - shW, top + 8);
  body.closePath();
  g.fillStyle = L.body; g.fill(body);
  g.strokeStyle = INK; g.lineWidth = 11; g.stroke(body);

  // neck (behind the head)
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.roundRect(238, top - 46, 36, 60, 8); g.fill(); g.stroke();

  // hood + pocket + strings
  if (L.hood) {
    g.fillStyle = L.body; g.strokeStyle = INK; g.lineWidth = 9;
    g.beginPath(); g.ellipse(256, top + 8, 84, 34, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  if (L.pocket) {
    g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.roundRect(256 - 40, bot - 116, 80, 54, 12); g.stroke();
  }
  if (L.drawstrings) {
    g.strokeStyle = '#F4F1E8'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(242, top + 20); g.lineTo(238, top + 92); g.moveTo(270, top + 20); g.lineTo(274, top + 92); g.stroke();
    g.fillStyle = '#F4F1E8'; g.strokeStyle = INK; g.lineWidth = 4;
    [238, 274].forEach((x) => { g.beginPath(); g.arc(x, top + 96, 6, 0, Math.PI * 2); g.fill(); g.stroke(); });
  }
  if (L.collar) {
    g.strokeStyle = '#FFFFFF'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(256 - 28, top + 12); g.quadraticCurveTo(256, top + 30, 256 + 28, top + 12); g.stroke();
  }
  if (L.zipper) {
    g.strokeStyle = '#F4F1E8'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(256, top + 6); g.lineTo(256, bot - 18); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 3;
    for (let y = top + 30; y < bot - 30; y += 34) { g.beginPath(); g.moveTo(250, y); g.lineTo(262, y); g.stroke(); }
  }

  // ---- arms: extremely thin black lines, flat white hands ----
  const hands = {};
  const arm = (side, [a, e], hold) => {
    const sx = 256 + side * (shW - 6), sy = top + 38;
    const u = 118, lo = 112;
    const a1 = a * R2D, a2 = (a + e) * R2D;
    const ex = sx + side * Math.sin(a1) * u, ey = sy + Math.cos(a1) * u;
    const hx = ex + side * Math.sin(a2) * lo, hy = ey + Math.cos(a2) * lo;
    g.strokeStyle = INK; g.lineWidth = 12;
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke();
    if (hold) { g.save(); hold(g, hx, hy, side * (a + e) * R2D, side); g.restore(); }
    g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath(); g.ellipse(hx, hy, 14, 16, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    hands[side < 0 ? 'L' : 'R'] = [hx, hy];
  };
  arm(-1, S.armL, S.holdL); arm(1, S.armR, S.holdR);

  // ---- head: solid white circle, thick outline ----
  const hx = 256, hy = 232 + by * 0.995, r = HEAD_R;
  g.save();
  g.translate(hx, 372 + by); g.rotate((S.headTilt || 0) * R2D); g.translate(-hx, -(372 + by));
  g.save(); g.translate(hx, hy); g.scale(1 + (S.squash || 0) * -0.25, sq); g.translate(-hx, -hy);

  drawHairBack(g, L, hx, hy, r);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = INK; g.lineWidth = 13;
  g.beginPath(); g.arc(hx, hy, r, 0, Math.PI * 2); g.fill(); g.stroke();
  drawHairFront(g, L, hx, hy, r);
  drawFace(g, L, S, hx, hy, r);
  g.restore();
  g.restore();
  g.restore();
  return hands;
}

// ---------------- hair ----------------
function hairStroke(g) { g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); }

function drawHairBack(g, L, x, y, r) {
  const c = L.hair;
  if (L.hairStyle === 'bob') {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(x - r - 14, y - 22);
    g.bezierCurveTo(x - r - 20, y + r * 0.55, x - r - 8, y + r * 0.96, x - r * 0.56, y + r * 1.0);
    g.quadraticCurveTo(x, y + r * 1.08, x + r * 0.56, y + r * 1.0);
    g.bezierCurveTo(x + r + 8, y + r * 0.96, x + r + 20, y + r * 0.55, x + r + 14, y - 22);
    g.quadraticCurveTo(x, y - r * 1.08, x - r - 14, y - 22);
    g.closePath(); g.fill(); hairStroke(g);
  } else if (L.hairStyle === 'messy' || L.hairStyle === 'spiky') {
    g.fillStyle = c;
    [[-1.02, -0.32, 0.24], [-0.72, -0.92, 0.2], [0.62, -0.96, 0.22], [1.0, -0.3, 0.2]].forEach(([mx, my, s]) => {
      g.beginPath(); g.ellipse(x + mx * r, y + my * r, s * r * 0.52, s * r * 0.38, mx * 0.3, 0, Math.PI * 2); g.fill();
    });
  } else {
    g.fillStyle = c; g.beginPath(); g.ellipse(x, y - r * 0.16, r * 1.02, r * 0.92, 0, Math.PI, 0); g.fill();
  }
}

function drawHairFront(g, L, x, y, r) {
  const c = L.hair;
  g.fillStyle = c; g.lineWidth = 8; g.strokeStyle = INK;
  if (L.hairStyle === 'bob') {
    const lobe = (s) => {
      g.beginPath();
      g.moveTo(x + s * (r - 3), y - 8);
      g.quadraticCurveTo(x + s * (r + 6), y - r * 0.78, x + s * r * 0.42, y - r * 1.0);
      g.quadraticCurveTo(x + s * 12, y - r * 0.92, x + s * 7, y - r * 0.56);
      g.quadraticCurveTo(x + s * r * 0.28, y - r * 0.34, x + s * r * 0.58, y - r * 0.3);
      g.quadraticCurveTo(x + s * r * 0.86, y - r * 0.26, x + s * (r - 3), y - 8);
      g.closePath(); g.fill(); g.stroke();
    };
    lobe(-1); lobe(1);
  } else if (L.hairStyle === 'short') {
    g.beginPath();
    g.moveTo(x - r + 2, y - 8);
    g.quadraticCurveTo(x - r - 8, y - r * 0.75, x - r * 0.55, y - r * 0.98);
    g.quadraticCurveTo(x - r * 0.2, y - r * 1.08, x + r * 0.12, y - r * 1.0);
    g.quadraticCurveTo(x + r * 0.65, y - r * 1.05, x + r + 2, y - r * 0.2);
    g.lineTo(x + r * 0.72, y - r * 0.28);
    g.quadraticCurveTo(x + r * 0.5, y - r * 0.5, x + r * 0.2, y - r * 0.44);
    g.quadraticCurveTo(x - r * 0.1, y - r * 0.6, x - r * 0.42, y - r * 0.42);
    g.quadraticCurveTo(x - r * 0.68, y - r * 0.58, x - r + 2, y - 8);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = c;
    [-1, 1].forEach((s) => { g.beginPath(); g.roundRect(x + s * (r - 12) - 8, y - 10, 16, 48, 6); g.fill(); g.stroke(); });
    g.strokeStyle = 'rgba(23,20,28,0.45)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(x - 26, y - r * 0.95); g.quadraticCurveTo(x - 8, y - r * 0.62, x - 44, y - r * 0.4); g.stroke();
  } else {
    // messy / spiky cap with a graphic zigzag fringe
    g.beginPath();
    g.moveTo(x - r + 3, y - 6);
    g.quadraticCurveTo(x - r - 6, y - r * 0.62, x - r * 0.64, y - r * 0.92);
    g.lineTo(x - r * 0.54, y - r * 1.1);
    g.lineTo(x - r * 0.38, y - r * 0.94);
    g.lineTo(x - r * 0.24, y - r * 1.14);
    g.lineTo(x - r * 0.04, y - r * 0.95);
    g.lineTo(x + r * 0.12, y - r * 1.16);
    g.lineTo(x + r * 0.3, y - r * 0.96);
    g.lineTo(x + r * 0.48, y - r * 1.1);
    g.lineTo(x + r * 0.64, y - r * 0.9);
    g.quadraticCurveTo(x + r + 6, y - r * 0.56, x + r - 3, y - 6);
    g.lineTo(x + r * 0.7, y - r * 0.34);
    g.lineTo(x + r * 0.5, y - r * 0.5);
    g.lineTo(x + r * 0.28, y - r * 0.33);
    g.lineTo(x + r * 0.06, y - r * 0.5);
    g.lineTo(x - r * 0.16, y - r * 0.34);
    g.lineTo(x - r * 0.4, y - r * 0.5);
    g.lineTo(x - r * 0.62, y - r * 0.34);
    g.closePath(); g.fill(); g.stroke();
    if (L.hairStyle === 'spiky') {
      g.fillStyle = c;
      [[-0.72, -1.02, -0.5], [-0.2, -1.12, 0.1], [0.36, -1.1, 0.35], [0.82, -0.92, 0.6]].forEach(([mx, my, rot]) => {
        g.save(); g.translate(x + mx * r, y + my * r); g.rotate(rot); g.beginPath(); g.moveTo(-16, 10); g.lineTo(0, -28); g.lineTo(16, 10); g.closePath(); g.fill(); g.stroke(); g.restore();
      });
    }
  }
}

// ---------------- face ----------------
const MOODS = {
  neutral: { lift: 0, tilt: 2, eye: 'oval', mouth: 'soft' },
  happy: { lift: 7, tilt: -3, eye: 'happy', mouth: 'smile' },
  excited: { lift: 13, tilt: -5, eye: 'happy', mouth: 'grin' },
  confused: { lift: 7, tiltL: -18, tiltR: 14, eye: 'oval', mouth: 'wavy' },
  shock: { lift: 16, tilt: -6, eye: 'wide', mouth: 'o' },
  disbelief: { lift: 19, tilt: -9, eye: 'wide', mouth: 'smallO' },
  sad: { lift: -2, tilt: -16, eye: 'oval', mouth: 'frown' },
  worried: { lift: 5, tilt: -17, eye: 'oval', mouth: 'wavy' },
  terrified: { lift: 20, tilt: -11, eye: 'wide', mouth: 'bigO' },
  creepy: { lift: 15, tilt: 8, eye: 'oval', mouth: 'creepy' },
  sleep: { lift: -3, tilt: 0, eye: 'closed', mouth: 'tiny' },
};

function drawFace(g, L, S, x, y, r) {
  const M = MOODS[S.mood] || MOODS.neutral;
  const ex = 50, ey = y - 8;
  const [lx, ly] = S.look || [0, 0];

  // brows: separate graphic strokes
  g.strokeStyle = INK; g.lineWidth = 11;
  [-1, 1].forEach((s) => {
    const bx = x + s * ex;
    const lift = M.lift || 0;
    const tilt = (s < 0 ? (M.tiltL ?? M.tilt) : (M.tiltR ?? M.tilt)) || 0;
    const inner = [bx - s * 25, ey - 37 - lift + tilt];
    const outer = [bx + s * 25, ey - 37 - lift - tilt];
    const mid = [(inner[0] + outer[0]) / 2, Math.min(inner[1], outer[1]) - 7];
    g.beginPath(); g.moveTo(inner[0], inner[1]); g.quadraticCurveTo(mid[0], mid[1], outer[0], outer[1]); g.stroke();
  });

  [-1, 1].forEach((s) => {
    const cx = x + s * ex + lx * 8, cy = ey + ly * 6;
    if (S.blink > 0.55 || M.eye === 'closed') {
      g.strokeStyle = INK; g.lineWidth = 8;
      g.beginPath(); g.moveTo(cx - 16, cy); g.quadraticCurveTo(cx, cy + 7, cx + 16, cy); g.stroke();
      return;
    }
    if (M.eye === 'happy') {
      g.strokeStyle = INK; g.lineWidth = 9;
      g.beginPath(); g.arc(cx, cy + 7, 21, Math.PI * 1.13, Math.PI * 1.87); g.stroke();
      return;
    }
    const wide = M.eye === 'wide';
    g.fillStyle = INK;
    g.beginPath(); g.ellipse(cx, cy, wide ? 16 : 12, wide ? 23 : 18, 0, 0, Math.PI * 2); g.fill();
  });

  // mouth: simple drawn shapes only
  const my = y + 78, t = S.talk || 0;
  g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 7;
  if (t > 0.06 && !['grin', 'creepy'].includes(M.mouth)) {
    const h = 7 + t * 16;
    g.beginPath(); g.ellipse(x, my + 3, 15 + t * 6, h, 0, 0, Math.PI * 2); g.fill();
  } else if (M.mouth === 'grin') {
    g.beginPath();
    g.moveTo(x - 36, my - 3);
    g.quadraticCurveTo(x, my + 4, x + 36, my - 3);
    g.quadraticCurveTo(x + 24, my + 38, x, my + 38);
    g.quadraticCurveTo(x - 24, my + 38, x - 36, my - 3);
    g.closePath(); g.fill();
  } else if (M.mouth === 'smile') {
    g.beginPath(); g.moveTo(x - 33, my); g.quadraticCurveTo(x, my + 27, x + 33, my); g.stroke();
  } else if (M.mouth === 'creepy') {
    g.lineWidth = 9;
    g.beginPath(); g.moveTo(x - 78, my - 3); g.quadraticCurveTo(x, my + 52, x + 78, my - 3); g.stroke();
    g.lineWidth = 6;
    g.beginPath();
    [-42, -14, 14, 42].forEach((dx) => { g.moveTo(x + dx, my + 8); g.lineTo(x + dx, my + 26); });
    g.stroke();
  } else if (M.mouth === 'o') {
    g.beginPath(); g.ellipse(x, my + 3, 15, 19, 0, 0, Math.PI * 2); g.fill();
  } else if (M.mouth === 'smallO') {
    g.beginPath(); g.ellipse(x, my + 2, 10, 13, 0, 0, Math.PI * 2); g.fill();
  } else if (M.mouth === 'bigO') {
    g.beginPath(); g.ellipse(x, my + 5, 19, 27, 0, 0, Math.PI * 2); g.fill();
  } else if (M.mouth === 'frown') {
    g.beginPath(); g.moveTo(x - 27, my + 9); g.quadraticCurveTo(x, my - 14, x + 27, my + 9); g.stroke();
  } else if (M.mouth === 'wavy') {
    g.beginPath(); g.moveTo(x - 27, my + 3); g.bezierCurveTo(x - 13, my - 5, x + 6, my + 15, x + 27, my + 2); g.stroke();
  } else if (M.mouth === 'tiny') {
    g.beginPath(); g.moveTo(x - 13, my); g.quadraticCurveTo(x, my + 4, x + 13, my); g.stroke();
  } else {
    g.beginPath(); g.moveTo(x - 22, my); g.quadraticCurveTo(x, my + 11, x + 22, my); g.stroke();
  }
}

// ---------------- 3D cut-out ----------------
let shadowTex = null;
function blobTex() {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(30,20,40,0.7)'); gr.addColorStop(0.62, 'rgba(30,20,40,0.22)'); gr.addColorStop(1, 'rgba(30,20,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); shadowTex = new THREE.CanvasTexture(c); return shadowTex;
}

export class Toon {
  constructor(look = {}, { height = 1.75, res = 2, castShadow = true, blob = true } = {}) {
    this.look = { ...look }; this.res = res;
    this.canvas = document.createElement('canvas'); this.canvas.width = 512 * res; this.canvas.height = 1024 * res;
    this.g = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const H = height / 0.96, Wd = H / 2;
    const geo = new THREE.PlaneGeometry(Wd, H); geo.translate(0, H / 2 - H * (24 / 1024), 0);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, toneMapped: false });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.castShadow = castShadow; this.mesh.receiveShadow = false;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5 });
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.pivot.add(this.mesh); this.group.add(this.pivot);
    if (blob) {
      this.blob = new THREE.Mesh(new THREE.PlaneGeometry(Wd * 0.9, Wd * 0.34), new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.5 }));
      this.blob.rotation.x = -Math.PI / 2; this.blob.position.y = 0.012; this.group.add(this.blob);
    }
    this.key = ''; this.H = H; this.set({});
  }
  set(st = {}) {
    const key = JSON.stringify(st, (k, v) => (typeof v === 'function' ? (v.name || String(v).length) : typeof v === 'number' ? Math.round(v * 100) / 100 : v));
    if (key === this.key) return this;
    this.key = key; this.st = st;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    g.scale(this.res, this.res); this.hands = drawToon(g, this.look, st);
    this.tex.needsUpdate = true; return this;
  }
  face(cam) { const p = new THREE.Vector3(); this.group.getWorldPosition(p); this.pivot.rotation.y = Math.atan2(cam.position.x - p.x, cam.position.z - p.z) - this.group.rotation.y; return this; }
  tint(col) { this.mat.color.set(col); return this; }
  restyle(patch) { Object.assign(this.look, patch); this.key = ''; return this; }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
}

export const PROPS = {};
