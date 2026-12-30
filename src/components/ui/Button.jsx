import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import React from "react";

const MotionLink = motion.create(Link);

const VARIANT_CLASSES = {
  solid: "bg-primary-400 text-textColor",
  outline: "bg-transparent border border-secondary-400 text-background",
};

const VARIANT_MOTION_PROPS = {
  solid: {
    whileHover: {
      scale: 1.05,
      backgroundColor: "#f0e7db",
      color: "#0d1117",
      transition: { duration: 0.2 },
    },
    whileTap: {
      scale: 0.95,
      backgroundColor: "#0d1117",
      color: "#f0e7db",
      transition: { duration: 0.2 },
    },
  },
  outline: {
    whileHover: {
      scale: 1.05,
      backgroundColor: "#f7dc6f",
      color: "#0d1117",
      transition: { duration: 0.2 },
    },
    whileTap: { scale: 0.95 },
  },
};

const Button = React.forwardRef(
  (
    { text, href, to, download, variant = "solid", className, ...props },
    ref,
  ) => {
    const combinedClasses =
      `px-6 py-3 rounded-full shadow-lg cursor-pointer font-semibold focus-ring text-sm sm:text-base ${VARIANT_CLASSES[variant]} ${className || ""}`.trim();
    const motionProps = VARIANT_MOTION_PROPS[variant];

    if (to) {
      return (
        <MotionLink
          ref={ref}
          to={to}
          className={combinedClasses}
          {...motionProps}
          {...props}
        >
          {text}
        </MotionLink>
      );
    }

    if (href) {
      return (
        <motion.a
          ref={ref}
          href={href}
          download={download}
          className={combinedClasses}
          {...motionProps}
          {...props}
        >
          {text}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref}
        type="button"
        className={combinedClasses}
        {...motionProps}
        {...props}
      >
        {text}
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export default Button;
