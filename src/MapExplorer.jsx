import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowUpRight, MapPin } from "lucide-react";
import { villages, regions, regionBounds, mapBounds } from "./data";

export default function MapExplorer() {
  const host = useRef(null);
  const map = useRef(null);
  const markers = useRef([]);
  const [selected, setSelected] = useState("pesisir");
  const [region, setRegion] = useState("Semua wilayah");
  const [tileError, setTileError] = useState(false);
  const visible = villages.filter(
    (v) => region === "Semua wilayah" || v.region === region,
  );
  const current = villages.find((v) => v.id === selected);
  useEffect(() => {
    const instance = L.map(host.current, {
      scrollWheelZoom: false,
      zoomControl: false,
    });
    instance.fitBounds(mapBounds, { padding: [25, 25], animate: false });
    L.control
      .zoom({ zoomInTitle: "Perbesar peta", zoomOutTitle: "Perkecil peta" })
      .addTo(instance);
    map.current = instance;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    })
      .on("tileerror", () => setTileError(true))
      .addTo(instance);
    const observer = new ResizeObserver(() => instance.invalidateSize());
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      instance.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    if (!map.current) return;
    markers.current.forEach((marker) => marker.remove());
    markers.current = visible.map((v) =>
      L.marker(v.coordinates, {
        title: v.name,
        keyboard: true,
        icon: L.divIcon({
          className: "village-marker",
          html: `<span class="marker-dot ${v.id === selected ? "selected" : ""}"></span><span class="marker-name">${v.name.replace("Kampung ", "")}</span>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        }),
      })
        .on("click", () => setSelected(v.id))
        .addTo(map.current),
    );
  }, [region, selected]);
  function choose(v) {
    setSelected(v.id);
    map.current?.setView(v.coordinates, 7, {
      animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }
  return (
    <div className="map-explorer">
      <aside className="map-sidebar">
        <label htmlFor="map-region">Jelajahi berdasarkan wilayah</label>
        <select
          id="map-region"
          value={region}
          onChange={(e) => {
            setRegion(e.target.value);
            const v = villages.find((v) => v.region === e.target.value);
            if (v) choose(v);
            map.current?.fitBounds(regionBounds[e.target.value] || mapBounds, { padding: [30, 30], animate: false });
          }}
        >
          {["Semua wilayah", ...regions].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <div className="map-list">
          {visible.map((v) => (
            <button
              key={v.id}
              className={selected === v.id ? "active" : ""}
              onClick={() => choose(v)}
              aria-pressed={selected === v.id}
            >
              <MapPin size={18} />
              <span>
                <strong>{v.name}</strong>
                <small>{v.region}</small>
              </span>
              <ArrowUpRight size={18} />
            </button>
          ))}
        </div>
        <p className="map-disclaimer">
          Papua Barat Daya · 4 kabupaten. Pilih kampung untuk membuka profil dan potensi wilayahnya.
        </p>
      </aside>
      <div className="map-stage">
        <div
          className="map-canvas"
          ref={host}
          role="region"
          aria-label="Peta kampung Papua Barat Daya"
        />
        {tileError && (
          <p className="map-error" role="status">
            Peta dasar gagal dimuat. Pilih kampung melalui daftar di samping.
          </p>
        )}
        <a className="map-preview" href={`#/kampung/${current.id}`}>
          <img
            src={current.image}
            alt="Bentang alam kampung"
            loading="lazy"
          />
          <span>
            <small>{current.region}</small>
            <strong>{current.name}</strong>
            <span>
              Lihat profil kampung <ArrowUpRight size={15} />
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
