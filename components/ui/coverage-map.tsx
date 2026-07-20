import { cn } from "@/lib/utils";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { createGlobe, formatCoord, type GeoPoint } from "@/lib/globe";

/**
 * CoverageMap — the "Meridian" globe: an orthographic world sphere with a
 * trade-corridor network arcing across it, in the Ledger & Meridian language
 * (ink panel, verdigris graticule + arcs, brass accents, mono coordinate
 * readouts). Pure SVG computed from lib/globe — no raster asset, fully themed
 * by tokens. Hubs are representative network nodes shown as coordinates, not
 * claimed offices.
 */
interface CoverageMapProps {
  className?: string;
}

const VW = 800;
const VH = 440;

const globe = createGlobe({ cx: 512, cy: 220, r: 182, lat0: 22, lon0: 12 });

// Representative corridor hubs on the visible hemisphere.
const HUB: Record<string, GeoPoint> = {
  gulf: { lat: 25.2, lon: 55.3 },
  london: { lat: 51.5, lon: -0.1 },
  istanbul: { lat: 41.0, lon: 28.9 },
  mumbai: { lat: 19.0, lon: 72.8 },
  singapore: { lat: 1.3, lon: 103.8 },
  lagos: { lat: 6.5, lon: 3.4 },
  nairobi: { lat: -1.3, lon: 36.8 },
};

// Hub-and-spoke from the Gulf crossroads + a couple of mesh links.
const ROUTES: [GeoPoint, GeoPoint][] = [
  [HUB.gulf, HUB.london],
  [HUB.gulf, HUB.mumbai],
  [HUB.gulf, HUB.singapore],
  [HUB.gulf, HUB.lagos],
  [HUB.gulf, HUB.nairobi],
  [HUB.gulf, HUB.istanbul],
  [HUB.london, HUB.istanbul],
  [HUB.mumbai, HUB.singapore],
];

const arcs = ROUTES.map((r) => globe.arc(r[0], r[1])).filter(Boolean) as string[];

const nodes = Object.entries(HUB)
  .map(([key, geo]) => ({ key, geo, ...globe.project(geo.lat, geo.lon) }))
  .filter((n) => n.visible);

// A few nodes carry a mono coordinate label; nudge so labels stay in frame.
const labelled: Record<string, { dx: number; dy: number; anchor: "start" | "end" }> = {
  london: { dx: -12, dy: -12, anchor: "end" },
  mumbai: { dx: 12, dy: 20, anchor: "start" },
  singapore: { dx: 12, dy: 16, anchor: "start" },
  lagos: { dx: -12, dy: 16, anchor: "end" },
};

// Meridians/parallels for the graticule.
const parallels = [-60, -30, 0, 30, 60].map((lat) => globe.parallel(lat));
const meridians = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) =>
  globe.meridian(lon)
);

export function CoverageMap({ className }: CoverageMapProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius)] border border-border bg-ink-2",
        className
      )}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        className="h-auto w-full"
        role="img"
        aria-label="Global trade-corridor network across a stylised world globe"
      >
        <defs>
          <pattern id="cov-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path
              d="M44 0 L0 0 0 44"
              fill="none"
              stroke="var(--paper)"
              strokeOpacity="0.05"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="cov-glow" cx="0.62" cy="0.4" r="0.6">
            <stop stopColor="var(--verdigris)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--verdigris)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cov-sphere" cx="0.36" cy="0.3" r="0.85">
            <stop stopColor="color-mix(in oklch, var(--verdigris) 12%, transparent)" />
            <stop offset="0.55" stopColor="transparent" />
            <stop offset="1" stopColor="color-mix(in oklch, black 45%, transparent)" />
          </radialGradient>
          <clipPath id="cov-clip">
            <circle cx={globe.cx} cy={globe.cy} r={globe.r} />
          </clipPath>
        </defs>

        <rect width={VW} height={VH} fill="url(#cov-grid)" />
        <rect width={VW} height={VH} fill="url(#cov-glow)" />

        {/* Globe */}
        <circle
          cx={globe.cx}
          cy={globe.cy}
          r={globe.r}
          fill="color-mix(in oklch, var(--ink) 60%, black)"
          stroke="color-mix(in oklch, var(--paper) 16%, transparent)"
          strokeWidth="1"
        />
        <g clipPath="url(#cov-clip)">
          <g
            fill="none"
            stroke="var(--verdigris)"
            strokeOpacity="0.28"
            strokeWidth="1"
          >
            {parallels.map((d, i) => (
              <path key={`p${i}`} d={d} />
            ))}
            {meridians.map((d, i) => (
              <path key={`m${i}`} d={d} />
            ))}
          </g>
          <circle cx={globe.cx} cy={globe.cy} r={globe.r} fill="url(#cov-sphere)" />
        </g>

        {/* Corridor arcs */}
        <g fill="none" strokeLinecap="round">
          {arcs.map((d, i) => (
            <g key={`a${i}`}>
              <path d={d} stroke="var(--brass)" strokeOpacity="0.16" strokeWidth="3" />
              <path
                d={d}
                stroke="var(--verdigris)"
                strokeOpacity="0.75"
                strokeWidth="1.4"
                strokeDasharray="1 7"
                className="ks-flow"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            </g>
          ))}
        </g>

        {/* Hub nodes */}
        <g>
          {nodes.map((n, i) => {
            const isCenter = n.key === "gulf";
            const tone = isCenter ? "var(--brass)" : "var(--verdigris)";
            return (
              <g key={n.key}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="6"
                  fill="none"
                  stroke={tone}
                  strokeOpacity="0.5"
                  className="ks-node-pulse"
                  style={{ animationDelay: `${i * 0.4}s` }}
                />
                <circle cx={n.x} cy={n.y} r={isCenter ? 4.5 : 3.5} fill={tone} />
              </g>
            );
          })}
        </g>

        {/* Coordinate readouts */}
        <g
          fill="color-mix(in oklch, var(--paper) 55%, transparent)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.5"
        >
          {nodes
            .filter((n) => labelled[n.key])
            .map((n) => {
              const l = labelled[n.key];
              return (
                <text
                  key={`t${n.key}`}
                  x={n.x + l.dx}
                  y={n.y + l.dy}
                  textAnchor={l.anchor}
                >
                  {formatCoord(n.geo)}
                </text>
              );
            })}
        </g>

        {/* Corner index marks */}
        <g stroke="var(--verdigris)" strokeWidth="1.5" opacity="0.6">
          <path d="M28 28 h18 M28 28 v18" />
          <path d={`M${VW - 28} ${VH - 28} h-18 M${VW - 28} ${VH - 28} v-18`} />
        </g>
      </svg>

      <div className="absolute left-4 top-4">
        <LedgerAnnotation>Trade corridor network</LedgerAnnotation>
      </div>
    </div>
  );
}
