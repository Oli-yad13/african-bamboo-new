import type { Ref } from "react";
import { inkFull } from "./ink";
import { OFF, connectors, notes, sheet, strokes, type Rect } from "./scene";

type Props = {
  ref?: Ref<SVGSVGElement>;
  /** Part of the sheet to show. Defaults to the whole sheet. */
  frame?: Rect;
  /**
   * "line": plain centre lines, for the first paint and for no script; the
   * story replaces them with pen strokes as it draws. "ink": finished pen
   * strokes, for the still version.
   */
  mode?: "line" | "ink";
  className?: string;
};

const pad = 40;

/**
 * The sketchbook sheet: every chapter drawn on its own island, moved into
 * place, with the orange flow between them underneath.
 */
export function Drawing({ ref, frame, mode = "line", className }: Props) {
  const r = frame ?? sheet;
  const ink = mode === "ink";
  const view = `${r.x0 - pad} ${r.y0 - pad} ${r.x1 - r.x0 + pad * 2} ${r.y1 - r.y0 + pad * 2}`;
  return (
    <svg
      ref={ref}
      className={className ?? "drawing"}
      viewBox={view}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {connectors.map((c, i) => (
        <path key={`c${i}`} d={ink ? inkFull(c.ink) : c.d} data-c={i} className={ink ? "pen inked t-orange" : "pen t-orange"} />
      ))}
      {OFF.map((o, ch) => (
        <g key={ch} transform={`translate(${o[0]} ${o[1]})`}>
          {strokes.map((s, k) => {
            if (s.ch !== ch) return null;
            const tone = s.tone ? ` t-${s.tone}` : "";
            if (s.mask) return <path key={k} d={s.d} data-k={k} className="paper" />;
            if (s.ink) return <path key={k} d={s.d} data-k={k} className="dot" />;
            const pen = (
              <path
                key={`p${k}`}
                d={ink && s.pen ? inkFull(s.pen) : s.d}
                data-k={k}
                className={`pen${ink ? " inked" : ""}${s.fine ? " fine" : ""}${tone}`}
              />
            );
            return s.solid ? [<path key={`f${k}`} d={s.d} data-f={k} className="paper" />, pen] : pen;
          })}
          {notes.map((n, i) =>
            n.ch === ch ? (
              <text key={`n${i}`} x={n.x} y={n.y} data-n={i} textAnchor={n.anchor ?? "start"} className={n.tone ? `note t-${n.tone}` : "note"}>
                {n.text}
              </text>
            ) : null,
          )}
        </g>
      ))}
    </svg>
  );
}
