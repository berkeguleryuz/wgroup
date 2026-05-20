"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

interface AnimatedTitleProps {
  title: string;
  containerClass?: string;
}

export default function AnimatedTitle({
  title,
  containerClass = "",
}: AnimatedTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const titleAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "100 bottom",
        end: "center bottom",
        toggleActions: "play none none reverse",
      },
    });

    titleAnimation.to(
      containerRef.current!.querySelectorAll(".animated-word"),
      {
        opacity: 1,
        transform: "translate3d(0,0,0) rotateY(0deg) rotateX(0deg)",
        ease: "sine.inOut",
        stagger: 0.02,
      }
    );
  }, { scope: containerRef, dependencies: [] });

  return (
    <div ref={containerRef} className={`animated-title ${containerClass}`}>
      {title.split("<br />").map((line, index) => (
        <div
          key={index}
          className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3"
        >
          {line.split(" ").map((word, i) => (
            <span
              key={i}
              className="animated-word"
            >
              {word}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
