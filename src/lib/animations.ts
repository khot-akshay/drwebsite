import { motion } from "framer-motion";

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

// Common animation variants
export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
};

export const fadeInRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
};

export const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4 },
};

export const staggerItem = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
};

// Stagger delay for children
export const staggerChildren = 0.12;

// Floating animation for decorative elements
export const floatAnimation = {
  animate: {
    y: [0, -12, 0],
  },
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut",
    repeatDelay: 1.5,
  },
};

// Image hover zoom effect
export const imageZoom = {
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  whileHover: { scale: 1.05 },
};

// Card hover lift effect
export const cardLift = {
  transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  whileHover: { y: -5 },
};

// Count-up animation for statistics
export const countUp = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7 },
};

// Smooth expand/collapse for accordion
export const accordionExpand = {
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// Icon rotation for accordion
export const iconRotate = {
  open: { rotate: 180 },
  closed: { rotate: 0 },
  transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
};

// Helper to apply animations conditionally based on reduced motion
export const getAnimationProps = (animation: any) => {
  if (prefersReducedMotion()) {
    return {
      initial: { opacity: 1 },
      whileInView: undefined,
      viewport: undefined,
      transition: { duration: 0 },
    };
  }
  return animation;
};
