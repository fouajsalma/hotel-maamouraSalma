'use client';

import { motion } from 'framer-motion';

/**
 * ScrollReveal Component
 * Wraps children with smooth scroll-based fade-up animation
 * Triggers every time element enters viewport
 *
 * @param {React.ReactNode} children - Content to animate
 * @param {number} duration - Animation duration in seconds (default: 0.7)
 * @param {number} delay - Animation delay in seconds (default: 0)
 * @param {string} className - Optional CSS class for styling
 * @param {string} direction - Direction of entrance: 'up' (default), 'left', 'right'
 */
export default function ScrollReveal({
  children,
  duration = 0.7,
  delay = 0,
  className = '',
  direction = 'up'
}) {
  const offset =
    direction === 'left'
      ? { x: -120, y: 0 }
      : direction === 'right'
      ? { x: 120, y: 0 }
      : { x: 0, y: 50 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration,
        delay,
        ease: 'easeOut',
      }}
      viewport={{
        amount: 0.2,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
