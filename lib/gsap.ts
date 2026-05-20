import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== "undefined") {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) {
    gsap.globalTimeline.timeScale(100);
    gsap.defaults({ duration: 0.001 });
  }
}

export { gsap, ScrollTrigger };
