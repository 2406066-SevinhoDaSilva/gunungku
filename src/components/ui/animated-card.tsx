"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";

type AnimatedCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Kedalaman efek miring (derajat). */
  intensity?: number;
};

/**
 * Aceternity UI — 3D Card Effect (AnimatedCard).
 * Kartu mengikuti posisi kursor dengan rotasi 3D + sorotan cahaya.
 * https://ui.aceternity.com/components/3d-card-effect
 */
export function AnimatedCard({
  children,
  className,
  intensity = 9,
}: AnimatedCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const spring = { stiffness: 220, damping: 26, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], [`${intensity}deg`, `-${intensity}deg`]),
    spring,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], [`-${intensity}deg`, `${intensity}deg`]),
    spring,
  );

  const glareX = useTransform(pointerX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(pointerY, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(320px circle at ${glareX} ${glareY}, rgba(255,255,255,0.22), transparent 65%)`;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set((event.clientX - bounds.left) / bounds.width);
    pointerY.set((event.clientY - bounds.top) / bounds.height);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className={cn("group h-full", className)}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full rounded-2xl"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.div>
    </div>
  );
}
