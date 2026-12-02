import React from "react";
import { RESULT_STATES, stateTone, stateInk } from "./resultStates.js";

/* The glyph on its own. "bare" is the character in the state's tone; "tile" and
   "round" knock it out of a filled shape so it reads as a marker rather than as
   another word; "outline" rings it instead. Small on purpose: at 1em it must not
   compete with the brand mark, which is the one large filled tile in the system. */
export function ResultGlyph({ state = "pass", surface, shape = "tile", size = 16, style, ...rest }) {
  const s = RESULT_STATES[state];
  if (!s) return null;
  const tone = stateTone(s, surface);
  const ink = stateInk(s, surface);
  if (shape === "bare") {
    return <span aria-hidden="true" style={{ color: tone, ...style }} {...rest}>{s.glyph}</span>;
  }
  const outline = shape === "outline";
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: size, height: size, flex: "none",
        borderRadius: shape === "round" ? "50%" : Math.round(size * 0.21875),
        background: outline ? "transparent" : tone,
        border: outline ? "1.5px solid " + tone : "none",
        color: outline ? tone : ink,
        fontFamily: "var(--font-mono)",
        fontSize: Math.round(size * 0.68),
        fontWeight: 700,
        lineHeight: 1,
        ...style,
      }}
      {...rest}
    >
      {s.glyph}
    </span>
  );
}

/* Colour + glyph + word, always all three. */
export function ResultBadge({
  state = "pass",
  surface,
  size = "md",
  count,
  variant = "text",
  /** How the glyph is drawn: knocked out of a filled tile, a circle, ringed, or bare. */
  glyph = "tile",
  style,
  ...rest
}) {
  const s = RESULT_STATES[state];
  if (!s) return null;
  const tone = stateTone(s, surface);
  const ink = stateInk(s, surface);
  const pad = size === "sm" ? "3px 8px" : "6px 11px";
  const font = size === "sm" ? "var(--text-xs)" : "var(--text-sm)";

  const solid = variant === "solid";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        fontFamily: "var(--font-mono)",
        fontSize: font,
        fontWeight: 600,
        lineHeight: 1.2,
        whiteSpace: "nowrap",
        padding: solid ? pad : 0,
        borderRadius: solid ? "var(--radius-sm)" : 0,
        background: solid ? tone : "transparent",
        color: solid ? ink : tone,
        ...style,
      }}
      {...rest}
    >
      {solid || glyph === "bare"
        ? <span aria-hidden="true">{s.glyph}</span>
        : <ResultGlyph state={state} surface={surface} shape={glyph} size={size === "sm" ? 14 : 16} />}
      <span>{s.word}</span>
      {count != null ? <span style={{ opacity: 0.75 }}>{count}</span> : null}
    </span>
  );
}
