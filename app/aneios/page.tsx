"use client";
import { motion } from "motion/react";
import { Navegacao } from "@/app/components/navegacao";

export default function Aneios() {
  return (
    <motion.div
      className="bg-amber-950"
      initial="pageInitial"
      animate="pageAnimate"
      variants={{
        pageInitial: {
          opacity: 0,
        },
        pageAnimate: {
          opacity: 1,
          transition: { duration: 0.5 },
        },
      }}
    >
      <Navegacao />
    </motion.div>
  );
}
