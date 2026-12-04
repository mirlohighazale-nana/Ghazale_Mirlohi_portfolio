import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mouseHome } from "@/components/cat-desk-motion";

type Point = [number, number, number];

function surface(color: string, roughness = 0.78) {
  return new THREE.MeshStandardMaterial({ color, roughness });
}

function mesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: Point,
  castsShadow = true,
) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  object.castShadow = castsShadow;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function block(
  parent: THREE.Object3D,
  material: THREE.Material,
  size: Point,
  position: Point,
  radius = 0.05,
  castsShadow = true,
) {
  return mesh(parent, new RoundedBoxGeometry(...size, 2, radius), material, position, castsShadow);
}

function oval(
  parent: THREE.Object3D,
  material: THREE.Material,
  size: Point,
  position: Point,
  castsShadow = true,
) {
  const object = mesh(parent, new THREE.SphereGeometry(1, 28, 20), material, position, castsShadow);
  object.scale.set(...size);
  return object;
}

function tube(parent: THREE.Object3D, material: THREE.Material, points: Point[], radius: number) {
  const path = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
  return mesh(parent, new THREE.TubeGeometry(path, 20, radius, 8), material, [0, 0, 0], false);
}

function relief(
  parent: THREE.Object3D,
  shape: THREE.Shape,
  material: THREE.Material,
  position: Point,
  depth: number,
  bevel: number,
) {
  return mesh(parent, new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, steps: 1, curveSegments: 12,
  }), material, position);
}

function group(parent: THREE.Object3D, position: Point) {
  const object = new THREE.Group();
  object.position.set(...position);
  parent.add(object);
  return object;
}

function buildBookcase(scene: THREE.Scene) {
  const casework = surface("#ae879e");
  const trim = surface("#e8cfd9");
  const back = surface("#dfcedf");
  const spines = ["#b07d9d", "#d799a6", "#b19acc", "#eed9d7", "#95748f", "#c5a5bb", "#e7b5c3", "#f0e2d5"].map((color) => surface(color));
  const pageDetail = surface("#eadae7");
  const shelfOrigin = [ -0.34, 0, -1.65 ] as const;
  const bookcase = group(scene, [...shelfOrigin]);
  block(bookcase, back, [5.4, 4.65, 0.16], [0, 2.32, -0.27]);
  for (const x of [-2.64, -0.02, 2.64]) {
    block(bookcase, casework, [0.16, 4.65, 0.62], [x, 2.32, 0]);
  }
  for (const [row, y] of [0.46, 1.53, 2.63, 3.71].entries()) {
    block(bookcase, casework, [5.35, 0.13, 0.62], [0, y, 0]);
    block(bookcase, trim, [5.28, 0.045, 0.035], [0, y + 0.022, 0.322], 0.012, false);
    for (const [column, start] of [-2.45, 0.13].entries()) {
      let x = start;
      for (let index = 0; index < 8; index += 1) {
        const seed = index * 7 + row * 5 + column * 3;
        const width = 0.215 + ((seed * 3) % 7) * 0.011;
        const height = 0.56 + ((seed * 5) % 11) * 0.025;
        const depth = 0.29 + (seed % 4) * 0.033;
        const book = group(bookcase, [x + width / 2, y + 0.07, 0.065]);
        block(book, spines[(index + row * 3 + column * 5) % spines.length], [width, height, depth], [0, height / 2, 0], 0.017, false);
        if (index % 2 === 0) {
          block(book, pageDetail, [width * 0.67, 0.027, 0.009], [0, height * 0.76, depth / 2 + 0.004], 0.004, false);
          block(book, pageDetail, [width * 0.67, 0.018, 0.009], [0, height * 0.69, depth / 2 + 0.004], 0.004, false);
        }
        x += width + 0.031;
      }
    }
  }
  block(bookcase, casework, [5.45, 0.15, 0.66], [0, 4.67, 0], 0.055);
}

function buildChair(scene: THREE.Scene) {
  const upholstery = surface("#ac8cbf");
  const trim = surface("#d2b9db");
  const base = surface("#755880");
  const chair = group(scene, [0.36, 0, -0.47]);
  block(chair, upholstery, [1.73, 0.22, 1.19], [0, 0.86, 0.1], 0.105);
  block(chair, upholstery, [1.7, 2.12, 0.34], [0, 1.93, -0.48], 0.16);
  block(chair, trim, [1.55, 1.92, 0.16], [0, 1.94, -0.30], 0.075);
  for (const x of [-0.87, 0.87]) {
    block(chair, base, [0.095, 0.36, 0.1], [x, 1.06, 0.12]);
    block(chair, upholstery, [0.22, 0.12, 0.65], [x, 1.24, 0.15], 0.055);
  }
  mesh(chair, new THREE.CylinderGeometry(0.10, 0.12, 0.66, 24), base, [0, 0.42, 0.08]);
}

export function buildDesk(scene: THREE.Scene) {
  buildBookcase(scene);
  buildChair(scene);
  const desk = surface("#e8bdcb");
  const edge = surface("#bd8fa9");
  const device = surface("#5b4568");
  const deviceEdge = surface("#7f658e");
  const screen = surface("#302739", 0.4);
  const keys = surface("#eee3f3");
  const accents = surface("#c5a9d0");

  block(scene, desk, [4.9, 0.18, 1.83], [0, 1.11, 0.90], 0.08);
  block(scene, edge, [4.73, 0.27, 0.12], [0, 0.95, 1.74]);
  for (const x of [-2.12, 2.1]) block(scene, edge, [0.18, 0.95, 0.21], [x, 0.48, 1.55]);

  const monitor = group(scene, [-1.52, 1.2, 0.6]);
  monitor.rotation.y = -0.32;
  block(monitor, deviceEdge, [0.61, 0.075, 0.46], [0, 0.035, 0], 0.035);
  block(monitor, device, [0.12, 0.48, 0.14], [0, 0.28, -0.025], 0.04);
  block(monitor, device, [1.35, 0.88, 0.19], [0, 0.80, 0], 0.075);
  block(monitor, screen, [1.21, 0.74, 0.04], [0, 0.80, -0.099], 0.018);
  block(monitor, deviceEdge, [1.19, 0.72, 0.10], [0, 0.80, 0.083], 0.045);
  const emblem = block(monitor, accents, [0.12, 0.12, 0.016], [0, 0.83, 0.137], 0.026, false);
  emblem.rotation.z = Math.PI / 4;

  block(scene, deviceEdge, [1.46, 0.062, 0.48], [0.05, 1.235, 1.26], 0.028);
  for (let row = 0; row < 3; row += 1) {
    for (let key = 0; key < 11; key += 1) {
      block(scene, keys, [0.102, 0.022, 0.086], [-0.55 + key * 0.12, 1.275, 1.11 + row * 0.108], 0.009, false);
    }
  }
  block(scene, accents, [0.59, 0.022, 0.08], [0.045, 1.275, 1.445], 0.009, false);
  block(scene, surface("#d5badc"), [0.56, 0.025, 0.62], [mouseHome.x + 0.045, 1.211, mouseHome.z], 0.012);
  const mouse = group(scene, [mouseHome.x, 1.27, mouseHome.z]);
  oval(mouse, deviceEdge, [0.145, 0.055, 0.205], [0, 0, 0]);
  block(mouse, device, [0.045, 0.024, 0.069], [0, 0.052, 0.034], 0.01);

  const mug = group(scene, [-1.04, 1.2, 1.46]);
  const ceramic = surface("#f9e3eb", 0.28);
  const coffee = surface("#79503f", 0.46);
  mesh(mug, new THREE.CylinderGeometry(0.23, 0.185, 0.39, 36), ceramic, [0, 0.2, 0]);
  mesh(mug, new THREE.CylinderGeometry(0.197, 0.197, 0.014, 36), coffee, [0, 0.4, 0]);
  const rim = mesh(mug, new THREE.TorusGeometry(0.214, 0.018, 10, 40), ceramic, [0, 0.405, 0]);
  rim.rotation.x = Math.PI / 2;
  mesh(mug, new THREE.TorusGeometry(0.137, 0.038, 12, 30), ceramic, [0.24, 0.215, 0]);

  const plant = group(scene, [1.98, 1.2, 1.34]);
  const terracotta = surface("#c78fa8");
  const sage = surface("#809470");
  const cactusTip = surface("#a5aa7d");
  mesh(plant, new THREE.CylinderGeometry(0.24, 0.17, 0.32, 36), terracotta, [0, 0.16, 0]);
  mesh(plant, new THREE.CylinderGeometry(0.215, 0.215, 0.018, 32), surface("#766074"), [0, 0.32, 0]);
  oval(plant, sage, [0.15, 0.39, 0.135], [0, 0.57, 0]);
  for (const side of [-1, 1]) {
    const arm = oval(plant, cactusTip, [0.082, 0.20, 0.075], [side * 0.15, 0.55 + side * 0.055, 0.02]);
    arm.rotation.z = -side * 0.40;
  }
  return mouse;
}

const faceRoundness = 0.81;
const faceHeight = 0.67;
const faceThickness = 0.69;

function faceWidth(y: number) {
  return 0.95 * (1 + 0.09 * Math.exp(-(((y + 0.19) / 0.27) ** 2)));
}

function facePoint(x: number, y: number, offset = 0.008): Point {
  const exponent = 2 / faceRoundness;
  const depth = 1 - (Math.abs(x) / faceWidth(y)) ** exponent - (Math.abs(y) / faceHeight) ** exponent;
  return [x, y, faceThickness * Math.max(0, depth) ** (faceRoundness / 2) + offset];
}

function sculptSphere(shape: (x: number, y: number, z: number) => Point) {
  const geometry = new THREE.SphereGeometry(1, 36, 24);
  const vertices = geometry.getAttribute("position");
  for (let index = 0; index < vertices.count; index += 1) {
    vertices.setXYZ(index, ...shape(vertices.getX(index), vertices.getY(index), vertices.getZ(index)));
  }
  geometry.computeVertexNormals();
  return geometry;
}

function roundedHead() {
  const round = (value: number) => Math.sign(value) * Math.abs(value) ** faceRoundness;
  return sculptSphere((x, y, z) => {
    const height = round(y) * faceHeight;
    return [round(x) * faceWidth(height), height, round(z) * faceThickness];
  });
}

function roundedEar() {
  return sculptSphere((x, y, z) => {
    const height = (y + 1) / 2;
    const taper = 1.4 - height * 0.82;
    return [x * taper + height * 0.34, y, z * taper - height * 0.34];
  });
}

function paintedCheek(head: THREE.Group, color: THREE.Material, x: number) {
  const geometry = new THREE.PlaneGeometry(2, 2, 12, 12);
  const vertices = geometry.getAttribute("position");
  for (let index = 0; index < vertices.count; index += 1) {
    const u = vertices.getX(index);
    const v = vertices.getY(index);
    const horizontal = x + 0.15 * u * Math.sqrt(1 - v * v / 2);
    const vertical = -0.21 + 0.128 * v * Math.sqrt(1 - u * u / 2);
    vertices.setXYZ(index, ...facePoint(horizontal, vertical));
  }
  geometry.computeVertexNormals();
  mesh(head, geometry, color, [0, 0, 0], false);
}

function bowShape() {
  const bow = new THREE.Shape();
  bow.moveTo(0, -0.034);
  bow.bezierCurveTo(0.19, -0.15, 0.29, -0.19, 0.27, -0.034);
  bow.bezierCurveTo(0.32, 0.18, 0.22, 0.17, 0, 0.06);
  bow.closePath();
  return bow;
}

export function buildCat(scene: THREE.Scene) {
  const white = surface("#fffaf7", 0.83);
  const pink = surface("#e58daf");
  const blush = surface("#eca6c0");
  const pinkDark = surface("#c8789a");
  const eyeInk = surface("#36293b", 0.63);
  const whisker = surface("#93798f");

  const cat = group(scene, [0.27, 0, 0.10]);
  tube(cat, white, [
    [0.40, 1.06, -0.40], [0.85, 1.05, -0.38], [1.13, 1.30, -0.38], [1.21, 1.64, -0.44], [1.18, 1.76, -0.42],
  ], 0.098);
  oval(cat, white, [0.66, 0.71, 0.55], [0, 1.59, 0]);

  const head = group(cat, [0, 2.36, 0.045]);
  head.rotation.y = -0.085;
  mesh(head, roundedHead(), white, [0, 0, 0]);
  const earGeometry = roundedEar();
  for (const side of [-1, 1]) {
    const ear = group(head, [side * 0.60, 0.476, 0.185]);
    ear.scale.x = side;
    const outer = mesh(ear, earGeometry, white, [0, 0, 0]);
    outer.scale.set(0.285, 0.365, 0.27);
    const lining = mesh(ear, earGeometry, blush, [0.04, 0.106, 0.17], false);
    lining.scale.set(0.116, 0.145, 0.1);
  }

  const eyes = [-1, 1].map((side) => {
    const anchor = group(head, facePoint(side * 0.33, -0.073, 0.028));
    anchor.rotation.y = side * 0.23;
    const lids = group(anchor, [0, 0, 0]);
    const pupil = oval(lids, eyeInk, [0.051, 0.043, 0.022], [0, 0, 0], false);
    paintedCheek(head, blush, side * 0.61);
    for (const [index, y] of [-0.145, -0.22].entries()) {
      tube(head, whisker, [
        facePoint(side * 0.765, y, 0.024),
        [side * 0.905, y + (index === 0 ? 0.027 : -0.021), 0.395],
        [side * 1.015, y + (index === 0 ? 0.024 : -0.039), 0.345],
      ], 0.007);
    }
    return { anchor, lids, pupil };
  });

  for (const side of [-1, 1]) {
    tube(head, eyeInk, [facePoint(0, -0.176), facePoint(side * 0.034, -0.192), facePoint(side * 0.061, -0.174)], 0.009);
  }

  const bow = group(cat, [0, 1.88, 0.493]);
  for (const side of [-1, 1]) {
    const loop = relief(bow, bowShape(), pink, [0, 0, 0], 0.10, 0.035);
    loop.scale.x = side;
  }
  oval(bow, pinkDark, [0.075, 0.082, 0.064], [0, 0, 0.077], false);

  const pawSize: Point = [0.185, 0.096, 0.15];
  const paws = [
    oval(scene, white, pawSize, [0, 0, 0]),
    oval(scene, white, pawSize, [0, 0, 0]),
  ] as const;

  return { cat, eyes, paws };
}
