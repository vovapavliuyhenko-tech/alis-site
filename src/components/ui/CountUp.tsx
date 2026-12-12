"use client";
// Число «набегает» от 0 до значения, когда попадает в кадр (как «500 ₽» в блоке «Комплимент»
// на главной). Без JS и при «уменьшении движения» сразу показывает итоговое число.
import { useEffect, useRef, useState } from "react";

export default function CountUp({ to, duration = 1400, locale, suffix = "" }: { to: number; duration?: number; locale?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        setN(0);
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{locale ? to.toLocaleString(locale) : to}{suffix}</span>
      <span aria-hidden>{locale ? n.toLocaleString(locale) : n}{suffix}</span>
    </span>
  );
}
