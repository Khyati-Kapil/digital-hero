"use client";

import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type AnimatedCounterProps = {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

export default function AnimatedCounter({
  end,
  prefix = "",
  suffix = "",
  duration = 1.6,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const [value, setValue] = useState(prefersReducedMotion ? end : 0);

  useMotionValueEvent(motionValue, "change", (latest) => {
    setValue(latest);
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const controls = animate(motionValue, end, { duration, ease: "easeOut" });
    return () => controls.stop();
  }, [duration, end, motionValue, prefersReducedMotion]);

  const formatted = useMemo(() => {
    return Math.round(value).toLocaleString("en-US");
  }, [value]);

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
