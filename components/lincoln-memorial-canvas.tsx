'use client';

import { useEffect, useRef } from 'react';

type MaterialKind =
  | 'column'
  | 'capital'
  | 'entablature'
  | 'attic'
  | 'cella'
  | 'statue'
  | 'plinth'
  | 'stairs'
  | 'water'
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

/**
 * Generates a high-detail 3D architectural point model of the Lincoln Memorial:
 * - Authentic Greek Doric peripteral proportions (~1.62:1 facade-to-side ratio)
 * - All 36 fluted Doric peristyle columns (12 across East/West, 8 across North/South)
 * - Multi-tiered stepped marble stylobate & broad grand eastern approach staircase
 * - Recessed inner marble chamber (cella) with open eastern portico & subtle seated statue
 * - Classical architrave, frieze, cornice & iconic inset stepped attic parapet
 * - Subtle Reflecting Pool water shimmer at the foot of the eastern stairs
 */
function buildLincolnMemorialGeometry(): Point3D[] {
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

  // Temple footprint centered at (0, 0, 0)
  // X = long North-South facade axis (front faces +Z toward the Reflecting Pool)
  // Z = shorter East-West depth axis
  const colHalfX = 5.4; // Total colonnade width = 10.8
  const colHalfZ = 3.25; // Total colonnade depth = 6.5

  // ---------------------------------------------------------------------------
  // 1. MULTI-TIERED STEPPED MARBLE STYLOBATE & TERRACE PLINTH
  // ---------------------------------------------------------------------------
  const plinthTiers = [
    { hx: colHalfX + 1.55, hz: colHalfZ + 1.35, y0: 0.0, y1: 0.48, step: 0.24 },
    { hx: colHalfX + 0.95, hz: colHalfZ + 0.85, y0: 0.48, y1: 1.05, step: 0.22 },
    { hx: colHalfX + 0.42, hz: colHalfZ + 0.4, y0: 1.05, y1: 1.55, step: 0.2 },
  ];

  for (const tier of plinthTiers) {
    const ySteps = 3;
    for (let yi = 0; yi <= ySteps; yi++) {
      const y = tier.y0 + (yi / ySteps) * (tier.y1 - tier.y0);
      const isLip = yi === ySteps;
      const prio = isLip ? 3.0 : 2.3;

      for (let x = -tier.hx; x <= tier.hx; x += tier.step) {
        // Leave opening on front (+Z) center for grand ceremonial staircase
        const inFrontStairs = Math.abs(x) < 2.25;
        if (!inFrontStairs) {
          push(x, y, tier.hz, 0, isLip ? 0.35 : 0.08, 1, 'plinth', prio);
        }
        push(x, y, -tier.hz, 0, isLip ? 0.35 : 0.08, -1, 'plinth', prio);
      }

      for (let z = -tier.hz; z <= tier.hz; z += tier.step) {
        push(tier.hx, y, z, 1, isLip ? 0.35 : 0.08, 0, 'plinth', prio);
        push(-tier.hx, y, z, -1, isLip ? 0.35 : 0.08, 0, 'plinth', prio);
      }
    }
  }

  // Grand ceremonial eastern staircase (+Z) descending from colonnade to plaza
  const stairSteps = 9;
  const stairHalfW = 2.15;
  for (let s = 0; s < stairSteps; s++) {
    const t = s / (stairSteps - 1);
    const y = 1.48 - t * 1.42;
    const z = colHalfZ + 0.42 + t * 2.15;
    for (let x = -stairHalfW; x <= stairHalfW; x += 0.22) {
      push(x, y, z, 0, 0.55, 0.83, 'stairs', 2.8);
    }
  }
  // Flanking marble cheek walls (buttresses) framing the grand staircase
  for (const side of [-1, 1]) {
    const wx = side * (stairHalfW + 0.24);
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const z = colHalfZ + 0.4 + t * 2.2;
      const topY = 1.56 - t * 1.05;
      for (let y = 0.05; y <= topY; y += 0.24) {
        push(wx, y, z, side * 0.85, 0.2, 0.48, 'plinth', 3.1);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 2. 36 FLUTED DORIC PERISTYLE COLUMNS (12 Front/Back × 8 Left/Right)
  // ---------------------------------------------------------------------------
  const colBaseY = 1.56;
  const colTopY = 5.18;
  const colShaftSamples = 20;

  const addDoricColumn = (cx: number, cz: number, outwardNx: number, outwardNz: number) => {
    const r = 0.16;
    // Slight subtle entasis taper from bottom to capital
    for (let k = 0; k <= colShaftSamples; k++) {
      const t = k / colShaftSamples;
      const y = colBaseY + t * (colTopY - colBaseY);
      const radius = r * (1 - t * 0.16);

      // 4 cardinal flutes around each column so it stays solid & volumetric from every angle
      push(cx + radius, y, cz, 1, 0, 0, 'column', 4.1);
      push(cx - radius, y, cz, -1, 0, 0, 'column', 4.1);
      push(cx, y, cz + radius, 0, 0, 1, 'column', 4.1);
      push(cx, y, cz - radius, 0, 0, -1, 'column', 4.1);
    }

    // Doric echinus + square abacus capital at top of shaft
    const capR = 0.24;
    for (let dx = -capR; dx <= capR; dx += capR) {
      for (let dz = -capR; dz <= capR; dz += capR) {
        push(cx + dx, colTopY + 0.1, cz + dz, outwardNx, 0.45, outwardNz, 'capital', 4.4);
      }
    }
  };

  // Front (+Z) and Back (-Z) long facades: 12 columns each
  const frontCols = 12;
  for (let i = 0; i < frontCols; i++) {
    const x = -colHalfX + (i / (frontCols - 1)) * (colHalfX * 2);
    addDoricColumn(x, colHalfZ, 0, 1);
    addDoricColumn(x, -colHalfZ, 0, -1);
  }

  // Left (-X) and Right (+X) short facades: 6 interior columns each (8 including corners -> 36 total)
  const sideCols = 8;
  for (let i = 1; i < sideCols - 1; i++) {
    const z = -colHalfZ + (i / (sideCols - 1)) * (colHalfZ * 2);
    addDoricColumn(colHalfX, z, 1, 0);
    addDoricColumn(-colHalfX, z, -1, 0);
  }

  // ---------------------------------------------------------------------------
  // 3. RECESSED INNER MARBLE CHAMBER (CELLA) & SEATED STATUE SILHOUETTE
  // ---------------------------------------------------------------------------
  const cellaHalfX = colHalfX - 1.25;
  const cellaHalfZ = colHalfZ - 1.15;

  for (let y = colBaseY + 0.12; y <= colTopY - 0.05; y += 0.34) {
    // Solid back wall (-Z)
    for (let x = -cellaHalfX; x <= cellaHalfX; x += 0.36) {
      push(x, y, -cellaHalfZ, 0, 0, -1, 'cella', 2.4);
    }
    // Front wall (+Z) with wide ceremonial central entrance opening
    for (let x = -cellaHalfX; x <= cellaHalfX; x += 0.36) {
      if (Math.abs(x) < 1.35 && y < colTopY - 0.6) continue;
      push(x, y, cellaHalfZ, 0, 0, 1, 'cella', 2.4);
    }
    // Side walls (+X / -X)
    for (let z = -cellaHalfZ; z <= cellaHalfZ; z += 0.36) {
      push(cellaHalfX, y, z, 1, 0, 0, 'cella', 2.4);
      push(-cellaHalfX, y, z, -1, 0, 0, 'cella', 2.4);
    }
  }

  // Subtle seated Lincoln statue & pedestal visible inside the open central portico
  for (let y = colBaseY + 0.1; y <= colBaseY + 1.05; y += 0.22) {
    for (let x = -0.58; x <= 0.58; x += 0.24) {
      push(x, y, -0.35, 0, 0.2, 1, 'statue', 3.5);
    }
  }
  // Seated figure torso, shoulders & head silhouette
  for (let y = colBaseY + 1.1; y <= colBaseY + 2.45; y += 0.22) {
    const w = y > colBaseY + 2.1 ? 0.22 : 0.42;
    for (let x = -w; x <= w; x += 0.2) {
      push(x, y, -0.45, 0.2, 0.3, 0.92, 'statue', 3.7);
    }
  }

  // ---------------------------------------------------------------------------
  // 4. CLASSICAL ENTABLATURE (ARCHITRAVE, FRIEZE & OVERHANGING CORNICE)
  // ---------------------------------------------------------------------------
  const entLevels = [
    { y: 5.34, hx: colHalfX + 0.24, hz: colHalfZ + 0.24 },
    { y: 5.56, hx: colHalfX + 0.24, hz: colHalfZ + 0.24 },
    { y: 5.78, hx: colHalfX + 0.26, hz: colHalfZ + 0.26 },
    { y: 6.02, hx: colHalfX + 0.42, hz: colHalfZ + 0.42 }, // Projecting cornice lip
  ];

  for (const lvl of entLevels) {
    for (let x = -lvl.hx; x <= lvl.hx; x += 0.2) {
      push(x, lvl.y, lvl.hz, 0, 0.15, 1, 'entablature', 4.6);
      push(x, lvl.y, -lvl.hz, 0, 0.15, -1, 'entablature', 4.6);
    }
    for (let z = -lvl.hz; z <= lvl.hz; z += 0.2) {
      push(lvl.hx, lvl.y, z, 1, 0.15, 0, 'entablature', 4.6);
      push(-lvl.hx, lvl.y, z, -1, 0.15, 0, 'entablature', 4.6);
    }
  }

  // ---------------------------------------------------------------------------
  // 5. ICONIC STEPPED ATTIC PARAPET ROOF (48-State Frieze Crown)
  // ---------------------------------------------------------------------------
  const atticHX = colHalfX - 0.72;
  const atticHZ = colHalfZ - 0.68;
  const atticLevels = [6.22, 6.46, 6.72, 6.96];

  for (const y of atticLevels) {
    const isTop = y === 6.96;
    const expand = isTop ? 0.1 : 0;
    for (let x = -(atticHX + expand); x <= atticHX + expand; x += 0.22) {
      push(x, y, atticHZ + expand, 0, isTop ? 0.4 : 0.1, 1, 'attic', 4.7);
      push(x, y, -(atticHZ + expand), 0, isTop ? 0.4 : 0.1, -1, 'attic', 4.7);
    }
    for (let z = -(atticHZ + expand); z <= atticHZ + expand; z += 0.22) {
      push(atticHX + expand, y, z, 1, isTop ? 0.4 : 0.1, 0, 'attic', 4.7);
      push(-(atticHX + expand), y, z, -1, isTop ? 0.4 : 0.1, 0, 'attic', 4.7);
    }
  }

  // ---------------------------------------------------------------------------
  // 6. SUBTLE REFLECTING POOL EDGE (+Z) & QUIET MARBLE PLAZA HORIZON
  // ---------------------------------------------------------------------------
  for (let z = colHalfZ + 3.0; z <= colHalfZ + 4.4; z += 0.45) {
    for (let x = -4.2; x <= 4.2; x += 0.55) {
      push(x, -0.02, z, 0, 1, 0, 'water', 1.3, x * 0.9 + z * 1.4);
    }
  }

  for (let x = -8.6; x <= 8.6; x += 1.2) {
    for (let z = -6.2; z <= 6.2; z += 1.2) {
      const insidePlinth = Math.abs(x) < colHalfX + 1.8 && Math.abs(z) < colHalfZ + 1.6;
      const inStairs = Math.abs(x) < 2.8 && z > colHalfZ + 0.5 && z < colHalfZ + 2.9;
      const inWater = Math.abs(x) < 4.5 && z >= colHalfZ + 2.8 && z <= colHalfZ + 4.6;
      if (insidePlinth || inStairs || inWater) continue;

      push(x, -0.04, z, 0, 1, 0, 'ground', 0.4, x * 0.4 + z);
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
const MERCOR_LIGHT: [number, number, number] = [156, 176, 255]; // #9CB0FF
const MERCOR_DEEP: [number, number, number] = [79, 70, 229]; // #4F46E5

export function LincolnMemorialCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const points = buildLincolnMemorialGeometry();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Start at a classic 3/4 front-portico view showing the grand stairs & 36-column colonnade
    let angleY = -0.44;
    const pitch = 0.24;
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

    // Directional sun illuminating the front/right colonnade in Mercor light blue
    const lightX = 0.62;
    const lightY = 0.52;
    const lightZ = 0.58;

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

      const camDist = 25;
      const centerYOffset = 3.1;
      const scale = Math.min(width / 17.4, height / 10.2);
      const halfW = width * 0.5;
      const halfH = height * 0.52;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;

        const yShifted = p.y - centerYOffset;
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
        const depthScore = rz + p.priority * 0.24;
        if (depthScore <= zBuf[idx]) continue;

        const nrx = p.nx * cosY - p.nz * sinY;
        const nrz1 = p.nx * sinY + p.nz * cosY;
        const nry = p.ny * cosX - nrz1 * sinX;
        const nrz = p.ny * sinX + nrz1 * cosX;

        const ndotl = Math.max(0, Math.min(1, nrx * lightX + nry * lightY + nrz * lightZ));
        const depthFade = Math.max(0.55, Math.min(1, (rz + 11) / 19));

        let ch = '+';
        let color = '';

        switch (p.kind) {
          case 'column': {
            if (ndotl > 0.58) {
              ch = '|';
              color = lerpRgb(NAVY_MID, MERCOR_BLUE, 0.72, 0.96 * depthFade);
            } else if (ndotl > 0.3) {
              ch = '|';
              color = lerpRgb(NAVY_DEEP, MERCOR_BLUE, 0.3, 0.94 * depthFade);
            } else {
              ch = ':';
              color = lerpRgb(NAVY_DEEP, NAVY_MID, 0.4, 0.9 * depthFade);
            }
            break;
          }
          case 'capital': {
            ch = '+';
            color = lerpRgb(NAVY_MID, MERCOR_BLUE, 0.65, 0.94 * depthFade);
            break;
          }
          case 'entablature': {
            ch = ndotl > 0.52 ? '#' : '=';
            color =
              ndotl > 0.52
                ? lerpRgb(NAVY_MID, MERCOR_BLUE, 0.66, 0.96 * depthFade)
                : lerpRgb(NAVY_DEEP, NAVY_MID, 0.45, 0.94 * depthFade);
            break;
          }
          case 'attic': {
            ch = ndotl > 0.5 ? '#' : '+';
            color = lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.45 + ndotl * 0.5, 0.96 * depthFade);
            break;
          }
          case 'cella': {
            ch = ':';
            color = lerpRgb(NAVY_DEEP, NAVY_SLATE, 0.4, 0.52 * depthFade);
            break;
          }
          case 'statue': {
            ch = '#';
            color = lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.72, 0.95);
            break;
          }
          case 'plinth': {
            ch = ndotl > 0.48 ? '=' : '-';
            color = lerpRgb(NAVY_SLATE, MERCOR_BLUE, ndotl * 0.42, 0.78 * depthFade);
            break;
          }
          case 'stairs': {
            ch = '=';
            color = lerpRgb(NAVY_MID, MERCOR_BLUE, 0.58, 0.86 * depthFade);
            break;
          }
          case 'water': {
            const shimmer = prefersReducedMotion
              ? 0.55
              : 0.5 + 0.5 * Math.sin(elapsedSec * 1.9 + p.phase);
            ch = '~';
            color = lerpRgb(
              MERCOR_LIGHT,
              MERCOR_BLUE,
              0.35 + shimmer * 0.45,
              (0.58 + shimmer * 0.24) * depthFade,
            );
            break;
          }
          case 'ground': {
            ch = '·';
            color = lerpRgb(NAVY_SLATE, MERCOR_LIGHT, 0.45, 0.4 * depthFade);
            break;
          }
        }

        zBuf[idx] = depthScore;
        charBuf[idx] = ch;
        colorBuf[idx] = color;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${fontSize}px 'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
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
      id="lincoln-memorial-canvas"
      role="img"
      aria-label="The Lincoln Memorial drawn in ASCII characters, slowly rotating; drag to turn it"
      className="aspect-[1.25] w-full max-w-[clamp(37.5rem,47.6vw,43.1875rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[76.8/44]"
    />
  );
}
