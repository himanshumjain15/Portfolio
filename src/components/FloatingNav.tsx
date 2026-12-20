"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { navItems } from "@/data/portfolio";

/** Centered, floating pill nav. A white pill slides to the section in view. */
export function FloatingNav() {
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    // At the very bottom, the last section is active even if it is short.
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      setActive(navItems.length - 1);
      return;
    }
    let current = 0;
    navItems.forEach((item, i) => {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i;
    });
    setActive(current);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const measure = useCallback(() => {
    const el = itemRefs.current[active];
    if (!el) return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth });
    // Keep the active item visible when the nav scrolls horizontally on phones.
    const list = listRef.current;
    if (list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <nav
      aria-label="Sections"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-24px)]"
    >
      <div
        ref={listRef}
        className="no-scrollbar relative flex items-center gap-1 p-1 rounded-full overflow-x-auto bg-white/[0.06] border border-white/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
      >
        {pill && (
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ left: pill.left, width: pill.width }}
          />
        )}
        {navItems.map((item, i) => (
          <a
            key={item.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            href={`#${item.id}`}
            aria-current={i === active ? "true" : undefined}
            className={`relative z-10 whitespace-nowrap px-3 sm:px-4 py-2 rounded-full text-[13px] sm:text-[14px] font-semibold transition-colors duration-200 ${
              i === active ? "text-[#0F1623]" : "text-white/75 hover:text-white"
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
