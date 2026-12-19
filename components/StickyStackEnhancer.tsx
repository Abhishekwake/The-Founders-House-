"use client";

import { useEffect } from "react";

interface StickyStackEnhancerProps {
  containerId: string;
  depsKey: string;
}

export default function StickyStackEnhancer({ containerId, depsKey }: StickyStackEnhancerProps) {
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const desktopMq = window.matchMedia("(min-width: 1025px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const slots = Array.from(container.querySelectorAll<HTMLElement>(".product-stack-slot"));
    const cards = slots
      .map((slot) => slot.querySelector<HTMLElement>(".flagship-card"))
      .filter((el): el is HTMLElement => el !== null);

    const resetCards = () => {
      for (const card of cards) {
        card.style.removeProperty("--stack-scale");
        card.style.removeProperty("--stack-dim");
      }
    };

    if (!desktopMq.matches || reducedMq.matches || cards.length < 2) {
      resetCards();
      return;
    }

    let rafId = 0;
    let inView = false;

    const update = () => {
      rafId = 0;
      if (!desktopMq.matches || reducedMq.matches) {
        resetCards();
        return;
      }

      for (let i = 0; i < slots.length; i++) {
        const card = cards[i];
        if (!card) continue;

        const nextSlot = slots[i + 1];
        if (!nextSlot) {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-dim", "0");
          continue;
        }

        const curRect = slots[i].getBoundingClientRect();
        const nextRect = nextSlot.getBoundingClientRect();
        const cardHeight = Math.max(1, curRect.height);

        // Progress goes 0 -> 1 as next card rises from below current card to overlapping its top
        const overlap = Math.max(0, Math.min(1, (curRect.bottom - nextRect.top) / cardHeight));
        const eased = overlap * overlap * (3 - 2 * overlap); // smoothstep

        const scale = 1 - eased * 0.06;
        const dim = eased * 0.16;

        card.style.setProperty("--stack-scale", scale.toFixed(4));
        card.style.setProperty("--stack-dim", dim.toFixed(4));
      }
    };

    const schedule = () => {
      if (!rafId && inView) {
        rafId = requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) {
          update();
        }
      },
      { rootMargin: "200px 0px 200px 0px", threshold: 0 }
    );

    const onMediaChange = () => {
      if (!desktopMq.matches || reducedMq.matches) {
        resetCards();
      } else {
        update();
      }
    };

    observer.observe(container);
    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    desktopMq.addEventListener("change", onMediaChange);
    reducedMq.addEventListener("change", onMediaChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktopMq.removeEventListener("change", onMediaChange);
      reducedMq.removeEventListener("change", onMediaChange);
      resetCards();
    };
  }, [containerId, depsKey]);

  return null;
}
