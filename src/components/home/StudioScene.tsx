"use client";

import { useEffect, useRef, useState } from "react";
import type * as Three from "three";

// Exact geometry of the existing Nabilio brand mark.
const mark = [
  [[18,29],[40,12],[82,45],[82,68],[40,35],[40,91],[18,74]],
  [[48,49],[67,64],[82,76],[82,91],[48,65]],
  [[68,12],[82,23],[82,42],[68,31]],
];

export function StudioScene() {
  const host = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const redraw = useRef<() => void>(() => {});
  const [isPaused, setIsPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const element = host.current;
    const target = mount.current;
    if (!element || !target) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => { setReduced(preference.matches); redraw.current(); };
    syncPreference();
    preference.addEventListener("change", syncPreference);

    async function init() {
      const T = await import("three");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      if (disposed || !element || !target) return;
      let renderer: Three.WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      target.appendChild(renderer.domElement);

      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(37, 1, 0.1, 80);
      camera.position.set(0, 1.2, 12.8);
      camera.lookAt(0, 0.1, 0);
      const room = new RoomEnvironment();
      const pmrem = new T.PMREMGenerator(renderer);
      const environment = pmrem.fromScene(room, 0.045);
      scene.environment = environment.texture;
      room.dispose();
      pmrem.dispose();
      scene.add(new T.HemisphereLight(0xe6f0ff, 0x18243b, 2.2));
      const key = new T.DirectionalLight(0xffe2a9, 4);
      key.position.set(-3, 5, 5);
      const rim = new T.DirectionalLight(0x98b6ef, 3);
      rim.position.set(5, 2, -4);
      scene.add(key, rim);

      const composition = new T.Group();
      scene.add(composition);
      const logo = new T.Group();
      composition.add(logo);
      const gold = new T.MeshStandardMaterial({ color: 0xc6a76a, metalness: 0.78, roughness: 0.24 });
      const edge = new T.MeshStandardMaterial({ color: 0xc6a76a, metalness: 0.85, roughness: 0.35 });
      for (const polygon of mark) {
        const shape = new T.Shape();
        polygon.forEach(([x,y], i) => {
          const px = (x - 50) * 0.044;
          const py = (50 - y) * 0.044;
          if (i === 0) shape.moveTo(px, py); else shape.lineTo(px, py);
        });
        shape.closePath();
        const geometry = new T.ExtrudeGeometry(shape, {
          depth: 0.38, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 3, steps: 1,
        });
        geometry.translate(0, 0, -0.19);
        logo.add(new T.Mesh(geometry, [gold, edge]));
      }

      const platform = new T.Group();
      platform.position.y = -2.02;
      composition.add(platform);
      const baseMat = new T.MeshStandardMaterial({ color: 0x172a43, metalness: 0.65, roughness: 0.38 });
      const base = new T.Mesh(new T.CylinderGeometry(2.2, 2.38, 0.24, 64), baseMat);
      const upper = new T.Mesh(new T.CylinderGeometry(1.88, 2.05, 0.13, 64), baseMat);
      upper.position.y = 0.18;
      platform.add(base, upper);
      const trim = new T.Mesh(new T.TorusGeometry(2.20, 0.015, 8, 96),
        new T.MeshBasicMaterial({ color: 0xc6a76a }));
      trim.rotation.x = Math.PI / 2;
      trim.position.y = 0.11;
      platform.add(trim);

      const orbit = new T.Group();
      composition.add(orbit);
      const ringMaterial = new T.MeshBasicMaterial({ color: 0xc6a76a, transparent: true, opacity: 0.44 });
      const ring = new T.Mesh(new T.TorusGeometry(2.75, 0.012, 6, 128), ringMaterial);
      ring.rotation.set(1.13, 0.15, -0.44);
      orbit.add(ring);
      const outer = new T.Mesh(new T.TorusGeometry(3.05, 0.008, 6, 128),
        new T.MeshBasicMaterial({ color: 0x8ba3c6, transparent: true, opacity: 0.30 }));
      outer.rotation.set(0.85, -0.36, 0.65);
      orbit.add(outer);
      const satellite = new T.Mesh(new T.SphereGeometry(0.065, 12, 12),
        new T.MeshBasicMaterial({ color: 0xffdca1 }));
      orbit.add(satellite);

      // Deterministic particles: no external textures or models.
      const positions = new Float32Array(110 * 3);
      for (let i = 0; i < 110; i++) {
        const a = i * 2.399963;
        const radius = 2.4 + ((i * 53) % 91) / 33;
        positions[i * 3] = Math.cos(a) * radius;
        positions[i * 3 + 1] = Math.sin(a) * radius * 0.72;
        positions[i * 3 + 2] = ((i * 29) % 39) / 10 - 2;
      }
      const particlesGeometry = new T.BufferGeometry();
      particlesGeometry.setAttribute("position", new T.BufferAttribute(positions, 3));
      const particles = new T.Points(particlesGeometry, new T.PointsMaterial({
        color: 0xc6a76a, size: 0.022, transparent: true, opacity: 0.55,
      }));
      scene.add(particles);

      let x = 0, y = 0, rx = 0, ry = 0;
      let visible = true, frame = 0, last = 0, elapsed = 0;
      const running = () => visible && !document.hidden && !paused.current && !preference.matches;
      function draw(now: number) {
        frame = 0;
        if (disposed || !visible || document.hidden) { last = 0; return; }
        if (running()) {
          if (last) elapsed += Math.min((now - last) / 1000, 0.05);
          last = now;
          rx += (x - rx) * 0.065;
          ry += (y - ry) * 0.065;
        } else {
          last = 0;
          if (preference.matches) { rx = 0; ry = 0; elapsed = 0; }
        }
        logo.rotation.set(-0.12 + ry * 0.32, -0.3 + Math.sin(elapsed * 0.65) * 0.24 + rx * 0.62, 0.03);
        logo.position.y = 0.35 + Math.sin(elapsed * 1.2) * 0.13;
        composition.rotation.y = rx * 0.12;
        orbit.rotation.y = elapsed * 0.13;
        particles.rotation.z = elapsed * 0.025;
        satellite.position.set(Math.cos(elapsed * 0.8) * 2.75, Math.sin(elapsed * 0.8) * 0.9, Math.sin(elapsed * 0.8) * 2.2);
        renderer.render(scene, camera);
        if (running()) requestDraw();
      }
      function requestDraw() {
        if (!frame && !disposed) frame = requestAnimationFrame(draw);
      }
      function resize() {
        if (!target) return;
        const { width, height } = target.getBoundingClientRect();
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.fov = camera.aspect < 1 ? 42 : 37;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        requestDraw();
      }
      const pointer = (event: PointerEvent) => {
        if (event.pointerType === "touch" || !running() || !element) return;
        const bounds = element.getBoundingClientRect();
        x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
        y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
      };
      const reset = () => { x = 0; y = 0; };
      const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; last = 0; requestDraw(); }, { rootMargin: "40px" });
      const sizes = new ResizeObserver(resize);
      intersection.observe(element);
      sizes.observe(target);
      element.addEventListener("pointermove", pointer);
      element.addEventListener("pointerleave", reset);
      document.addEventListener("visibilitychange", requestDraw);
      redraw.current = requestDraw;
      resize();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(frame);
        sizes.disconnect();
        intersection.disconnect();
        document.removeEventListener("visibilitychange", requestDraw);
        element.removeEventListener("pointermove", pointer);
        element.removeEventListener("pointerleave", reset);
        const geometries = new Set<Three.BufferGeometry>();
        const materials = new Set<Three.Material>();
        scene.traverse((object) => {
          if (object instanceof T.Mesh || object instanceof T.Points) {
            geometries.add(object.geometry);
            for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
          }
        });
        geometries.forEach((geometry) => geometry.dispose());
        materials.forEach((material) => material.dispose());
        environment.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }
    void init().catch(() => { /* The brand-mark fallback stays visible on unsupported devices. */ });
    return () => {
      disposed = true;
      preference.removeEventListener("change", syncPreference);
      cleanup?.();
      redraw.current = () => {};
    };
  }, []);

  function toggleMotion() {
    paused.current = !paused.current;
    setIsPaused(paused.current);
    redraw.current();
  }

  return (
    <div ref={host} className="studio-scene" data-ready={ready}>
      <div className="studio-scene-grid" aria-hidden />
      <div className="studio-scene-fallback" aria-hidden />
      <div ref={mount} className="studio-scene-canvas" aria-hidden />
      <div className="studio-scene-caption" aria-hidden>
        <span className="studio-scene-dot" />
        <span>Crafting digital excellence</span>
      </div>
      {ready && !reduced && (
        <button type="button" className="studio-motion-toggle" onClick={toggleMotion} aria-pressed={isPaused}>
          {isPaused ? "Resume motion" : "Pause motion"}
        </button>
      )}
    </div>
  );
}
