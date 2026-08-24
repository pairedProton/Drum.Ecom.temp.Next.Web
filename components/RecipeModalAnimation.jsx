"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function RecipeModalAnimation({ onClose }) {
  useGSAP(() => {
    // Entrance animation
    gsap.from("#recipe-modal-backdrop", { opacity: 0, duration: 0.3 });
    gsap.from("#recipe-modal-content", { x: "100%", duration: 0.5, ease: "power3.out" });
  });

  return null;
}
