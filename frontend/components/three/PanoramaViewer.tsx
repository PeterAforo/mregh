'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

/* ------------------------------------------------------------------
   360° panorama viewer (plain three.js).
   • drag / swipe to look around (with inertia), slow auto-rotate when idle
   • optional phone motion control (gyroscope)
   • hotspots projected from 3D directions onto the screen
   • WebXR: "Enter VR" puts the panorama around a headset wearer
   Panoramas are equirectangular images (2:1).
   ------------------------------------------------------------------ */

export type Hotspot = { id: string; label: string; lon: number; lat: number; target?: number };
export type PanoScene = { title: string; src: string; startLon?: number; hotspots?: Hotspot[] };

export type PanoramaHandle = {
  enterVR: () => Promise<void>;
  enableGyro: () => Promise<boolean>;
};

type Props = {
  scenes: PanoScene[];
  index: number;
  reducedMotion: boolean;
  onHotspot?: (h: Hotspot) => void;
  onLoaded?: (index: number) => void;
  onError?: () => void;
  onVRSupport?: (supported: boolean) => void;
  active: boolean;
};

const toVec = (lon: number, lat: number, r = 400) => {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

const PanoramaViewer = forwardRef<PanoramaHandle, Props>(function PanoramaViewer(
  { scenes, index, reducedMotion, onHotspot, onLoaded, onError, onVRSupport, active },
  ref,
) {
  const mountRef = useRef<HTMLDivElement>(null);
  const hotspotLayer = useRef<HTMLDivElement>(null);
  const api = useRef<{ setScene: (i: number) => void; enterVR: () => Promise<void>; enableGyro: () => Promise<boolean>; setActive: (a: boolean) => void } | null>(null);
  const cb = useRef({ onHotspot, onLoaded, onError, onVRSupport });
  cb.current = { onHotspot, onLoaded, onError, onVRSupport };

  useImperativeHandle(ref, () => ({
    enterVR: () => api.current?.enterVR() ?? Promise.resolve(),
    enableGyro: () => api.current?.enableGyro() ?? Promise.resolve(false),
  }));

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.xr.enabled = true;
    mount.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, { display: 'block', width: '100%', height: '100%' });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 1, 1100);
    camera.position.set(0, 0, 0);

    // two spheres so scenes can cross-fade
    const geo = new THREE.SphereGeometry(500, 64, 40);
    geo.scale(-1, 1, 1);
    const makeSphere = () => {
      const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
      const m = new THREE.Mesh(geo, mat);
      scene.add(m);
      return m;
    };
    const front = makeSphere();
    const back = makeSphere();
    front.renderOrder = 1;

    const loader = new THREE.TextureLoader();
    const cache = new Map<number, THREE.Texture>();
    const load = (i: number) =>
      new Promise<THREE.Texture>((resolve, reject) => {
        const hit = cache.get(i);
        if (hit) return resolve(hit);
        loader.load(
          scenes[i].src,
          (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.minFilter = THREE.LinearFilter;
            t.generateMipmaps = false;
            cache.set(i, t);
            resolve(t);
          },
          undefined,
          reject,
        );
      });

    // view state
    let lon = scenes[index]?.startLon ?? 0;
    let lat = 0;
    let velLon = 0;
    let velLat = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let idleSince = performance.now();
    let gyro: { alpha: number; beta: number; gamma: number } | null = null;
    let fade = 1; // 0 → 1 cross-fade progress
    let current = -1;

    const setScene = async (i: number) => {
      try {
        const tex = await load(i);
        if (current === -1) {
          (front.material as THREE.MeshBasicMaterial).map = tex;
          (front.material as THREE.MeshBasicMaterial).needsUpdate = true;
          fade = 0;
        } else {
          // move current image to the back sphere, fade the new one in on top
          const bm = back.material as THREE.MeshBasicMaterial;
          bm.map = (front.material as THREE.MeshBasicMaterial).map;
          bm.opacity = 1;
          bm.needsUpdate = true;
          const fm = front.material as THREE.MeshBasicMaterial;
          fm.map = tex;
          fm.opacity = 0;
          fm.needsUpdate = true;
          fade = 0;
        }
        current = i;
        lon = scenes[i].startLon ?? 0;
        velLon = velLat = 0;
        lat = 0;
        buildHotspots(i);
        cb.current.onLoaded?.(i);
        // warm the next scene in the background
        if (scenes[i + 1]) load(i + 1).catch(() => {});
      } catch {
        cb.current.onError?.();
      }
    };

    // hotspots (HTML buttons positioned each frame)
    let spots: { el: HTMLButtonElement; v: THREE.Vector3 }[] = [];
    const buildHotspots = (i: number) => {
      const layer = hotspotLayer.current;
      if (!layer) return;
      layer.innerHTML = '';
      spots = (scenes[i].hotspots ?? []).map((h) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'pano-hotspot';
        el.innerHTML = `<span class="pano-hotspot__dot"></span><span class="pano-hotspot__label">${h.label}</span>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          cb.current.onHotspot?.(h);
        });
        layer.appendChild(el);
        return { el, v: toVec(h.lon, h.lat) };
      });
    };

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.fov = w < 768 ? 85 : 72;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // input — horizontal drags rotate; vertical swipes on phones still scroll the page (touch-action: pan-y)
    const el = renderer.domElement;
    el.style.touchAction = 'pan-y';
    el.style.cursor = 'grab';
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velLon = velLat = 0;
      el.style.cursor = 'grabbing';
      el.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const k = camera.fov / mount.clientHeight;
      velLon = -dx * k;
      velLat = e.pointerType === 'mouse' ? dy * k : 0;
      lon += velLon;
      lat += velLat;
      idleSince = performance.now();
    };
    const up = () => {
      dragging = false;
      el.style.cursor = 'grab';
      idleSince = performance.now();
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);

    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.alpha == null || e.beta == null || e.gamma == null) return;
      gyro = { alpha: e.alpha, beta: e.beta, gamma: e.gamma };
    };
    const enableGyro = async () => {
      const DOE = (window as any).DeviceOrientationEvent;
      try {
        if (DOE && typeof DOE.requestPermission === 'function') {
          const res = await DOE.requestPermission();
          if (res !== 'granted') return false;
        }
        window.addEventListener('deviceorientation', onOrient);
        return true;
      } catch {
        return false;
      }
    };

    // WebXR
    let xrSession: XRSession | null = null;
    const xr = (navigator as any).xr;
    if (xr?.isSessionSupported) {
      xr.isSessionSupported('immersive-vr').then((ok: boolean) => cb.current.onVRSupport?.(ok)).catch(() => cb.current.onVRSupport?.(false));
    } else cb.current.onVRSupport?.(false);
    const enterVR = async () => {
      if (!xr) return;
      if (xrSession) {
        await xrSession.end();
        return;
      }
      const session: XRSession = await xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] });
      xrSession = session;
      session.addEventListener('end', () => {
        xrSession = null;
      });
      await renderer.xr.setSession(session);
    };

    // render loop
    let running = false;
    const euler = new THREE.Euler();
    const q0 = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)); // look out the back of the device
    const frame = () => {
      const now = performance.now();
      if (!dragging) {
        // inertia, then gentle auto-rotate after 2.5 s idle
        lon += velLon;
        lat += velLat;
        velLon *= 0.92;
        velLat *= 0.92;
        if (!reducedMotion && !gyro && now - idleSince > 2500) lon += 0.025;
      }
      lat = Math.max(-80, Math.min(80, lat));

      if (fade < 1) {
        fade = Math.min(1, fade + 0.03);
        (front.material as THREE.MeshBasicMaterial).opacity = fade;
        if (fade === 1) (back.material as THREE.MeshBasicMaterial).opacity = 0;
      }

      if (!renderer.xr.isPresenting) {
        if (gyro) {
          const orient = (screen.orientation?.angle ?? 0) * THREE.MathUtils.DEG2RAD;
          euler.set(gyro.beta * THREE.MathUtils.DEG2RAD, (gyro.alpha * THREE.MathUtils.DEG2RAD) + THREE.MathUtils.degToRad(-lon), -gyro.gamma * THREE.MathUtils.DEG2RAD, 'YXZ');
          camera.quaternion.setFromEuler(euler);
          camera.quaternion.multiply(q0);
          camera.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -orient));
        } else {
          camera.lookAt(toVec(lon, lat, 1));
        }
      }

      // place hotspots
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      for (const s of spots) {
        const p = s.v.clone().project(camera);
        const visible = p.z < 1 && Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1;
        s.el.style.opacity = visible ? '1' : '0';
        s.el.style.pointerEvents = visible ? 'auto' : 'none';
        s.el.style.transform = `translate(${((p.x + 1) / 2) * w}px, ${((1 - p.y) / 2) * h}px)`;
      }

      renderer.render(scene, camera);
    };
    const start = () => {
      if (running) return;
      running = true;
      renderer.setAnimationLoop(frame);
    };
    const stop = () => {
      running = false;
      renderer.setAnimationLoop(null);
    };
    start();

    api.current = {
      setScene,
      enterVR,
      enableGyro,
      setActive: (a) => (a || renderer.xr.isPresenting ? start() : stop()),
    };
    setScene(index);

    return () => {
      stop();
      ro.disconnect();
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('deviceorientation', onOrient);
      cache.forEach((t) => t.dispose());
      geo.dispose();
      (front.material as THREE.Material).dispose();
      (back.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // scene changes from the parent
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    api.current?.setScene(index);
  }, [index]);

  useEffect(() => {
    api.current?.setActive(active);
  }, [active]);

  return (
    <div className="absolute inset-0">
      <div ref={mountRef} className="absolute inset-0" />
      <div ref={hotspotLayer} className="pointer-events-none absolute inset-0 overflow-hidden" />
    </div>
  );
});

export default PanoramaViewer;
