import type { Metadata } from "next";
import JewelryUnboxing from "components/experience/JewelryUnboxing";

export const metadata: Metadata = {
  title: "Um gesto que permanece | PLATUN",
  description:
    "Uma experiência ilustrativa de luz, veludo e prata. Conheça o universo PLATUN.",
  robots: { index: false, follow: false },
};
export default function ExperiencePage() {
  return <JewelryUnboxing />;
}
