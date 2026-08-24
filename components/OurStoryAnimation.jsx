"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function OurStoryAnimation() {
  useGSAP(() => {
    // Entrance animations for Our Story section
    gsap.from("#our-story-box", {
      opacity: 0,
      scale: 0.95,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2
    });
    
    gsap.from("#our-story-bull", {
      opacity: 0,
      x: 30,
      y: 30,
      scale: 0.8,
      duration: 1,
      ease: "back.out(1.5)",
      delay: 0.6
    });
  });

  return null;
}
