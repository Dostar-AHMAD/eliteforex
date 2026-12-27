import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createCrest } from "./crest";

const FLOOR = -1.75;
const SPACING = 0.52;
const UP = new THREE.Color("#2fd6dc");
const DOWN = new THREE.Color("#f0655e");

/** Repeatable, made-up price curve. It is decoration, not market data. */
const price = (n: number, seed: number) =>
  Math.sin(n * 0.21 + seed) * 0.62 + Math.sin(n * 0.083 + seed * 2.3) * 0.75 + Math.sin(n * 0.93 + seed * 5.1) * 0.2;

type Lane = { z: number; seed: number; speed: number; count: number; lift: number; bodies: THREE.InstancedMesh; wicks: THREE.InstancedMesh };

export type MarketScene = { setPointer(x: number, y: number): void; setScroll(p: number): void; setRunning(on: boolean): void; dispose(): void };

export function createMarketScene(canvas: HTMLCanvasElement, { still, onReady }: { still: boolean; onReady: () => void }): MarketScene {
  const host = canvas.parentElement!;
  const small = window.innerWidth < 1024;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const background = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--deep").trim());
  const scene = new THREE.Scene();
  scene.background = background;
  scene.fog = new THREE.Fog(background, 9, 21);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);

  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(3, 5, 7);
  const rimLight = new THREE.PointLight(0x2fd6dc, 26, 14);
  rimLight.position.set(-3.6, 1.6, -2.4);
  const fill = new THREE.PointLight(0x3a78ff, 16, 14);
  fill.position.set(4, -0.4, 2.5);
  scene.add(key, rimLight, fill);

  const world = new THREE.Group();
  scene.add(world);

  const crest = createCrest();
  crest.scale.setScalar(0.94);
  world.add(crest);

  // ---------- candlesticks
  const bodyGeometry = new RoundedBoxGeometry(1, 1, 1, 3, 0.09);
  const wickGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
  const bodyMaterial = new THREE.MeshStandardMaterial({ metalness: 0.3, roughness: 0.28 });
  const wickMaterial = new THREE.MeshStandardMaterial({ metalness: 0.4, roughness: 0.4 });
  const laneSpecs = [
    { z: -2.3, seed: 1.2, speed: 0.34, count: small ? 26 : 40, lift: 0.1 },
    { z: -5.2, seed: 4.4, speed: 0.22, count: small ? 30 : 46, lift: 0.75 },
    { z: -8.4, seed: 7.9, speed: 0.14, count: small ? 0 : 54, lift: 1.5 },
  ];
  const lanes: Lane[] = laneSpecs
    .filter((l) => l.count > 0)
    .map((l) => {
      const bodies = new THREE.InstancedMesh(bodyGeometry, bodyMaterial, l.count);
      const wicks = new THREE.InstancedMesh(wickGeometry, wickMaterial, l.count);
      for (const mesh of [bodies, wicks]) {
        mesh.frustumCulled = false;
        for (let i = 0; i < l.count; i++) mesh.setColorAt(i, UP);
        world.add(mesh);
      }
      return { ...l, bodies, wicks };
    });

  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const noTurn = new THREE.Quaternion();

  function updateLane(lane: Lane, time: number, intro: number) {
    const travelled = (time * lane.speed) / SPACING;
    const first = Math.floor(travelled);
    const shift = travelled - first;
    for (let i = 0; i < lane.count; i++) {
      const n = first + i;
      const open = price(n - 1, lane.seed);
      const close = price(n, lane.seed);
      const px = (i - lane.count / 2 - shift) * SPACING;
      const edge = Math.min(1, (lane.count / 2 - Math.abs(i - lane.count / 2 - shift)) / 3);
      const grow = THREE.MathUtils.smootherstep(intro * 1.9 - (i / lane.count) * 0.9, 0, 1) * Math.max(0.001, edge);
      const middle = (open + close) / 2 + lane.lift;
      const height = Math.max(0.09, Math.abs(close - open));
      const y = THREE.MathUtils.lerp(FLOOR, middle, grow);
      const color = close >= open ? UP : DOWN;

      matrix.compose(position.set(px, y, lane.z), noTurn, scale.set(0.3 * grow, height * grow, 0.3 * grow));
      lane.bodies.setMatrixAt(i, matrix);
      lane.bodies.setColorAt(i, color);
      const wick = height + 0.28 + 0.2 * Math.abs(Math.sin(n * 2.7 + lane.seed));
      matrix.compose(position.set(px, y, lane.z), noTurn, scale.set(0.035 * grow, wick * grow, 0.035 * grow));
      lane.wicks.setMatrixAt(i, matrix);
      lane.wicks.setColorAt(i, color);
    }
    for (const mesh of [lane.bodies, lane.wicks]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor!.needsUpdate = true;
    }
  }

  // ---------- glowing average line that follows the front row
  const LINE = 160;
  const linePositions = new Float32Array(LINE * 2 * 3);
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  const index: number[] = [];
  for (let i = 0; i < LINE - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  lineGeometry.setIndex(index);
  const lineMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.62, 0.97, 0.98), side: THREE.DoubleSide, fog: true, toneMapped: false });
  const line = new THREE.Mesh(lineGeometry, lineMaterial);
  line.frustumCulled = false;
  const lineGlow = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshBasicMaterial({ color: 0x2fd6dc, side: THREE.DoubleSide, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
  );
  const glowPositions = new Float32Array(LINE * 2 * 3);
  lineGlow.geometry.setAttribute("position", new THREE.BufferAttribute(glowPositions, 3));
  lineGlow.geometry.setIndex(index);
  lineGlow.frustumCulled = false;
  world.add(line, lineGlow);

  function updateLine(time: number, intro: number) {
    const lane = lanes[0];
    const half = (lane.count / 2 - 1.5) * SPACING;
    const reveal = THREE.MathUtils.smootherstep(intro, 0.35, 1);
    for (let i = 0; i < LINE; i++) {
      const px = -half + (i / (LINE - 1)) * 2 * half * reveal;
      const n = px / SPACING + lane.count / 2 + (time * lane.speed) / SPACING;
      const y = (price(n - 1.6, lane.seed) + price(n, lane.seed) + price(n + 1, lane.seed)) / 3 + lane.lift + 0.5;
      linePositions.set([px, y + 0.016, lane.z + 0.25, px, y - 0.016, lane.z + 0.25], i * 6);
      glowPositions.set([px, y + 0.07, lane.z + 0.24, px, y - 0.07, lane.z + 0.24], i * 6);
    }
    lineGlow.geometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.position.needsUpdate = true;
  }

  // ---------- polished floor: a flipped copy of the scene seen through dark glass
  const mirror = new THREE.Group();
  mirror.scale.y = -1;
  mirror.position.y = FLOOR * 2;
  const crestMirror = crest.clone();
  mirror.add(crestMirror);
  for (const lane of lanes) {
    for (const source of [lane.bodies, lane.wicks]) {
      const copy = new THREE.InstancedMesh(source.geometry, source.material as THREE.Material, lane.count);
      copy.instanceMatrix = source.instanceMatrix;
      copy.instanceColor = source.instanceColor;
      copy.frustumCulled = false;
      mirror.add(copy);
    }
  }
  world.add(mirror);
  const floorMaterial = new THREE.MeshBasicMaterial({ color: background, transparent: true, opacity: 0.84, depthWrite: false, toneMapped: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(70, 50), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  floor.renderOrder = -2;
  scene.add(floor);
  const grid = new THREE.GridHelper(70, 90, 0x1d5d70, 0x12384a);
  grid.position.y = FLOOR + 0.004;
  const gridMaterial = grid.material as THREE.LineBasicMaterial;
  gridMaterial.transparent = true;
  gridMaterial.opacity = 0.5;
  gridMaterial.toneMapped = false;
  grid.renderOrder = -1;
  scene.add(grid);

  // ---------- drifting dust
  const dustCount = small ? 70 : 170;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) dustPositions.set([(Math.random() - 0.5) * 18, FLOOR + Math.random() * 6, 3 - Math.random() * 10], i * 3);
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: 0x8ff3f5, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false }));
  world.add(dust);

  // ---------- soft halo behind the shield, much cheaper than a bloom pass
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const paint = glowCanvas.getContext("2d")!;
  const gradient = paint.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(47,214,220,0.6)");
  gradient.addColorStop(0.45, "rgba(38,120,190,0.22)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  paint.fillStyle = gradient;
  paint.fillRect(0, 0, 128, 128);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTexture, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }),
  );
  halo.scale.setScalar(8.5);
  halo.position.set(0, 0.4, -1.4);
  world.add(halo);

  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  let scroll = 0;
  let easedScroll = 0;
  let time = still ? 14 : 0;
  let last = 0;
  let frame = 0;
  let running = false;
  let ready = false;

  function draw(delta: number) {
    time += delta;
    const ease = 1 - Math.exp(-delta * 4);
    eased.lerp(pointer, ease);
    easedScroll += (scroll - easedScroll) * ease;
    const intro = Math.min(1, time / 2.6);
    const settle = 1 - Math.pow(1 - intro, 4);

    for (const lane of lanes) updateLane(lane, time + 40, intro);
    updateLine(time + 40, intro);

    crest.position.y = 0.42 + Math.sin(time * 0.9) * 0.07 + (1 - settle) * 1.2;
    crest.rotation.y = -0.34 + (1 - settle) * -Math.PI * 1.5 + Math.sin(time * 0.5) * 0.3 + eased.x * 0.4 + easedScroll * 2.2;
    crest.rotation.x = Math.sin(time * 0.7) * 0.03 - eased.y * 0.16;
    crestMirror.position.copy(crest.position);
    crestMirror.rotation.copy(crest.rotation);
    dust.rotation.y = time * 0.012;

    camera.position.set(eased.x * 0.55, 0.95 + eased.y * 0.3 + easedScroll * 1.7, 10.4 + (1 - settle) * 4 - easedScroll * 1.6);
    camera.lookAt(0, 0.15, 0);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
  }

  // If the device cannot keep up, lower the resolution in steps rather than let the motion stutter.
  let quality = Math.min(window.devicePixelRatio, 1.5);
  let slowTime = 0;
  let slowFrames = 0;
  function adapt(ms: number) {
    if (ms > 250) return;
    slowTime += ms;
    if (++slowFrames < 24) return;
    if (slowTime / slowFrames > 24 && quality > 0.75) {
      quality = Math.max(0.75, quality * 0.8);
      resize();
    }
    slowTime = slowFrames = 0;
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    if (last) adapt(now - last);
    const delta = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    draw(delta);
  }

  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(quality);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = small ? 40 : 36;
    // On wide screens the shield sits in the right half, beside the headline.
    if (window.innerWidth >= 1024) camera.setViewOffset(width, height, -Math.min(width * 0.235, 380), 0, width, height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (!running) draw(0);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  return {
    setPointer: (px, py) => void pointer.set(px, py),
    setScroll: (p) => void (scroll = p),
    setRunning(on) {
      if (still || on === running) return;
      running = on;
      last = 0;
      if (on) frame = requestAnimationFrame(loop);
      else cancelAnimationFrame(frame);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        for (const m of [mesh.material].flat()) m?.dispose();
      });
      environment.dispose();
      pmrem.dispose();
      glowTexture.dispose();
      renderer.dispose();
    },
  };
}
