"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide scroll reveal.
 *
 * Marks page sections, grid items and anything with `data-reveal` and fades
 * them in as they enter the viewport. Uses data attributes (not classes) so
 * React re-renders never wipe the state. Opt out a subtree with
 * `data-no-reveal`. Respects prefers-reduced-motion.
 *
 * Optional per-element tuning:
 *   data-reveal="up" | "left" | "right" | "zoom" | "fade"   (default "up")
 *   data-reveal-delay="150"                                  (ms)
 */
const SELECTOR = [
  "main section",
  "main section .grid > *",
  "main section ul > li",
  "[data-reveal]",
].join(",");

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 5;

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      document.documentElement.removeAttribute("data-reveal-ready");
      return;
    }
    document.documentElement.setAttribute("data-reveal-ready", "");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.rv = "in";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    const register = (root: ParentNode) => {
      const nodes = root.querySelectorAll<HTMLElement>(SELECTOR);
      nodes.forEach((el) => {
        if (el.dataset.rv || el.closest("[data-no-reveal]")) return;

        // Stagger siblings inside the same grid/list.
        const parent = el.parentElement;
        if (
          !el.dataset.revealDelay &&
          parent &&
          (parent.classList.contains("grid") || parent.tagName === "UL")
        ) {
          const index = Array.prototype.indexOf.call(parent.children, el);
          el.style.transitionDelay = `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`;
        } else if (el.dataset.revealDelay) {
          el.style.transitionDelay = `${Number(el.dataset.revealDelay)}ms`;
        }

        el.dataset.rv = "out";
        io.observe(el);
      });
    };

    register(document);

    // Content rendered later (readings, drawn cards, client navigation).
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const el = node as HTMLElement;
          if (el.parentElement) register(el.parentElement);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Fast scrolls / anchor jumps can skip past an element without it ever
    // intersecting; reveal anything that is already above the viewport bottom.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      const limit = window.innerHeight;
      document.querySelectorAll<HTMLElement>('[data-rv="out"]').forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
          el.dataset.rv = "in";
          io.unobserve(el);
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
