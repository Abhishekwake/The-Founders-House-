"use client";

import { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface Edge {
  a: number;
  b: number;
  kind: "outer" | "inner" | "ring" | "strut";
}

function buildGeometry(compact: boolean) {
  const vertices: Vec3[] = [];
  const edges: Edge[] = [];

  // 1. Outer geodesic icosahedron
  const phi = (1 + Math.sqrt(5)) / 2;
  const icoRaw: Vec3[] = [
    { x: -1, y: phi, z: 0 }, { x: 1, y: phi, z: 0 }, { x: -1, y: -phi, z: 0 }, { x: 1, y: -phi, z: 0 },
    { x: 0, y: -1, z: phi }, { x: 0, y: 1, z: phi }, { x: 0, y: -1, z: -phi }, { x: 0, y: 1, z: -phi },
    { x: phi, y: 0, z: -1 }, { x: phi, y: 0, z: 1 }, { x: -phi, y: 0, z: -1 }, { x: -phi, y: 0, z: 1 },
  ];

  const outerStart = vertices.length;
  const outerRadius = 1.55;
  for (const v of icoRaw) {
    const len = Math.hypot(v.x, v.y, v.z);
    vertices.push({
      x: (v.x / len) * outerRadius,
      y: (v.y / len) * outerRadius,
      z: (v.z / len) * outerRadius,
    });
  }

  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      const a = icoRaw[i];
      const b = icoRaw[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (d < 2.1) {
        edges.push({ a: outerStart + i, b: outerStart + j, kind: "outer" });
      }
    }
  }

  // 2. Inner precision octahedron core
  const innerStart = vertices.length;
  const innerRadius = 0.78;
  const octRaw: Vec3[] = [
    { x: innerRadius, y: 0, z: 0 },
    { x: -innerRadius, y: 0, z: 0 },
    { x: 0, y: innerRadius, z: 0 },
    { x: 0, y: -innerRadius, z: 0 },
    { x: 0, y: 0, z: innerRadius },
    { x: 0, y: 0, z: -innerRadius },
  ];
  vertices.push(...octRaw);

  const octPairs = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];
  for (const [i, j] of octPairs) {
    edges.push({ a: innerStart + i, b: innerStart + j, kind: "inner" });
  }

  // Struts connecting core vertices to nearest outer vertices for architectural feel
  if (!compact) {
    for (let i = 0; i < 6; i++) {
      const iv = octRaw[i];
      let best = 0;
      let bestD = Infinity;
      for (let j = 0; j < 12; j++) {
        const ov = vertices[outerStart + j];
        const d = Math.hypot(iv.x - ov.x, iv.y - ov.y, iv.z - ov.z);
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      edges.push({ a: innerStart + i, b: outerStart + best, kind: "strut" });
    }
  }

  // 3. Orbital rings (tilted precision gyroscopes)
  const addRing = (segments: number, radius: number, tiltX: number, tiltZ: number) => {
    const start = vertices.length;
    const cx = Math.cos(tiltX);
    const sx = Math.sin(tiltX);
    const cz = Math.cos(tiltZ);
    const sz = Math.sin(tiltZ);

    for (let i = 0; i < segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const x0 = Math.cos(angle) * radius;
      const y0 = 0;
      const z0 = Math.sin(angle) * radius;

      // Tilt X
      const y1 = y0 * cx - z0 * sx;
      const z1 = y0 * sx + z0 * cx;
      // Tilt Z
      const x2 = x0 * cz - y1 * sz;
      const y2 = x0 * sz + y1 * cz;

      vertices.push({ x: x2, y: y2, z: z1 });
      edges.push({
        a: start + i,
        b: start + ((i + 1) % segments),
        kind: "ring",
      });
    }
  };

  addRing(compact ? 36 : 56, 2.15, 1.18, 0.35);
  if (!compact) {
    addRing(48, 2.55, -0.82, 0.62);
  }

  // 4. Floating ember satellite particles
  const particleCount = compact ? 16 : 30;
  const particleStart = vertices.length;
  for (let i = 0; i < particleCount; i++) {
    // Golden spiral distribution (deterministic, zero flicker)
    const t = (i + 0.5) / particleCount;
    const inc = Math.acos(1 - 2 * t);
    const az = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 1.9 + ((i * 37) % 10) * 0.11;
    vertices.push({
      x: r * Math.sin(inc) * Math.cos(az),
      y: r * Math.sin(inc) * Math.sin(az),
      z: r * Math.cos(inc),
    });
  }

  return { vertices, edges, outerStart, innerStart, particleStart, particleCount };
}

export default function Hero3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let compact = window.innerWidth < 680;
    let geo = buildGeometry(compact);
    let projected: Projected[] = new Array(geo.vertices.length);

    let isLight = document.documentElement.getAttribute("data-theme") === "light";
    let rafId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let lastTime = performance.now();
    let baseAngleY = 0.4;
    let baseAngleX = 0.25;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let curPtrX = 0;
    let curPtrY = 0;
    let pulseTime = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const nextCompact = width < 680;
      if (nextCompact !== compact) {
        compact = nextCompact;
        geo = buildGeometry(compact);
        projected = new Array(geo.vertices.length);
      }
      // Cap DPR at 1.5 to minimize GPU fill-rate & RAM footprint
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (dt: number) => {
      if (!prefersReduced) {
        baseAngleY += dt * 0.22;
        baseAngleX += dt * 0.085;
        pulseTime += dt;
      }

      // Smooth damped pointer inertia
      curPtrX += (targetPtrX - curPtrX) * Math.min(1, dt * 4.5);
      curPtrY += (targetPtrY - curPtrY) * Math.min(1, dt * 4.5);

      const rotY = baseAngleY + curPtrX * 0.55;
      const rotX = baseAngleX + curPtrY * 0.35 + Math.sin(pulseTime * 0.5) * 0.08;
      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);
      const sinX = Math.sin(rotX);
      const cosX = Math.cos(rotX);

      const breathe = 1 + Math.sin(pulseTime * 0.9) * 0.035;
      const fov = Math.min(width, height) * (compact ? 0.44 : 0.42) * breathe;
      const camDist = 5.4;
      const cx = width * 0.5;
      const cy = height * 0.49;

      ctx.clearRect(0, 0, width, height);

      // Subtle warm center core halo drawn cheaply on canvas
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, fov * 0.95);
      coreGrad.addColorStop(0, isLight ? "rgba(224, 88, 0, 0.12)" : "rgba(255, 106, 0, 0.14)");
      coreGrad.addColorStop(0.45, isLight ? "rgba(224, 88, 0, 0.035)" : "rgba(255, 106, 0, 0.04)");
      coreGrad.addColorStop(1, "rgba(255, 106, 0, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, fov * 0.95, 0, Math.PI * 2);
      ctx.fill();

      // Project all vertices (zero per-frame object allocation)
      const verts = geo.vertices;
      for (let i = 0; i < verts.length; i++) {
        const v = verts[i];
        // Slight subtle motion for inner core counter-rotation
        const isInner = i >= geo.innerStart && i < geo.innerStart + 6;
        const rY = isInner ? -rotY * 1.45 : rotY;
        const rX = isInner ? -rotX * 1.15 : rotX;
        const sy = isInner ? Math.sin(rY) : sinY;
        const cyR = isInner ? Math.cos(rY) : cosY;
        const sx = isInner ? Math.sin(rX) : sinX;
        const cxR = isInner ? Math.cos(rX) : cosX;

        const x1 = v.x * cyR - v.z * sy;
        const z1 = v.x * sy + v.z * cyR;
        const y2 = v.y * cxR - z1 * sx;
        const z2 = v.y * sx + z1 * cxR;

        const scale = fov / (camDist - z2);
        projected[i] = {
          x: cx + x1 * scale * 2.1,
          y: cy + y2 * scale * 2.1,
          z: z2,
          scale,
        };
      }

      // Draw edges with depth attenuation
      ctx.lineCap = "round";
      const edges = geo.edges;
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const a = projected[e.a];
        const b = projected[e.b];
        const avgZ = (a.z + b.z) * 0.5;
        const depth = Math.max(0, Math.min(1, (avgZ + 2.6) / 5.2));

        if (e.kind === "outer") {
          ctx.strokeStyle = isLight
            ? `rgba(20, 18, 16, ${0.08 + depth * 0.2})`
            : `rgba(245, 242, 237, ${0.06 + depth * 0.22})`;
          ctx.lineWidth = 0.7 + depth * 0.65;
        } else if (e.kind === "inner") {
          ctx.strokeStyle = isLight
            ? `rgba(224, 88, 0, ${0.22 + depth * 0.48})`
            : `rgba(255, 106, 0, ${0.18 + depth * 0.5})`;
          ctx.lineWidth = 0.9 + depth * 0.85;
        } else if (e.kind === "strut") {
          ctx.strokeStyle = isLight
            ? `rgba(224, 88, 0, ${0.06 + depth * 0.15})`
            : `rgba(255, 130, 40, ${0.05 + depth * 0.14})`;
          ctx.lineWidth = 0.65;
        } else {
          ctx.strokeStyle = isLight
            ? `rgba(224, 88, 0, ${0.06 + depth * 0.16})`
            : `rgba(255, 106, 0, ${0.04 + depth * 0.16})`;
          ctx.lineWidth = 0.6 + depth * 0.45;
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw outer structural vertex nodes
      for (let i = geo.outerStart; i < geo.outerStart + 12; i++) {
        const p = projected[i];
        const depth = Math.max(0, Math.min(1, (p.z + 2.0) / 4.0));
        const r = 1.6 + depth * 2.1;
        ctx.fillStyle = isLight
          ? `rgba(20, 18, 16, ${0.24 + depth * 0.5})`
          : `rgba(245, 242, 237, ${0.28 + depth * 0.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw inner ember core nodes
      for (let i = geo.innerStart; i < geo.innerStart + 6; i++) {
        const p = projected[i];
        const depth = Math.max(0, Math.min(1, (p.z + 1.2) / 2.4));
        const r = 2.0 + depth * 2.2;
        ctx.fillStyle = isLight
          ? `rgba(224, 88, 0, ${0.52 + depth * 0.45})`
          : `rgba(255, 120, 26, ${0.5 + depth * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw floating ember satellite particles
      for (let i = geo.particleStart; i < geo.particleStart + geo.particleCount; i++) {
        const p = projected[i];
        const depth = Math.max(0, Math.min(1, (p.z + 2.8) / 5.6));
        const twinkle = 0.65 + 0.35 * Math.sin(pulseTime * 1.8 + i * 1.3);
        const isEmber = i % 3 === 0;
        const r = (0.9 + depth * 1.6) * (isEmber ? 1.2 : 1);
        ctx.fillStyle = isEmber
          ? `rgba(${isLight ? "224, 88, 0" : "255, 106, 0"}, ${(0.22 + depth * 0.52) * twinkle})`
          : `rgba(${isLight ? "20, 18, 16" : "245, 242, 237"}, ${(0.12 + depth * 0.28) * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      drawFrame(dt);
      if (isVisible && isTabActive && !prefersReduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && isTabActive && !prefersReduced) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetPtrX = nx;
      targetPtrY = ny;
    };

    const onPointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
      else stopLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
        }
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );

    const themeObserver = new MutationObserver(() => {
      isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (prefersReduced || !rafId) {
        drawFrame(0);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    drawFrame(0);
    observer.observe(canvas);
    startLoop();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-3d-canvas"
      aria-hidden="true"
    />
  );
}
