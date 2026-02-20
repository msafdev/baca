import { Variants } from "motion/react";

export type AnimationType =
  | "fade-up"
  | "fade-left"
  | "fade-right"
  | "scale-up"
  | "blur";

export const itemVariantMap: Record<AnimationType, Variants> = {
  "fade-up": {
    hidden: {
      opacity: 0,
      filter: "blur(4px)",
      y: 12,
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: 0.48,
        ease: "easeOut",
      },
    },
  },

  "fade-left": {
    hidden: {
      opacity: 0,
      filter: "blur(4px)",
      x: 12,
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      x: 0,
      transition: {
        duration: 0.48,
        ease: "easeOut",
      },
    },
  },

  "fade-right": {
    hidden: {
      opacity: 0,
      filter: "blur(4px)",
      x: -12,
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      x: 0,
      transition: {
        duration: 0.48,
        ease: "easeOut",
      },
    },
  },

  "scale-up": {
    hidden: {
      opacity: 0,
      filter: "blur(2px)",
      scale: 0.9,
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 0.32,
        ease: "easeOut",
      },
    },
  },

  blur: {
    hidden: {
      opacity: 0,
      filter: "blur(4px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.48,
        ease: "easeOut",
      },
    },
  },
};
