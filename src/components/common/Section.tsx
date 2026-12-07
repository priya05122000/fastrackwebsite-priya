import React, { forwardRef } from "react";
import { GUTTER_X } from "@/src/lib/layout";

type SectionWidth = "wide" | "narrow" | "full";
/** Vertical padding presets, defined as utilities in globals.css. */
export type SectionSpacing = "default" | "none";
export type SectionPaddingX = "default" | "reduced" | "gutter" | "none";

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** "wide" (default) and "narrow" are centred max-widths; "full" spans the viewport. */
    width?: SectionWidth;
    /** Vertical padding: "default" is the shared section padding (py-12 → md:py-16 → lg:py-20). */
    spacing?: SectionSpacing;
    /** Horizontal padding: "default" (standard), "reduced" (tighter), "gutter" (same as the navbar), "none". */
    paddingX?: SectionPaddingX;
    /** Scroll targets (e.g. `data-destination-order`) read by SectionScroller. */
    [key: `data-${string}`]: string | number | undefined;
}

const widthClasses: Record<SectionWidth, string> = {
    wide: "max-w-[95%] sm:max-w-156 lg:max-w-232 xl:max-w-300",
    narrow: "max-w-[95%] sm:max-w-156 lg:max-w-200 xl:max-w-232",
    full: "w-full",
};

export const spacingClasses: Record<SectionSpacing, string> = {
    default: "section-y",
    none: "",
};

/** Horizontal padding: `outer` sits on <section>, `inner` on the width container. */
export const paddingXClasses: Record<SectionPaddingX, { outer: string; inner: string }> = {
    default: { outer: "px-6 sm:px-4", inner: "px-0 md:px-4 lg:px-12 xl:px-0" },
    reduced: { outer: "px-4", inner: "px-0" },
    gutter: { outer: GUTTER_X, inner: "px-0" },
    none: { outer: "", inner: "" },
};

const Section = forwardRef<HTMLDivElement | null, SectionProps>(
    ({ children, className = '', id, style, width = "wide", spacing = "none", paddingX = "default", ...dataAttrs }, ref) => {
        const px = paddingXClasses[paddingX];
        return (
            <section
                className={`relative ${px.outer} ${spacingClasses[spacing]} ${className}`}
                id={id}
                style={style}
                {...dataAttrs}
            >
                <div
                    ref={ref}
                    className={`${widthClasses[width]} mx-auto ${px.inner} h-full`}
                >
                    {children}
                </div>
            </section>
        );
    }
);

Section.displayName = "Section";

export default Section;
