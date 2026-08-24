"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function ReviewsAnimation() {
  useGSAP(() => {
    gsap.from("#reviews-title, #reviews-link", {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2
    });
  });
  return null;
}
