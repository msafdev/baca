"use client";

import { type Variants, motion } from "motion/react";

import type { ReactElement, ReactNode } from "react";
import { Children, isValidElement } from "react";

import { AnimationType, itemVariantMap } from "@/lib/anim";
import { cn } from "@/lib/utils";

type AnimationProviderProps = {
  children: ReactNode;
  className?: string;
  once?: boolean;
  variant?: AnimationType;
  listVariant?: AnimationType;
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.24,
    },
  },
};

type ListElement = ReactElement<{
  children?: ReactNode;
  className?: string;
}>;

export function AnimationProvider({
  children,
  className,
  variant = "fade-up",
  listVariant = "fade-up",
  once = true,
}: AnimationProviderProps) {
  const itemVariants = itemVariantMap[variant];
  const listItemVariants = itemVariantMap[listVariant];

  return (
    <motion.section
      className={cn(className)}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once }}
    >
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return null;

        const isList =
          typeof child.type === "string" &&
          (child.type === "ul" || child.type === "ol");

        if (isList) {
          const list = child as ListElement;

          return (
            <motion.div variants={itemVariants} className="w-full">
              <motion.ul
                variants={containerVariants}
                className={list.props.className}
              >
                {Children.map(list.props.children, (li) => (
                  <motion.li variants={listItemVariants}>{li}</motion.li>
                ))}
              </motion.ul>
            </motion.div>
          );
        }

        return (
          <motion.div variants={itemVariants} className="w-full">
            {child}
          </motion.div>
        );
      })}
    </motion.section>
  );
}
