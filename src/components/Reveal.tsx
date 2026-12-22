"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "section";
}

export function Reveal({ children, className = "", id, as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const combinedClass = `reveal ${visible ? "visible" : ""} ${className}`.trim();

  if (as === "section") {
    return (
      <section
        id={id}
        ref={ref as React.RefObject<HTMLElement & HTMLDivElement>}
        className={combinedClass}
      >
        {children}
      </section>
    );
  }

  return (
    <div id={id} ref={ref} className={combinedClass}>
      {children}
    </div>
  );
}
