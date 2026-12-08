'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* ------------------------------------------------------------------
   Procedural 3D building for the homepage hero (plain three.js).
   A gold "blueprint" wireframe of the finished tower is visible from
   the start, and solid floors rise into it one by one (blueprint →
   reality) while a tower crane swings beside it. The scene follows the
   pointer, phone tilt (where the browser allows it) and page scroll.
   ------------------------------------------------------------------ */

const FLOORS = 14;
const FLOOR_H = 0.62;
const W = 3.2; // footprint width (x)
const D = 2.4; // footprint depth (z)
const BUILD_DELAY = 0.35; // seconds before the first floor
const FLOOR_STEP = 0.16; // seconds between floors
const FLOOR_ANIM = 0.7; // seconds each floor takes to land

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

type Props = {
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
  active: boolean;
};

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg?: [number, number, number]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d, ...(seg ?? [1, 1, 1])), mat);
  m.position.set(x, y, z);
  return m;
}

function buildScene(isMobile: boolean) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#f4f1ec', 20, 46);

  // lights
  scene.add(new THREE.AmbientLight('#ffffff', 0.9));
  scene.add(new THREE.HemisphereLight('#ffffff', '#d8d0c4', 0.9));
  const key = new THREE.DirectionalLight('#fff1dc', 2.4);
  key.position.set(8, 14, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight('#8fb3ff', 0.6);
  fill.position.set(-8, 6, -6);
  scene.add(fill);
  const redGlow = new THREE.PointLight('#CC0000', 6, 10);
  redGlow.position.set(-3, 2, 4);
  scene.add(redGlow);

  // materials
  const concrete = new THREE.MeshStandardMaterial({ color: '#f3f0ea', roughness: 0.9, metalness: 0.02 });
  const steel = new THREE.MeshStandardMaterial({ color: '#3a3f47', roughness: 0.5, metalness: 0.6 });
  const red = new THREE.MeshStandardMaterial({ color: '#CC0000', emissive: '#CC0000', emissiveIntensity: 0.25, roughness: 0.4 });
  const ghostMat = new THREE.LineBasicMaterial({ color: '#a88a4f', transparent: true, opacity: 0.55 });
  const glassBase = new THREE.MeshStandardMaterial({ color: '#9cc0d8', roughness: 0.1, metalness: 0.5, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const yellow = new THREE.MeshStandardMaterial({ color: '#e0a100', roughness: 0.5, metalness: 0.3 });
  const lattice = new THREE.MeshStandardMaterial({ color: '#e0a100', roughness: 0.5, metalness: 0.3, wireframe: true });
  const dark = new THREE.MeshStandardMaterial({ color: '#2b2f36', roughness: 0.6, metalness: 0.5 });

  // shared geometries
  const slabGeo = new THREE.BoxGeometry(W + 0.24, 0.08, D + 0.24);
  const colGeo = new THREE.BoxGeometry(0.09, FLOOR_H - 0.08, 0.09);
  const glassGeoX = new THREE.PlaneGeometry(W, FLOOR_H - 0.1);
  const glassGeoZ = new THREE.PlaneGeometry(D, FLOOR_H - 0.1);
  const mullionGeo = new THREE.BoxGeometry(0.025, FLOOR_H - 0.1, 0.025);
  const redBandGeo = new THREE.BoxGeometry(W + 0.26, 0.03, D + 0.26);
  const ghostGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.24, FLOOR_H, D + 0.24));

  const columns: [number, number][] = [];
  [-W / 2, -W / 6, W / 6, W / 2].forEach((x) => [-D / 2, 0, D / 2].forEach((z) => columns.push([x, z])));

  const rig = new THREE.Group(); // rotates with pointer / scroll
  scene.add(rig);
  const site = new THREE.Group();
  site.position.x = isMobile ? 0.9 : 3.6;
  rig.add(site);

  // building
  const floors: THREE.Group[] = [];
  const glassMats: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < FLOORS; i++) {
    const ghost = new THREE.LineSegments(ghostGeo, ghostMat);
    ghost.position.y = i * FLOOR_H + FLOOR_H / 2;
    site.add(ghost);

    const g = new THREE.Group();
    g.visible = false;
    const glass = glassBase.clone();
    glassMats.push(glass);

    g.add(new THREE.Mesh(slabGeo, concrete));
    if (i % 4 === 3) {
      const band = new THREE.Mesh(redBandGeo, red);
      band.position.y = 0.055;
      g.add(band);
    }
    columns.forEach(([x, z]) => {
      const c = new THREE.Mesh(colGeo, steel);
      c.position.set(x, FLOOR_H / 2, z);
      g.add(c);
    });
    const panes: [THREE.PlaneGeometry, number, number, number][] = [
      [glassGeoX, 0, D / 2 + 0.06, 0],
      [glassGeoX, 0, -D / 2 - 0.06, 0],
      [glassGeoZ, W / 2 + 0.06, 0, Math.PI / 2],
      [glassGeoZ, -W / 2 - 0.06, 0, Math.PI / 2],
    ];
    panes.forEach(([geo, x, z, ry]) => {
      const p = new THREE.Mesh(geo, glass);
      p.position.set(x, FLOOR_H / 2, z);
      p.rotation.y = ry;
      g.add(p);
    });
    [-W / 4, 0, W / 4].forEach((x) => {
      const m = new THREE.Mesh(mullionGeo, steel);
      m.position.set(x, FLOOR_H / 2, D / 2 + 0.07);
      g.add(m);
    });
    site.add(g);
    floors.push(g);
  }
  const roof = box(W + 0.3, 0.1, D + 0.3, concrete, 0, FLOORS * FLOOR_H + 0.04, 0);
  roof.visible = false;
  site.add(roof);

  // tower crane
  const mastH = FLOORS * FLOOR_H + 2.2;
  const crane = new THREE.Group();
  crane.position.set(W / 2 + 1.6, 0, -D / 2 - 0.6);
  if (isMobile) crane.scale.setScalar(0.8);
  crane.add(box(0.32, mastH, 0.32, lattice, 0, mastH / 2, 0, [1, 28, 1]));
  crane.add(box(1, 0.2, 1, dark, 0, 0.1, 0));
  const jib = new THREE.Group();
  jib.position.y = mastH;
  jib.add(box(0.5, 0.4, 0.5, yellow, 0, 0.2, 0));
  const apex = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.2, 4), lattice);
  apex.position.y = 0.9;
  jib.add(apex);
  jib.add(box(6, 0.28, 0.28, lattice, -3.1, 0.25, 0, [24, 1, 1]));
  jib.add(box(2, 0.24, 0.24, lattice, 1.1, 0.25, 0, [8, 1, 1]));
  jib.add(box(0.5, 0.45, 0.45, dark, 1.9, 0, 0));
  const trolley = new THREE.Group();
  trolley.position.set(-4.4, 0.1, 0);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1, 4), dark);
  trolley.add(cable);
  const hook = new THREE.Group();
  hook.add(box(0.12, 0.12, 0.12, yellow));
  hook.add(box(1.4, 0.1, 0.12, dark, 0, -0.18, 0));
  trolley.add(hook);
  jib.add(trolley);
  crane.add(jib);
  site.add(crane);

  // ground grid
  const grid = new THREE.GridHelper(40, 40, '#cfc6b8', '#e3ddd3');
  grid.position.y = -0.05;
  rig.add(grid);

  // floating dust (desktop only)
  let dust: THREE.Points | null = null;
  if (!isMobile) {
    const count = 260;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    dust = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.035, color: '#a88a4f', transparent: true, opacity: 0.45, depthWrite: false }));
    rig.add(dust);
  }

  return { scene, rig, floors, glassMats, roof, jib, hook, cable, dust };
}

export default function BuildingScene({ scrollRef, reducedMotion, isMobile, active }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const startLoop = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    if (active) startLoop.current();
  }, [active]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(6, isMobile ? 7 : 6.5, isMobile ? 24 : 21);

    const s = buildScene(isMobile);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // input: mouse on desktop, device tilt on phones
    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      pointer.x = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
      pointer.y = THREE.MathUtils.clamp((e.beta - 45) / 45, -1, 1);
    };
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      if (isMobile) window.addEventListener('deviceorientation', onOrient);
    }

    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;

    const frame = () => {
      if (!activeRef.current) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
      const dt = Math.min(clock.getDelta(), 0.1);
      const t = reducedMotion ? 999 : clock.elapsedTime;

      // floors rise into the blueprint
      for (let i = 0; i < FLOORS; i++) {
        const local = clamp01((t - BUILD_DELAY - i * FLOOR_STEP) / FLOOR_ANIM);
        const e = easeOutCubic(local);
        const g = s.floors[i];
        g.visible = local > 0;
        g.position.y = i * FLOOR_H + (1 - e) * 2.2;
        g.scale.setScalar(0.92 + 0.08 * e);
        s.glassMats[i].opacity = 0.5 * clamp01((t - BUILD_DELAY - i * FLOOR_STEP - FLOOR_ANIM * 0.6) / 0.8);
      }
      s.roof.visible = t > BUILD_DELAY + FLOORS * FLOOR_STEP + FLOOR_ANIM * 0.8;

      // crane
      const ct = clock.elapsedTime;
      s.jib.rotation.y = reducedMotion ? 0.9 : 0.9 + Math.sin(ct * 0.18) * 0.75;
      const drop = reducedMotion ? 2 : 1.6 + Math.sin(ct * 0.5) * 1.1;
      s.hook.position.y = -drop;
      s.cable.scale.y = drop;
      s.cable.position.y = -drop / 2;
      if (s.dust) s.dust.rotation.y += dt * 0.02;

      // rig follows pointer + scroll, damped
      const sc = scrollRef.current;
      const k = 1 - Math.pow(0.001, dt);
      const idle = reducedMotion ? 0 : ct * 0.06;
      const ty = -0.55 + idle + pointer.x * 0.35 + sc * 1.1;
      s.rig.rotation.y += (ty - s.rig.rotation.y) * k;
      s.rig.rotation.x += (pointer.y * 0.06 - s.rig.rotation.x) * k;

      const baseY = isMobile ? 7 : 6.5;
      const baseZ = isMobile ? 24 : 21;
      camera.position.y += (baseY + sc * 3 - camera.position.y) * k;
      camera.position.z += (baseZ + sc * 4 - camera.position.z) * k;
      camera.lookAt(isMobile ? 0.6 : 0.2, isMobile ? 5.6 : 4.6, 0);

      renderer.render(s.scene, camera);
    };

    startLoop.current = () => {
      if (running) return;
      running = true;
      clock.getDelta(); // don't jump after a pause
      raf = requestAnimationFrame(frame);
    };
    startLoop.current();

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrient);
      s.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [isMobile, reducedMotion, scrollRef]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden />;
}
