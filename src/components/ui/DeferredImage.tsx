"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";

// Native lazy loading may fetch several screens ahead. Only use this for
// below-fold images whose dimensions are already reserved by CSS.
export default function DeferredImage(props: ComponentPropsWithoutRef<"img">) {
  const box = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setNear(true);
    }, { rootMargin: "360px 240px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // eslint-disable-next-line @next/next/no-img-element
  const image = <img decoding="async" {...props} alt={props.alt ?? ""} />;
  return near ? image : (
    <>
      <span ref={box} aria-hidden="true" data-image-placeholder className={"block " + props.className} style={props.style} />
      <noscript>{image}</noscript>
    </>
  );
}
