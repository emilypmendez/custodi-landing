"use client";

import { motion } from "framer-motion";
import AnimatedDivider from "@/app/components/decorative/AnimatedDivider";
import SectionHeading from "./SectionHeading";

const VisionSection = () => (
  <section className="relative overflow-hidden py-20">
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(201,168,76,.05)] to-transparent" />
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative mx-auto w-[min(1120px,calc(100%-48px))]"
    >
      <SectionHeading eyebrow="Vision" title="Building the security guard for every portfolio." className="">
        Custodi is evolving into a managed financial environment with identity-backed recovery,
        policy-based execution, multi-sig business governance, and integrated fiat rails.
        Safety will remain mandatory.
      </SectionHeading>
    </motion.div>
  </section>
);

export default VisionSection;
