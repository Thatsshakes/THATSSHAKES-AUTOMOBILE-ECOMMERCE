"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WORD = "ThatsshakesExpress";

export default function FooterWordmark() {
  const rootRef = useRef(null);

  // This controls letters that slide up from behind the bottom edge when my footer scrolls into view
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".wm-letter", {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.04,
        ease: "power4.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 95%", once: true },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    // My window wrapper in which everything outside its height is cropped
    <div
      ref={rootRef}
      aria-hidden="true"
      className="mt-10 h-[10vw] select-none overflow-hidden"
    >
      <div className="whitespace-nowrap text-center text-[15vw] font-black normal-case leading-[0.8] tracking-[-0.05em] text-orange-500">
        {WORD.split("").map((letter, i) => (
          <span key={i} className="wm-letter inline-block">
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}

