'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function BackgroundAnimation() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * window.innerWidth,
          // Drift left or right by up to 100px
          xOffset: (Math.random() - 0.5) * 100, 
          duration: Math.random() * 10 + 5, // 5-15 seconds
          delay: Math.random() * 5,
          size: Math.random() * 4 + 2,
          // Random rotation direction
          rotation: Math.random() * 360,
        });
      }
      setParticles(newParticles);
      console.log('Particles generated:', newParticles.length);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#121212]">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute bg-blue-300 rounded-full opacity-80"
          style={{
            left: particle.x,
            width: particle.size,
            height: particle.size,
          }}
          initial={{ y: -20, rotate: 0, opacity: 0 }}
          animate={{ 
            y: window.innerHeight + 20, 
            x: particle.xOffset,
            rotate: particle.rotation + 360,
            opacity: [0, 0.8, 0.8, 0], // Fade in, stay visible, fade out
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: 'linear', // Constant speed for the sway/rotate, but Y needs gravity
            repeat: Infinity,
            // Use a custom ease for Y if possible, but 'linear' with these props applies to all.
            // To mix eases, we'd need separate motion values. 
            // For "unique gravity", linear falling with sway looks like snow/space dust.
            // If we want acceleration, we might need to keep it simpler.
            // Let's stick to a nice floating effect.
          }}
        />
      ))}
    </div>
  );
}
