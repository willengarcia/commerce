"use client";
import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { EXPERIENCE, scenePose, type ScrollSignal } from "./config";
import { ExperienceFallback } from "./ExperienceFallback";
import styles from "./experience.module.css";

const Scene = dynamic(() => import("./JewelryScene"), { ssr: false });
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function JewelryUnboxing() {
  const region = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const signal = useRef<ScrollSignal>({
    progress: 0,
    active: true,
    listeners: new Set(),
  });
  const [mode, setMode] = useState<
    "loading" | "webgl" | "reduced" | "unavailable"
  >("loading");
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState(0);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setMode("unavailable"), []);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const choose = () => {
      if (motion.matches) {
        setMode("reduced");
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2");
        if (!gl) {
          setMode("unavailable");
          return;
        }
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        setMode("webgl");
      } catch {
        setMode("unavailable");
      }
    };
    choose();
    motion.addEventListener("change", choose);
    return () => motion.removeEventListener("change", choose);
  }, []);
  useEffect(() => {
    if (mode !== "webgl" || !region.current) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    import("./ScrollTimeline")
      .then(({ createScrollTimeline }) => {
        if (cancelled || !region.current) return;
        stop = createScrollTimeline(region.current, signal.current, (p) => {
          if (bar.current) bar.current.style.transform = `scaleX(${p})`;
          setStage(scenePose(p).stage);
        });
      })
      .catch(onFailure);
    const node = region.current;
    let visible = true;
    const sync = () => {
      signal.current.active = visible && !document.hidden;
      if (signal.current.active) signal.current.listeners.forEach((fn) => fn());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(node);
    node.addEventListener("experience-context-lost", onFailure);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelled = true;
      stop?.();
      observer.disconnect();
      node.removeEventListener("experience-context-lost", onFailure);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [mode, onFailure]);
  const staticMode = mode === "reduced" || mode === "unavailable";
  return (
    <main className={styles.experience}>
      <section
        ref={region}
        className={`${styles.journey} ${staticMode ? styles.staticJourney : ""}`}
        aria-label="Experiência de unboxing PLATUN"
        data-experience="true"
        data-stage={stage}
        data-mode={mode}
      >
        <div className={styles.stage}>
          <header className={styles.header}>
            <a href="/" aria-label="PLATUN — página inicial">
              <img src={EXPERIENCE.logo} alt="PLATUN" width={153} height={37} />
            </a>
            <a className={styles.skip} href={EXPERIENCE.catalog}>
              Ir para a loja <span aria-hidden="true">↗</span>
            </a>
          </header>
          {staticMode ? (
            <ExperienceFallback
              reason={
                mode === "reduced"
                  ? "Uma apresentação sem movimento, conforme sua preferência."
                  : "Explore a coleção na versão sem animação 3D."
              }
            />
          ) : (
            <>
              <h1 className={styles.srOnly}>PLATUN. Um gesto que permanece.</h1>
              <div className={styles.scene} aria-hidden="true">
                {mode === "webgl" && (
                  <SceneBoundary onFailure={onFailure}>
                    <Scene signal={signal.current} onReady={onReady} />
                  </SceneBoundary>
                )}
              </div>
              <div className={styles.copy}>
                <p className={styles.eyebrow}>
                  {String(stage + 1).padStart(2, "0")} / 05 <span />{" "}
                  {EXPERIENCE.stages[stage]!.label}
                </p>
                <h2 key={stage}>
                  {stage === 4 ? "PLATUN" : EXPERIENCE.stages[stage]!.title}
                </h2>
                {stage === 4 && (
                  <p className={styles.tagline}>
                    {EXPERIENCE.stages[stage]!.title}
                  </p>
                )}
                {stage === 4 ? (
                  <a className={styles.cta} href={EXPERIENCE.catalog}>
                    Conheça nossa coleção <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <p className={styles.invitation}>
                    {ready
                      ? "Deslize para descobrir."
                      : "Preparando os detalhes…"}
                  </p>
                )}
              </div>
              <div className={styles.annotation} aria-hidden="true">
                <span>ESTUDO DE FORMA Nº 01</span>
                <span>VELUDO · LUZ · PRATA</span>
              </div>
              <footer className={styles.footer}>
                <div className={styles.progress}>
                  <div ref={bar} />
                </div>
                <nav
                  aria-label="Etapas da experiência"
                  className={styles.chapters}
                >
                  {EXPERIENCE.stages.map((s, i) => (
                    <button
                      type="button"
                      key={s.label}
                      aria-label={`Ir para ${s.label}`}
                      aria-current={i === stage ? "step" : undefined}
                      onClick={() => {
                        if (!region.current) return;
                        const top =
                          region.current.getBoundingClientRect().top + scrollY;
                        window.scrollTo({
                          top:
                            top +
                            (region.current.offsetHeight - innerHeight) *
                              (i === 4 ? 1 : s.from + 0.005),
                          behavior: "instant",
                        });
                      }}
                    >
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <span>{s.label}</span>
                    </button>
                  ))}
                </nav>
              </footer>
              <p className={styles.srOnly}>
                Role ou use os botões de etapas para abrir a caixa. Ao voltar,
                ela se fecha. Todo sentimento merece um símbolo. Existem
                sentimentos que palavras não explicam. Mais que uma joia. Uma
                lembrança para sempre. Elegância em cada detalhe.
              </p>
            </>
          )}
          <p className={styles.disclaimer}>
            Joia e embalagem ilustrativas. Não representam um produto específico
            do catálogo.
          </p>
        </div>
      </section>
      <noscript>
        <div className={styles.noScript}>
          A experiência interativa requer JavaScript.{" "}
          <a href="/search">Conheça nossa coleção</a>
        </div>
      </noscript>
    </main>
  );
}
