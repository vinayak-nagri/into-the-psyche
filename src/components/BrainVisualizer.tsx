import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBrainStore } from '../store/useBrainStore';
import { BrainSvg } from './BrainSvg';

export const BrainVisualizer = () => {
  const { activeRegions } = useBrainStore();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // 1. Mouse tracking for the Parallax/Tilt effect (Max 20 degrees)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    
    // Calculate relative position (-1 to 1)
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    
    setMousePosition({ x, y });
  };

  // 2. The interactive overlay data
  const regionsData = [
    {
      id: "region_prefrontal",
      label: "Prefrontal Cortex",
      // These paths might need slight tweaking later to perfectly match the background image's scale
      d: "M139.547 0.814667L43.0466 49.8147L0.54657 146.315L43.0466 242.315L165.047 273.315L131.547 196.315L139.547 113.815V0.814667Z"
    },
    {
      id: "region_amygdala",
      label: "Amygdala",
      d: "M 550 680 A 30 30 0 1 0 610 680 A 30 30 0 1 0 550 680"
    },
    {
      id: "region_accumbens",
      label: "Nucleus Accumbens",
      d: "M 480 620 A 20 20 0 1 0 520 620 A 20 20 0 1 0 480 620"
    }
  ];

  return (
    <div 
      className="relative w-full h-[600px] flex items-center justify-center overflow-hidden bg-slate-900 rounded-xl"
      onMouseMove={handleMouseMove}
      style={{ perspective: 1000 }} // Required for 3D tilt
    >
      
      {/* 3. The Container that tilts based on mouse position */}
      <motion.div
        className="relative w-[800px] h-[600px]"
        animate={{
          rotateX: mousePosition.y * -20, // Max -20 to 20 degrees
          rotateY: mousePosition.x * 20,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 30 }}
      >
        
        {/* Layer 1: The Original Detailed SVG (Static Background) */}
        <BrainSvg className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Layer 2: The Interactive SVG Overlay (Math & Colors) */}
        {/* We use mix-blend-multiply so the colors tint the image below instead of obscuring it */}
        <svg 
          viewBox="0 0 800 600" 
          className="absolute inset-0 w-full h-full mix-blend-multiply pointer-events-none"
        >
          {regionsData.map((region) => {
            const isActive = activeRegions.includes(region.id);
            return (
              <motion.path
                key={region.id}
                id={region.id}
                d={region.d}
                transform="translate(197, 188)"
                initial={{ fill: "rgba(0,0,0,0)", opacity: 0 }}
                animate={{
                  // In a real app, this color comes from your Supabase data.
                  // For now, we use a neon blue if active.
                  fill: isActive ? "rgba(0, 255, 255, 0.7)" : "rgba(0,0,0,0)",
                  opacity: isActive ? 1 : 0
                }}
                transition={{ duration: 0.5 }}
                className="transition-colors duration-300"
              />
            );
          })}
        </svg>

      </motion.div>
    </div>
  );
};

