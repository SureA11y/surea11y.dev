import * as React from "react";

/**
 * An outlined label for rule categories, package scopes and filters.
 *
 * Tags are outlined, never filled — a filled pill in this system reads as a
 * result badge, and results are the only thing allowed to look like that.
 * That holds in every state: `pressed` renders as a real toggle button
 * (`aria-pressed`, filter chips) but stays outlined. "On" is a **double ring** —
 * the outline thickens from 1px to 3px via an inset shadow, and the label goes
 * to 700. Neither cue is hue and neither reflows, so a chip row is stable as it
 * is toggled and the state survives greyscale and print. Accent is a redundant
 * fourth cue, not the signal.
 *
 * No check glyph inside a chip: the check belongs to the mark and to `pass`.
 * Because "on" is a thick ring, focus stays outside the box — 2px
 * `--focus-ring` at 2px offset, never inset.
 */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement | HTMLButtonElement> {
  /** @default "neutral" */
  tone?: "neutral" | "accent" | "accent2";
  /** Renders a remove affordance when provided. Mutually exclusive with `pressed`. */
  onRemove?: (e: React.MouseEvent) => void;
  /**
   * Renders as a toggle button (`<button aria-pressed>`) instead of a static
   * `<span>` — for filter chips and anything else the user turns on/off.
   * Omit entirely for a plain display tag; passing any boolean (including
   * `false`) switches the tag into toggle mode.
   */
  pressed?: boolean;
  /** Toggle-mode click handler. Ignored when `pressed` is not set. */
  onClick?: (e: React.MouseEvent) => void;
  /**
   * Toggle mode only. Adds a 3px accent bar at the leading edge when on, in a
   * slot reserved in both states. Opt in for chips stacked in a column, where
   * the markers align on one axis and scan faster than rings; leave off for a
   * horizontal row. @default false
   */
  marker?: boolean;
  children?: React.ReactNode;
}

export function Tag(props: TagProps): React.ReactElement;
