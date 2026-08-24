"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function RealStoriesAnimation() {
  useGSAP(() => {
    gsap.from("#real-stories-title", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2
    });
    
    gsap.from("#real-stories-subtitle", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.4
    });

    gsap.from("#real-stories-bull", {
      opacity: 0,
      x: -50,
      y: 50,
      duration: 1,
      ease: "back.out(1.5)",
      delay: 0.6
    });
  });

  return null;
}
