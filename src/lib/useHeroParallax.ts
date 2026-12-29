"use client";
import { useEffect, type RefObject } from "react";

const K = 0.84;

export function useHeroParallax(img: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = img.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Сохраняем исходное кадрирование фотографий.
    if (el instanceof HTMLImageElement && matchMedia("(pointer: fine)").matches) el.style.height = "130%";
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      // Пока обложка на экране — двигаем; дальше не трогаем
      if (y <= window.innerHeight * 1.2) el.style.setProperty("transform", `translate3d(0, ${y * K}px, 0)`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [img]);
}
