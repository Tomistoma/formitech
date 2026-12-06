import { useEffect, useRef } from "react";
import * as THREE from "three";

type Props = {
  /** Scene background / fog colour. */
  background?: string;
  count?: number;
  /** Horizontal centre of the pellet cloud, in world units (positive = right). */
  offsetX?: number;
  className?: string;
};

/**
 * Generated "macro product shot" of PHA pellets — stands in for photography.
 * Cream, lens-shaped pellets drift slowly in a foggy, warmly lit space.
 */
export default function PelletField({ background = "#14211b", count = 260, offsetX = 6, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const bg = new THREE.Color(background);
    const scene = new THREE.Scene();
    scene.background = bg;
    scene.fog = new THREE.Fog(bg, 18, 52);

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 30);

    // Lighting: warm key, cool rim, soft fill
    scene.add(new THREE.HemisphereLight(0xf4efe4, 0x1d2b24, 0.9));
    const key = new THREE.DirectionalLight(0xffe9c9, 2.6);
    key.position.set(-8, 12, 14);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fd8bf, 1.6);
    rim.position.set(12, -4, -10);
    scene.add(rim);

    // Lens-shaped pellet: a flattened sphere
    const geo = new THREE.SphereGeometry(0.5, 32, 20);
    geo.scale(1, 0.58, 0.82);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xf1eadb,
      roughness: 0.42,
      clearcoat: 0.35,
      clearcoatRoughness: 0.5,
      sheen: 0.6,
      sheenColor: new THREE.Color(0xffffff),
    });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    scene.add(mesh);

    // Gaussian-ish distribution around offsetX so text on the left stays readable
    const rand = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const pellets = Array.from({ length: count }, () => ({
      pos: new THREE.Vector3(offsetX + rand() * 14, rand() * 11, rand() * 16 - 2),
      rot: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
      spin: new THREE.Vector3((Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.2),
      bob: Math.random() * Math.PI * 2,
      scale: 0.85 + Math.random() * 0.45,
    }));

    const dummy = new THREE.Object3D();
    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMouse);

    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Pull the camera back on narrow screens so the cloud still fits
      camera.position.z = w < 768 ? 40 : 30;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // Only render while visible
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = reduced ? 0 : clock.getElapsedTime();
      pellets.forEach((p, i) => {
        dummy.position.set(p.pos.x, p.pos.y + Math.sin(t * 0.4 + p.bob) * 0.35, p.pos.z);
        dummy.rotation.set(p.rot.x + t * p.spin.x, p.rot.y + t * p.spin.y, p.rot.z + t * p.spin.z);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      camera.position.x += (mx * 2.5 - camera.position.x) * 0.03;
      camera.position.y += (-my * 1.5 - camera.position.y) * 0.03;
      camera.lookAt(offsetX * 0.35, 0, 0);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [background, count, offsetX]);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full ${className}`} aria-hidden />;
}
