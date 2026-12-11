import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let ringScale = 1;
    let dotScale = 1;
    let isVisible = false;
    let frameId = null;

    const updateRingTransform = () => {
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
    };

    const updateDotTransform = () => {
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
    };

    const animateRing = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.2;
      ringY += dy * 0.2;
      updateRingTransform();

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        frameId = requestAnimationFrame(animateRing);
      } else {
        frameId = null;
      }
    };

    const handlePointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const isInteractive = Boolean(
        e.target.closest('a, button, input, select, textarea, [role="button"], [role="tab"]')
      );
      ringScale = isInteractive ? 1.38 : 1;
      dotScale = isInteractive ? 0.75 : 1;
      ring.classList.toggle('is-hovering', isInteractive);

      updateDotTransform();

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        updateRingTransform();
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }

      if (frameId === null) {
        frameId = requestAnimationFrame(animateRing);
      }
    };

    const handleMouseDown = () => {
      ringScale = 0.8;
      dotScale = 1.35;
      updateRingTransform();
      updateDotTransform();
    };

    const handleMouseUp = () => {
      const isHovering = ring.classList.contains('is-hovering');
      ringScale = isHovering ? 1.38 : 1;
      dotScale = isHovering ? 0.75 : 1;
      updateRingTransform();
      updateDotTransform();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    document.body.classList.add('has-custom-cursor');
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
