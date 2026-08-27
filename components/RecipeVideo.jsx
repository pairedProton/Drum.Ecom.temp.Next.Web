"use client";
import { useState, useRef, useEffect } from "react";

export default function RecipeVideo({ videoUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  // Reset playback when video URL changes (recipe navigation)
  useEffect(() => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [videoUrl]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-64 h-[450px] sm:w-72 sm:h-[500px] rounded-[40px] overflow-hidden shadow-xl drop-shadow-lg flex-shrink-0 z-20">
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          className="w-full h-full object-cover object-center"
          loop
          muted
          playsInline
        />
      ) : (
        <div className="w-full h-full bg-brown/10 flex items-center justify-center text-brown/40 font-bold text-center">
          Video<br/>Coming Soon
        </div>
      )}
      
      {/* Play Button Overlay */}
      {!isPlaying && (
        <div 
          className="absolute inset-0 bg-black/10 flex items-center justify-center cursor-pointer"
          onClick={togglePlay}
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
              <path d="M5 3L19 12L5 21V3Z" fill="#13BAA9" stroke="#13BAA9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      )}
      
      {/* Pause overlay */}
      {isPlaying && (
        <div className="absolute inset-0 cursor-pointer" onClick={togglePlay} />
      )}
    </div>
  );
}
