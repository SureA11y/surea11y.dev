/* The five result states. There are five, and only five — no "warning", no "info".
   Every finding is one of them, and every rendition carries three redundant cues:
   colour, glyph and word. Remove the colour and nothing is lost. */
export const RESULT_STATES = {
  pass:     { tone: "var(--pass)", inkAuto: "var(--pass-ink)", glyph: "\u2713", word: "pass",       onDark: "var(--pass-on-dark)",     onLight: "var(--pass-on-light)",     ink: "var(--green-deep)",  exit: 0 },
  fail:     { tone: "var(--fail)", inkAuto: "var(--fail-ink)", glyph: "\u2715", word: "fail",       onDark: "var(--fail-on-dark)",     onLight: "var(--fail-on-light)",     ink: "#2A0A05",            exit: 1 },
  unknown:  { tone: "var(--unknown)", inkAuto: "var(--unknown-ink)", glyph: "?",       word: "can't tell", onDark: "var(--unknown-on-dark)",  onLight: "var(--unknown-on-light)",  ink: "#241B02",            exit: 0 },
  advisory: { tone: "var(--advisory)", inkAuto: "var(--advisory-ink)", glyph: "!",       word: "advisory",   onDark: "var(--advisory-on-dark)", onLight: "var(--advisory-on-light)", ink: "var(--violet-deep)", exit: 0 },
  na:       { tone: "var(--na)", inkAuto: "var(--na-ink)", glyph: "\u2013", word: "n/a",        onDark: "var(--na-on-dark)",       onLight: "var(--na-on-light)",       ink: "var(--ink-sunken)",  exit: 0 },
};

export const RESULT_ORDER = ["pass", "fail", "unknown", "advisory", "na"];

/* Surface: "dark" | "light" force a surface; anything else inherits from the
   nearest data-surface via the semantic tokens (light is the default). */
export function stateTone(s, surface) {
  return surface === "dark" ? s.onDark : surface === "light" ? s.onLight : s.tone;
}
export function stateInk(s, surface) {
  return surface === "dark" ? s.ink : surface === "light" ? "#FFFFFF" : s.inkAuto;
}
