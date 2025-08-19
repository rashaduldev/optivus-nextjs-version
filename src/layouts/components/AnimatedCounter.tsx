'use client';
import { useEffect, useState } from "react";

const AnimatedCounter = ({ target, className = "", duration = 1000 }: { target: number; className?: string; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    let incrementTime = Math.abs(Math.floor(duration / end));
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