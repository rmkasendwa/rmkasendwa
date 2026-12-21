'use client';

import { useEffect, useRef } from 'react';

export default function ContactGlobe() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    let disposed = false;

    let cleanup = () => {};

    const load = async () => {
      try {
        const importer = new Function('url', 'return import(url)') as (url: string) => Promise<any>;
        const THREE = await importer('https://esm.sh/three@0.170.0');
        const { GLTFLoader } = await importer(
          'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js',
        );
        const { OrbitControls } = await importer(
          'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js',
        );
        if (disposed) return;

        const scene = new THREE.Scene(),
          camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);

        camera.position.set(-4, 3, 6);

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setClearColor(0, 0);
        host.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);

        controls.enableZoom = false;
        controls.enablePan = false;
        controls.minPolarAngle = controls.maxPolarAngle = Math.PI / 2;
        controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        scene.add(new THREE.HemisphereLight(0xffe7ee, 0x526ca9, 2));

        const light = new THREE.DirectionalLight(0xffe4dc, 3);

        light.position.set(-3, 5, 4);
        scene.add(light);

        const resize = () => {
          const w = host.clientWidth || 360;

          renderer.setSize(w, w);
          camera.aspect = 1;
          camera.updateProjectionMatrix();
        };

        const observer = new ResizeObserver(resize);

        observer.observe(host);
        resize();

        let frame = 0;

        const tick = () => {
          if (disposed) return;

          controls.update();
          renderer.render(scene, camera);
          frame = requestAnimationFrame(tick);
        };

        tick();
        cleanup = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          controls.dispose();
          scene.traverse((o: any) => {
            o.geometry?.dispose();

            if (o.material) {
              for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
                for (const v of Object.values(m)) if ((v as any)?.isTexture) (v as any).dispose();

                m.dispose();
              }
            }
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
        new GLTFLoader().load(
          '/planet/scene.gltf',
          (g: any) => {
            if (disposed) return;

            g.scene.scale.setScalar(2.5);
            scene.add(g.scene);
          },
          undefined,
          () => {
            host.dataset.failed = 'true';
          },
        );
      } catch {
        host.dataset.failed = 'true';
      }
    };

    void load();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="world-canvas">
      <div ref={ref} style={{ width: '100%', aspectRatio: '1' }} aria-hidden="true" />
    </div>
  );
}
