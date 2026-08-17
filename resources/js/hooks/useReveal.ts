/**
 * useReveal – attaches an IntersectionObserver to the returned ref.
 * When the element enters the viewport it gets the "visible" class,
 * triggering the CSS .reveal transition defined in index.css.
 *
 * Usage:
 *   const ref = useReveal();
 *   <section ref={ref} className="reveal"> … </section>
 */
import { useEffect, useRef } from "react";

export function useReveal<T extends HTMLElement = HTMLElement>(
  threshold = 0.2,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el); // animate once
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
