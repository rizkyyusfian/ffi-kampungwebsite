import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

function Entry({ photo, tx, onSelect }) {
  const content = <><img src={photo.image} alt={tx(photo.caption)} loading="lazy" /><span>{tx(photo.caption)}{photo.inaturalistUrl && " · iNaturalist ↗"}</span></>;
  return photo.inaturalistUrl
    ? <a className="gallery-entry" aria-label={tx(photo.caption)} href={photo.inaturalistUrl} target="_blank" rel="noopener noreferrer">{content}</a>
    : <button className="gallery-entry" aria-label={tx(photo.caption)} onClick={() => onSelect(photo)}>{content}</button>;
}
function AllPhotos({ photos, tx, t, onSelect, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current.showModal();
    return () => previous?.focus();
  }, []);
  return <dialog ref={dialog} className="gallery-all-dialog" aria-labelledby="all-photos-title" onCancel={close}>
    <div className="gallery-heading"><h2 id="all-photos-title">{t("All village photos", "Semua foto kampung")} ({photos.length})</h2><button className="icon-button" onClick={close} aria-label={t("Close all photos", "Tutup semua foto")}><X size={20} /></button></div>
    <div className="gallery-grid">{photos.map((photo, i) => <Entry key={i} photo={photo} tx={tx} onSelect={onSelect} />)}</div>
  </dialog>;
}
export default function VillageGallery({ photos, tx, t, onSelect }) {
  const track = useRef(null);
  const [all, setAll] = useState(false);
  const [position, setPosition] = useState({ overflow: false, start: true, end: true });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setPosition({ overflow: el.scrollWidth > el.clientWidth + 2, start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => { observer.disconnect(); el.removeEventListener("scroll", update); };
  }, [photos.length]);
  if (!photos.length) return null;
  const move = (direction) => track.current.scrollBy({ left: direction * track.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return <section className="village-narrative-section">
    <div className="gallery-heading"><h2>{t("A closer look", "Galeri kampung")}</h2><div className="gallery-actions">
      {position.overflow && <><button className="icon-button" disabled={position.start} onClick={() => move(-1)} aria-label={t("Previous photos", "Foto sebelumnya")}><ChevronLeft size={20} /></button><button className="icon-button" disabled={position.end} onClick={() => move(1)} aria-label={t("Next photos", "Foto berikutnya")}><ChevronRight size={20} /></button></>}
      <button className="gallery-view-all" onClick={() => setAll(true)}>{t("View all photos", "Lihat semua foto")} ({photos.length})</button>
    </div></div>
    <div ref={track} className="gallery-carousel" role="region" tabIndex={0} aria-label={t("Village photo carousel", "Carousel foto kampung")}>
      {photos.map((photo, i) => <Entry key={i} photo={photo} tx={tx} onSelect={onSelect} />)}
    </div>
    {all && <AllPhotos photos={photos} tx={tx} t={t} onSelect={onSelect} close={() => setAll(false)} />}
  </section>;
}
