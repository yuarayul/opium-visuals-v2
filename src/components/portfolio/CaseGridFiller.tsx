import { Link } from "@tanstack/react-router";

/**
 * Fills the empty cell a case grid leaves at the end of its last row: two columns from md up,
 * three from lg up. Shows only at the widths where there is exactly one cell to fill.
 */
export function CaseGridFiller({ count }: { count: number }) {
  const fillsTwo = count % 2 === 1;
  const fillsThree = count % 3 === 2;
  if (!fillsTwo && !fillsThree) return null;
  const visibility = `${fillsTwo ? "md:flex" : "md:hidden"} ${fillsThree ? "lg:flex" : "lg:hidden"}`;
  return (
    <div className={`hidden flex-col justify-between gap-8 border-b-2 border-ink-black bg-ink-black p-6 text-off-white md:p-12 ${visibility}`}>
      <p className="text-xs font-black text-brutalist-pink">NEXT CASE STUDY</p>
      <div>
        <h3 className="text-4xl font-black leading-[0.9] lg:text-5xl">YOUR BRAND, EVENT OR RECORD.</h3>
        <p className="mt-5 max-w-sm text-sm font-bold normal-case leading-snug opacity-90">
          Identity systems, event visuals and album direction, built to work across every place people meet you.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center justify-center border-2 border-brutalist-pink bg-brutalist-pink px-6 py-4 text-sm font-black text-ink-black transition-colors hover:bg-off-white hover:border-off-white"
        >
          START A PROJECT →
        </Link>
      </div>
    </div>
  );
}
