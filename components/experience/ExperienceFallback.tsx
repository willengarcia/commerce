import { EXPERIENCE } from "./config";
import styles from "./experience.module.css";

export function ExperienceFallback({ reason }: { reason: string }) {
  return (
    <div className={styles.fallback}>
      {/* Native image keeps the optional route independent of API/image services. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/experience/unboxing-poster.png"
        alt="Estudo ilustrativo de uma caixa azul-marinho aberta com um anel prateado."
        width={1200}
        height={1000}
      />
      <div>
        <p className={styles.eyebrow}>PLATUN · UM GESTO QUE PERMANECE</p>
        <h1>
          Elegância em
          <br />
          <em>cada detalhe.</em>
        </h1>
        <p>{reason}</p>
        <a className={styles.cta} href={EXPERIENCE.catalog}>
          Conheça nossa coleção <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
