import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  House,
  Menu,
  X,
  Search,
  Accessibility,
  Leaf,
  Sun,
  Moon,
} from "lucide-react";
import "./styles.css";
import VillageGallery from "./VillageGallery";
import RichText from "./RichText";
import { storyCategories, travelModes } from "./content-labels";
const MapExplorer = lazy(() => import("./MapExplorer"));
const API = (import.meta.env.VITE_CMS_URL || "http://localhost:3000").replace(/\/+$/, "");
const emptyVillages = [];

function currentPath() {
  return location.hash.slice(1) || "/";
}
function text(value, lang) {
  return typeof value === "string"
    ? value
    : value?.[lang] || value?.en || value?.id || "";
}
function Brand() {
  return (
    <a
      href="#/"
      className="brand"
      aria-label="Jelajah Kampung, home"
      translate="no"
    >
      <span className="brand-symbol" aria-hidden="true">
        <House strokeWidth={1.5} />
        <span />
      </span>
      <span>
        jelajah<strong>kampung.</strong>
      </span>
    </a>
  );
}
function Photo({ src, alt, ...rest }) {
  return src ? <img src={src} alt={alt} {...rest} /> : null;
}
function Button({ to, children }) {
  return (
    <a className="button" href={"#" + to}>
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
function App() {
  const [content, setContent] = useState(null),
    [error, setError] = useState(false);
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("ffi-language") || "en";
    } catch {
      return "en";
    }
  });
  const [prefs, setPrefs] = useState(() => {
    const defaults = { size: 100, font: "Manrope", theme: "light" };
    try {
      const saved = JSON.parse(localStorage.getItem("ffi-accessibility"));
      return {
        size: [100, 112, 125, 150].includes(saved?.size)
          ? saved.size
          : defaults.size,
        font: ["Manrope", "Georgia", "System"].includes(saved?.font)
          ? saved.font
          : defaults.font,
        theme: saved?.theme === "dark" ? "dark" : "light",
      };
    } catch {
      return defaults;
    }
  });
  const [path, setPath] = useState(currentPath);
  const [menu, setMenu] = useState(false),
    [access, setAccess] = useState(false);
  const main = useRef(null);
  const t = (en, id) => (lang === "en" ? en : id);
  const tx = (v) => text(v, lang);
  useEffect(() => {
    const controller = new AbortController();
    fetch(API + "/api/v1/content", {
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((v) => {
        if (
          v.schemaVersion !== 1 ||
          !Array.isArray(v.villages) ||
          !Array.isArray(v.stories)
        )
          throw Error();
        setContent(v);
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(true);
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const change = () => {
      setPath(currentPath());
      setMenu(false);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("ffi-language", lang);
    } catch {}
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", prefs.theme === "dark" ? "#101e18" : "#ffffff");
    document.documentElement.style.fontSize = prefs.size + "%";
    document.documentElement.style.setProperty(
      "--reader-font",
      prefs.font === "Manrope"
        ? "Manrope, sans-serif"
        : prefs.font === "Georgia"
          ? "Georgia, serif"
          : "system-ui, sans-serif",
    );
    try {
      localStorage.setItem("ffi-accessibility", JSON.stringify(prefs));
    } catch {}
  }, [prefs]);
  const villages = content?.villages || emptyVillages,
    stories = content?.stories || [];
  const nav = [
    [t("Villages", "Kampung"), "/kampung"],
    [t("Map", "Peta"), "/peta"],
    [t("Stories", "Cerita"), "/berita"],
    [t("About", "Tentang"), "/tentang"],
  ];
  const isMap = path === "/peta" || path.startsWith("/peta/");
  let page = !content && !isMap ? (
    <section className="section empty-state">
      <h1>
        {error
          ? t("Content could not be loaded.", "Konten tidak dapat dimuat.")
          : t("Opening your journey…", "Menyiapkan perjalanan…")}
      </h1>
      {error && (
        <button className="button" onClick={() => location.reload()}>
          {t("Try again", "Coba lagi")}
        </button>
      )}
    </section>
  ) : path === "/" ? (
    <Home villages={villages} stories={stories} t={t} tx={tx} />
  ) : path === "/kampung" ? (
    <VillageList villages={villages} stories={stories} t={t} tx={tx} />
  ) : path.startsWith("/kampung/") ? (
    <Village
      key={path}
      village={villages.find((v) => v.slug === path.split("/")[2])}
      stories={stories}
      t={t}
      tx={tx}
    />
  ) : isMap ? (
    <section className="section map-page">
      <div className="page-intro">
        <h1>{t("Find your starting point.", "Temukan titik awalmu.")}</h1>
        <p>
          {t(
            "Explore the villages of Southwest Papua.",
            "Jelajahi kampung di Papua Barat Daya.",
          )}
        </p>
      </div>
      {error && <p role="status">{t("Village profiles could not be loaded.", "Profil kampung gagal dimuat.")}</p>}
      <Suspense fallback={<p>{t("Loading map…", "Memuat peta…")}</p>}>
        <MapExplorer
          key={path}
          villages={villages}
          lang={lang}
          initialSlug={path.split("/")[2]}
        />
      </Suspense>
    </section>
  ) : path === "/berita" ? (
    <Stories stories={stories} villages={villages} t={t} tx={tx} />
  ) : path.startsWith("/berita/") ? (
    <Story
      story={stories.find((s) => s.id === path.split("/")[2])}
      villages={villages}
      t={t}
      tx={tx}
    />
  ) : path === "/tentang" ? (
    <section className="section about-page">
      <h1>
        {t(
          "People. Nature. A shared future.",
          "Masyarakat. Alam. Masa depan bersama.",
        )}
      </h1>
      <div className="prose">
        {[
          ["purpose", t("Why this space exists", "Mengapa ruang ini hadir")],
          ["vision", t("Our vision", "Visi kami")],
          ["mission", t("Our mission", "Misi kami")],
          ["hope", t("Our hope", "Harapan kami")],
        ].map(([key, label]) =>
          content.about && tx(content.about[key]) ? (
            <section key={key}>
              <h2>{label}</h2>
              <RichText value={tx(content.about[key])} />
            </section>
          ) : null,
        )}
      </div>
    </section>
  ) : (
    <NotFound t={t} />
  );
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        {t("Skip to content", "Lewati ke konten")}
      </a>
      <header>
        <Brand />
        <nav
          className={menu ? "open" : ""}
          aria-label={t("Main navigation", "Navigasi utama")}
        >
          {nav.map(([label, to]) => (
            <a
              key={to}
              href={"#" + to}
              aria-current={path.startsWith(to) ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="theme-toggle"
            aria-label={
              prefs.theme === "dark"
                ? t("Switch to light mode", "Ganti ke mode terang")
                : t("Switch to dark mode", "Ganti ke mode gelap")
            }
            aria-pressed={prefs.theme === "dark"}
            onClick={() =>
              setPrefs({
                ...prefs,
                theme: prefs.theme === "dark" ? "light" : "dark",
              })
            }
          >
            {prefs.theme === "dark" ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>
          <button
            onClick={() => setLang(lang === "en" ? "id" : "en")}
            aria-label={t("Switch to Indonesian", "Ganti ke English")}
          >
            {lang === "en" ? "EN / ID" : "ID / EN"}
          </button>
          <button
            className="menu-toggle"
            aria-expanded={menu}
            aria-label={t("Toggle navigation", "Buka tutup navigasi")}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main ref={main} id="main" tabIndex={-1}>
        {page}
      </main>
      <footer>
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              {t(
                "People, nature, and village life.",
                "Masyarakat, alam, dan kehidupan kampung.",
              )}
            </p>
          </div>
          <div>
            <h3>{t("Explore", "Jelajahi")}</h3>
            {nav.map(([label, to]) => (
              <a key={to} href={"#" + to}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>{t("Southwest Papua", "Papua Barat Daya")}</h3>
            <p>
              Sorong · Raja Ampat
              <br />
              Tambrauw · Sorong Selatan
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Jelajah Kampung</span>
          <a className="mryy-credit" href="https://rizkyyusfian.tech">© MRYY 2026</a>
        </div>
      </footer>
      <button
        className="accessibility-fab"
        aria-label={t("Accessibility settings", "Pengaturan aksesibilitas")}
        aria-haspopup="dialog"
        aria-expanded={access}
        onClick={() => setAccess(true)}
      >
        <Accessibility size={23} aria-hidden="true" />
      </button>
      {access && (
        <AccessDialog
          prefs={prefs}
          setPrefs={setPrefs}
          close={() => setAccess(false)}
          t={t}
        />
      )}
    </>
  );
}
function VillageCard({ v, tx }) {
  return (
    <a className="village-card" href={"#/kampung/" + v.slug}>
      <div className="image-wrap">
        <Photo src={v.hero} alt={v.name} loading="lazy" />
        <span className="image-tag">{v.region}</span>
        <span className="round-arrow">
          <ArrowUpRight />
        </span>
      </div>
      <div className="card-caption">
        <h3>{v.name}</h3>
      </div>
      <p>{tx(v.intro)}</p>
    </a>
  );
}
function StoryCard({ s, villages, tx }) {
  const v = villages.find((v) => v.id === s.villageId);
  return (
    <a className="item-card" href={"#/berita/" + s.id}>
      <div className="image-wrap">
        <Photo src={s.image} alt={tx(s.title)} loading="lazy" />
      </div>
      <small>
        {[v?.name, tx(storyCategories[s.category]), s.date].filter(Boolean).join(" · ")}
      </small>
      <h3>{tx(s.title)}</h3>
    </a>
  );
}
function Home({ villages, stories, t, tx }) {
  const [slide, setSlide] = useState(0);
  const withPhotos = villages.filter((village) => village.hero);
  const slides = withPhotos.length ? withPhotos : villages;
  const v = slides[slide % slides.length];
  if (!v)
    return (
      <section className="section">
        <h1>{t("New stories are on their way.", "Cerita baru akan hadir.")}</h1>
      </section>
    );
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Photo src={v.hero} alt={v.name} fetchPriority="high" />
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-label">
            <span />
            {t("People. Nature. Village life.", "Masyarakat. Alam. Kehidupan.")}
          </span>
          <h1>
            {t("Many places.", "Banyak tempat.")}
            <br />
            {t("One shared", "Satu cerita")}
            <br />
            <span>{t("way of life.", "kehidupan.")}</span>
          </h1>
          <p>
            {t(
              "Meet the villages of Southwest Papua, through the people and nature that make each place its own.",
              "Kenali kampung di Papua Barat Daya melalui masyarakat dan alam yang membentuk kehidupannya.",
            )}
          </p>
          <Button to="/kampung">
            {t("Explore the villages", "Jelajahi kampung")}
          </Button>
        </div>
        <div className="hero-bottom">
          <a className="hero-location" href={"#/kampung/" + v.slug}>
            <MapPin />
            <span>
              <small>{v.region}</small>
              <strong>
                {v.name}
                <ArrowUpRight size={16} />
              </strong>
            </span>
          </a>
          {slides.length > 1 && <div className="hero-pagination">
            <span>
              {String(slide + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <button
              aria-label={t("Previous village", "Kampung sebelumnya")}
              onClick={() =>
                setSlide((slide + slides.length - 1) % slides.length)
              }
            >
              <ChevronLeft />
            </button>
            <button
              aria-label={t("Next village", "Kampung berikutnya")}
              onClick={() => setSlide((slide + 1) % slides.length)}
            >
              <ChevronRight />
            </button>
          </div>}
        </div>
      </section>
      <section className="section intro-section">
        <div>
          <span className="small-label">
            {t(
              "Welcome to Jelajah Kampung",
              "Selamat datang di Jelajah Kampung",
            )}
          </span>
          <h2>
            {t("Start with a place.", "Mulai dari sebuah tempat.")}
            <br />
            {t("Discover a way of life.", "Temukan cerita kehidupan.")}
          </h2>
        </div>
        <p>
          {t(
            "Every village holds its own stories: local knowledge, living landscapes, responsible livelihoods, and a community shaping its future.",
            "Setiap kampung menyimpan ceritanya sendiri: pengetahuan lokal, bentang alam, usaha ramah lingkungan, dan masyarakat yang membangun masa depannya.",
          )}
        </p>
      </section>
      <section className="section village-section">
        <div className="section-heading">
          <h2>{t("Get to know the villages.", "Kenali kampungnya.")}</h2>
          <a className="text-link" href="#/kampung">
            {t("All villages", "Semua kampung")}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="village-grid">
          {slides.slice(0, 3).map((v) => (
            <VillageCard key={v.id} v={v} tx={tx} />
          ))}
        </div>
      </section>
      <section className="section map-section">
        <div className="section-heading">
          <h2>
            {t(
              "A starting point for connection.",
              "Sebuah titik untuk terhubung.",
            )}
          </h2>
          <Button to="/peta">
            {t("Explore the village map", "Jelajahi peta kampung")}
          </Button>
        </div>
      </section>
      {stories.length > 0 && <section className="section news-section">
        <div className="section-heading">
          <h2>{t("Stories from the villages.", "Cerita dari kampung.")}</h2>
          <a className="text-link" href="#/berita">
            {t("All stories", "Semua cerita")}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="news-grid">
          {stories.slice(0, 3).map((s) => (
            <StoryCard key={s.id} s={s} villages={villages} tx={tx} />
          ))}
        </div>
      </section>}
    </>
  );
}
function VillageList({ villages, stories, t, tx }) {
  const [query, setQuery] = useState("");
  const filtered = villages.filter((v) =>
    JSON.stringify([
      v.name,
      v.region,
      v.intro,
      v.narrative,
      v.biodiversity,
      v.products,
      v.tourism,
      stories.filter((s) => s.villageId === v.id),
    ])
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <>
      <section className="section page-intro">
        <h1>
          {t(
            "Every village, a living story.",
            "Setiap kampung, sebuah cerita.",
          )}
        </h1>
        <p>
          {t(
            "Discover people, biodiversity, local products, and journeys through the villages.",
            "Kenali masyarakat, biodiversitas, produk lokal, dan perjalanan melalui kampung.",
          )}
        </p>
      </section>
      <section className="section listing">
        <label className="search-input">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t(
              "Search villages and their stories",
              "Cari kampung dan ceritanya",
            )}
            placeholder={t(
              "Search villages, nature, products, or stories…",
              "Cari kampung, alam, produk, atau cerita…",
            )}
          />
        </label>
        <p className="result-count" aria-live="polite">
          {filtered.length} {t("villages", "kampung")}
        </p>
        <div className="village-grid">
          {filtered.map((v) => (
            <VillageCard key={v.id} v={v} tx={tx} />
          ))}
        </div>
        {!filtered.length && (
          <p className="empty-state">
            {t(
              "No matching villages. Try another word.",
              "Tidak ada kampung yang cocok. Coba kata lain.",
            )}
          </p>
        )}
      </section>
    </>
  );
}
function Village({ village: v, stories, t, tx }) {
  const [query, setQuery] = useState("");
  const [photo, setPhoto] = useState(null);
  if (!v) return <NotFound t={t} />;
  const matches = (x) =>
    JSON.stringify(x).toLowerCase().includes(query.toLowerCase());
  const related = stories.filter((s) => s.villageId === v.id && matches(s));
  function list(key, title, fields) {
    const items = v[key]?.filter(matches) || [];
    if (!items.length) return null;
    return (
      <section className="village-narrative-section" id={key}>
        <h2>{title}</h2>
        <div className="narrative-list">
          {items.map((x, i) => (
            <article key={i}>
              {x.image && (
                <Photo src={x.image} alt={tx(x.title)} loading="lazy" />
              )}
              <div>
                <h3>{tx(x.title) || x.name}</h3>
                {x.scientificName && <em>{x.scientificName}</em>}
                {fields.map(([field, label]) =>
                  tx(x[field]) ? (
                    <div key={field}>
                      {label && <h4>{label}</h4>}
                      <p>{tx(x[field])}</p>
                    </div>
                  ) : null,
                )}
                {x.inaturalistUrl && (
                  <a
                    className="text-link"
                    href={x.inaturalistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Explore on iNaturalist", "Jelajahi di iNaturalist")}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }
  return (
    <>
      <div className="detail-breadcrumb section">
        <a href="#/kampung">
          <ChevronLeft size={16} />
          {t("All villages", "Semua kampung")}
        </a>
        <span>{v.region}</span>
      </div>
      <section className="detail-hero">
        <Photo src={v.hero} alt={v.name} />
        <div className="detail-hero-text">
          <span>
            {[v.region, v.island].filter(Boolean).join(" · ")}
          </span>
          <h1>{v.name}</h1>
          <p>{tx(v.intro)}</p>
        </div>
      </section>
      <div className="detail-body section">
        <article>
          <p className="lead village-description">{tx(v.narrative)}</p>
          <label className="search-input">
            <Search size={18} />
            <input
              aria-label={t(
                "Search within this village",
                "Cari dalam kampung ini",
              )}
              placeholder={t(
                "Search this village’s content…",
                "Cari konten kampung ini…",
              )}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {list("groups", t("People working together", "Kelompok masyarakat"), [
            ["type", t("Community group", "Bentuk kelompok")],
            ["description", ""],
          ])}
          {list(
            "biodiversity",
            t("Life around the village", "Biodiversitas kampung"),
            [["description", ""]],
          )}
          {list(
            "products",
            t("Made and grown here", "Hasil dan produk kampung"),
            [
              ["description", ""],
              [
                "environmentalBenefit",
                t("Care for the environment", "Kepedulian terhadap lingkungan"),
              ],
              ["availability", t("Availability", "Ketersediaan")],
            ],
          )}
          {list(
            "tourism",
            t("Experiences with the community", "Wisata bersama masyarakat"),
            [
              ["description", ""],
              [
                "amenities",
                t("Amenities & facilities", "Amenitas & fasilitas"),
              ],
              ["accommodation", t("Accommodation", "Akomodasi")],
              ["transport", t("Transport", "Transportasi")],
              ["budget", t("Plan your budget", "Estimasi biaya")],
              ["cashAdvice", t("Bring cash", "Persiapan uang tunai")],
            ],
          )}
          {related.length > 0 && (
            <section className="village-narrative-section">
              <h2>
                {t("Stories from this village", "Cerita dari kampung ini")}
              </h2>
              <div className="news-grid">
                {related.map((s) => (
                  <StoryCard key={s.id} s={s} villages={[v]} tx={tx} />
                ))}
              </div>
            </section>
          )}
          <VillageGallery photos={(v.gallery || []).filter(matches)} tx={tx} t={t} onSelect={setPhoto} />
        </article>
        <aside className="contact-panel">
          <MapPin />
          <h3>{t("Connect with the village", "Terhubung dengan kampung")}</h3>
          {v.contacts?.map((c, i) => (
            <div className="village-contact" key={i}>
              <strong>{c.name}</strong>
              <p>{tx(c.role)}</p>
              {c.phone && <p>{c.phone}</p>}
              {c.email && <a href={"mailto:" + c.email}>{c.email}</a>}
            </div>
          ))}
          <Button to={"/peta/" + v.slug}>{t("Find the village", "Temukan kampung")}</Button>
          {v.access?.length > 0 && (
            <section>
              <h3>{t("Getting here", "Akses perjalanan")}</h3>
              {v.access.map((a, i) => (
                <div className="route-step" key={i}>
                  <strong>
                    {[a.from, a.to].filter(Boolean).join(" — ")}
                  </strong>
                  <p>{tx(a.description)}</p>
                  <small>
                    {[tx(travelModes[a.mode]), tx(a.duration), tx(a.cost), a.operator, tx(a.schedule)].filter(Boolean).join(" · ")}
                  </small>
                </div>
              ))}
            </section>
          )}
          {v.links?.length > 0 && (
            <section>
              <h3>{t("Useful links", "Tautan terkait")}</h3>
              {v.links.map((l, i) => (
                <a
                  className="text-link"
                  key={i}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tx(l.label)} ↗
                </a>
              ))}
            </section>
          )}
        </aside>
      </div>
      {photo && (
        <PhotoDialog photo={photo} tx={tx} close={() => setPhoto(null)} t={t} />
      )}
    </>
  );
}
function PhotoDialog({ photo, tx, close, t }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current.showModal();
    return () => prev?.focus();
  }, []);
  return (
    <dialog
      ref={ref}
      className="gallery-dialog"
      onCancel={close}
      aria-label={tx(photo.caption)}
    >
      <button
        className="dialog-close"
        onClick={close}
        aria-label={t("Close photo", "Tutup foto")}
      >
        <X />
      </button>
      <Photo src={photo.image} alt={tx(photo.caption)} />
      <h2>{tx(photo.caption)}</h2>
      <p>{photo.credit}</p>
    </dialog>
  );
}
function Stories({ stories, villages, t, tx }) {
  const [query, setQuery] = useState(""),
    [village, setVillage] = useState(""),
    [date, setDate] = useState(""),
    [month, setMonth] = useState(""),
    [year, setYear] = useState("");
  const filtered = stories.filter(
    (s) =>
      JSON.stringify(s).toLowerCase().includes(query.toLowerCase()) &&
      (!village || s.villageId === village) &&
      (!date || s.date === date) &&
      (!month || s.date.slice(5, 7) === month) &&
      (!year || s.date.slice(0, 4) === year),
  );
  return (
    <>
      <section className="section page-intro">
        <h1>{t("Stories that keep growing.", "Cerita yang terus tumbuh.")}</h1>
        <p>
          {t(
            "Community journeys, milestones, and discoveries.",
            "Perjalanan masyarakat, pencapaian, dan penemuan.",
          )}
        </p>
      </section>
      <section className="section listing">
        <div className="story-search">
          <label>
            {t("Search stories", "Cari cerita")}
            <input value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <label>
            {t("Village", "Kampung")}
            <select
              aria-label={t("Village", "Kampung")}
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            >
              <option value="">{t("All villages", "Semua kampung")}</option>
              {villages.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Date", "Tanggal")}
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            {t("Month", "Bulan")}
            <select
              aria-label={t("Month", "Bulan")}
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option value="">{t("All months", "Semua bulan")}</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={String(i + 1).padStart(2, "0")}>
                  {new Intl.DateTimeFormat(t("en", "id"), {
                    month: "long",
                  }).format(new Date(2026, i, 1))}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Year", "Tahun")}
            <input
              type="number"
              min="1900"
              max="2200"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </label>
        </div>
        <p className="result-count" aria-live="polite">
          {filtered.length} {t("stories", "cerita")}
        </p>
        <div className="news-grid">
          {filtered.map((s) => (
            <StoryCard key={s.id} s={s} villages={villages} tx={tx} />
          ))}
        </div>
      </section>
    </>
  );
}
function Story({ story: s, villages, t, tx }) {
  if (!s) return <NotFound t={t} />;
  const v = villages.find((v) => v.id === s.villageId);
  return (
    <>
      <section className="section page-intro">
        <a className="text-link" href="#/berita">
          ← {t("All stories", "Semua cerita")}
        </a>
        <h1>{tx(s.title)}</h1>
        <p>
          {[s.date, v?.name, tx(storyCategories[s.category])].filter(Boolean).join(" · ")}
        </p>
      </section>
      <section className="section about-page">
        <Photo src={s.image} alt={tx(s.title)} />
        <div className="prose story-body">
          <RichText value={tx(s.body)} />
        </div>
        {v && (
          <Button to={"/kampung/" + v.slug}>
            {t("Meet the village", "Kenali kampungnya")}
          </Button>
        )}
      </section>
    </>
  );
}
function AccessDialog({ prefs, setPrefs, close, t }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current.showModal();
    return () => prev?.focus();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-labelledby="access-title">
      <button
        className="dialog-close"
        onClick={close}
        aria-label={t("Close settings", "Tutup pengaturan")}
      >
        <X />
      </button>
      <div className="contact-dialog-content">
        <h2 id="access-title">
          {t("Make yourself comfortable", "Sesuaikan kenyamanan membaca")}
        </h2>
        <label>
          {t("Text size", "Ukuran teks")}
          <select
            value={prefs.size}
            onChange={(e) =>
              setPrefs({ ...prefs, size: Number(e.target.value) })
            }
          >
            {[100, 112, 125, 150].map((s) => (
              <option value={s} key={s}>
                {s}%
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Font family", "Jenis huruf")}
          <select
            value={prefs.font}
            onChange={(e) => setPrefs({ ...prefs, font: e.target.value })}
          >
            {["Manrope", "Georgia", "System"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          {t("Theme", "Tema")}
          <select
            aria-label={t("Theme", "Tema")}
            value={prefs.theme}
            onChange={(e) => setPrefs({ ...prefs, theme: e.target.value })}
          >
            <option value="light">{t("Light", "Terang")}</option>
            <option value="dark">{t("Dark", "Gelap")}</option>
          </select>
        </label>
        <button
          className="button dark"
          onClick={() =>
            setPrefs({ size: 100, font: "Manrope", theme: "light" })
          }
        >
          {t("Reset settings", "Atur ulang")}
        </button>
      </div>
    </dialog>
  );
}
function NotFound({ t }) {
  return (
    <section className="section empty-state">
      <h1>
        {t("This path has not been found.", "Jalur ini tidak ditemukan.")}
      </h1>
      <Button to="/kampung">{t("Explore villages", "Jelajahi kampung")}</Button>
    </section>
  );
}
createRoot(document.getElementById("root")).render(<App />);
