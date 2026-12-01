"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full bg-fg text-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground"
    >
      <ArrowUp size={18} strokeWidth={1.7} aria-hidden="true" />
    </button>
  );
}
