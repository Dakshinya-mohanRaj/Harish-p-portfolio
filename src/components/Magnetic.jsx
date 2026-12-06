import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Magnetic wrapper that subtly pulls interactive elements toward the pointer
 * on fine-pointer devices and gives tactile spring feedback on press.
 * Automatically disables spatial pull on touch devices or reduced-motion.
 */
export default function Magnetic({
  children,
  strength = 0.28,
  maxOffset = 10,
  className = '',
  style,
  as = 'div',
  ...props
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.45 });

  const isFinePointer = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const handlePointerMove = (e) => {
    if (reduce || !isFinePointer() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  };

  const handlePointerEnter = () => {
    if (!reduce && isFinePointer()) setHovering(true);
  };

  const handlePointerLeave = () => {
    setHovering(false);
    rawX.set(0);
    rawY.set(0);
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={ref}
      className={`magnetic-wrap ${hovering ? 'is-magnetic-active' : ''} ${className}`.trim()}
      style={{ display: 'inline-flex', ...style, x, y }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      {...props}
    >
      {children}
    </Component>
  );
}
