import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true); // Start with true for testing

  // ✅ Check if desktop on window resize or load
  useEffect(() => {
    const checkIsDesktop = () => {
      const width = window.innerWidth;
      const isNowDesktop = width >= 1024; // 👈 Change width threshold if needed
      setIsDesktop(isNowDesktop);

      console.log(`Window width: ${width}, IsDesktop: ${isNowDesktop}`);
    };

    checkIsDesktop(); // Initial check on mount
    window.addEventListener('resize', checkIsDesktop);

    return () => {
      window.removeEventListener('resize', checkIsDesktop);
    };
  }, []);

  // ✅ Event listeners only on desktop
  useEffect(() => {
    if (!isDesktop) {
      console.log('🚫 Custom Cursor Disabled on Mobile');
      return;
    }

    let animationFrameId;

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;

      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        setPosition({ x: clientX, y: clientY });
      });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    const addListeners = () => {
      console.log('✅ Event listeners added');
      document.addEventListener('mousemove', onMouseMove);

      const interactiveElements = document.querySelectorAll('a, button, .hover-target');
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    const removeListeners = () => {
      console.log('❌ Event listeners removed');
      document.removeEventListener('mousemove', onMouseMove);

      const interactiveElements = document.querySelectorAll('a, button, .hover-target');
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });

      cancelAnimationFrame(animationFrameId);
    };

    addListeners();
    return () => removeListeners();
  }, [isDesktop]);

  // ✅ If not desktop, return nothing
  if (!isDesktop) return null;

  // ✅ Cursor Components
  return (
    <>
      {/* Outer Circle */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-50"
        style={{
          width: isHovered ? '80px' : '64px',
          height: isHovered ? '80px' : '64px',
          border: '2px solid red',
          borderRadius: '50%',
          transform: `translate(${position.x - (isHovered ? 40 : 32)}px, ${
            position.y - (isHovered ? 40 : 32)
          }px) scale(${isHovered ? 1.2 : 1})`,
          transition: 'transform 0.15s ease, width 0.15s, height 0.15s',
        }}
      ></div>

      {/* Inner Dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-50"
        style={{
          width: isHovered ? '12px' : '8px',
          height: isHovered ? '12px' : '8px',
          backgroundColor: 'red',
          borderRadius: '50%',
          transform: `translate(${position.x - (isHovered ? 6 : 4)}px, ${
            position.y - (isHovered ? 6 : 4)
          }px)`,
          transition: 'transform 0.05s ease, width 0.15s, height 0.15s',
        }}
      ></div>
    </>
  );
};

export default CustomCursor;
