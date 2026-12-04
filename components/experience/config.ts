export const EXPERIENCE = {
  catalog: "/search",
  logo: "/brand/platun-horizontal.svg",
  colors: {
    background: "#070e19",
    velvet: "#101d30",
    silver: "#c0c0c0",
    text: "#f4f7fa",
  },
  stages: [
    {
      from: 0,
      label: "Expectativa",
      title: "Todo sentimento merece um símbolo.",
    },
    {
      from: 0.15,
      label: "Curiosidade",
      title: "Existem sentimentos que palavras não explicam.",
    },
    { from: 0.35, label: "Revelação", title: "Mais que uma joia." },
    { from: 0.65, label: "Encantamento", title: "Uma lembrança para sempre." },
    { from: 0.85, label: "PLATUN", title: "Elegância em cada detalhe." },
  ],
  lidAngle: -1.95,
  mobileDpr: 1,
  desktopDpr: 1.5,
  camera: {
    fov: 35,
    near: 0.1,
    far: 40,
    desktopY: 4.2,
    mobileY: 4.7,
    targetY: 1.5,
    distance: 8.8,
    approach: 0.75,
    mobileDistanceScale: 1.05,
  },
  lighting: {
    ambient: 0.18,
    key: 2.5,
    rim: 35,
    exposure: 1.05,
    environmentResolution: 128,
    softbox: [5, 3, 4, 1],
  },
  materials: {
    velvet: {
      roughness: 0.92,
      metalness: 0,
      sheen: 1,
      sheenColor: "#496280",
      sheenRoughness: 0.8,
    },
    silver: {
      color: "#e1e4ea",
      metalness: 1,
      roughness: 0.16,
      envMapIntensity: 1.8,
    },
    stone: {
      color: "#f6faff",
      metalness: 0,
      roughness: 0.035,
      transmission: 0.96,
      thickness: 0.6,
      ior: 2.42,
      dispersion: 0.025,
      envMapIntensity: 2.2,
    },
  },
} as const;

const smooth = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};
export function scenePose(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  const open = smooth((p - 0.15) / 0.42);
  const lift = smooth((p - 0.65) / 0.2);
  return {
    lid: open === 0 ? 0 : EXPERIENCE.lidAngle * open,
    jewelY: 0.79 + lift * 1.05,
    jewelTurn: lift * 0.55,
    rotation: 0.32 - p * 0.47,
    distance:
      EXPERIENCE.camera.distance -
      smooth(p / 0.65) * EXPERIENCE.camera.approach,
    stage: p >= 0.85 ? 4 : p >= 0.65 ? 3 : p >= 0.35 ? 2 : p >= 0.15 ? 1 : 0,
  };
}

export type ScrollSignal = {
  progress: number;
  active: boolean;
  listeners: Set<() => void>;
};
