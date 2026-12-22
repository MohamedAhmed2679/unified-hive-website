import React, { useEffect, useRef, useState } from 'react';

/*
 * Renders Hex or Buzz as a real 3D model (made in Blender, exported as GLB).
 * three.js is loaded on demand, so pages that never show the guide don't pay for it.
 * `turn` (-1, 0, 1) makes the model turn to face the direction it's flying.
 * Falls back to the flat image until the model is ready (or if WebGL is unavailable).
 */
const MODELS = { hex: '/characters/hex/hex.gltf', buzz: '/characters/buzz/buzz.gltf' };

const Bee3D = ({ who = 'hex', turn = 0, action = null, tricks = false, size = 120, fallback, className = '' }) => {
  const mount = useRef(null);
  const turnRef = useRef(turn);
  const [ready, setReady] = useState(false);
  turnRef.current = turn;
  const act = useRef({ name: null, t0: 0 });
  if (act.current.name !== action) act.current = { name: action, t0: performance.now() };

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      try {
        // wait until the page has finished loading and the browser is idle, so the 3D never slows the first paint
        if (document.readyState !== 'complete') await new Promise((r) => window.addEventListener('load', r, { once: true }));
        await new Promise((r) => (window.requestIdleCallback ? window.requestIdleCallback(r, { timeout: 2500 }) : setTimeout(r, 1200)));
        if (disposed) return;
        const THREE = await import('three');
        if (disposed || !mount.current) return;
        const w = size, h = Math.round(size * 1.25);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
        mount.current.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 50);
        camera.position.set(0, 1.3, 5.9);
        camera.lookAt(0, 1.3, 0);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.6));
        const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 5, 4); scene.add(key);
        const rim = new THREE.DirectionalLight(0x66e6ff, 1.6); rim.position.set(2, 3, -4); scene.add(rim);

        const pivot = new THREE.Group(); pivot.position.y = 1.3; scene.add(pivot);
        let mixer = { update() {}, stopAllAction() {} };
        const bones = {}, rest = {};
        const tmpE = new THREE.Euler(), tmpQ = new THREE.Quaternion();
        const pose = (name, x = 0, y = 0, z = 0) => { const b = bones[name]; if (!b) return; tmpE.set(x, y, z); b.quaternion.copy(rest[name]).multiply(tmpQ.setFromEuler(tmpE)); };
        if (MODELS[who]) {
          // Real 3D model (Tripo, from the original artwork)
          const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
          const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
          const loader = new GLTFLoader();
                    const gltf = await loader.loadAsync(`${MODELS[who]}`);
          if (disposed) { renderer.dispose(); return; }
          const model = gltf.scene;
          // soft studio reflections so painted colours read correctly (no washed-out metal)
          const pmrem = new THREE.PMREMGenerator(renderer);
          scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
          let textured = true;
          model.traverse((o) => {
            if (!o.isMesh) return;
            [].concat(o.material).forEach((m) => {
              if (!m.map || !m.map.image) textured = false;
              if (m.map) m.map.colorSpace = THREE.SRGBColorSpace;
              m.metalness = Math.min(m.metalness ?? 0, 0.35);
              m.envMapIntensity = 0.8;
              m.needsUpdate = true;
            });
          });
          if (!textured) throw new Error('texture missing');
          const box = new THREE.Box3().setFromObject(model);
          const k = 2.6 / (box.max.y - box.min.y);
          model.scale.setScalar(k);
          model.position.set(-(box.min.x + box.max.x) / 2 * k, -box.min.y * k - 1.3, -(box.min.z + box.max.z) / 2 * k);
          pivot.add(model);
          model.traverse((o) => { if (o.isBone) { const k2 = o.name.replace(/^mixamorig:?/, ''); bones[k2] = o; rest[k2] = o.quaternion.clone(); } });
          if (gltf.animations.length) { const m = new THREE.AnimationMixer(model); gltf.animations.forEach((c) => m.clipAction(c).play()); mixer = m; }
        } else {
          // Original artwork as a thick 3D cut-out
          const tex = await new THREE.TextureLoader().loadAsync(`/characters/${who}.webp`);
          if (disposed) { renderer.dispose(); return; }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          const H = 2.6, W = H * (tex.image.width / tex.image.height);
          const geo = new THREE.PlaneGeometry(W, H);
          const model = new THREE.Group();
          const front = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5 }));
          front.position.z = 0.045; model.add(front);
          const back = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.BackSide, color: 0xb8c2cc }));
          back.position.z = -0.045; model.add(back);
          for (let i = 0; i < 9; i++) {
            const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, color: 0x0c1a2e }));
            m.position.z = -0.04 + i * 0.01; model.add(m);
          }
          model.position.y = H / 2 - 1.3; pivot.add(model);
        }

        setReady(true);

        const clock = new THREE.Clock();
        let yaw = 0, pitch = 0, raf;
        const is3D = !!MODELS[who];
        // follow the visitor's cursor with the head/body
        const look = { x: 0, y: 0 };
        const onMove = (e) => {
          const r = mount.current?.getBoundingClientRect(); if (!r) return;
          look.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 500));
          look.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400));
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        // idle tricks the character does on its own
        const IDLE = ['hop', 'roll', 'nod', 'wave', 'peek', 'shake', 'loop', 'dance', 'kick'];
        let idle = { name: null, t0: 0 }, nextIdle = 6 + Math.random() * 6;
        const ease = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
        const bell = (x) => Math.sin(Math.min(Math.max(x, 0), 1) * Math.PI);
        const loop = () => {
          const dt = clock.getDelta(), t = clock.elapsedTime;
          mixer.update(dt);
          let a = act.current, at = (performance.now() - a.t0) / 1000;
          if (!a.name) {
            if (tricks && !idle.name && t > nextIdle) { idle = { name: IDLE[Math.floor(Math.random() * IDLE.length)], t0: t }; }
            if (idle.name && t - idle.t0 > 1.4) { idle = { name: null, t0: 0 }; nextIdle = t + 8 + Math.random() * 8; }
            a = idle; at = t - idle.t0;
          }
          const flying = turnRef.current !== 0;
          // base pose: face flight direction, otherwise look at the cursor
          const yawT = flying ? turnRef.current * (is3D ? 1.1 : 0.55) : look.x * (bones.Head ? 0.45 : is3D ? 0.9 : 0.45) + Math.sin(t * 0.6) * 0.15;
          const pitchT = flying ? 0.28 : look.y * 0.25;
          yaw += (yawT - yaw) * Math.min(1, dt * 4);
          pitch += (pitchT - pitch) * Math.min(1, dt * 4);
          let rx = 0, ry = 0, rz = 0, py = 0, px = 0, sq = 1;
          const n = a.name, d = (s) => at / s;
          if (n === 'grab')  { rz = Math.sin(at * 22) * 0.3; py = Math.abs(Math.sin(at * 11)) * 0.1; }
          if (n === 'spin')  { ry = ease(d(0.9)) * Math.PI * 2; py = bell(d(0.9)) * 0.35; }
          if (n === 'flip')  { rx = -ease(d(1.0)) * Math.PI * 2; py = bell(d(1.0)) * 0.55; }
          if (n === 'hop')   { py = bell(d(0.6)) * 0.45; sq = 1 - bell(d(0.15)) * 0.12 + bell(d(0.6)) * 0.05; }
          if (n === 'roll')  { rz = ease(d(1.0)) * Math.PI * 2; py = bell(d(1.0)) * 0.25; }
          if (n === 'nod')   { rx = Math.sin(d(1.0) * Math.PI * 4) * 0.25 * (1 - Math.min(d(1), 1)); }
          if (n === 'shake') { ry = Math.sin(d(1.0) * Math.PI * 6) * 0.45 * (1 - Math.min(d(1), 1)); }
          if (n === 'wave')  { rz = Math.sin(d(1.2) * Math.PI * 5) * 0.22 * (1 - Math.min(d(1.2), 1)); py = bell(d(1.2)) * 0.12; }
          if (n === 'peek')  { px = bell(d(1.3)) * 0.35; rz = -bell(d(1.3)) * 0.3; }
          if (n === 'loop')  { const k = ease(d(1.3)); rx = -k * Math.PI * 2; py = Math.sin(k * Math.PI * 2 - Math.PI / 2) * 0.35 + 0.35; }
          if (n === 'happy') { py = Math.abs(Math.sin(at * 9)) * 0.25 * (1 - Math.min(d(1.2), 1)); rz = Math.sin(at * 9) * 0.1; }
          if (n === 'dance') { py = Math.abs(Math.sin(at * 8)) * 0.12; rz = Math.sin(at * 8) * 0.08; }
          if (n === 'kick')  { py = bell(d(0.8)) * 0.1; }
          // ── skeletal motions (rigged models) ──
          if (bones.Head) {
            const k = (x) => Math.min(Math.max(x, 0), 1);
            let hx = -look.y * 0.25 * (flying ? 0.3 : 1), hy = flying ? 0 : look.x * 0.35;
            let sx = Math.sin(t * 1.3) * 0.04, sz = 0, la = Math.sin(t * 1.8) * 0.04, ra = 0, ll = 0, rl = 0;
            if (flying) { ll = -0.25 + Math.sin(t * 9) * 0.12; rl = -0.25 - Math.sin(t * 9) * 0.12; sz = 0.12; }
            if (n === 'nod')   hx += Math.sin(d(1.0) * Math.PI * 4) * 0.35 * (1 - k(d(1)));
            if (n === 'shake') hy += Math.sin(d(1.0) * Math.PI * 6) * 0.5 * (1 - k(d(1)));
            if (n === 'wave' || n === 'happy') { la = 0.3 + Math.sin(at * 14) * 0.18 * (1 - k(d(1.3))); sx += Math.sin(at * 7) * 0.1; }
            if (n === 'hop')   { ll = rl = -0.55 * bell(d(0.6)); }
            if (n === 'kick')  { rl = -0.8 * bell(d(0.8)); hy -= 0.2 * bell(d(0.8)); }
            if (n === 'dance') { ll = -0.35 * Math.max(0, Math.sin(at * 8)); rl = -0.35 * Math.max(0, -Math.sin(at * 8)); sx += Math.sin(at * 8) * 0.15; hy += Math.sin(at * 4) * 0.25; la = 0.2 + Math.sin(at * 8) * 0.1; }
            if (n === 'peek')  { sx += 0.3 * bell(d(1.3)); hy += 0.4 * bell(d(1.3)); }
            if (n === 'grab')  { ll = Math.sin(at * 18) * 0.55 - 0.25; rl = -Math.sin(at * 18) * 0.55 - 0.25; ra = Math.sin(at * 16) * 0.4; hy += Math.sin(at * 10) * 0.3; la = 0.25 + Math.sin(at * 16) * 0.15; }
            if (n === 'spin' || n === 'flip' || n === 'loop' || n === 'roll') { ll = rl = -0.5; la = 0.3; }
            pose('Head', hx, hy, 0);
            pose('Spine1', sx, 0, sz);
            pose('LeftArm', Math.min(la, 0.45), 0, 0);
            pose('RightArm', 0, 0, ra);
            pose('LeftUpLeg', ll, 0, 0);
            pose('RightUpLeg', rl, 0, 0);
          }
          // hover breathing
          const breathe = 1 + Math.sin(t * 2.4) * 0.015;
          pivot.rotation.set(pitch + rx, yaw + ry, -turnRef.current * 0.18 + rz);
          pivot.position.set(px, 1.3 + py + Math.sin(t * 3.2) * 0.03, 0);
          pivot.scale.set(breathe / Math.sqrt(sq), breathe * sq, breathe / Math.sqrt(sq));
          renderer.render(scene, camera);
          if (visible && !document.hidden) raf = requestAnimationFrame(loop);
        };
        // only render while visible: saves CPU/GPU and battery
        let visible = true;
        const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !document.hidden) { clock.getDelta(); loop(); } });
        io.observe(renderer.domElement);
        const onVis = () => { if (!document.hidden && visible) { clock.getDelta(); cancelAnimationFrame(raf); loop(); } };
        document.addEventListener('visibilitychange', onVis);
        loop();
        cleanup = () => {
          window.removeEventListener('pointermove', onMove);
          cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', onVis);
          mixer.stopAllAction();
          renderer.dispose();
          scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
          renderer.domElement.remove();
        };
      } catch {
        /* keep the flat image */
      }
    })();
    return () => { disposed = true; cleanup(); };
  }, [who, size]);

  return (
    <div className={`relative ${className}`} style={{ width: size, height: Math.round(size * 1.25) }}>
      <div ref={mount} className="absolute inset-0" />
      {!ready && fallback}
    </div>
  );
};

export default Bee3D;
