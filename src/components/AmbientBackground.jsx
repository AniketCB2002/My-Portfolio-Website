import { useEffect, useRef } from 'react';

export default function AmbientBackground() {
  const glowRef = useRef(null);

  useEffect(() => {
    const mouseGlow = glowRef.current;
    if (!mouseGlow || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let isVisible = false;
    let animationFrameId = null;

    const animateGlow = () => {
      const dx = mouseX - currentX;
      const dy = mouseY - currentY;
      currentX += dx * 0.08;
      currentY += dy * 0.08;
      mouseGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        animationFrameId = requestAnimationFrame(animateGlow);
      } else {
        animationFrameId = null;
      }
    };

    const startAnimation = () => {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(animateGlow);
      }
    };

    const handlePointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        currentX = mouseX;
        currentY = mouseY;
        mouseGlow.style.opacity = '1';
      }
      startAnimation();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      mouseGlow.style.opacity = '0';
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="bg-animation" aria-hidden="true">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>
      <div className="blob blob-4"></div>
      <div className="star-field"></div>
      <div className="shooting-star star-1"></div>
      <div className="shooting-star star-2"></div>
      <div className="bg-grid-pattern"></div>
      <div className="bg-mouse-glow" ref={glowRef}></div>
    </div>
  );
}
