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
        className={`font-display text-[clamp(1.45rem,6.2vw,3rem)] font-extrabold uppercase leading-[1.1] tracking-tight text-neutral-50 break-words ${
          visible ? "animate-text-reveal" : "translate-y-full opacity-0"
        } ${className}`}
      >
        {children}
      </h2>
    </div>
  );
}
