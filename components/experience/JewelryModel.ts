import * as THREE from "three";
import { EXPERIENCE } from "./config";

/** An original illustrative solitaire, not a catalog SKU. Y is the stone axis. */
export function createJewelryModel() {
  const ring = new THREE.Group();
  ring.name = "JewelryModel";
  const silver = new THREE.MeshPhysicalMaterial(EXPERIENCE.materials.silver);
  const band = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.052, 24, 128),
    silver,
  );
  band.scale.z = 0.85;
  band.castShadow = true;
  ring.add(band);
  // Open basket and six rounded prongs, not a solid pedestal beneath the stone.
  const basket = new THREE.Mesh(
    new THREE.TorusGeometry(0.17, 0.018, 12, 64),
    silver,
  );
  basket.rotation.x = Math.PI / 2;
  basket.position.y = 0.43;
  ring.add(basket);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const prong = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.016, 0.19, 6, 12),
      silver,
    );
    prong.position.set(Math.cos(a) * 0.205, 0.5, Math.sin(a) * 0.205);
    prong.rotation.z = -Math.cos(a) * 0.22;
    prong.rotation.x = Math.sin(a) * 0.22;
    ring.add(prong);
  }
  const geometry = brilliantGeometry();
  const stone = new THREE.Mesh(
    geometry,
    new THREE.MeshPhysicalMaterial(EXPERIENCE.materials.stone),
  );
  stone.name = "FacetedStone";
  stone.position.y = 0.57;
  ring.add(stone);
  return ring;
}

function brilliantGeometry() {
  const g = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const rings = [
    { r: 0.115, y: 0.12 },
    { r: 0.235, y: 0.015 },
    { r: 0.235, y: -0.006 },
    { r: 0.012, y: -0.22 },
  ];
  const n = 16;
  const point = (j: number, i: number) => {
    const row = rings[j]!;
    const a = (i * Math.PI * 2) / n;
    return [Math.cos(a) * row.r, row.y, Math.sin(a) * row.r];
  };
  const triangle = (a: number[], b: number[], c: number[]) =>
    vertices.push(...a, ...b, ...c);
  for (let i = 0; i < n; i++) {
    triangle([0, 0.12, 0], point(0, i + 1), point(0, i));
    for (let j = 0; j < rings.length - 1; j++) {
      triangle(point(j, i), point(j, i + 1), point(j + 1, i));
      triangle(point(j, i + 1), point(j + 1, i + 1), point(j + 1, i));
    }
    triangle([0, -0.22, 0], point(3, i), point(3, i + 1));
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  g.computeVertexNormals();
  return g;
}
