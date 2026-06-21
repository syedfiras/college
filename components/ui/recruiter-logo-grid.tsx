"use client";

import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

type RecruiterLogoGridProps = {
  names: string[];
  columns?: 2 | 3 | 4;
};

const colClass = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" } as const;

export function RecruiterLogoGrid({ names, columns = 3 }: RecruiterLogoGridProps) {
  return (
    <div className={colClass[columns]}>
      {names.map((name, i) => (
        <motion.div
          key={name}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={cardVariants}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="flex items-center justify-center rounded-[var(--radius-sm)] border border-border bg-white px-1.5 py-2 shadow-[var(--shadow-quiet)] transition-shadow duration-200 ease-[var(--ease-premium)] sm:rounded-[var(--radius-md)] sm:px-2 sm:py-2.5 hover:border-accent/20 hover:shadow-[var(--shadow-soft)]"
        >
          <span className="text-[0.6rem] font-extrabold tracking-tight text-primary/80 sm:text-[0.7rem]">{name}</span>
        </motion.div>
      ))}
    </div>
  );
}
