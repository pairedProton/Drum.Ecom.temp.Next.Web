"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export default function HeroAnimation() {
  useGSAP(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      
      // Normalize mouse coordinates from -0.5 to 0.5
      const xPos = (e.clientX / innerWidth) - 0.5;
      const yPos = (e.clientY / innerHeight) - 0.5;

      // Parallax effect: moving opposite to the cursor.
      // -10 factor means if mouse is all the way left (-0.5), it moves right 5px.
      gsap.to("#hero-img1", {
        x: xPos * -15,
        y: yPos * -15,
        duration: 0.5,
        ease: "power2.out",
      });

      // -6 factor means it moves right 3px when mouse is left.
      gsap.to("#hero-img2", {
        x: xPos * -10,
        y: yPos * -10,
        duration: 0.5,
        ease: "power2.out",
      });

      // img3 moves slightly to complete the 3D parallax
      gsap.to("#hero-img3", {
        x: xPos * -2,
        y: yPos * -2,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  });

  return null;
}
