import * as THREE from "three";
import { buildCat, buildDesk } from "@/components/cat-desk-model";
import { deskPose, mouseHome } from "@/components/cat-desk-motion";

type Motion = {
  paused: boolean;
  reduced: boolean;
  pointer: { x: number; y: number } | null;
};

export function mountCatDesk(canvas: HTMLCanvasElement, motion: Motion) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#efe3ee");
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 35);
  camera.position.set(6.6, 5.15, 9.7);
  camera.lookAt(-0.08, 2.43, 0);
  const hemisphere = new THREE.HemisphereLight("#fff5ef", "#bd9ac5", 1.9);
  scene.add(hemisphere);
  const key = new THREE.DirectionalLight("#fff2e8", 2.05);
  key.position.set(-3.3, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -4.5;
  key.shadow.camera.right = 4.5;
  key.shadow.camera.top = 4.5;
  key.shadow.camera.bottom = -4.5;
  key.shadow.normalBias = 0.025;
  key.shadow.bias = -0.00015;
  key.shadow.radius = 3;
  scene.add(key);
  const fill = new THREE.DirectionalLight("#e4d7ff", 0.55);
  fill.position.set(4, 3.2, 1);
  scene.add(fill);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: "#e5d6e7", roughness: 0.95 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const mouse = buildDesk(scene);
  const { cat, eyes, paws } = buildCat(scene);
  const projected = new THREE.Vector3();

  let elapsed = 0;
  let lastFrame = 0;
  let frame = 0;
  let onscreen = true;
  let alive = true;
  let dirty = true;

  function draw() {
    const pose = deskPose(elapsed);
    cat.position.y = pose.breath;
    mouse.position.x = mouseHome.x + pose.mouseX;
    mouse.position.z = mouseHome.z + pose.mouseZ;

    paws[0].position.set(...pose.left);
    paws[1].position.set(...pose.right);

    const look = !motion.paused && !motion.reduced ? motion.pointer : null;
    cat.updateMatrixWorld(true);
    for (const { anchor, lids, pupil } of eyes) {
      lids.scale.y = look ? 1 : pose.blink;
      if (look) {
        anchor.getWorldPosition(projected).project(camera);
        const dx = look.x - projected.x;
        const dy = look.y - projected.y;
        const size = 0.052 / (0.32 + Math.hypot(dx, dy));
        pupil.position.set(dx * size, dy * size * 0.77, 0);
      } else {
        pupil.position.set(-0.009, -0.008, 0);
      }
    }
    renderer.render(scene, camera);
  }

  function animate(now: number) {
    frame = 0;
    if (!alive || !onscreen) return;

    const running = !motion.paused && !motion.reduced && !motion.pointer;
    const interval = lastFrame ? now - lastFrame : 0;
    if (dirty || (running && interval >= 1000 / 35)) {
      if (running) elapsed += Math.min(interval / 1000, 0.055);
      draw();
      lastFrame = now;
      dirty = false;
    }
    if (running) frame = requestAnimationFrame(animate);
  }

  function refresh() {
    dirty = true;
    if (alive && onscreen && !frame) {
      lastFrame = 0;
      frame = requestAnimationFrame(animate);
    }
  }

  const resize = new ResizeObserver(() => {
    const { width, height } = canvas.getBoundingClientRect();
    if (width === 0 || height === 0) return;
    const halfHeight = 2.27;
    const halfWidth = halfHeight * width / height;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    refresh();
  });
  resize.observe(canvas);

  const visibility = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    if (onscreen) refresh();
  });
  visibility.observe(canvas);
  refresh();

  return {
    refresh,
    dispose() {
      alive = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        geometries.add(object.geometry);
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
          materials.add(material);
        }
      });
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
