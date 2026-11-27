import React, { useEffect, useRef, useState } from 'react';

/*
 * Large interactive 3D host (Tripo model) for the Book Demo page.
 * Drag to spin her around, she follows the cursor, and greets you on click.
 */
const Host3D = ({ src = '/characters/host/host.gltf', height = 420, onGreet }) => {
  const mount = useRef(null);
  const [state, setState] = useState('loading'); // loading | ready | failed

  useEffect(() => {
    let disposed = false, cleanup = () => {};
    (async () => {
      try {
        const THREE = await import('three');
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        const el = mount.current; if (!el || disposed) return;
        const w = el.clientWidth, h = height;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        el.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
        const camera = new THREE.PerspectiveCamera(28, w / h, 0.1, 50);
        camera.position.set(0, 1.35, 6.6); camera.lookAt(0, 1.3, 0);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.2));
        const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 4); scene.add(key);
        const rim = new THREE.DirectionalLight(0xffd700, 1.4); rim.position.set(3, 3, -4); scene.add(rim);

        const gltf = await new GLTFLoader().loadAsync(src);
        if (disposed) { renderer.dispose(); return; }
        const model = gltf.scene;
        model.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => { if (m.map) m.map.colorSpace = THREE.SRGBColorSpace; m.metalness = Math.min(m.metalness ?? 0, 0.3); m.envMapIntensity = 0.8; }); });
        const box = new THREE.Box3().setFromObject(model);
        const k = 2.6 / (box.max.y - box.min.y);
        model.scale.setScalar(k);
        model.position.set(-(box.min.x + box.max.x) / 2 * k, -box.min.y * k, -(box.min.z + box.max.z) / 2 * k);
        const pivot = new THREE.Group(); pivot.add(model); scene.add(pivot);
        // floor glow
        const glow = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48), new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.18 }));
        glow.rotation.x = -Math.PI / 2; glow.position.y = 0.01; scene.add(glow);
        setState('ready');

        // interaction
        let dragYaw = 0, vel = 0, dragging = false, lastX = 0, look = 0, greetT = -10;
        const canvas = renderer.domElement; canvas.style.cursor = 'grab'; canvas.style.touchAction = 'pan-y';
        const down = (e) => { dragging = true; lastX = e.clientX; canvas.style.cursor = 'grabbing'; canvas.setPointerCapture?.(e.pointerId); };
        const move = (e) => {
          const r = canvas.getBoundingClientRect();
          look = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 600));
          if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * 0.012; dragYaw += vel; }
        };
        const up = () => { dragging = false; canvas.style.cursor = 'grab'; };
        const click = () => { if (Math.abs(vel) < 0.02) { greetT = clock.elapsedTime; onGreet && onGreet(); } };
        canvas.addEventListener('pointerdown', down); window.addEventListener('pointermove', move, { passive: true });
        window.addEventListener('pointerup', up); canvas.addEventListener('click', click);

        const clock = new THREE.Clock(); let yaw = 0, raf;
        const loop = () => {
          const dt = clock.getDelta(), t = clock.elapsedTime;
          if (!dragging) { dragYaw += vel; vel *= 0.94; dragYaw *= 0.985; } // spin with inertia, then settle facing you
          yaw += ((look * 0.5 + Math.sin(t * 0.5) * 0.12) - yaw) * Math.min(1, dt * 3);
          const g = t - greetT, hop = g < 0.7 ? Math.sin((g / 0.7) * Math.PI) * 0.18 : 0;
          const tilt = g < 1.2 ? Math.sin(g * 10) * 0.06 * (1 - g / 1.2) : 0;
          pivot.rotation.set(0, yaw + dragYaw, tilt);
          pivot.position.y = hop + Math.sin(t * 1.6) * 0.015;
          glow.material.opacity = 0.14 + Math.sin(t * 2) * 0.04;
          renderer.render(scene, camera); if (visible && !document.hidden) raf = requestAnimationFrame(loop);
        };
        // only render while visible: saves CPU/GPU and battery
        let visible = true;
        const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !document.hidden) { clock.getDelta(); loop(); } });
        io.observe(renderer.domElement);
        const onVis = () => { if (!document.hidden && visible) { clock.getDelta(); cancelAnimationFrame(raf); loop(); } };
        document.addEventListener('visibilitychange', onVis);
        loop();
        const onResize = () => { const nw = el.clientWidth; renderer.setSize(nw, h); camera.aspect = nw / h; camera.updateProjectionMatrix(); };
        window.addEventListener('resize', onResize);
        cleanup = () => {
          cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', onResize);
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
          renderer.dispose(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); canvas.remove();
        };
      } catch { if (!disposed) setState('failed'); }
    })();
    return () => { disposed = true; cleanup(); };
  }, [src, height]);

  return (
    <div ref={mount} className="relative w-full" style={{ height }} aria-label="Interactive 3D host. Drag to turn her around.">
      {state === 'loading' && <div className="absolute inset-0 grid place-items-center"><div className="h-10 w-10 animate-spin rounded-full border-2 border-[#FFD700] border-t-transparent" /></div>}
    </div>
  );
};

export default Host3D;
