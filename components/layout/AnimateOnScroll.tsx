"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface Props {
  children: React.ReactNode;
  selector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  className?: string;
}

export default function AnimateOnScroll({
  children,
  selector = ".legal-section",
  y = 40,
  stagger = 0.1,
  duration = 0.7,
  start = "top 85%",
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>(selector);
      if (!els.length) return;
      gsap.from(els, {
        y,
        opacity: 0,
        stagger,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: els[0],
          start,
          toggleActions: "play none none reverse",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [selector, y, stagger, duration, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
