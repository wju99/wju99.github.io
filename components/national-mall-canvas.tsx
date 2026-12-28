'use client';

import { useEffect, useRef } from 'react';

type MaterialKind =
  | 'obelisk'
  | 'obelisk-seam'
  | 'pyramidion'
  | 'apex'
  | 'lincoln'
  | 'plaza'
  | 'pool'
  | 'reflection'
  | 'tree'
  | 'flagpole'
  | 'flag'
  | 'ground';

interface Point3D {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  kind: MaterialKind;
  priority: number;
  phase: number;
}

const OBELISK_X = 3.3;
const LINCOLN_X = -7.3;

/**
 * Generates a 3D architectural point model of the Washington Monument & National Mall:
 * - Slender ~10:1 Washington Monument obelisk with sharp pyramidion apex & masonry seam
 * - Circular Monument plaza & 50-flag ring
 * - WWII Memorial oval terrace
 * - Open, gleaming Reflecting Pool corridor with shimmering obelisk reflection
 * - Flanking National Mall elm tree avenues
 * - Lincoln Memorial classical Doric colonnade & stepped granite plinth
 */
function buildNationalMallGeometry(): Point3D[] {
  const pts: Point3D[] = [];

  const push = (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    kind: MaterialKind,
    priority = 1,
    phase = 0,
  ) => {
    pts.push({ x, y, z, nx, ny, nz, kind, priority, phase });
  };

  // ---------------------------------------------------------------------------
  // 1. WASHINGTON MONUMENT OBELISK (slender, soaring ~10:1 proportions)
  // ---------------------------------------------------------------------------
  const baseY = 0.28;
  const shoulderY = 7.7;
  const apexY = 8.95;
  const baseHalfW = 0.54;
  const topHalfW = 0.33;
  const seamY = 2.45; // Real-world 150ft marble tone transition

  const shaftRows = 64;
  for (let i = 0; i <= shaftRows; i++) {
    const t = i / shaftRows;
    const y = baseY + t * (shoulderY - baseY);
    const w = baseHalfW + t * (topHalfW - baseHalfW);
    const isSeam = Math.abs(y - seamY) < 0.085;
    const isWindowBand = y > 7.22 && y < 7.46;
    const samplesPerSide = 7;

    for (let s = 0; s <= samplesPerSide; s++) {
      const u = -1 + (2 * s) / samplesPerSide;
      const offset = u * w;
      const isEdge = s === 0 || s === samplesPerSide;

      // Small observation slits on each face just below the pyramidion
      if (isWindowBand && Math.abs(u) < 0.28) continue;

      const kind: MaterialKind = isSeam ? 'obelisk-seam' : 'obelisk';
      const prio = isEdge ? 4.4 : 3.4;

      push(OBELISK_X + offset, y, w, 0, 0.03, 1, kind, prio);
      push(OBELISK_X + offset, y, -w, 0, 0.03, -1, kind, prio);
      push(OBELISK_X + w, y, offset, 1, 0.03, 0, kind, prio);
      push(OBELISK_X - w, y, offset, -1, 0.03, 0, kind, prio);
    }
  }

  // Sharp pyramidion capstone tapering cleanly to a point
  const capRows = 14;
  for (let i = 0; i < capRows; i++) {
    const t = i / capRows;
    const y = shoulderY + t * (apexY - shoulderY);
    const w = topHalfW * (1 - t);
    const steps = Math.max(1, Math.round(6 * (1 - t)));

    for (let s = 0; s <= steps; s++) {
      const u = steps === 0 ? 0 : -1 + (2 * s) / steps;
      const offset = u * w;
      const prio = 4.6;

      push(OBELISK_X + offset, y, w, 0, 0.42, 0.91, 'pyramidion', prio);
      push(OBELISK_X + offset, y, -w, 0, 0.42, -0.91, 'pyramidion', prio);
      push(OBELISK_X + w, y, offset, 0.91, 0.42, 0, 'pyramidion', prio);
      push(OBELISK_X - w, y, offset, -0.91, 0.42, 0, 'pyramidion', prio);
    }
  }
  // Razor-sharp aluminum apex tip
  push(OBELISK_X, apexY + 0.04, 0, 0, 1, 0, 'apex', 6);

  // ---------------------------------------------------------------------------
  // 2. MONUMENT CIRCULAR KNOLL PLAZA & 50-FLAG RING
  // ---------------------------------------------------------------------------
  const plazaRings = [
    { r: 1.05, y: 0.24, count: 28 },
    { r: 1.55, y: 0.14, count: 38 },
    { r: 2.08, y: 0.04, count: 46 },
  ];
  for (const ring of plazaRings) {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2;
      push(
        OBELISK_X + Math.cos(a) * ring.r,
        ring.y,
        Math.sin(a) * ring.r,
        0,
        1,
        0,
        'plaza',
        1.7,
      );
    }
  }

  // Flag ring around the Monument grounds
  const flagCount = 16;
  const flagRingR = 1.78;
  for (let i = 0; i < flagCount; i++) {
    const a = (i / flagCount) * Math.PI * 2;
    const fx = OBELISK_X + Math.cos(a) * flagRingR;
    const fz = Math.sin(a) * flagRingR;
    push(fx, 0.34, fz, 0, 0.3, 1, 'flagpole', 2.2, i * 0.45);
    push(fx, 0.62, fz, 0, 0.3, 1, 'flagpole', 2.2, i * 0.45);
    push(fx + 0.14, 0.72, fz, 0.5, 0.5, 0.7, 'flag', 2.6, i * 0.65);
  }

  // ---------------------------------------------------------------------------
  // 3. WWII MEMORIAL OVAL TERRACE
  // ---------------------------------------------------------------------------
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const tx = 0.65 + Math.cos(a) * 0.58;
    const tz = Math.sin(a) * 1.12;
    push(tx, 0.08, tz, 0, 1, 0, 'plaza', 1.8);
  }

  // ---------------------------------------------------------------------------
  // 4. REFLECTING POOL (clear, wide Mercor-blue water basin + mirrored obelisk)
  // ---------------------------------------------------------------------------
  const poolStart = -0.15;
  const poolEnd = -5.95;
  const poolHalfZ = 1.06;

  // Crisp granite coping rim framing the pool
  for (let x = poolEnd; x <= poolStart; x += 0.22) {
    push(x, 0.05, poolHalfZ + 0.08, 0, 1, 0, 'plaza', 2.0);
    push(x, 0.05, -(poolHalfZ + 0.08), 0, 1, 0, 'plaza', 2.0);
  }
  for (let z = -poolHalfZ; z <= poolHalfZ; z += 0.22) {
    push(poolStart + 0.06, 0.05, z, 0, 1, 0, 'plaza', 2.0);
    push(poolEnd - 0.06, 0.05, z, 0, 1, 0, 'plaza', 2.0);
  }

  // Shimmering Reflecting Pool surface & mirrored Washington Monument silhouette
  for (let x = poolEnd + 0.16; x <= poolStart - 0.14; x += 0.28) {
    for (let z = -poolHalfZ + 0.15; z <= poolHalfZ - 0.15; z += 0.28) {
      const distFromEast = poolStart - x;
      const reflProgress = distFromEast / 4.7;
      const reflHalfW =
        reflProgress >= 0 && reflProgress <= 1
          ? (1 - reflProgress * 0.78) * 0.34
          : -1;
      const isReflection = Math.abs(z) <= reflHalfW;

      push(
        x,
        0,
        z,
        0,
        1,
        0,
        isReflection ? 'reflection' : 'pool',
        isReflection ? 2.15 : 1.55,
        x * 0.85 + z * 1.3,
      );
    }
  }

  // ---------------------------------------------------------------------------
  // 5. LINCOLN MEMORIAL (x = LINCOLN_X, z = 0)
  // ---------------------------------------------------------------------------
  const lmCenterX = LINCOLN_X;
  const lmHalfX = 0.84;
  const lmHalfZ = 1.48;

  // Stepped marble plinth
  const tiers = [
    { hx: lmHalfX + 0.5, hz: lmHalfZ + 0.4, y: 0.14 },
    { hx: lmHalfX + 0.3, hz: lmHalfZ + 0.22, y: 0.32 },
    { hx: lmHalfX + 0.12, hz: lmHalfZ + 0.08, y: 0.5 },
  ];
  for (const tier of tiers) {
    for (let x = -tier.hx; x <= tier.hx; x += 0.22) {
      push(lmCenterX + x, tier.y, tier.hz, 0, 0.3, 1, 'plaza', 2.3);
      push(lmCenterX + x, tier.y, -tier.hz, 0, 0.3, -1, 'plaza', 2.3);
    }
    for (let z = -tier.hz; z <= tier.hz; z += 0.22) {
      push(lmCenterX + tier.hx, tier.y, z, 1, 0.3, 0, 'plaza', 2.3);
      push(lmCenterX - tier.hx, tier.y, z, -1, 0.3, 0, 'plaza', 2.3);
    }
  }

  // Eastern grand staircase descending toward the Reflecting Pool
  for (let step = 0; step < 4; step++) {
    const sx = lmCenterX + lmHalfX + 0.18 + step * 0.18;
    const sy = 0.44 - step * 0.1;
    for (let z = -0.76; z <= 0.76; z += 0.22) {
      push(sx, sy, z, 1, 0.5, 0, 'plaza', 2.2);
    }
  }

  // Peristyle Doric columns
  const colBottom = 0.52;
  const colTop = 1.72;
  const colHeightSteps = 7;

  const addColumn = (cx: number, cz: number, nx: number, nz: number) => {
    for (let k = 0; k <= colHeightSteps; k++) {
      const y = colBottom + (k / colHeightSteps) * (colTop - colBottom);
      push(cx, y, cz, nx, 0, nz, 'lincoln', 3.4);
    }
  };

  for (let i = 0; i < 8; i++) {
    const z = -lmHalfZ + (i / 7) * (lmHalfZ * 2);
    addColumn(lmCenterX + lmHalfX, z, 1, 0);
    addColumn(lmCenterX - lmHalfX, z, -1, 0);
  }
  for (let i = 1; i < 5; i++) {
    const x = lmCenterX - lmHalfX + (i / 5) * (lmHalfX * 2);
    addColumn(x, lmHalfZ, 0, 1);
    addColumn(x, -lmHalfZ, 0, -1);
  }

  // Inner chamber core
  for (let y = colBottom + 0.15; y <= colTop - 0.1; y += 0.25) {
    for (let z = -0.92; z <= 0.92; z += 0.32) {
      push(lmCenterX - 0.35, y, z, -0.6, 0, 0, 'lincoln', 2.1);
    }
  }

  // Entablature & stepped attic roof
  const roofLevels = [
    { y: 1.82, hx: lmHalfX + 0.06, hz: lmHalfZ + 0.06 },
    { y: 2.02, hx: lmHalfX + 0.04, hz: lmHalfZ + 0.04 },
    { y: 2.24, hx: lmHalfX - 0.18, hz: lmHalfZ - 0.24 },
  ];
  for (const rl of roofLevels) {
    for (let x = -rl.hx; x <= rl.hx; x += 0.2) {
      push(lmCenterX + x, rl.y, rl.hz, 0, 0.2, 1, 'lincoln', 3.6);
      push(lmCenterX + x, rl.y, -rl.hz, 0, 0.2, -1, 'lincoln', 3.6);
    }
    for (let z = -rl.hz; z <= rl.hz; z += 0.2) {
      push(lmCenterX + rl.hx, rl.y, z, 1, 0.2, 0, 'lincoln', 3.6);
      push(lmCenterX - rl.hx, rl.y, z, -1, 0.2, 0, 'lincoln', 3.6);
    }
  }

  // ---------------------------------------------------------------------------
  // 6. NATIONAL MALL FORMAL ELM TREE ALLEYS (set back cleanly from Reflecting Pool)
  // ---------------------------------------------------------------------------
  const addTree = (tx: number, tz: number, seed: number) => {
    const h = 0.62 + (Math.sin(seed * 12.9898) * 0.5 + 0.5) * 0.22;
    push(tx, 0.22, tz, 0, 0.2, 1, 'tree', 1.35, seed);
    const crownOffsets = [
      [0, h, 0],
      [0.2, h - 0.1, 0.14],
      [-0.2, h - 0.1, -0.14],
      [0.14, h - 0.12, -0.2],
      [-0.14, h - 0.12, 0.2],
    ];
    for (const [ox, oy, oz] of crownOffsets) {
      push(tx + ox, oy, tz + oz, ox * 2, 0.8, oz * 2, 'tree', 1.45, seed);
    }
  };

  let treeIdx = 1;
  for (let x = -5.5; x <= -0.1; x += 1.05) {
    addTree(x, 2.1, treeIdx++);
    addTree(x, -2.1, treeIdx++);
    addTree(x + 0.5, 2.75, treeIdx++);
    addTree(x + 0.5, -2.75, treeIdx++);
  }

  // East Mall trees framing the Monument grounds
  for (let x = 5.8; x <= 7.8; x += 1.0) {
    addTree(x, 1.85, treeIdx++);
    addTree(x, -1.85, treeIdx++);
  }

  // ---------------------------------------------------------------------------
  // 7. SPARSE PERIMETER GROUND GRID
  // ---------------------------------------------------------------------------
  for (let x = -9.4; x <= 8.6; x += 1.25) {
    for (let z = -3.7; z <= 3.7; z += 1.25) {
      const inPool = x >= poolEnd - 0.45 && x <= poolStart + 0.45 && Math.abs(z) <= 1.45;
      const inMonument = Math.hypot(x - OBELISK_X, z) < 2.3;
      const inLincoln = Math.abs(x - LINCOLN_X) < 1.55 && Math.abs(z) < 2.15;
      if (inPool || inMonument || inLincoln) continue;

      push(x, -0.02, z, 0, 1, 0, 'ground', 0.4, x * 0.5 + z);
    }
  }

  return pts;
}

function lerpRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  alpha = 1,
): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
  return alpha >= 0.999 ? `rgb(${r},${g},${bl})` : `rgba(${r},${g},${bl},${alpha.toFixed(3)})`;
}

// Theme color vectors — Deep Navy + Mercor Light Blue
const NAVY_DEEP: [number, number, number] = [11, 29, 58]; // #0B1D3A
const NAVY_MID: [number, number, number] = [28, 56, 102]; // #1C3866
const NAVY_SLATE: [number, number, number] = [82, 101, 132]; // #526584
const MERCOR_BLUE: [number, number, number] = [124, 134, 255]; // #7C86FF
const MERCOR_LIGHT: [number, number, number] = [152, 173, 255]; // #98ADFF
const MERCOR_DEEP: [number, number, number] = [79, 70, 229]; // #4F46E5

export function NationalMallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const points = buildNationalMallGeometry();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Camera & animation state
    let angleY = -0.46; // Iconic 3/4 view across Reflecting Pool toward Washington Monument
    const pitch = 0.3; // Slightly elevated National Mall view separating pool & elm avenues
    let dragVelocity = 0;
    let isDragging = false;
    let lastPointerX = 0;

    const baseSpinSpeed = prefersReducedMotion ? 0 : 0.11;
    const revealDurationMs = prefersReducedMotion ? 0 : 1250;
    const startTime = performance.now();
    let lastFrameTime = startTime;

    let width = 640;
    let height = 368;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 96;
    let rows = 36;
    let cellW = 6.6;
    let cellH = 10.2;
    let fontSize = 10;

    let zBuf = new Float32Array(cols * rows);
    let charBuf: string[] = new Array(cols * rows).fill('');
    let colorBuf: string[] = new Array(cols * rows).fill('');

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      fontSize = Math.max(8, Math.min(10.5, width / 62));
      cellW = fontSize * 0.62;
      cellH = fontSize * 1.08;
      cols = Math.max(52, Math.floor(width / cellW));
      rows = Math.max(24, Math.floor(height / cellH));

      const total = cols * rows;
      zBuf = new Float32Array(total);
      charBuf = new Array(total).fill('');
      colorBuf = new Array(total).fill('');
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      dragVelocity = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      const deltaAngle = dx * 0.0072;
      angleY += deltaAngle;
      dragVelocity = deltaAngle * 42;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;

    // Directional sun vector creating crisp lit Mercor-blue vs shaded Navy facets
    const lightX = 0.68;
    const lightY = 0.48;
    const lightZ = 0.55;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      const elapsedSec = (now - startTime) / 1000;

      if (!isDragging) {
        if (Math.abs(dragVelocity) > 0.002) {
          angleY += dragVelocity * dt;
          dragVelocity *= Math.pow(0.08, dt);
        } else {
          dragVelocity = 0;
          angleY += baseSpinSpeed * dt;
        }
      }

      const rawReveal =
        revealDurationMs <= 0 ? 1 : Math.min(1, (now - startTime) / revealDurationMs);
      const revealProgress = 1 - Math.pow(1 - rawReveal, 3);
      const revealMaxCol = Math.ceil(cols * revealProgress);

      zBuf.fill(-Infinity);
      charBuf.fill('');

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      const camDist = 26;
      const centerYOffset = 2.9; // Balanced vertical framing on both desktop & mobile
      const scale = Math.min(width / 19.2, height / 11.4);
      const halfW = width * 0.5;
      const halfH = height * 0.53;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        let px = p.x;
        let py = p.y;
        const pz = p.z;
        if (p.kind === 'flag' && !prefersReducedMotion) {
          px += Math.sin(elapsedSec * 2.8 + p.phase) * 0.05;
          py += Math.cos(elapsedSec * 2.2 + p.phase) * 0.025;
        }

        const rx = px * cosY - pz * sinY;
        const rz1 = px * sinY + pz * cosY;

        const yShifted = py - centerYOffset;
        const ry = yShifted * cosX - rz1 * sinX;
        const rz = yShifted * sinX + rz1 * cosX;

        const depth = camDist - rz;
        if (depth <= 1) continue;

        const persp = camDist / depth;
        const sx = halfW + rx * scale * persp;
        const sy = halfH - ry * scale * persp;

        const col = Math.floor(sx / cellW);
        const row = Math.floor(sy / cellH);

        if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
        if (col > revealMaxCol) continue;

        const idx = row * cols + col;
        const depthScore = rz + p.priority * 0.22;
        if (depthScore <= zBuf[idx]) continue;

        const nrx = p.nx * cosY - p.nz * sinY;
        const nrz1 = p.nx * sinY + p.nz * cosY;
        const nry = p.ny * cosX - nrz1 * sinX;
        const nrz = p.ny * sinX + nrz1 * cosX;

        const ndotl = Math.max(0, Math.min(1, nrx * lightX + nry * lightY + nrz * lightZ));
        const depthFade = Math.max(0.58, Math.min(1, (rz + 12) / 20));

        let ch = '+';
        let color = '';

        switch (p.kind) {
          case 'obelisk': {
            // Crisp contrast between sunlit Mercor Light Blue face & shaded Deep Navy face
            if (ndotl > 0.56) {
              ch = '#';
              color = lerpRgb(NAVY_MID, MERCOR_BLUE, 0.78 + (ndotl - 0.56) * 0.5, 0.98);
            } else if (ndotl > 0.3) {
              ch = '+';
              color = lerpRgb(NAVY_DEEP, MERCOR_BLUE, 0.28, 0.94);
            } else {
              ch = ndotl > 0.14 ? '+' : ':';
              color = lerpRgb(NAVY_DEEP, NAVY_MID, 0.35, 0.92);
            }
            break;
          }
          case 'obelisk-seam': {
            ch = '=';
            color = lerpRgb(NAVY_DEEP, MERCOR_DEEP, 0.45, 0.8);
            break;
          }
          case 'pyramidion': {
            ch = ndotl > 0.48 ? '#' : '+';
            color = lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.55 + ndotl * 0.45, 0.98);
            break;
          }
          case 'apex': {
            ch = '^';
            color = lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.65, 1);
            break;
          }
          case 'lincoln': {
            ch = ndotl > 0.52 ? '#' : ndotl > 0.24 ? '+' : ':';
            color =
              ndotl > 0.48
                ? lerpRgb(NAVY_MID, MERCOR_BLUE, 0.65, 0.92 * depthFade)
                : lerpRgb(NAVY_DEEP, NAVY_MID, 0.45, 0.9 * depthFade);
            break;
          }
          case 'plaza': {
            ch = '=';
            color = lerpRgb(NAVY_SLATE, MERCOR_LIGHT, 0.36, 0.68 * depthFade);
            break;
          }
          case 'pool': {
            const shimmer = prefersReducedMotion
              ? 0.55
              : 0.5 + 0.5 * Math.sin(elapsedSec * 1.9 + p.phase);
            ch = '~';
            color = lerpRgb(
              MERCOR_LIGHT,
              MERCOR_BLUE,
              0.35 + shimmer * 0.45,
              (0.68 + shimmer * 0.24) * depthFade,
            );
            break;
          }
          case 'reflection': {
            const shimmer = prefersReducedMotion
              ? 0.7
              : 0.5 + 0.5 * Math.sin(elapsedSec * 2.5 + p.phase * 1.3);
            ch = shimmer > 0.55 ? '+' : '~';
            color = lerpRgb(
              MERCOR_BLUE,
              MERCOR_DEEP,
              0.35 + shimmer * 0.35,
              (0.78 + shimmer * 0.2) * depthFade,
            );
            break;
          }
          case 'tree': {
            ch = ndotl > 0.5 ? '*' : ':';
            color = lerpRgb(NAVY_SLATE, NAVY_MID, 0.45, 0.66 * depthFade);
            break;
          }
          case 'flagpole': {
            ch = '|';
            color = lerpRgb(NAVY_SLATE, NAVY_DEEP, 0.45, 0.7 * depthFade);
            break;
          }
          case 'flag': {
            const wave = prefersReducedMotion ? 0 : Math.sin(elapsedSec * 3.1 + p.phase);
            ch = wave > 0 ? '~' : '·';
            color = lerpRgb(MERCOR_BLUE, MERCOR_DEEP, 0.4, 0.92 * depthFade);
            break;
          }
          case 'ground': {
            ch = '·';
            color = lerpRgb(NAVY_SLATE, MERCOR_LIGHT, 0.45, 0.44 * depthFade);
            break;
          }
        }

        zBuf[idx] = depthScore;
        charBuf[idx] = ch;
        colorBuf[idx] = color;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textBaseline = 'top';

      const offsetX = (width - cols * cellW) * 0.5;
      const offsetY = (height - rows * cellH) * 0.5;

      for (let r = 0; r < rows; r++) {
        const rowOffset = r * cols;
        const y = offsetY + r * cellH;
        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          const ch = charBuf[idx];
          if (!ch) continue;
          ctx.fillStyle = colorBuf[idx];
          ctx.fillText(ch, offsetX + c * cellW, y);
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="national-mall-canvas"
      role="img"
      aria-label="The Washington Monument and National Mall drawn in ASCII characters, slowly rotating; drag to turn it"
      className="aspect-[1.25] w-full max-w-[clamp(37.5rem,47.6vw,43.1875rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[76.8/44]"
    />
  );
}
