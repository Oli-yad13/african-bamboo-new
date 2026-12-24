/** "SIDAMA & OROMIA, ETHIOPIA" → "Sidama & Oromia, Ethiopia" */
export function placeCase(s: string) {
  return s
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\bAnd\b/g, "and");
}

/** Partner groups in the order they are listed. */
export function groupBy<T>(items: T[], key: (t: T) => string) {
  const map = new Map<string, T[]>();
  for (const it of items) {
    const k = key(it);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(it);
  }
  return [...map.entries()];
}

export const audiences = [
  {
    role: "Carbon buyer",
    title: "Carbon buyers",
    line: "High-integrity removal and landscape credits from projects registered with Verra and Isometric.",
  },
  {
    role: "Development partner",
    title: "Development partners",
    line: "Co-design agroforestry, cooperative capacity and soil health programs with the communities we work with.",
  },
  {
    role: "Financier",
    title: "Financiers and investors",
    line: "Back the manufacturing, biochar processing and rural value chains that make restoration self-financing.",
  },
];
