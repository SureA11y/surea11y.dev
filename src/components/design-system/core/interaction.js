/* Shared interaction state for the inline-styled controls.
   Hover and press are colour changes only — never opacity, never a shadow,
   never a transform. Returns handlers plus the current state key. */
import React from "react";

export function useInteraction(disabled) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);

  const handlers = disabled
    ? {}
    : {
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => { setHover(false); setPress(false); },
        onMouseDown: () => setPress(true),
        onMouseUp: () => setPress(false),
        onTouchStart: () => setPress(true),
        onTouchEnd: () => setPress(false),
        onKeyDown: (e) => { if (e.key === " " || e.key === "Enter") setPress(true); },
        onKeyUp: () => setPress(false),
      };

  const state = disabled ? "disabled" : press ? "press" : hover ? "hover" : "rest";
  return { state, hover, press, handlers };
}

/* Picks rest / hover / press out of a variant table in one call. */
export function pick(table, variant, state) {
  const v = table[variant] || {};
  if (state === "hover") return { ...v.rest, ...v.hover };
  if (state === "press") return { ...v.rest, ...v.press };
  return v.rest;
}
