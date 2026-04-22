import { useState, useEffect, useRef } from "react";

/**
 * Animated number counter that triggers on viewport intersection.
 * @param {number} end — target number
 * @param {string} [suffix=""] — text after number (e.g. "+")
 */
export default function AnimCounter({ end, suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let current = 0;
          const step = Math.ceil(end / 35);
          const timer = setInterval(() => {
            current += step;
            if (current >= end) {
              setVal(end);
              clearInterval(timer);
            } else {
              setVal(current);
            }
          }, 25);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}
