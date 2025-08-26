"use client";
import { useEffect, useState } from "react";

const AnimatedCounter = ({
  target,
  className = "",
  duration = 1000,
}: {
  target: number;
  className?: string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;
    if (end === 7200) {
      const fixedDuration = 4000;
      const fps = 60;
      const totalSteps = Math.round((fixedDuration / 1000) * fps);
      const stepSize = Math.ceil(end / totalSteps);

      const timer = setInterval(() => {
        start += stepSize;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 1000 / fps);

      return () => clearInterval(timer);
    }
    const incrementTime = Math.abs(Math.floor(duration / end));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span className={className}>{count}</span>;
};

export default AnimatedCounter;
