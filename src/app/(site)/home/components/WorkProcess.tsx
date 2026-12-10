"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import { EQUIPMENT } from "@/src/data/company";

const STEP_MS = 3500;

// Steps are the CNC equipment line.
export default function WorkProcess() {
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);
  const step = EQUIPMENT[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current && !document.hidden) setActive((a) => (a + 1) % EQUIPMENT.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Section spacing="default" className="bg-surface">
      <div
        className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        <Reveal variant="left" className="flex flex-col" childrenMode stagger={0.08}>
          <p className="type-overline text-gray">Engineering &amp; fabrication</p>
          <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">
            Precision engineering &amp; manufacturing expertise
          </h2>
          <p className="type-body-sm mt-6 max-w-lg text-gray">
            From CNC laser cutting and sheet metal bending to punching and laser welding, our
            fabrication equipment supports the production of stainless steel components and
            commercial products to project specifications.
          </p>

          {/* Step bar */}
          <div className="mt-10">
            <div role="tablist" aria-label="Fabrication steps" className="grid grid-cols-4 gap-2">
              {EQUIPMENT.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="work-step-panel"
                  onClick={() => setActive(i)}
                  className="group flex flex-col gap-3 text-left"
                >
                  <span
                    aria-hidden
                    className={`h-0.5 w-full transition-colors duration-500 ${i <= active ? "bg-primary" : "bg-primary/20 group-hover:bg-primary/50"}`}
                  />
                  <span className={`type-overline transition-colors ${i === active ? "text-primary" : "text-gray group-hover:text-primary"}`}>
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
            <p id="work-step-panel" role="tabpanel" aria-live="polite" className="type-body-sm mt-6 min-h-12 text-gray">
              <span className="text-primary">{String(active + 1).padStart(2, "0")} · {step.title}.</span>{" "}
              {step.description}
            </p>
          </div>
        </Reveal>

        <Reveal variant="right" className="relative aspect-4/3 overflow-hidden bg-white">
          {EQUIPMENT.map((item, i) => (
            <Image
              key={item.title}
              src={item.image.src}
              alt={i === active ? item.image.alt : ""}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={`object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
