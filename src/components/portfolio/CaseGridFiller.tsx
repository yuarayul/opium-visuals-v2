import { Link } from "@tanstack/react-router";

/**
 * Fills the empty cell a two-column case grid leaves when it holds an odd number of cards.
 * Only renders from md up, where the grid has two columns.
 */
export function CaseGridFiller({ count }: { count: number }) {
  if (count % 2 === 0) return null;
  return (
    <div className="hidden flex-col justify-between gap-8 border-b-2 border-ink-black bg-ink-black p-6 text-off-white md:flex md:p-12">
      <p className="text-xs font-black text-brutalist-pink">NEXT CASE STUDY</p>
      <div>
        <h3 className="text-4xl font-black leading-[0.9] lg:text-6xl">YOUR BRAND, EVENT OR RECORD.</h3>
        <p className="mt-5 max-w-sm text-sm font-bold leading-snug opacity-90">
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
