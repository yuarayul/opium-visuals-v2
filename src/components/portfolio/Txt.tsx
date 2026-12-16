import { Fragment } from "react";

const PLACEHOLDER_SPLIT = /(\[[^\]]+\])/g;

/**
 * Renders text and outlines any [PLACEHOLDER] part with a dashed border,
 * so unfinished copy is impossible to miss before the site goes live.
 */
export function Txt({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER_SPLIT);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <span key={index} className="placeholder-text" title="Placeholder: replace before going live">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
