import L from "leaflet";

const endpoint =
  "https://routing.openstreetmap.de/routed-car/route/v1/driving/";

export function point(value) {
  const match =
    typeof value === "string" &&
    value.trim().match(/^(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const lat = Number(match[1]),
    lng = Number(match[2]);
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && (lat !== 0 || lng !== 0)
    ? [lat, lng]
    : null;
}

export function coordinates(village) {
  const coordinate = village?.coordinates;
  return coordinate
    ? point(coordinate.latitude + "," + coordinate.longitude)
    : null;
}

export function verifiedTransfer(entry) {
  return Boolean(
    entry.verifiedAt &&
    entry.verifiedAt <= new Date().toISOString().slice(0, 10) &&
    point(entry.fromPoint) &&
    point(entry.toPoint),
  );
}

export function seaGeometry(transfer) {
  const trace = transfer.geometry?.split(/\r?\n/).map(point);
  if (!trace || trace.length < 2 || !trace.every(Boolean)) return null;
  const departure = L.latLng(trace[0]).distanceTo(point(transfer.fromPoint));
  const arrival = L.latLng(trace.at(-1)).distanceTo(point(transfer.toPoint));
  return departure < 300 && arrival < 300 ? trace : null;
}

export async function roadRoute(waypoints, signal) {
  const url =
    endpoint + waypoints.map(([lat, lon]) => lon + "," + lat).join(";");
  const query = new URLSearchParams({
    overview: "full",
    geometries: "geojson",
    steps: "true",
    radiuses: waypoints.map(() => "200").join(";"),
  });
  const response = await fetch(url + "?" + query, { signal });
  if (!response.ok) throw new Error("Route unavailable");
  const { routes } = await response.json();
  const route = routes?.[0];
  const steps = route?.legs?.flatMap((leg) => leg.steps);
  if (!steps?.length || !steps.every((step) => step?.mode === "driving"))
    return null;
  if (
    route.geometry?.type !== "LineString" ||
    route.geometry.coordinates.length < 2
  )
    return null;
  return {
    ...route,
    line: route.geometry.coordinates.map(([lon, lat]) => [lat, lon]),
  };
}
