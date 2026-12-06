import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll-triggered reveal container powered by Framer Motion.
 * Respects `prefers-reduced-motion` and avoids leaving content stuck hidden.
 */
export default function RevealDiv({
  className = '',
  children,
  delay = 0,
  y = 22,
  ...props
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={`reveal visible ${className}`.trim()} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={`reveal-motion ${className}`.trim()}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.62,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
