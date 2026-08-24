"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function GiftSectionAnimation() {
  useGSAP(() => {
    gsap.from("#gift-title", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2
    });
    
    gsap.from("#gift-subtitle", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.4
    });
  });

  return null;
}
