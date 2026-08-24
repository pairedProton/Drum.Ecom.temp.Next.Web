"use client";

export default function ExploreButton() {
  return (
    <button 
      id="crunch-button"
      className="bg-brown hover:bg-brown/90 text-white font-bold py-3 px-8 rounded-full text-sm tracking-wide transition-colors"
      onClick={() => console.log("Explore clicked")}
    >
      EXPLORE HEALTHY SNACKS
    </button>
  );
}
