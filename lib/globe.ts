/*
 * Orthographic globe projection — the shared math behind the "Meridian" motif
 * used by both the hero background and the coverage panel. Pure and
 * deterministic (no time/random), so it renders at build time inside server
 * components. Geometry is passed in, so each surface can size its own globe.
 */
export interface GlobeConfig {
  /** Screen centre of the globe. */
  cx: number;
  cy: number;
  /** Radius in SVG units. */
  r: number;
  /** Latitude the viewer looks down onto (deg). Positive tilts toward N pole. */
  lat0?: number;
  /** Central longitude facing the viewer (deg). */
  lon0?: number;
}

export interface GeoPoint {
  lat: number;
  lon: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  /** True when the point sits on the visible hemisphere. */
  visible: boolean;
}

const D2R = Math.PI / 180;

export function createGlobe(config: GlobeConfig) {
  const { cx, cy, r, lat0 = 20, lon0 = 15 } = config;
  const p0 = lat0 * D2R;
  const sinP0 = Math.sin(p0);
  const cosP0 = Math.cos(p0);

  function project(lat: number, lon: number): ProjectedPoint {
    const phi = lat * D2R;
    const lam = (lon - lon0) * D2R;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);
    const cosLam = Math.cos(lam);
    // cos of angular distance from projection centre → visibility (front if > 0).
    const cosc = sinP0 * sinPhi + cosP0 * cosPhi * cosLam;
    const x = r * cosPhi * Math.sin(lam);
    const y = r * (cosP0 * sinPhi - sinP0 * cosPhi * cosLam);
    return { x: cx + x, y: cy - y, visible: cosc >= -0.02 };
  }

  /** Build an SVG path for a graticule line, breaking where it wraps behind. */
  function line(points: GeoPoint[]): string {
    let d = "";
    let pen = false;
    for (const pt of points) {
      const pr = project(pt.lat, pt.lon);
      if (!pr.visible) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${pr.x.toFixed(1)} ${pr.y.toFixed(1)} `;
      pen = true;
    }
    return d.trim();
  }

  function parallel(lat: number, step = 3): string {
    const pts: GeoPoint[] = [];
    for (let lon = -180; lon <= 180; lon += step) pts.push({ lat, lon });
    return line(pts);
  }

  function meridian(lon: number, step = 3): string {
    const pts: GeoPoint[] = [];
    for (let lat = -90; lat <= 90; lat += step) pts.push({ lat, lon });
    return line(pts);
  }

  /**
   * A lofted corridor arc between two geo points: a quadratic curve bowed away
   * from the globe centre so it reads as a route arcing over the surface.
   * Returns null if either endpoint is on the far side.
   */
  function arc(a: GeoPoint, b: GeoPoint, lift = 0.22): string | null {
    const pa = project(a.lat, a.lon);
    const pb = project(b.lat, b.lon);
    if (!pa.visible || !pb.visible) return null;
    const mx = (pa.x + pb.x) / 2;
    const my = (pa.y + pb.y) / 2;
    // Outward normal from the globe centre through the midpoint.
    let nx = mx - cx;
    let ny = my - cy;
    const len = Math.hypot(nx, ny) || 1;
    nx /= len;
    ny /= len;
    const dist = Math.hypot(pb.x - pa.x, pb.y - pa.y);
    const push = dist * lift + 18;
    const qx = mx + nx * push;
    const qy = my + ny * push;
    return `M${pa.x.toFixed(1)} ${pa.y.toFixed(1)} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${pb.x.toFixed(1)} ${pb.y.toFixed(1)}`;
  }

  return { cx, cy, r, project, parallel, meridian, arc };
}

/** Format a lat/lon as a mono coordinate readout, e.g. "25.2°N 55.3°E". */
export function formatCoord({ lat, lon }: GeoPoint): string {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(1)}°${ns} ${Math.abs(lon).toFixed(1)}°${ew}`;
}
