import * as THREE from "three";

/** 3D version of the logo: silver rim, navy and burgundy halves, gold arrow, silver bars and laurels. */

function shieldPoints(scale: number, divisions = 28) {
  const right = new THREE.Path();
  right.moveTo(0, 1.72);
  right.quadraticCurveTo(0.62, 1.42, 1.34, 1.3);
  right.lineTo(1.34, 0.12);
  right.bezierCurveTo(1.34, -0.85, 0.72, -1.4, 0, -1.8);
  const points = right.getPoints(divisions);
  const left = points.slice(1, -1).reverse().map((p) => new THREE.Vector2(-p.x, p.y));
  return { all: [...points, ...left].map((p) => p.clone().multiplyScalar(scale)), right: points.map((p) => p.clone().multiplyScalar(scale)) };
}

const extrude = (shape: THREE.Shape, depth: number, bevel: number) =>
  new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 24,
  });

/** Turns a zigzag line into a solid band with sharp corners, ending in an arrowhead. */
function arrowShape(points: [number, number][], width: number) {
  const pts = points.map(([x, y]) => new THREE.Vector2(x, y));
  const offset = (side: number) =>
    pts.map((p, i) => {
      const before = i > 0 ? p.clone().sub(pts[i - 1]).normalize() : null;
      const after = i < pts.length - 1 ? pts[i + 1].clone().sub(p).normalize() : null;
      const a = before ?? after!;
      const b = after ?? before!;
      const normal = new THREE.Vector2(-a.y - b.y, a.x + b.x).normalize();
      const miter = 1 / Math.max(0.45, normal.dot(new THREE.Vector2(-a.y, a.x)));
      return p.clone().addScaledVector(normal, (side * width * miter) / 2);
    });
  const end = pts[pts.length - 1];
  const dir = end.clone().sub(pts[pts.length - 2]).normalize();
  const normal = new THREE.Vector2(-dir.y, dir.x);
  const head = [
    end.clone().addScaledVector(normal, width * 1.25),
    end.clone().addScaledVector(dir, width * 2),
    end.clone().addScaledVector(normal, -width * 1.25),
  ];
  return new THREE.Shape([...offset(1), ...head, ...offset(-1).reverse()]);
}

export function createCrest() {
  const group = new THREE.Group();
  const silver = new THREE.MeshStandardMaterial({ color: 0xd3dde6, metalness: 0.82, roughness: 0.24 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf2bd55, metalness: 0.7, roughness: 0.26, emissive: 0x7a4a08, emissiveIntensity: 0.45 });
  const navy = new THREE.MeshPhysicalMaterial({ color: 0x15396b, metalness: 0.55, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.15 });
  const burgundy = new THREE.MeshPhysicalMaterial({ color: 0x8c1735, metalness: 0.5, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.15 });

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = z;
    group.add(mesh);
    return mesh;
  };

  const rim = new THREE.Shape(shieldPoints(1).all);
  rim.holes.push(new THREE.Path(shieldPoints(0.87).all.reverse()));
  add(extrude(rim, 0.3, 0.055), silver, -0.15);

  const { right } = shieldPoints(0.89);
  add(extrude(new THREE.Shape(right), 0.2, 0), burgundy, -0.1);
  add(extrude(new THREE.Shape(right.map((p) => new THREE.Vector2(-p.x, p.y)).reverse()), 0.2, 0), navy, -0.1);

  [
    [-0.46, 0.42],
    [-0.2, 0.52],
    [0.06, 0.66],
    [0.32, 0.9],
    [0.58, 1.18],
  ].forEach(([x, h], i) => {
    const bottom = [-0.98, -1.12, -1.18, -1.05, -0.88][i];
    const bar = add(new THREE.BoxGeometry(0.17, h, 0.12), silver, 0.15);
    bar.position.set(x, bottom + h / 2, 0.15);
  });

  const arrow = arrowShape(
    [
      [-1.12, -0.52],
      [-0.42, 0.34],
      [0.02, -0.02],
      [0.74, 0.76],
    ],
    0.25,
  );
  add(extrude(arrow, 0.12, 0.035), gold, 0.24);

  const leaf = new THREE.SphereGeometry(1, 16, 10);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const angle = THREE.MathUtils.lerp(0.5, 1.28, t);
      const cx = Math.cos(angle) * 1.62;
      const cy = 0.72 + Math.sin(angle) * 1.52;
      for (const flip of i === 5 ? [0] : [-1, 1]) {
        const mesh = new THREE.Mesh(leaf, silver);
        mesh.scale.set(0.055, 0.15, 0.03);
        mesh.position.set(side * (cx + flip * 0.075 * Math.cos(angle)), cy + flip * 0.075 * Math.sin(angle), 0);
        mesh.rotation.z = side * (angle + flip * -0.6);
        group.add(mesh);
      }
    }
  }
  return group;
}
