"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AdvancedTextAnimationProps {
  children: ReactNode;
  type?: "letter" | "word" | "reveal";
  delay?: number;
  staggerChildren?: number;
  letterSpacing?: string;
}

export function AdvancedTextAnimation({
  children,
  type = "letter",
  delay = 0,
  staggerChildren = 0.05,
  letterSpacing = "normal",
}: AdvancedTextAnimationProps) {
  // Check if children is a string, otherwise render it directly
  const isString = typeof children === "string";
  const text = isString ? children : "";

  if (type === "reveal" || !isString) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay }}
        style={{ letterSpacing } as React.CSSProperties}
      >
        {children}
      </motion.div>
    );
  }

  const elements = type === "letter" ? text.split("") : text.split(" ");

  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren,
            delayChildren: delay,
          },
        },
      }}
      style={{ letterSpacing } as React.CSSProperties}
    >
      {elements.map((element, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5 }}
          style={{ display: "inline-block", whiteSpace: "pre" } as React.CSSProperties}
        >
          {element === " " ? "\u00A0" : element}
        </motion.span>
      ))}
    </motion.span>
  );
}