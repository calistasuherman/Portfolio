"use client";
import { useEffect, useRef, useState } from "react";

export function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    /* Reduced motion: show at once, no fade. The data-reveal pages do
       the same via the gate script; this is the React equivalent. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    let obs: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;
    const start = () => {
      obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs?.disconnect(); } },
        { threshold }
      );
      obs.observe(el);
    };
    /* The site loading screen holds these reveals back: while it is
       up (html.loader-active), wait for it to leave before observing,
       so the fade plays as the loader fades out instead of finishing
       unseen behind it. */
    if (document.documentElement.classList.contains("loader-active")) {
      mo = new MutationObserver(() => {
        if (!document.documentElement.classList.contains("loader-active")) {
          mo?.disconnect();
          start();
        }
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    } else {
      start();
    }
    return () => { obs?.disconnect(); mo?.disconnect(); };
  }, [threshold]);
  return { ref, visible, reduced };
}

export function Reveal({
  children,
  className = "",
  style,
  direction = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  direction?: "up" | "left" | "right";
  delay?: number;
}) {
  const { ref, visible, reduced } = useReveal();
  const translateMap = {
    up: "translateY(26px)",
    left: "translateX(-26px)",
    right: "translateX(26px)",
  };
  /* Site-wide reveal timing, matching the waitlist exactly: 1.15s,
     the same ease, a 26px rise, stagger via delay. */
  const transition = reduced
    ? "none"
    : `opacity 1.15s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 1.15s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0,0)" : translateMap[direction],
        transition,
      }}
    >
      {children}
    </div>
  );
}
