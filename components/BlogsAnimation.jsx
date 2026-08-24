"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function BlogsAnimation() {
  useGSAP(() => {
    gsap.from("#blogs-title, #blogs-link", {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2
    });
    
    gsap.from(".blog-card", {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.4
    });
  });
  return null;
}
