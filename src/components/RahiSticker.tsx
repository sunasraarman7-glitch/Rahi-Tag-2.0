import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import stickerFront from '../assets/sticker_front.png';

export interface RahiStickerProps {
  className?: string;
  interactive?: boolean;
  stickerId?: string;
  vehicle?: string;
  status?: 'active' | 'inactive';
}

export const RahiSticker: React.FC<RahiStickerProps> = ({
  className = '',
  interactive = true,
  stickerId = 'RT25A7B9X01',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse position values for rotation
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth spring physics for fluid movement
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });
  
  // Transform positions to rotation angles
  const rotateX = useTransform(springY, [-150, 150], [12, -12]);
  const rotateY = useTransform(springX, [-150, 150], [-15, 15]);

  // Dynamic reflection shining gradient angle mapping
  const shineAngle = useTransform(springX, [-150, 150], [35, 145]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`perspective-1000 ${className}`}
      style={{ touchAction: 'none' }}
    >
      <motion.div
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full aspect-[1.55/1] rounded-2xl p-[1px] relative overflow-hidden transition-all duration-300 shadow-2xl hover:shadow-[0_20px_50px_rgba(37,99,235,0.15)] group border border-white/10"
      >
        {/* Glossy/Holographic Light Refraction Overlays */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-10" />

        {/* Sticker Base Image */}
        <div className="w-full h-full rounded-[15px] bg-zinc-950 flex relative overflow-hidden select-none">
          <img 
            src={stickerFront} 
            alt="Rahi Tag Final Sticker" 
            className="w-full h-full object-cover rounded-[15px]"
          />

          {/* Dynamic shine refraction map overlay */}
          <motion.div
            style={{
              background: `linear-gradient(var(--shine-angle, 90deg), transparent, rgba(255,255,255,0.15), transparent)`,
              '--shine-angle': useTransform(shineAngle, (val) => `${val}deg`) as any
            } as any}
            className="absolute inset-0 pointer-events-none z-15 mix-blend-overlay"
          />

          {/* Dynamic Sticker ID Overlay Box (Covers the default RT25A7B9X01 text if custom ID is passed) */}
          {stickerId && stickerId !== 'RT25A7B9X01' && (
            <div className="absolute right-[4.2%] bottom-[19%] w-[16.5%] h-[9%] bg-[#0e0e0f] rounded-[3px] flex items-center justify-center border border-[#caa156]/20">
              <span className="text-[7px] md:text-[9px] text-[#caa156] font-bold font-mono tracking-wider">
                {stickerId.substring(0, 11).toUpperCase()}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
