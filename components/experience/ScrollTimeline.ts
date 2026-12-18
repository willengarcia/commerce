import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ScrollSignal } from "./config";

/** No wheel/touch handlers: the browser owns scrolling. One reversible scalar. */
export function createScrollTimeline(
  element: HTMLElement,
  signal: ScrollSignal,
  onProgress: (p: number) => void,
) {
  gsap.registerPlugin(ScrollTrigger);
  const state = { value: 0 };
  const publish = () => {
    signal.progress = state.value;
    onProgress(state.value);
    signal.listeners.forEach((fn) => fn());
  };
  const tween = gsap.to(state, {
    value: 1,
    ease: "none",
    onUpdate: publish,
    scrollTrigger: {
      trigger: element,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
