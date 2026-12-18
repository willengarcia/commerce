import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createJewelryModel } from "./JewelryModel";
import { EXPERIENCE } from "./config";
import {
  SVGLoader,
  type SVGResult,
} from "three/examples/jsm/loaders/SVGLoader.js";

export function createJewelryBox(symbol: SVGResult) {
  const root = new THREE.Group();
  root.name = "PlatunUnboxing";
  const { noise, normal } = velvetTextures();
  const velvet = new THREE.MeshPhysicalMaterial({
    color: EXPERIENCE.colors.velvet,
    ...EXPERIENCE.materials.velvet,
    normalMap: normal,
    normalScale: new THREE.Vector2(0.14, 0.14),
    roughnessMap: noise,
  });
  const lining = velvet.clone();
  lining.color.set("#18273c");
  lining.normalScale.set(0.07, 0.07);
  const silver = new THREE.MeshStandardMaterial({
    color: "#c5c8ce",
    metalness: 1,
    roughness: 0.26,
  });
  const base = new THREE.Group();
  base.name = "BoxBase";
  root.add(base);
  const block = (
    parent: THREE.Object3D,
    size: [number, number, number],
    pos: [number, number, number],
    material: THREE.Material,
    radius = 0.07,
  ) => {
    const m = new THREE.Mesh(
      new RoundedBoxGeometry(...size, 5, radius),
      material,
    );
    m.position.set(...pos);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  block(base, [2.8, 0.2, 2.35], [0, 0.14, 0], velvet, 0.09);
  const shell = (parent: THREE.Object3D, height: number, y: number, z = 0) => {
    const outline = roundedPath(2.72, 2.27, 0.12);
    outline.holes.push(roundedPath(2.34, 1.89, 0.1));
    const geo = new THREE.ExtrudeGeometry(outline, {
      depth: height,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.035,
      curveSegments: 12,
    });
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, velvet);
    mesh.position.set(0, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
  };
  shell(base, 0.68, 0.23);
  // A restrained silver seam on the front lip.
  block(base, [2.47, 0.012, 0.018], [0, 0.91, 1.18], silver, 0.004);
  const interior = new THREE.Group();
  interior.name = "VelvetInterior";
  root.add(interior);
  block(interior, [2.37, 0.32, 1.91], [0, 0.41, 0], lining, 0.14);
  const support = new THREE.Group();
  support.name = "JewelrySupport";
  root.add(support);
  for (const z of [-0.43, 0.43])
    block(support, [2.32, 0.28, 0.82], [0, 0.6, z], lining, 0.13);
  const lid = new THREE.Group();
  lid.name = "BoxLid";
  lid.position.set(0, 0.96, -1.175);
  root.add(lid);
  block(lid, [2.8, 0.15, 2.35], [0, 0.58, 1.175], velvet, 0.065);
  shell(lid, 0.47, 0.035, 1.175);
  block(lid, [2.36, 0.12, 1.91], [0, 0.46, 1.175], lining, 0.055);
  const hinge = new THREE.Group();
  hinge.name = "BoxHinge";
  root.add(hinge);
  for (const x of [-0.8, 0.8]) {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(0.047, 0.047, 0.3, 24),
      silver,
    );
    m.rotation.z = Math.PI / 2;
    m.position.set(x, 0.95, -1.14);
    hinge.add(m);
  }
  const brand = new THREE.Group();
  brand.name = "BrandLogo";
  lid.add(brand);
  // The actual paths of the existing brand asset, with physical silver foil.
  const emblem = new THREE.Group();
  const markMaterial = new THREE.MeshPhysicalMaterial({
    color: "#dce1e7",
    metalness: 0.7,
    roughness: 0.38,
    envMapIntensity: 1.5,
    emissive: "#657080",
    emissiveIntensity: 0.08,
  });
  for (const path of symbol.paths)
    for (const shape of SVGLoader.createShapes(path)) {
      emblem.add(
        new THREE.Mesh(
          new THREE.ExtrudeGeometry(shape, {
            depth: 1,
            bevelEnabled: false,
            curveSegments: 12,
          }),
          markMaterial,
        ),
      );
    }
  const bounds = new THREE.Box3().setFromObject(emblem);
  const center = bounds.getCenter(new THREE.Vector3());
  emblem.children.forEach((child) => child.position.sub(center));
  const markScale = 0.42 / bounds.getSize(new THREE.Vector3()).x;
  emblem.scale.set(markScale, -markScale, markScale);
  emblem.rotation.x = -Math.PI / 2;
  emblem.position.set(0, 0.67, 1.15);
  brand.add(emblem);
  const innerEmblem = emblem.clone();
  innerEmblem.rotation.x = Math.PI / 2;
  innerEmblem.position.set(0, 0.39, 1.15);
  brand.add(innerEmblem);
  const jewelry = createJewelryModel();
  jewelry.position.y = 0.79;
  root.add(jewelry);
  return { root, lid, jewelry, noise, normal };
}

function roundedPath(w: number, h: number, r: number) {
  const p = new THREE.Shape(),
    x = -w / 2,
    y = -h / 2;
  p.moveTo(x + r, y);
  p.lineTo(x + w - r, y);
  p.quadraticCurveTo(x + w, y, x + w, y + r);
  p.lineTo(x + w, y + h - r);
  p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h);
  p.quadraticCurveTo(x, y + h, x, y + h - r);
  p.lineTo(x, y + r);
  p.quadraticCurveTo(x, y, x + r, y);
  return p;
}

function velvetTextures() {
  const size = 128,
    data = new Uint8Array(size * size * 4);
  let seed = 925;
  for (let i = 0; i < size * size; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = 180 + (seed >>> 26);
    data.set([v, v, v, 255], i * 4);
  }
  const normals = new Uint8Array(data.length);
  const height = (x: number, y: number) =>
    data[(((y + size) % size) * size + ((x + size) % size)) * 4]!;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const n = new THREE.Vector3(
        (height(x - 1, y) - height(x + 1, y)) / 255,
        (height(x, y - 1) - height(x, y + 1)) / 255,
        1,
      ).normalize();
      normals.set(
        [
          (n.x * 0.5 + 0.5) * 255,
          (n.y * 0.5 + 0.5) * 255,
          (n.z * 0.5 + 0.5) * 255,
          255,
        ],
        (y * size + x) * 4,
      );
    }
  const makeTexture = (values: Uint8Array) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const context = canvas.getContext("2d")!;
    const pixels = context.createImageData(size, size);
    pixels.data.set(values);
    context.putImageData(pixels, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(8, 8);
    return texture;
  };
  return { noise: makeTexture(data), normal: makeTexture(normals) };
}

export function disposeBox(root: THREE.Object3D, ...textures: THREE.Texture[]) {
  const materials = new Set<THREE.Material>();
  const geometries = new Set<THREE.BufferGeometry>();
  root.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      geometries.add(o.geometry);
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) =>
        materials.add(m),
      );
    }
  });
  materials.forEach((m) => m.dispose());
  geometries.forEach((g) => g.dispose());
  textures.forEach((t) => t.dispose());
}
