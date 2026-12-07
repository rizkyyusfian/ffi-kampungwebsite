import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, ArrowUpRight, LocateFixed } from "lucide-react";
export default function MapExplorer({ villages, lang = "en" }) {
  const t = (en, id) => (lang === "en" ? en : id);
  const host = useRef(null),
    map = useRef(null),
    markers = useRef([]),
    locationLayers = useRef([]);
  const [selected, setSelected] = useState(villages[0]?.id),
    [query, setQuery] = useState(""),
    [origin, setOrigin] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [tileError, setTileError] = useState(false);
  const current = villages.find((v) => v.id === selected) || villages[0];
  const visible = villages.filter((v) =>
    (v.name + " " + v.region).toLowerCase().includes(query.toLowerCase()),
  );
  const coords = (v) => [v.coordinates.latitude, v.coordinates.longitude];
  useEffect(() => {
    const m = L.map(host.current, {
      scrollWheelZoom: false,
      zoomControl: false,
    });
    map.current = m;
    L.control
      .zoom({
        zoomInTitle: t("Zoom in", "Perbesar peta"),
        zoomOutTitle: t("Zoom out", "Perkecil peta"),
      })
      .addTo(m);
    m.fitBounds(
      villages.length
        ? villages.map(coords)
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
    markers.current = visible.map((v) => {
      const html = document.createElement("span");
      html.className = "marker-dot " + (v.id === current?.id ? "selected" : "");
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
        .bindTooltip(v.name, { direction: "top" })
        .on("click", () => setSelected(v.id))
        .addTo(map.current);
    });
  }, [query, selected, villages]);
  useEffect(() => {
    if (!map.current) return;
    locationLayers.current.forEach((x) => x.remove());
    locationLayers.current = [];
    if (!origin || !current) return;
    locationLayers.current = [
      L.circleMarker(origin, {
        radius: 8,
        color: "#fff",
        fillColor: "#1768c5",
        fillOpacity: 1,
      })
        .bindTooltip(t("Your location", "Lokasi Anda"))
        .addTo(map.current),
      L.polyline([origin, coords(current)], {
        color: "#1768c5",
        dashArray: "6 8",
        weight: 2,
      }).addTo(map.current),
    ];
    map.current.fitBounds([origin, coords(current)], {
      padding: [45, 45],
      maxZoom: 10,
      animate: false,
    });
  }, [origin, selected]);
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
  if (origin && current) {
    const a = L.latLng(origin),
      b = L.latLng(coords(current));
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
        <button className="location-button" onClick={locate} disabled={busy}>
          <LocateFixed size={17} />
          {busy
            ? t("Locating…", "Mencari lokasi…")
            : t("Use my location", "Gunakan lokasi saya")}
        </button>
        {error && <p role="status">{error}</p>}
        <div className="map-list">
          {visible.map((v) => (
            <button
              key={v.id}
              aria-pressed={current?.id === v.id}
              className={current?.id === v.id ? "active" : ""}
              onClick={() => {
                setSelected(v.id);
                map.current?.setView(coords(v), 9, { animate: false });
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
            <p>
              {t(
                "Island crossings need a confirmed boat transfer. Check access details with the village team.",
                "Perjalanan lintas pulau memerlukan transfer kapal terkonfirmasi. Periksa akses bersama pengelola kampung.",
              )}
            </p>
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
            <img src={current.hero} alt={current.name} loading="lazy" />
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
