"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroNetwork3DProps {
  onPhaseChange?: (
    phase: "MONITORING" | "ANOMALY DETECTED" | "STAGED ISOLATION"
  ) => void;
}

const NODE_COORDS: [number, number, number][] = [
  [-1.9, 1.45, 0.8],
  [2.1, 1.5, -0.4],
  [-2.3, -1.0, -0.5],
  [0.15, 2.25, -0.8],
  [2.15, -0.75, 0.95], // Target isolation node (index 4)
  [-0.9, -1.95, 1.3],
  [1.4, 0.25, 1.95],
  [-1.5, 0.25, -1.85],
  [0.65, -2.05, -1.0],
  [2.6, 0.45, -1.35],
  [-0.55, 1.3, 1.9],
  [0.95, -1.25, 1.7],
];

export function HeroNetwork3D({ onPhaseChange }: HeroNetwork3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      requestAnimationFrame(() => setWebglReady(false));
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 8.2);

    const masterGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      masterGroup.position.x = w >= 1024 ? 2.15 : 0;
      masterGroup.position.y = w >= 1024 ? 0.05 : -0.35;
      const scale = w >= 1024 ? 1.12 : 0.85;
      masterGroup.scale.setScalar(scale);
    };
    updateGroupOffset(width);
    scene.add(masterGroup);

    // 1. Multi-strand Signal Trace curved streams (#8b0d1a Crimson + #fff5e1 focal strand)
    const traceGroup = new THREE.Group();
    masterGroup.add(traceGroup);
    const traceLines: THREE.Line[] = [];
    const traceCurves: THREE.CatmullRomCurve3[] = [];

    for (let s = 0; s < 7; s++) {
      const yOffset = (s - 3) * 0.36;
      const zOffset = Math.sin(s * 0.9) * 0.9;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-6.8, yOffset - 0.8, zOffset - 1.2),
        new THREE.Vector3(-2.8, yOffset * 0.7 + 0.5, zOffset + 0.6),
        new THREE.Vector3(0.0, yOffset * 0.35, zOffset * 0.4),
        new THREE.Vector3(2.9, -yOffset * 0.5 + 0.35, -zOffset + 0.5),
        new THREE.Vector3(6.5, yOffset + 0.7, zOffset - 0.8),
      ]);
      traceCurves.push(curve);
      const pts = curve.getPoints(90);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: s === 3 ? 0xfff5e1 : s % 2 === 0 ? 0x8b0d1a : 0x52070f,
        transparent: true,
        opacity: s === 3 ? 0.48 : 0.45,
      });
      const line = new THREE.Line(geo, mat);
      traceGroup.add(line);
      traceLines.push(line);
    }

    // 2. Central NetrIQ Geometric Core
    const coreGroup = new THREE.Group();
    masterGroup.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(0.88, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x8b0d1a,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const outerCore = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerCore);

    const innerGeo = new THREE.OctahedronGeometry(0.42, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xfff5e1,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // Concentric architectural orbital rings
    const ringConfigs = [
      { r1: 1.38, r2: 1.395, color: 0xfff5e1, opacity: 0.28, rx: Math.PI / 2.5, ry: 0.3 },
      { r1: 1.72, r2: 1.735, color: 0x8b0d1a, opacity: 0.55, rx: -Math.PI / 3.4, ry: Math.PI / 4 },
      { r1: 2.35, r2: 2.365, color: 0x52070f, opacity: 0.4, rx: Math.PI / 5, ry: -Math.PI / 5 },
    ];
    const rings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.RingGeometry(cfg.r1, cfg.r2, 96);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: cfg.opacity,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.x = cfg.rx;
      rMesh.rotation.y = cfg.ry;
      coreGroup.add(rMesh);
      rings.push(rMesh);
    });

    // 3. Sharp Square Telemetry Nodes
    const nodes: {
      basePos: THREE.Vector3;
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      frame: THREE.LineSegments;
      frameMat: THREE.LineBasicMaterial;
    }[] = [];

    const boxGeo = new THREE.BoxGeometry(0.13, 0.13, 0.13);
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.28, 0.28, 0.28));

    NODE_COORDS.forEach((coord) => {
      const basePos = new THREE.Vector3(...coord);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xc92a3b,
        transparent: true,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(boxGeo, mat);
      mesh.position.copy(basePos);
      coreGroup.add(mesh);

      const frameMat = new THREE.LineBasicMaterial({
        color: 0xfff5e1,
        transparent: true,
        opacity: 0.32,
      });
      const frame = new THREE.LineSegments(frameGeo, frameMat);
      frame.position.copy(basePos);
      coreGroup.add(frame);

      nodes.push({ basePos, mesh, mat, frame, frameMat });
    });

    // Isolation Containment Cage around target node (index 4)
    const targetIdx = 4;
    const cageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.56, 0.56, 0.56));
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xfff5e1,
      transparent: true,
      opacity: 0,
    });
    const isolationCage = new THREE.LineSegments(cageGeo, cageMat);
    isolationCage.position.copy(nodes[targetIdx].basePos);
    coreGroup.add(isolationCage);

    // 4. Network Mesh Connections
    const edgePairs: [THREE.Vector3, THREE.Vector3][] = [];
    const radialLines: { mat: THREE.LineBasicMaterial }[] = [];

    nodes.forEach((n, idx) => {
      const origin = new THREE.Vector3(0, 0, 0);
      edgePairs.push([origin, n.basePos.clone()]);

      const geo = new THREE.BufferGeometry().setFromPoints([origin, n.basePos.clone()]);
      const mat = new THREE.LineBasicMaterial({
        color: 0x8b0d1a,
        transparent: true,
        opacity: 0.45,
      });
      coreGroup.add(new THREE.Line(geo, mat));
      radialLines.push({ mat });

      const next = nodes[(idx + 1) % nodes.length];
      const crossGeo = new THREE.BufferGeometry().setFromPoints([
        n.basePos.clone(),
        next.basePos.clone(),
      ]);
      const crossMat = new THREE.LineBasicMaterial({
        color: 0x3b050b,
        transparent: true,
        opacity: 0.5,
      });
      coreGroup.add(new THREE.Line(crossGeo, crossMat));
    });

    // 5. Flowing Particles (Cream #fff5e1 packets)
    const streamParticlesCount = traceCurves.length * 4 + edgePairs.length * 2;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(streamParticlesCount * 3);
    const pProgress = new Float32Array(streamParticlesCount);
    const pSpeeds = new Float32Array(streamParticlesCount);

    for (let i = 0; i < streamParticlesCount; i++) {
      pProgress[i] = Math.random();
      pSpeeds[i] = 0.14 + Math.random() * 0.22;
    }

    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xfff5e1,
      size: 0.065,
      transparent: true,
      opacity: 0.92,
    });
    const particles = new THREE.Points(pGeo, pMat);
    masterGroup.add(particles);

    // 6. Subtle Crimson Dust
    const dustCount = 130;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 16;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x8b0d1a,
      size: 0.028,
      transparent: true,
      opacity: 0.45,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupOffset(w);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    const clock = new THREE.Clock();
    let lastPhase: "MONITORING" | "ANOMALY DETECTED" | "STAGED ISOLATION" =
      "MONITORING";

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const dt = Math.min(clock.getDelta(), 0.05) || 0.016;

      if (!prefersReduced) {
        coreGroup.rotation.y = elapsed * 0.13 + pointer.x * 0.18;
        coreGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.08 - pointer.y * 0.12;
        outerCore.rotation.y = -elapsed * 0.24;
        innerCore.rotation.x = elapsed * 0.35;
        rings[0].rotation.z = elapsed * 0.18;
        rings[1].rotation.z = -elapsed * 0.14;
        rings[2].rotation.z = elapsed * 0.09;
        traceGroup.rotation.x = Math.sin(elapsed * 0.15) * 0.04;
        dust.rotation.y = elapsed * 0.015;
      }

      const cycle = elapsed % 11;
      let nextPhase: "MONITORING" | "ANOMALY DETECTED" | "STAGED ISOLATION" =
        "MONITORING";

      const targetNode = nodes[targetIdx];
      const targetEdge = radialLines[targetIdx];

      if (cycle >= 4.0 && cycle < 7.0) {
        nextPhase = "ANOMALY DETECTED";
        targetNode.mat.color.setHex(0xff4d5a);
        targetNode.frameMat.color.setHex(0xfff5e1);
        targetNode.frameMat.opacity = 0.85;
        targetEdge.mat.color.setHex(0xff4d5a);
        targetEdge.mat.opacity = 0.85;
        cageMat.opacity = 0;
      } else if (cycle >= 7.0) {
        nextPhase = "STAGED ISOLATION";
        targetNode.mat.color.setHex(0x8b0d1a);
        targetNode.frameMat.color.setHex(0xfff5e1);
        targetNode.frameMat.opacity = 0.95;
        targetEdge.mat.color.setHex(0xfff5e1);
        targetEdge.mat.opacity = 0.25;
        cageMat.opacity = 0.95;
        isolationCage.rotation.y = elapsed * 1.1;
        isolationCage.rotation.x = elapsed * 0.7;
      } else {
        targetNode.mat.color.setHex(0xc92a3b);
        targetNode.frameMat.color.setHex(0xfff5e1);
        targetNode.frameMat.opacity = 0.32;
        targetEdge.mat.color.setHex(0x8b0d1a);
        targetEdge.mat.opacity = 0.45;
        cageMat.opacity = 0;
      }

      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        onPhaseChange?.(nextPhase);
      }

      const posAttr = pGeo.getAttribute("position") as THREE.BufferAttribute;
      const curveParticleLimit = traceCurves.length * 4;
      const tmpVec = new THREE.Vector3();

      for (let i = 0; i < streamParticlesCount; i++) {
        if (!prefersReduced) {
          pProgress[i] = (pProgress[i] + dt * pSpeeds[i]) % 1;
        }
        const t = pProgress[i];

        if (i < curveParticleLimit) {
          const curveIdx = i % traceCurves.length;
          traceCurves[curveIdx].getPointAt(t, tmpVec);
          posAttr.setXYZ(i, tmpVec.x, tmpVec.y, tmpVec.z);
        } else {
          const edgeIdx = (i - curveParticleLimit) % edgePairs.length;
          const [start, end] = edgePairs[edgeIdx];
          tmpVec.lerpVectors(start, end, t).applyEuler(coreGroup.rotation);
          posAttr.setXYZ(i, tmpVec.x, tmpVec.y, tmpVec.z);
        }
      }
      posAttr.needsUpdate = true;

      renderer?.render(scene, camera);
      if (!prefersReduced) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      boxGeo.dispose();
      frameGeo.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      traceLines.forEach((l) => l.geometry.dispose());
      renderer?.dispose();
    };
  }, [onPhaseChange]);

  if (!webglReady) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(139,13,26,0.32),rgba(0,0,0,0.95)_68%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Full-bleed 3D visualization of NetrIQ Signal Trace streams, connected network nodes, and autonomous node isolation"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
