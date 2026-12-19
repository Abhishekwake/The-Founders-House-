"use client";

import { useEffect, useRef } from "react";

interface HeroSpotlightProps {
  targetId: string;
}

export function HeroSpotlight({ targetId }: HeroSpotlightProps) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let nextX = 50;
    let nextY = 38;

    const apply = () => {
      rafId = 0;
      el.style.setProperty("--px", `${nextX}%`);
      el.style.setProperty("--py", `${nextY}%`);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      nextX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      nextY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      if (!rafId) rafId = requestAnimationFrame(apply);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetId]);

  return null;
}

interface MagneticButtonProps {
  href: string;
  className?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export function MagneticButton({
  href,
  className = "",
  target,
  rel,
  children,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.26;
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onPointerLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={`btn-magnetic ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </a>
  );
}
