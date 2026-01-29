import { useEffect } from 'react';

export const useMouseGlow = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const glow = document.createElement('div');
      glow.className = 'fixed pointer-events-none w-4 h-4 bg-purple-500/30 rounded-full blur-xl';
      glow.style.left = `${e.clientX - 8}px`;
      glow.style.top = `${e.clientY - 8}px`;
      document.body.appendChild(glow);

      setTimeout(() => {
        glow.remove();
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
};