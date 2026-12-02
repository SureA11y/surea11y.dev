import React from "react";
import { useInteraction, pick } from "./interaction.js";

/* One height scale for every control in the system, shared with IconButton:
   sm 36 · md 44 · lg 52. Padding is horizontal only — the height is the height,
   and the label is centred by flex. */
const BOX = { sm: 36, md: 44, lg: 52 };
const PAD = { sm: "0 14px", md: "0 18px", lg: "0 24px" };
const FS = { sm: "var(--text-sm)", md: "var(--text-base)", lg: "var(--text-md)" };

/* Every variant declares all three states. Hover and press are colour only:
   no opacity fade, no shadow, no lift, no shrink. */
const VARIANTS = {
  primary: {
    rest:  { background: "var(--accent)", color: "var(--accent-contrast)", borderColor: "transparent" },
    hover: { background: "var(--accent-hover)" },
    press: { background: "var(--accent-press)" },
  },
  secondary: {
    rest:  { background: "var(--accent-2)", color: "var(--accent-2-contrast)", borderColor: "transparent" },
    hover: { background: "var(--accent-2-hover)" },
    press: { background: "var(--accent-2-press)" },
  },
  outline: {
    rest:  { background: "transparent", color: "var(--text-strong)", borderColor: "var(--border-strong)" },
    hover: { background: "var(--surface-hover)", borderColor: "var(--text-muted)" },
    press: { background: "var(--surface-press)", borderColor: "var(--text-muted)" },
  },
  ghost: {
    rest:  { background: "transparent", color: "var(--text-body)", borderColor: "transparent" },
    hover: { background: "var(--surface-hover)", color: "var(--text-strong)" },
    press: { background: "var(--surface-press)", color: "var(--text-strong)" },
  },
  danger: {
    rest:  { background: "var(--danger-solid)", color: "#FFFFFF", borderColor: "transparent" },
    hover: { background: "var(--danger-solid-hover)" },
    press: { background: "var(--danger-solid-press)" },
  },
};

export function Button({
  variant = "primary",
  size = "sm",
  as = "button",
  disabled = false,
  fullWidth = false,
  mono = true,
  children,
  style,
  ...rest
}) {
  const Tag = as;
  const { state, handlers } = useInteraction(disabled);

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    boxSizing: "border-box",
    height: BOX[size],
    width: fullWidth ? "100%" : undefined,
    padding: PAD[size],
    fontFamily: mono ? "var(--font-mono)" : "var(--font-display)",
    fontSize: FS[size],
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: 0,
    borderRadius: "var(--radius-sm)",
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.42 : 1,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard)",
  };

  return (
    <Tag
      disabled={as === "button" ? disabled : undefined}
      aria-disabled={disabled || undefined}
      style={{ ...base, ...pick(VARIANTS, variant, state), ...style }}
      {...handlers}
      {...rest}
    >
      {children}
    </Tag>
  );
}
