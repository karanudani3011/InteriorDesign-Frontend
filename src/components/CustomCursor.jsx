import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for cursor position
  const springConfig = { damping: 35, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect mobile / touch devices
    const checkDevice = () => {
      const mobile = window.matchMedia('(max-width: 1024px)').matches || ('ontouchstart' in window);
      setIsMobile(mobile);
      if (!mobile) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Listen for custom hover events dispatched by other components
    const handleCursorHoverStart = (e) => {
      setCursorType(e.detail || 'hover');
    };
    const handleCursorHoverEnd = () => {
      setCursorType('default');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('cursorHoverStart', handleCursorHoverStart);
    window.addEventListener('cursorHoverEnd', handleCursorHoverEnd);

    // Global listener for interactive links/buttons
    const setupInteractiveListeners = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea');
      
      const onHoverStart = () => {
        window.dispatchEvent(new CustomEvent('cursorHoverStart', { detail: 'hover' }));
      };
      
      const onHoverEnd = () => {
        window.dispatchEvent(new CustomEvent('cursorHoverEnd'));
      };

      interactives.forEach(el => {
        el.addEventListener('mouseenter', onHoverStart);
        el.addEventListener('mouseleave', onHoverEnd);
      });

      return () => {
        interactives.forEach(el => {
          el.removeEventListener('mouseenter', onHoverStart);
          el.removeEventListener('mouseleave', onHoverEnd);
        });
      };
    };

    // Setup listeners on mounts and after a delay to ensure elements exist
    const cleanupInteractives = setupInteractiveListeners();
    
    // Periodically re-run as DOM changes
    const timer = setTimeout(setupInteractiveListeners, 1500);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('cursorHoverStart', handleCursorHoverStart);
      window.removeEventListener('cursorHoverEnd', handleCursorHoverEnd);
      document.body.classList.remove('custom-cursor-active');
      cleanupInteractives();
      clearTimeout(timer);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        x: cursorX,
        y: cursorY,
        width: cursorType === 'project' ? 96 : cursorType === 'hover' ? 44 : 12,
        height: cursorType === 'project' ? 96 : cursorType === 'hover' ? 44 : 12,
        backgroundColor: cursorType === 'project' ? 'rgba(193, 99, 58, 0.95)' : cursorType === 'hover' ? 'rgba(28, 26, 23, 0.08)' : 'rgba(193, 99, 58, 1)',
        border: cursorType === 'hover' ? '1px solid rgba(28, 26, 23, 0.3)' : 'none',
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      {cursorType === 'project' && (
        <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-brand-bg select-none pointer-events-none">
          View
        </span>
      )}
    </motion.div>
  );
}
