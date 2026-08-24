"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function CrunchBannerAnimation() {
  useGSAP(() => {
    // Add any future scroll or interaction animations here
    // For now, a subtle entrance animation
    gsap.from("#crunch-title", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2
    });
    
    gsap.from("#crunch-subtitle", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.4
    });

    gsap.from("#crunch-bull", {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.7)",
      delay: 0.6
    });
  });

  return null;
}
