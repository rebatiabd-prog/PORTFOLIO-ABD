import { useEffect, useRef, useState } from "react";

interface RevealHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealHeading({ children, className = "" }: RevealHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="overflow-hidden pb-1">
      <h2
        className={`font-display text-4xl font-extrabold uppercase tracking-tight text-neutral-50 sm:text-5xl ${
          visible ? "animate-text-reveal" : "translate-y-full opacity-0"
        } ${className}`}
      >
        {children}
      </h2>
    </div>
  );
}
