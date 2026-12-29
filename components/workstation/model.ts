import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const glass = new T.Vector3(-0.37, 2.695, 0.001);
export const glassWidth = 1.04;

// Dimensions are in scene units. +Z faces the seated operator.
export function makeWorkstation() {
  const root = new T.Group();
  const mat = (color: string, metalness = 0) =>
    new T.MeshStandardMaterial({ color, metalness, roughness: 0.73 });
  const enamel = mat("#d7d6c8"),
    trim = mat("#aaa99b"),
    ink = mat("#393f3e"),
    steel = mat("#79807d", 0.38);
  const sage = mat("#819a89"),
    paper = mat("#ebe5d2"),
    oak = mat("#a4876b"),
    dark = mat("#242c2b");
  const ochre = mat("#b97347"),
    keys = mat("#c7c7b9");
  const surface = new T.Group();
  root.add(surface);
  function part(
    parent: T.Group,
    geometry: T.BufferGeometry,
    material: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function box(
    parent: T.Group,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    return part(
      parent,
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
    );
  }
  function cylinder(
    parent: T.Group,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    top = r,
  ) {
    return part(parent, new T.CylinderGeometry(top, r, h, 24), m, x, y, z);
  }
  function wire(parent: T.Group, m: T.Material, pts: number[][], r = 0.015) {
    const curve = new T.CatmullRomCurve3(
      pts.map(([x, y, z]) => new T.Vector3(x, y, z)),
    );
    return part(parent, new T.TubeGeometry(curve, 24, r, 6, false), m, 0, 0, 0);
  }

  // Laminate drafting surface, hardwood edge and welded steel trestles.
  box(surface, oak, 0, 1.64, 0, 4.7, 0.095, 2.14, 0.035);
  box(surface, enamel, 0, 1.702, 0, 4.72, 0.055, 2.16, 0.024);
  for (const x of [-2.03, 2.03]) {
    for (const z of [-0.8, 0.8]) {
      box(root, steel, x, 0.81, z, 0.105, 1.59, 0.105, 0.014);
      box(root, dark, x, 0.045, z, 0.122, 0.085, 0.122, 0.015);
    }
    box(root, steel, x, 0.3, 0, 0.09, 0.095, 1.62);
  }
  box(root, ink, 0, 1.52, -0.78, 4.15, 0.17, 0.1);
  box(root, trim, 1.56, 1.34, -0.1, 0.93, 0.49, 1.42, 0.035);
  box(root, enamel, 1.56, 1.34, 0.625, 0.89, 0.43, 0.04, 0.012);
  box(root, ink, 1.56, 1.42, 0.66, 0.32, 0.038, 0.05, 0.013);

  // CRT housing, tapered rear, inset bezel, service vents, hardware controls.
  const cx = glass.x;
  box(root, trim, cx, 1.835, -0.29, 1.5, 0.21, 1.04, 0.045);
  box(root, enamel, cx, 1.85, 0.238, 1.45, 0.154, 0.04, 0.012);
  box(root, dark, cx + 0.4, 1.86, 0.263, 0.34, 0.025, 0.015);
  cylinder(root, ink, cx, 2, -0.38, 0.34, 0.12);
  box(root, enamel, cx, 2.68, -0.34, 1.37, 1.2, 0.64, 0.077);
  box(root, trim, cx, 2.7, -0.77, 1.07, 0.99, 0.44, 0.08);
  box(root, ink, cx, glass.y, -0.01, 1.13, 0.876, 0.035, 0.034);
  for (let j = 0; j < 9; j++)
    box(root, dark, cx + 0.687, 2.65 + j * 0.046, -0.42, 0.008, 0.015, 0.27);
  box(root, trim, cx + 0.45, 2.185, -0.014, 0.13, 0.062, 0.032, 0.014);
  box(root, sage, cx + 0.33, 2.19, -0.009, 0.038, 0.017, 0.023);
  for (let j = 0; j < 5; j++)
    box(root, steel, cx - 0.43 + j * 0.045, 2.187, -0.012, 0.025, 0.033, 0.02);

  // Individual keycaps, separated navigation cluster and cable.
  const kb = new T.Group();
  kb.position.set(-0.37, 1.772, 0.64);
  kb.rotation.y = -0.047;
  root.add(kb);
  box(kb, trim, 0, 0, 0, 1.43, 0.087, 0.46, 0.035);
  box(kb, ink, 0, 0.047, 0, 1.35, 0.014, 0.38, 0.01);
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 16; col++) {
      if (row === 4 && col >= 4 && col <= 9) continue;
      box(
        kb,
        col >= 13 ? trim : keys,
        (col - 7.5) * 0.082 + (col >= 13 ? 0.018 : 0),
        0.07,
        (row - 2) * 0.073,
        0.071,
        0.045,
        0.06,
        0.008,
      );
    }
  }
  box(kb, keys, -0.082, 0.07, 0.146, 0.484, 0.045, 0.06, 0.008);
  box(root, enamel, 0.67, 1.8, 0.6, 0.19, 0.12, 0.29, 0.052);
  wire(root, ink, [
    [0.66, 1.76, 0.47],
    [0.79, 1.75, 0.22],
    [0.7, 1.75, -0.14],
    [0.29, 1.75, -0.46],
  ]);
  // Original props: brass task light, sketch folios, pencil cup and a folded plan.
  cylinder(root, ink, -1.76, 1.765, -0.59, 0.24, 0.07);
  wire(
    root,
    steel,
    [
      [-1.76, 1.79, -0.59],
      [-1.76, 2.32, -0.59],
      [-1.62, 2.65, -0.61],
      [-1.39, 2.72, -0.6],
    ],
    0.032,
  );
  const shade = cylinder(root, ochre, -1.37, 2.64, -0.6, 0.19, 0.2, 0.068);
  shade.rotation.z = 0.42;
  for (let j = 0; j < 3; j++) {
    const book = new T.Group();
    book.position.set(1.44, 1.76 + j * 0.083, -0.53);
    book.rotation.y = 0.12 - j * 0.085;
    root.add(book);
    box(book, j === 1 ? sage : oak, 0, 0, 0, 0.78, 0.078, 0.52, 0.009);
    box(book, paper, 0, 0, 0.008, 0.75, 0.056, 0.51);
  }
  cylinder(root, sage, 1.67, 1.875, 0.27, 0.125, 0.285, 0.14);
  cylinder(root, ink, 1.67, 2.018, 0.27, 0.115, 0.009);
  for (let i = 0; i < 4; i++) {
    const p = cylinder(
      root,
      i % 2 ? oak : ochre,
      1.62 + i * 0.03,
      2.11,
      0.26 + i * 0.013,
      0.011,
      0.36 + i * 0.024,
    );
    p.rotation.z = (i - 1) * 0.11;
  }
  const plan = box(root, paper, -1.65, 1.738, 0.44, 0.71, 0.012, 0.55);
  plan.rotation.y = 0.14;
  for (let i = 0; i < 6; i++)
    box(
      root,
      trim,
      -1.69,
      1.748,
      0.28 + i * 0.041,
      0.39 - (i % 3) * 0.04,
      0.002,
      0.005,
    );

  // Upholstered swivel chair turned away from the monitor, leaving a clear sight line.
  const chair = new T.Group();
  chair.position.set(1.45, 0, 1.54);
  chair.rotation.y = -0.62;
  root.add(chair);
  cylinder(chair, steel, 0, 0.41, 0, 0.065, 0.61);
  for (let j = 0; j < 5; j++) {
    const leg = new T.Group();
    leg.rotation.y = (j * Math.PI * 2) / 5;
    chair.add(leg);
    box(leg, ink, 0, 0.16, 0.21, 0.069, 0.055, 0.46, 0.018);
    const wheel = cylinder(leg, dark, 0, 0.091, 0.427, 0.078, 0.084);
    wheel.rotation.z = Math.PI / 2;
  }
  box(chair, ink, 0, 0.69, 0, 0.71, 0.087, 0.68, 0.04);
  box(chair, sage, 0, 0.79, 0, 0.86, 0.19, 0.79, 0.082);
  for (const x of [-0.3, 0.3])
    wire(
      chair,
      steel,
      [
        [x, 0.69, 0.21],
        [x, 0.73, 0.44],
        [x, 1.13, 0.49],
        [x, 1.36, 0.53],
      ],
      0.026,
    );
  const back = box(chair, sage, 0, 1.32, 0.515, 0.84, 0.46, 0.14, 0.066);
  back.rotation.x = 0.1;

  // Batch geometry by finish so the keyboard and hardware add few draw calls.
  root.updateMatrixWorld(true);
  const batches = new Map<T.Material, T.BufferGeometry[]>();
  root.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    const source = node.geometry as T.BufferGeometry;
    const geometry = source.index ? source.toNonIndexed() : source;
    geometry.applyMatrix4(node.matrixWorld);
    const list = batches.get(node.material) ?? [];
    list.push(geometry);
    batches.set(node.material, list);
    if (geometry !== source) source.dispose();
  });
  const model = new T.Group();
  for (const [material, geometries] of batches) {
    const merged = mergeGeometries(geometries)!;
    const mesh = new T.Mesh(merged, material);
    mesh.castShadow = mesh.receiveShadow = true;
    model.add(mesh);
    geometries.forEach((g) => g.dispose());
  }
  return model;
}
