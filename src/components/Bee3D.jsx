import React, { useEffect, useRef, useState } from 'react';

/*
 * Renders Hex or Buzz as a real 3D model (made in Blender, exported as GLB).
 * three.js is loaded on demand, so pages that never show the guide don't pay for it.
 * `turn` (-1, 0, 1) makes the model turn to face the direction it's flying.
 * Falls back to the flat image until the model is ready (or if WebGL is unavailable).
 */
const MODELS = { hex: '/characters/hex-3d.glb', buzz: '/characters/buzz-3d.glb' };

const Bee3D = ({ who = 'hex', turn = 0, action = null, size = 120, fallback, className = '' }) => {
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
        const THREE = await import('three');
        if (disposed || !mount.current) return;
        const w = size, h = Math.round(size * 1.25);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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
        if (MODELS[who]) {
          // Real 3D model (Tripo, from the original artwork)
          const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
          const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
          const loader = new GLTFLoader();
                    const gltf = await loader.loadAsync(`${MODELS[who]}?v=3`);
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
        let yaw = 0, raf;
        const loop = () => {
          const dt = clock.getDelta(), t = clock.elapsedTime;
          const a = act.current, at = (performance.now() - a.t0) / 1000;
          mixer.update(dt);
          
          const target = turnRef.current * (MODELS[who] ? 1.0 : 0.55) + Math.sin(t * 0.7) * (MODELS[who] ? 0.5 : 0.3); // face flight direction + idle look-around
          yaw += (target - yaw) * Math.min(1, dt * 3);
          const ease = (x) => 1 - Math.pow(1 - Math.min(x, 1), 3);
          let spinY = 0, flipX = 0, wobble = 0, hop = 0;
          if (a.name === 'grab') { wobble = Math.sin(at * 22) * 0.28; hop = Math.abs(Math.sin(at * 11)) * 0.08; }
          if (a.name === 'spin') { spinY = ease(at / 0.9) * Math.PI * 2; hop = Math.sin(Math.min(at / 0.9, 1) * Math.PI) * 0.35; }
          if (a.name === 'flip') { flipX = ease(at / 1.0) * Math.PI * 2; hop = Math.sin(Math.min(at, 1) * Math.PI) * 0.5; }
          pivot.rotation.set(-flipX, yaw + spinY, -turnRef.current * 0.12 + wobble);
          pivot.position.y = 1.3 + hop;
          renderer.render(scene, camera);
          raf = requestAnimationFrame(loop);
        };
        loop();
        cleanup = () => {
          cancelAnimationFrame(raf);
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
