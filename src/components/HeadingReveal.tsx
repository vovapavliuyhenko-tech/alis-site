"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function HeadingReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("section-enter");
      }
    });
    const elements = document.querySelectorAll("main .r-reveal, main h2:not(.sr-only), main .block-label");
    for (const element of elements) {
      if (!element.parentElement?.closest(".r-reveal") && element.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(element);
      }
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
