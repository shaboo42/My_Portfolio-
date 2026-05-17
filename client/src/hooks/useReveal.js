import { useEffect, useRef } from "react";

// ── Single element reveal ─────────────────────────────
export default function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { threshold = 0.15, delay = 0, ...rest } = options;
    if (delay) el.style.transitionDelay = `${delay}ms`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold, ...rest }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []); // eslint-disable-line

  return ref;
}

// ── Staggered reveal — returns a callback ref factory ─
// Usage: const getRef = useStaggerReveal(count, 90)
//        <div ref={getRef(0)} className="reveal-scale">
export function useStaggerReveal(count, baseDelay = 90, threshold = 0.12) {
  // Store DOM nodes in a plain ref (not an array of refs)
  const nodes = useRef([]);

  useEffect(() => {
    const observers = nodes.current.map((el, i) => {
      if (!el) return null;
      el.style.transitionDelay = `${i * baseDelay}ms`;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("visible");
            observer.unobserve(el);
          }
        },
        { threshold }
      );

      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, []); // eslint-disable-line

  // Returns a stable callback ref setter for index i
  const getRef = (i) => (el) => {
    nodes.current[i] = el;
  };

  return getRef;
}

// ── Timeline track draw ───────────────────────────────
export function useTimelineDraw() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("drawn");
          observer.unobserve(el);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
