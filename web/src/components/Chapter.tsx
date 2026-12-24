/**
 * A chapter of the home page story, written in the margin hand. The running
 * line (StoryThread) finds these by `data-chapter` and ties itself to them.
 * Pass `anchor={false}` when the marker sits inside a sticky stage and a
 * separate static anchor marks its place for the line.
 */
export function Chapter({
  n,
  children,
  anchor = true,
  className = "",
}: {
  n: number;
  children: React.ReactNode;
  anchor?: boolean;
  className?: string;
}) {
  return (
    <p data-chapter={anchor ? n : undefined} className={`chapter-mark note text-[1.1rem] text-leaf ${className}`}>
      {n}. {children}
    </p>
  );
}
