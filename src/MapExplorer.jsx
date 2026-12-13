import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, ArrowUpRight, LocateFixed } from "lucide-react";
import { travelModes } from "./content-labels";
import {
  coordinates as coords,
  point,
  roadRoute,
  verifiedTransfer,
  seaGeometry,
} from "./village-routing";
export default function MapExplorer({ villages, lang = "en", initialSlug }) {
  const t = (en, id) => (lang === "en" ? en : id);
  const host = useRef(null),
    map = useRef(null),
    markers = useRef([]),
    locationLayers = useRef([]),
    routeRequest = useRef(null),
    lastRouteRequest = useRef(0);
  const [selected, setSelected] = useState(null),
    [query, setQuery] = useState(""),
    [origin, setOrigin] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [tileError, setTileError] = useState(false),
    [journey, setJourney] = useState(null),
    [routeBusy, setRouteBusy] = useState(false);
  const current =
    villages.find((v) => v.id === selected) ||
    villages.find((v) => initialSlug && v.slug === initialSlug) ||
    villages[0];
  const currentJourney = journey?.villageId === current?.id ? journey : null;
  const visible = villages.filter((v) =>
    (v.name + " " + v.region).toLowerCase().includes(query.toLowerCase()),
  );
  const destination = coords(current);
  const transfers = (current?.access || []).filter(
    (x) => x.mode === "boat" || x.mode === "flight",
  );
  const transfer =
    transfers.length === 1 &&
    transfers[0].mode === "boat" &&
    verifiedTransfer(transfers[0])
      ? transfers[0]
      : null;
  const seaLine = transfer ? seaGeometry(transfer) : null;
  useEffect(() => {
    setJourney(null);
    setRouteBusy(false);
    return () => routeRequest.current?.abort();
  }, [selected, origin, villages]);
  useEffect(() => {
    const m = L.map(host.current, {
      scrollWheelZoom: false,
      zoomControl: false,
    });
    map.current = m;
    m.attributionControl.addAttribution(
      'Routing: <a href="https://routing.openstreetmap.de/about.html">FOSSGIS</a> · <a href="https://www.openstreetmap.org/fixthemap">Fix the map</a>',
    );
    L.control
      .zoom({
        zoomInTitle: t("Zoom in", "Perbesar peta"),
        zoomOutTitle: t("Zoom out", "Perkecil peta"),
      })
      .addTo(m);
    const positions = villages.map(coords).filter(Boolean);
    m.fitBounds(
      positions.length
        ? positions
        : [
            [-2.35, 129.85],
            [0.2, 133.15],
          ],
      { padding: [40, 40], maxZoom: 8, animate: false },
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    })
      .on("tileerror", () => setTileError(true))
      .addTo(m);
    const observer = new ResizeObserver(() => m.invalidateSize());
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      m.remove();
      map.current = null;
    };
  }, [villages]);
  useEffect(() => {
    if (!map.current) return;
    markers.current.forEach((m) => m.remove());
    markers.current = visible.filter(coords).map((v) => {
      const html = document.createElement("span");
      html.className = "marker-dot " + (v.id === current?.id ? "selected" : "");
      const label = document.createElement("span");
      label.textContent = v.name;
      return L.marker(coords(v), {
        title: v.name,
        keyboard: true,
        icon: L.divIcon({
          className: "village-marker",
          html,
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        }),
      })
        .bindTooltip(label, { direction: "top" })
        .on("click", () => setSelected(v.id))
        .addTo(map.current);
    });
  }, [query, selected, villages]);
  useEffect(() => {
    if (!map.current) return;
    locationLayers.current.forEach((x) => x.remove());
    locationLayers.current = [];
    if (!origin && !transfer && !initialSlug) return;
    locationLayers.current = origin
      ? [
          L.circleMarker(origin, {
            radius: 8,
            color: "#fff",
            fillColor: "#1768c5",
            fillOpacity: 1,
          })
            .bindTooltip(t("Your location", "Lokasi Anda"))
            .addTo(map.current),
        ]
      : [];
    const bounds = [origin, destination].filter(Boolean);
    const lines = currentJourney?.roads?.map((road) => road.line) ?? [];
    for (const line of lines) {
      locationLayers.current.push(
        L.polyline(line, { color: "#1768c5", weight: 4 }).addTo(map.current),
      );
      for (const coordinate of line) bounds.push(coordinate);
    }
    if (transfer) {
      const docks = [point(transfer.fromPoint), point(transfer.toPoint)];
      for (const dock of docks) {
        locationLayers.current.push(
          L.circleMarker(dock, {
            radius: 7,
            color: "#9b5808",
            fillOpacity: 0.7,
          }).addTo(map.current),
        );
        bounds.push(dock);
      }
      if (seaLine) {
        locationLayers.current.push(
          L.polyline(seaLine, {
            color: "#9b5808",
            weight: 4,
            dashArray: "6 7",
          }).addTo(map.current),
        );
        bounds.push(...seaLine);
      }
    }
    if (!bounds.length) return;
    map.current.fitBounds(bounds, {
      padding: [45, 45],
      maxZoom: 14,
      animate: false,
    });
  }, [origin, selected, journey, villages, lang]);

  async function findRoute() {
    if (
      !origin ||
      !destination ||
      routeBusy ||
      (transfers.length && !transfer)
    )
      return;
    const controller = new AbortController();
    routeRequest.current?.abort();
    routeRequest.current = controller;
    setRouteBusy(true);
    setJourney(null);
    const legs = transfer
      ? [
          [origin, point(transfer.fromPoint)],
          [point(transfer.toPoint), destination],
        ]
      : [[origin, destination]];
    const roads = [];
    try {
      for (const leg of legs) {
        const delay = Math.max(
          0,
          1100 - (Date.now() - lastRouteRequest.current),
        );
        if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
        if (controller.signal.aborted) return;
        lastRouteRequest.current = Date.now();
        try {
          roads.push(
            await roadRoute(
              leg,
              AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
            ),
          );
        } catch {
          if (controller.signal.aborted) return;
          roads.push(null);
        }
      }
      if (!controller.signal.aborted)
        setJourney({
          villageId: current?.id,
          roads: roads.filter(Boolean),
          complete: roads.every(Boolean),
        });
    } finally {
      if (!controller.signal.aborted) setRouteBusy(false);
    }
  }
  function locate() {
    setError("");
    if (!navigator.geolocation) {
      setError(t("Location is not supported.", "Lokasi tidak didukung."));
      return;
    }
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin([position.coords.latitude, position.coords.longitude]);
        setBusy(false);
      },
      () => {
        setError(
          t(
            "Location unavailable. Check permission or choose a village manually.",
            "Lokasi tidak tersedia. Periksa izin atau pilih kampung secara manual.",
          ),
        );
        setBusy(false);
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 },
    );
  }
  let distance = null;
  if (origin && destination) {
    const a = L.latLng(origin),
      b = L.latLng(destination);
    distance = (a.distanceTo(b) / 1000).toLocaleString(lang, {
      maximumFractionDigits: 1,
    });
  }
  return (
    <div className="map-explorer">
      <aside className="map-sidebar">
        <label htmlFor="map-query">{t("Find a village", "Cari kampung")}</label>
        <input
          id="map-query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Village or regency", "Kampung atau kabupaten")}
        />
        {current && destination && (
          <button className="location-button" onClick={locate} disabled={busy}>
            <LocateFixed size={17} />
            {busy
              ? t("Locating…", "Mencari lokasi…")
              : t("Use my location", "Gunakan lokasi saya")}
          </button>
        )}
        {error && <p role="status">{error}</p>}
        <div className="map-list">
          {visible.map((v) => (
            <button
              key={v.id}
              aria-pressed={current?.id === v.id}
              className={current?.id === v.id ? "active" : ""}
              onClick={() => {
                setSelected(v.id);
                const position = coords(v);
                if (position)
                  map.current?.setView(position, 9, { animate: false });
              }}
            >
              <MapPin size={17} />
              <span>
                <strong>{v.name}</strong>
                <small>{v.region}</small>
              </span>
              <ArrowUpRight size={17} />
            </button>
          ))}
        </div>
        {distance && (
          <div className="journey-summary">
            <strong>{distance} km</strong>
            <p>
              {t(
                "Straight-line distance, not a travel route.",
                "Jarak garis lurus, bukan rute perjalanan.",
              )}
            </p>
            {(!transfers.length || transfer) && (
              <>
                <button
                  className="location-button"
                  type="button"
                  onClick={findRoute}
                  disabled={routeBusy}
                >
                  {routeBusy
                    ? t("Finding road route…", "Mencari rute darat…")
                    : t("Find road route", "Cari rute darat")}
                </button>
                <p>
                  {t(
                    "This sends your location to the OpenStreetMap routing service.",
                    "Pencarian mengirim lokasi Anda ke layanan rute OpenStreetMap.",
                  )}
                </p>
              </>
            )}
            {currentJourney && (
              <div role="status">
                {currentJourney.roads.length > 0 && (
                  <strong>
                    {(
                      currentJourney.roads.reduce(
                        (sum, road) => sum + road.distance,
                        0,
                      ) / 1000
                    ).toLocaleString(lang, { maximumFractionDigits: 1 })}{" "}
                    km · {t("road", "darat")}
                  </strong>
                )}
                {!currentJourney.complete && (
                  <p>
                    {t(
                      "A road route is unavailable for one or more legs. Check the village access notes.",
                      "Rute darat belum tersedia untuk sebagian perjalanan. Cek catatan akses kampung.",
                    )}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
        {!villages.length && <p>{t("No published villages are available.", "Belum ada kampung terbit.")}</p>}
        {current && !destination && (
          <p>
            {t(
              "Village coordinates are unavailable.",
              "Koordinat kampung belum tersedia.",
            )}
          </p>
        )}
        {transfers.length > 0 && (
          <div className="journey-summary">
            <strong>{t("Crossing", "Penyeberangan")}</strong>
            {!transfer && (
              <p>
                {t(
                  "A verified route is unavailable. Confirm transfers with the village team.",
                  "Rute terverifikasi belum tersedia. Konfirmasi transfer ke pengelola kampung.",
                )}
              </p>
            )}
            {transfers.map((entry, index) => (
              <div className="route-step" key={index}>
                <strong>
                  {[entry.from, entry.to].filter(Boolean).join(" → ")}
                </strong>
                {travelModes[entry.mode] && (
                  <p>
                    {travelModes[entry.mode][lang] ||
                      travelModes[entry.mode].en}
                  </p>
                )}
                {transfer === entry ? (
                  <>
                    {entry.operator && <p>{entry.operator}</p>}
                    {[
                      entry.schedule,
                      entry.duration,
                      entry.cost,
                      entry.description,
                    ].map((value, i) => {
                      const text = value?.[lang] || value?.en || value?.id;
                      return text ? <p key={i}>{text}</p> : null;
                    })}
                    {!seaLine && (
                      <p>
                        {t(
                          "Dock locations are available. Ask the operator for sailing details.",
                          "Titik dermaga tersedia. Konfirmasi jalur pelayaran ke operator.",
                        )}
                      </p>
                    )}
                  </>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </aside>
      <div className="map-stage">
        <div
          className="map-canvas"
          ref={host}
          role="region"
          aria-label={t(
            "Village map of Southwest Papua",
            "Peta kampung Papua Barat Daya",
          )}
        />
        {tileError && (
          <p role="status" className="map-error">
            {t(
              "Map tiles could not be loaded. Use the village list.",
              "Peta dasar gagal dimuat. Gunakan daftar kampung.",
            )}
          </p>
        )}
        {current && (
          <a className="map-preview" href={"#/kampung/" + current.slug}>
            {current.hero && (
              <img src={current.hero} alt={current.name} loading="lazy" />
            )}
            <span>
              <small>{current.region}</small>
              <strong>{current.name}</strong>
              <span>{t("Meet the village", "Kenali kampungnya")} ↗</span>
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
