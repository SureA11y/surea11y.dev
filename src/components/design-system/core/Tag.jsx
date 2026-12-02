import React from "react";
import { useInteraction } from "./interaction.js";

/* Tags are outlined, never filled, in every state — a filled pill in this
   system reads as a ResultBadge. `pressed` (a real toggle, e.g. a filter
   chip) borrows the same rest/hover/press colour-only language as Button,
   plus one more layer for "on".

   "On" is a DOUBLE RING: the outline thickens from 1px to 3px via an inset
   shadow, and the label goes to 700. Neither cue is hue, and neither reflows —
   the shadow is inset and the face is monospaced, so a row of chips cannot
   shift as it is toggled. Accent is the fourth, redundant cue, not the signal.
   A 1px and a 3px outline stay unmistakable in greyscale and in print.

   No check glyph: the check belongs to the mark and to `pass`, and a chip is
   not a result. Because "on" is a thick ring, focus must stay OUTSIDE the box —
   2px --focus-ring at 2px offset, never inset. */
const TONES = {
  neutral: { color: "var(--text-muted)", border: "var(--border-strong)" },
  accent:  { color: "var(--accent)", border: "var(--accent)" },
  accent2: { color: "var(--accent-2)", border: "var(--accent-2)" },
};

export function Tag({ children, tone = "neutral", onRemove, pressed, onClick, marker = false, style, ...rest }) {
  const isToggle = pressed !== undefined;
  const { state, handlers } = useInteraction(false);
  const t = TONES[tone] || TONES.neutral;

  const restStyle = { color: t.color, borderColor: t.border, background: "transparent" };
  const hoverStyle = { background: "var(--surface-hover)" };
  const pressedStyle = {
    color: "var(--text-strong)",
    borderColor: "var(--accent)",
    boxShadow: "inset 0 0 0 2px var(--accent)",
    fontWeight: 700,
  };

  const visual = isToggle
    ? { ...restStyle, ...(state === "hover" ? hoverStyle : null), ...(pressed ? pressedStyle : null) }
    : restStyle;

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--space-2)",
    padding: "5px 10px",
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-xs)",
    lineHeight: 1.3,
    border: "1px solid transparent",
    borderRadius: "var(--radius-sm)",
    transition: isToggle
      ? "background var(--duration-instant) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)"
      : undefined,
    ...visual,
    ...style,
  };

  if (isToggle) {
    /* The marker slot is reserved in both states, so turning a chip on never
       moves the label. Opt in for stacked columns, where the markers align on
       one axis and the column scans faster than rings do. */
    const bar = marker ? (
      <i aria-hidden="true" style={{
        width: 3, height: 11, flex: "none", borderRadius: 1, marginRight: -2,
        background: pressed ? "var(--accent)" : "transparent",
      }} />
    ) : null;
    return (
      <button
        type="button"
        aria-pressed={pressed}
        onClick={onClick}
        style={{ ...base, cursor: "pointer" }}
        {...handlers}
        {...rest}
      >
        {bar}
        {children}
      </button>
    );
  }

  return (
    <span style={base} {...rest}>
      {children}
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove"
          style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", padding: 0, lineHeight: 1, fontSize: "var(--text-sm)" }}
        >
          &times;
        </button>
      ) : null}
    </span>
  );
}
