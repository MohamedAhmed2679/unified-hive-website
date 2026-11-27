import React, { useEffect, useRef, useState } from 'react';

/*
 * Renders Hex or Buzz as a real 3D model (made in Blender, exported as GLB).
 * three.js is loaded on demand, so pages that never show the guide don't pay for it.
 * `turn` (-1, 0, 1) makes the model turn to face the direction it's flying.
 * Falls back to the flat image until the model is ready (or if WebGL is unavailable).
 */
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
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        if (disposed || !mount.current) return;
        const w = size, h = Math.round(size * 1.25);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        mount.current.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 50);
        camera.position.set(0, 1.55, 7.2);
        camera.lookAt(0, 1.45, 0);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.6));
        const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 5, 4); scene.add(key);
        const rim = new THREE.DirectionalLight(0x66e6ff, 1.6); rim.position.set(2, 3, -4); scene.add(rim);

        const gltf = await new GLTFLoader().loadAsync(`/characters/${who}.glb`);
        if (disposed) { renderer.dispose(); return; }
        const model = gltf.scene;
        const pivot = new THREE.Group(); pivot.position.y = 1.3; model.position.y = -1.3; pivot.add(model); scene.add(pivot);
        const mixer = new THREE.AnimationMixer(model);
        gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
        setReady(true);

        const clock = new THREE.Clock();
        let yaw = 0, raf;
        const loop = () => {
          const dt = clock.getDelta(), t = clock.elapsedTime;
          const a = act.current, at = (performance.now() - a.t0) / 1000;
          mixer.update(dt * (a.name === 'grab' ? 4 : 1.6)); // panicked flapping when grabbed
          const target = turnRef.current * 0.9 + Math.sin(t * 0.7) * 0.35; // face flight direction + idle look-around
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
