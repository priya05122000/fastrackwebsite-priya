/**
 * Small decorative marks (a faint dot grid, an outlined square and a short bar) for the empty sides of a
 * narrowed section. Purely visual: hidden from assistive tech and below the `xl` breakpoint, where there is
 * no spare space. The parent <Section> must be `relative overflow-hidden` (Section already is `relative`).
 */
export default function SectionDecor({ side = "both" }: { side?: "left" | "right" | "both" }) {
  return (
    <>
      {side !== "right" && (
        <div aria-hidden className="pointer-events-none absolute top-16 left-0 hidden xl:block">
          <div
            className="size-32 text-primary/25"
            style={{ backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)", backgroundSize: "16px 16px" }}
          />
          <div className="mt-6 ml-10 h-1 w-12 bg-primary/30" />
        </div>
      )}
      {side !== "left" && (
        <div aria-hidden className="pointer-events-none absolute right-0 bottom-16 hidden xl:block">
          <div className="mr-10 ml-auto size-14 border-2 border-primary/20" />
          <div
            className="mt-6 size-32 text-primary/25"
            style={{ backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)", backgroundSize: "16px 16px" }}
          />
        </div>
      )}
    </>
  );
}
