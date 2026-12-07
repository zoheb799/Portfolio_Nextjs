"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useScrollProgress() {
  const progress = useRef(0);
  const [globeReady, setGlobeReady] = useState(false);
  const globeRequested = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trigger = ScrollTrigger.create({
      trigger: "#cinematic-journey",
      start: "top top",
      end: "bottom bottom",
      scrub: reduceMotion ? true : 0.55,
      onUpdate: (self) => {
        progress.current = self.progress;
        if (!globeRequested.current && self.progress >= 0.72) {
          globeRequested.current = true;
          setGlobeReady(true);
        }
      },
    });

    return () => trigger.kill();
  }, []);

  return { progress, globeReady };
}
