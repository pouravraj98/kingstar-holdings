import { cn } from "@/lib/utils";

// Compact circular meridian emblem — a ring of nodes with a verdigris globe arc.
// Token-driven so it tracks the brand palette.
export function LogoEmblem({ className }: { className?: string }) {
  const dots = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return { x: 24 + Math.cos(a) * 18, y: 24 + Math.sin(a) * 18 };
  });
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("shrink-0", className)}
      fill="none"
      aria-hidden
    >
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="1.7" fill="var(--brass)" />
      ))}
      <circle cx="24" cy="24" r="11" fill="none" stroke="var(--verdigris)" strokeWidth="1.5" />
      <path
        d="M13 24 H35 M24 13 C 30 18, 30 30, 24 35 M24 13 C 18 18, 18 30, 24 35"
        stroke="var(--verdigris)"
        strokeWidth="1.2"
        strokeOpacity="0.7"
        fill="none"
      />
    </svg>
  );
}
