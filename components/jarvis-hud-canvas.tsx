'use client';

import { useEffect, useRef } from 'react';

type ElementKind =
  | 'core'
  | 'synapse'
  | 'shell'
  | 'dial-inner'
  | 'dial-outer'
  | 'gyro-a'
  | 'gyro-b';

interface CorePoint {
  x: number;
  y: number;
  z: number;
  kind: ElementKind;
  phase: number;
  priority: number;
}

interface RingSpec {
  radius: number;
  /** 'xy' = face-on concentric HUD dial; 'xz' = 3D orbital gyro ring */
  plane: 'xy' | 'xz';
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  spinSpeed: number;
  segments: number;
  gapEvery: number;
  gapWidth: number;
  kind: ElementKind;
  hasTicks: boolean;
  tickCount: number;
  packetCount: number;
}

/** Fibonacci sphere distribution for an even, volumetric 3D neural intelligence core */
function buildCoreGeometry(): CorePoint[] {
  const pts: CorePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  // 1. Inner pulsing intelligence core (Fibonacci sphere, r = 1.48)
  const coreCount = 210;
  const coreR = 1.48;
  for (let i = 0; i < coreCount; i++) {
    const y = 1 - (i / (coreCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * r * coreR,
      y: y * coreR,
      z: Math.sin(theta) * r * coreR,
      kind: 'core',
      phase: i * 0.37,
      priority: 3.8,
    });
  }

  // 2. Neural synapse filaments radiating from core into inner telemetry ring
  const spokeCount = 16;
  for (let i = 0; i < spokeCount; i++) {
    const y = 1 - (i / (spokeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * (i * 3 + 5);
    const dx = Math.cos(theta) * r;
    const dy = y;
    const dz = Math.sin(theta) * r;
    for (let s = 1; s <= 4; s++) {
      const dist = 1.68 + s * 0.27;
      pts.push({
        x: dx * dist,
        y: dy * dist,
        z: dz * dist,
        kind: 'synapse',
        phase: i * 0.75 + s * 0.85,
        priority: 2.9,
      });
    }
  }

  // 3. Delicate holographic geodesic wireframe shell (r = 2.38)
  const shellR = 2.38;
  for (const latDeg of [-38, 0, 38]) {
    const lat = (latDeg * Math.PI) / 180;
    const cr = Math.cos(lat) * shellR;
    const cy = Math.sin(lat) * shellR;
    const steps = latDeg === 0 ? 52 : 36;
    for (let i = 0; i < steps; i++) {
      if (i % 3 === 2) continue;
      const a = (i / steps) * Math.PI * 2;
      pts.push({
        x: Math.cos(a) * cr,
        y: cy,
        z: Math.sin(a) * cr,
        kind: 'shell',
        phase: a,
        priority: 2.0,
      });
    }
  }

  return pts;
}

const RINGS: RingSpec[] = [
  // 1. Primary face-on inner J.A.R.V.I.S. circular HUD dial (high-precision segmented arc)
  {
    radius: 3.1,
    plane: 'xy',
    tiltX: 0.12,
    tiltY: -0.14,
    tiltZ: 0,
    spinSpeed: 0.34,
    segments: 168,
    gapEvery: 28,
    gapWidth: 5,
    kind: 'dial-inner',
    hasTicks: true,
    tickCount: 16,
    packetCount: 3,
  },
  // 2. Outer face-on J.A.R.V.I.S. concentric azimuth dial (distinct circular silhouette)
  {
    radius: 4.55,
    plane: 'xy',
    tiltX: -0.08,
    tiltY: 0.1,
    tiltZ: 0,
    spinSpeed: -0.18,
    segments: 216,
    gapEvery: 36,
    gapWidth: 6,
    kind: 'dial-outer',
    hasTicks: true,
    tickCount: 24,
    packetCount: 4,
  },
  // 3. Tilted 3D gyroscopic gimbal ring A (cuts diagonally through the hologram)
  {
    radius: 3.82,
    plane: 'xz',
    tiltX: 0.42,
    tiltY: 0,
    tiltZ: 0.46,
    spinSpeed: 0.28,
    segments: 160,
    gapEvery: 40,
    gapWidth: 10,
    kind: 'gyro-a',
    hasTicks: true,
    tickCount: 12,
    packetCount: 3,
  },
  // 4. Counter-tilted 3D gyroscopic gimbal ring B (orthogonal 3D depth)
  {
    radius: 3.82,
    plane: 'xz',
    tiltX: -0.44,
    tiltY: 0,
    tiltZ: -0.52,
    spinSpeed: -0.24,
    segments: 160,
    gapEvery: 40,
    gapWidth: 12,
    kind: 'gyro-b',
    hasTicks: false,
    tickCount: 0,
    packetCount: 2,
  },
];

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
const NAVY_SLATE: [number, number, number] = [74, 93, 124]; // #4A5D7C
const MERCOR_BLUE: [number, number, number] = [124, 134, 255]; // #7C86FF
const MERCOR_LIGHT: [number, number, number] = [150, 170, 255]; // #96AAFF
const MERCOR_DEEP: [number, number, number] = [79, 70, 229]; // #4F46E5

export function JarvisHudCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const corePoints = buildCoreGeometry();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Gentle starting angle so concentric circular HUD dials & 3D gyros read clearly on first load
    let angleY = 0.22;
    let angleX = 0.14;
    let velY = 0;
    let velX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    // Gentle continuous breathing sway when idle, full 360° orbit on drag
    const baseSpinY = prefersReducedMotion ? 0 : 0.1;
    const revealDurationMs = prefersReducedMotion ? 0 : 1200;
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
      lastX = e.clientX;
      lastY = e.clientY;
      velY = 0;
      velX = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const dY = dx * 0.0075;
      const dX = dy * 0.005;
      angleY += dY;
      angleX = Math.max(-0.85, Math.min(0.85, angleX + dX));
      velY = dY * 42;
      velX = dX * 28;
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

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      const t = prefersReducedMotion ? 0 : (now - startTime) / 1000;

      if (!isDragging) {
        if (Math.abs(velY) > 0.002 || Math.abs(velX) > 0.002) {
          angleY += velY * dt;
          angleX = Math.max(-0.85, Math.min(0.85, angleX + velX * dt));
          velY *= Math.pow(0.08, dt);
          velX *= Math.pow(0.08, dt);
        } else {
          velY = 0;
          velX = 0;
          angleY += baseSpinY * dt;
        }
      }

      const rawReveal =
        revealDurationMs <= 0 ? 1 : Math.min(1, (now - startTime) / revealDurationMs);
      const revealProgress = 1 - Math.pow(1 - rawReveal, 3);
      const maxRevealRadius = 0.4 + revealProgress * 12;

      zBuf.fill(-Infinity);
      charBuf.fill('');

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const camDist = 22;
      const scale = Math.min(width / 15.8, height / 11.2);
      const halfW = width * 0.5;
      const halfH = height * 0.5;

      const plot3D = (
        wx: number,
        wy: number,
        wz: number,
        ch: string,
        color: string,
        priority: number,
      ) => {
        if (Math.hypot(wx, wy, wz) > maxRevealRadius) return;

        const rx = wx * cosY - wz * sinY;
        const rz1 = wx * sinY + wz * cosY;
        const ry = wy * cosX - rz1 * sinX;
        const rz = wy * sinX + rz1 * cosX;

        const depth = camDist - rz;
        if (depth <= 1) return;

        const persp = camDist / depth;
        const sx = halfW + rx * scale * persp;
        const sy = halfH - ry * scale * persp;

        const col = Math.floor(sx / cellW);
        const row = Math.floor(sy / cellH);
        if (col < 0 || col >= cols || row < 0 || row >= rows) return;

        const idx = row * cols + col;
        const depthScore = rz + priority * 0.35;
        if (depthScore <= zBuf[idx]) return;

        zBuf[idx] = depthScore;
        charBuf[idx] = ch;
        colorBuf[idx] = color;
      };

      // -----------------------------------------------------------------------
      // 1. PULSING J.A.R.V.I.S. NEURAL CORE + SYNAPSES + GEODESIC SHELL
      // -----------------------------------------------------------------------
      const coreSpin = t * 0.34;
      const cSpinCos = Math.cos(coreSpin);
      const cSpinSin = Math.sin(coreSpin);
      const voicePulse = 1 + 0.055 * Math.sin(t * 2.8) + 0.025 * Math.sin(t * 6.3);

      for (let i = 0; i < corePoints.length; i++) {
        const p = corePoints[i];
        let x = p.x;
        let y = p.y;
        let z = p.z;

        if (p.kind === 'core') {
          const localPulse = voicePulse + 0.04 * Math.sin(t * 3.6 + p.phase);
          x = (p.x * cSpinCos - p.z * cSpinSin) * localPulse;
          z = (p.x * cSpinSin + p.z * cSpinCos) * localPulse;
          y = p.y * localPulse;

          const rz1 = x * sinY + z * cosY;
          const rz = y * sinX + rz1 * cosX;
          const front = Math.max(0, Math.min(1, (rz + 1.8) / 3.4));
          const energy = 0.5 + 0.5 * Math.sin(t * 3.4 + p.phase);

          const ch = front > 0.72 ? (energy > 0.62 ? '@' : '#') : front > 0.4 ? '+' : ':';
          const color =
            front > 0.52
              ? lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.35 + energy * 0.65, 0.98)
              : lerpRgb(NAVY_DEEP, MERCOR_BLUE, front * 0.55, 0.84 + front * 0.16);

          plot3D(x, y, z, ch, color, p.priority);
        } else if (p.kind === 'synapse') {
          x = p.x * cSpinCos - p.z * cSpinSin;
          z = p.x * cSpinSin + p.z * cSpinCos;
          const pulse = 0.5 + 0.5 * Math.sin(t * 4.5 - p.phase);
          const ch = pulse > 0.72 ? '+' : '·';
          const color = lerpRgb(MERCOR_LIGHT, MERCOR_BLUE, pulse, 0.52 + pulse * 0.44);
          plot3D(x, y, z, ch, color, p.priority);
        } else {
          const sCos = Math.cos(-t * 0.14);
          const sSin = Math.sin(-t * 0.14);
          x = p.x * sCos - p.z * sSin;
          z = p.x * sSin + p.z * sCos;
          const rz1 = x * sinY + z * cosY;
          const rz = y * sinX + rz1 * cosX;
          const front = Math.max(0.3, Math.min(1, (rz + 3.0) / 5.5));
          const ch = front > 0.65 ? ':' : '·';
          const color = lerpRgb(NAVY_SLATE, MERCOR_LIGHT, 0.42, 0.45 + front * 0.38);
          plot3D(x, y, z, ch, color, p.priority);
        }
      }

      // -----------------------------------------------------------------------
      // 2. FACE-ON CONCENTRIC J.A.R.V.I.S. DIALS + 3D GYROSCOPIC RINGS
      // -----------------------------------------------------------------------
      for (let ri = 0; ri < RINGS.length; ri++) {
        const ring = RINGS[ri];
        const spin = t * ring.spinSpeed;
        const wobX = ring.tiltX + Math.sin(t * 0.52 + ri * 1.6) * 0.05;
        const wobY = ring.tiltY + Math.cos(t * 0.44 + ri * 1.9) * 0.05;
        const wobZ = ring.tiltZ + Math.sin(t * 0.38 + ri * 2.3) * 0.04;

        const cTX = Math.cos(wobX);
        const sTX = Math.sin(wobX);
        const cTY = Math.cos(wobY);
        const sTY = Math.sin(wobY);
        const cTZ = Math.cos(wobZ);
        const sTZ = Math.sin(wobZ);

        const toWorld = (a: number, r: number): [number, number, number] => {
          const lx = Math.cos(a) * r;
          const ly = ring.plane === 'xy' ? Math.sin(a) * r : 0;
          const lz = ring.plane === 'xy' ? 0 : Math.sin(a) * r;

          // Rotate X -> Y -> Z
          const y1 = ly * cTX - lz * sTX;
          const z1 = ly * sTX + lz * cTX;
          const x2 = lx * cTY + z1 * sTY;
          const z2 = -lx * sTY + z1 * cTY;
          const x3 = x2 * cTZ - y1 * sTZ;
          const y3 = x2 * sTZ + y1 * cTZ;
          return [x3, y3, z2];
        };

        // Main segmented ring track with crisp continuity
        for (let s = 0; s < ring.segments; s++) {
          if (s % ring.gapEvery < ring.gapWidth) continue;

          const a = (s / ring.segments) * Math.PI * 2 + spin;
          const [wx, wy, wz] = toWorld(a, ring.radius);

          const rz1 = wx * sinY + wz * cosY;
          const rz = wy * sinX + rz1 * cosX;
          const front = Math.max(0.35, Math.min(1, (rz + ring.radius + 0.6) / (ring.radius * 2 + 1.2)));

          const isCap =
            s % ring.gapEvery === ring.gapWidth ||
            s % ring.gapEvery === ring.gapEvery - 1;

          let ch = '=';
          let color = '';

          if (ring.kind === 'dial-inner') {
            ch = isCap ? '+' : '=';
            color = lerpRgb(NAVY_MID, MERCOR_BLUE, 0.62 + front * 0.34, 0.72 + front * 0.25);
          } else if (ring.kind === 'dial-outer') {
            ch = isCap ? '+' : front > 0.5 ? '-' : ':';
            color = lerpRgb(NAVY_DEEP, MERCOR_BLUE, 0.38 * front, 0.65 + front * 0.3);
          } else if (ring.kind === 'gyro-a') {
            ch = isCap ? '+' : front > 0.55 ? '=' : '-';
            color = lerpRgb(NAVY_DEEP, NAVY_MID, 0.5, 0.62 + front * 0.32);
          } else {
            ch = isCap ? '+' : front > 0.55 ? '-' : ':';
            color = lerpRgb(NAVY_SLATE, MERCOR_BLUE, 0.52, 0.58 + front * 0.34);
          }

          plot3D(wx, wy, wz, ch, color, ring.plane === 'xy' ? 3.2 : 2.9);
        }

        // Precision degree tick notches around the dial
        if (ring.hasTicks) {
          for (let tk = 0; tk < ring.tickCount; tk++) {
            const a = (tk / ring.tickCount) * Math.PI * 2 + spin;
            const isMajor = tk % 4 === 0;
            const rTick = ring.radius + (isMajor ? 0.32 : 0.19);
            const [wx, wy, wz] = toWorld(a, rTick);
            const ch = isMajor ? '+' : '·';
            const color = isMajor
              ? lerpRgb(NAVY_DEEP, MERCOR_DEEP, 0.62, 0.94)
              : lerpRgb(NAVY_SLATE, MERCOR_BLUE, 0.45, 0.72);
            plot3D(wx, wy, wz, ch, color, isMajor ? 3.5 : 2.6);
          }
        }

        // Fast orbiting telemetry data packets
        for (let pk = 0; pk < ring.packetCount; pk++) {
          const a = (pk / ring.packetCount) * Math.PI * 2 + spin * 2.0 + t * (ri % 2 === 0 ? 0.5 : -0.42);
          const [wx, wy, wz] = toWorld(a, ring.radius);
          plot3D(wx, wy, wz, 'o', lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.52, 0.98), 4.3);
        }
      }

      // -----------------------------------------------------------------------
      // 3. TIGHTLY FRAMED PERIPHERAL J.A.R.V.I.S. HUD BRACKETS & WAVEFORM
      // -----------------------------------------------------------------------
      const put2D = (c: number, r: number, ch: string, color: string) => {
        if (c < 0 || c >= cols || r < 0 || r >= rows) return;
        const idx = r * cols + c;
        if (zBuf[idx] > -Infinity) return;
        zBuf[idx] = -100;
        charBuf[idx] = ch;
        colorBuf[idx] = color;
      };

      const midRow = Math.floor(rows * 0.5);
      const midCol = Math.floor(cols * 0.5);
      // Hug the outer dial closely in screen cell units
      const dialScreenRx = Math.round((4.55 * scale) / cellW);
      const bracketHalfCol = Math.min(Math.floor(cols * 0.44), dialScreenRx + 5);
      const bracketSpan = Math.min(Math.floor(rows * 0.34), 10);
      const leftCol = Math.max(4, midCol - bracketHalfCol);
      const rightCol = Math.min(cols - 5, midCol + bracketHalfCol);

      if (revealProgress > 0.35) {
        const hudAlpha = Math.min(1, (revealProgress - 0.35) / 0.65);
        const bracketColor = lerpRgb(NAVY_SLATE, MERCOR_BLUE, 0.42, 0.62 * hudAlpha);
        const accentColor = lerpRgb(MERCOR_DEEP, MERCOR_BLUE, 0.45, 0.85 * hudAlpha);

        for (let dr = -bracketSpan; dr <= bracketSpan; dr++) {
          const r = midRow + dr;
          const norm = Math.abs(dr) / bracketSpan;
          const curveInset = Math.round(norm * norm * 2.5);
          const isCap = Math.abs(dr) === bracketSpan;
          const isMid = dr === 0;

          if (isCap) {
            put2D(leftCol + curveInset, r, dr < 0 ? '/' : '\\', accentColor);
            put2D(leftCol + curveInset + 1, r, '-', bracketColor);
            put2D(rightCol - curveInset, r, dr < 0 ? '\\' : '/', accentColor);
            put2D(rightCol - curveInset - 1, r, '-', bracketColor);
          } else if (isMid) {
            put2D(leftCol - 1, r, '-', accentColor);
            put2D(leftCol, r, '+', accentColor);
            put2D(rightCol + 1, r, '-', accentColor);
            put2D(rightCol, r, '+', accentColor);
          } else if (Math.abs(dr) % 2 === 0) {
            put2D(leftCol + curveInset, r, '|', bracketColor);
            put2D(rightCol - curveInset, r, '|', bracketColor);
          }
        }

        // Top & bottom subtle north/south alignment ticks
        const dialScreenRy = Math.round((4.55 * scale) / cellH);
        const topRow = Math.max(1, midRow - dialScreenRy - 1);
        const botRow = Math.min(rows - 2, midRow + dialScreenRy + 1);
        put2D(midCol, topRow, '+', accentColor);
        put2D(midCol, botRow, '+', accentColor);

        // Live modulation waveform bars flanking left/right HUD brackets
        for (let w = 0; w < 4; w++) {
          const amp = prefersReducedMotion
            ? 0.6
            : 0.5 + 0.5 * Math.sin(t * 3.8 + w * 1.15);
          const barCh = amp > 0.68 ? '=' : amp > 0.35 ? '-' : '·';
          const waveColor = lerpRgb(MERCOR_LIGHT, MERCOR_BLUE, amp, (0.58 + amp * 0.35) * hudAlpha);
          put2D(leftCol - 3 - w, midRow, barCh, waveColor);
          put2D(rightCol + 3 + w, midRow, barCh, waveColor);
        }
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
      id="jarvis-hud-canvas"
      role="img"
      aria-label="An interactive 3D ASCII holographic neural core and gyroscopic HUD rings, slowly rotating; drag to orbit"
      className="aspect-[1.25] w-full max-w-[clamp(37.5rem,47.6vw,43.1875rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[76.8/44]"
    />
  );
}
