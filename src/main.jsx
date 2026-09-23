import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  Menu,
  X,
  House,
  Compass,
  Leaf,
  Waves,
  ShoppingBag,
  Mail,
  ZoomIn,
} from "lucide-react";
import { villages, collections, photos, regions, generalContact } from "./data";
import "./styles.css";

const MapExplorer = lazy(() => import("./MapExplorer"));
const nav = [
  ["Kampung", "/kampung"],
  ["Biodiversitas", "/biodiversitas"],
  ["Wisata", "/wisata"],
  ["Produk", "/produk"],
  ["Cerita", "/berita"],
];
const routeLink = (path) => `#${path}`;

function Photo({ src, alt, className = "", ...props }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return failed ? (
    <div className={`photo-fallback ${className}`}>
      <Leaf />
      <span>Foto tidak dapat dimuat</span>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
function Brand() {
  return (
    <a href="#/" className="brand" aria-label="Jelajah Kampung, beranda">
      <span className="brand-symbol">
        <House strokeWidth={1.5} />
        <span />
      </span>
      <span>
        jelajah<strong>kampung.</strong>
      </span>
    </a>
  );
}
function LinkButton({ to, children, secondary = false, className = "" }) {
  return (
    <a
      className={`button ${secondary ? "secondary" : ""} ${className}`}
      href={routeLink(to)}
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
function SectionTitle({ title, text, to, label }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {to && (
        <a className="text-link" href={routeLink(to)}>
          {label || "Jelajahi semua"}
          <ArrowUpRight size={18} />
        </a>
      )}
    </div>
  );
}
function VillageCard({ village }) {
  return (
    <a href={`#/kampung/${village.id}`} className="village-card">
      <div className="image-wrap">
        <Photo
          src={village.image}
          alt={`Foto ${village.kind.toLowerCase()}`}
          loading="lazy"
        />
        <span className="image-tag">{village.kind}</span>
        <span className="round-arrow">
          <ArrowUpRight size={21} />
        </span>
      </div>
      <div className="card-caption">
        <span>
          <small>{village.region}</small>
          <h3>{village.name}</h3>
        </span>
      </div>
      <p>{village.intro}</p>
    </a>
  );
}
function ItemCard({ item, category }) {
  return (
    <a className="item-card" href={`#/${category}/${item.id}`}>
      <div className="image-wrap">
        <Photo
          src={item.image}
          alt={`Foto untuk ${item.title}`}
          loading="lazy"
        />
        <span className="round-arrow">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <small>{item.category}</small>
      <h3>{item.title}</h3>
      <p>{villages.find((v) => v.id === item.village)?.name}</p>
    </a>
  );
}

function Home() {
  const [slide, setSlide] = useState(0);
  const reduced = useReducedMotion();
  const v = villages[slide];
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <motion.div
            key={slide}
            initial={false}
            animate={{ scale: reduced ? 1 : [1.025, 1] }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Photo
              src={v.image}
              alt="Bentang alam kampung di Papua Barat Daya"
              fetchPriority="high"
            />
          </motion.div>
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-label">
            <span /> Masyarakat. Alam. Kehidupan.
          </span>
          <h1>
            Banyak tempat.
            <br />
            Satu cerita
            <br />
            <span>kehidupan.</span>
          </h1>
          <p>
            Kenali kampung, temui kekayaan alamnya,
            <br className="desktop-break" /> dan jelajahi cerita yang tumbuh
            bersama masyarakat.
          </p>
          <LinkButton to="/kampung">Mulai menjelajah</LinkButton>
        </div>
        <div className="hero-bottom">
          <a href="#/peta" className="hero-location">
            <MapPin size={22} />
            <span>
              <small>Jendela kampung</small>
              <strong>
                {v.name} <ArrowUpRight size={15} />
              </strong>
            </span>
          </a>
          <div className="hero-pagination">
            <span>
              0{slide + 1}
              <span> / {String(villages.length).padStart(2, "0")}</span>
            </span>
            <button
              aria-label="Foto sebelumnya"
              onClick={() => setSlide((slide + villages.length - 1) % villages.length)}
            >
              <ChevronLeft />
            </button>
            <button
              aria-label="Foto berikutnya"
              onClick={() => setSlide((slide + 1) % villages.length)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <span className="photo-note">Papua Barat Daya</span>
      </section>
      <div className="explore-bar">
        <span>Mulai dari rasa ingin tahu.</span>
        <a href="#/kampung">
          <House />
          Kampung
          <ArrowUpRight />
        </a>
        <a href="#/biodiversitas">
          <Leaf />
          Biodiversitas
          <ArrowUpRight />
        </a>
        <a href="#/wisata">
          <Waves />
          Wisata
          <ArrowUpRight />
        </a>
        <a href="#/produk">
          <ShoppingBag />
          Produk
          <ArrowUpRight />
        </a>
      </div>
      <section className="section intro-section">
        <div className="intro-title">
          <span className="small-label">Selamat datang di Jelajah Kampung</span>
          <h2>
            Lebih dekat dengan tempat.
            <br />
            <span>Lebih terhubung dengan kehidupan.</span>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            Setiap kampung menyimpan cerita. Tentang masyarakat yang merawat
            alam, pengetahuan yang diwariskan, dan potensi yang terus tumbuh.
          </p>
          <p>Temukan semuanya dalam satu perjalanan.</p>
          <a className="text-link" href="#/tentang">
            Tentang ruang ini <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <section className="section village-section">
        <SectionTitle
          title="Kenali kampungnya."
          text="Dari pesisir hingga perbukitan, selalu ada cerita untuk ditemukan."
          to="/kampung"
          label="Semua kampung"
        />
        <div className="village-grid">
          {villages.map((v) => (
            <VillageCard village={v} key={v.id} />
          ))}
        </div>
      </section>
      <section className="section map-section">
        <SectionTitle
          title="Sebuah titik. Banyak cerita."
          text="Pilih kampung pada peta, lalu temukan kehidupan di sekitarnya."
          to="/peta"
          label="Jelajahi peta"
        />
        <Suspense
          fallback={<div className="map-loading">Menyiapkan peta…</div>}
        >
          <MapExplorer />
        </Suspense>
      </section>
      <section className="biodiversity-feature">
        <div className="bio-copy">
          <span className="small-label">Hidup berdampingan</span>
          <h2>
            Yang tumbuh.
            <br />
            Yang terbang.
            <br />
            <span>Yang kita jaga.</span>
          </h2>
          <p>
            Mengenal kekayaan flora dan fauna adalah langkah kecil untuk
            memahami rumah yang kita bagi bersama.
          </p>
          <LinkButton to="/biodiversitas">Temukan biodiversitas</LinkButton>
          <span className="bio-footnote">
            <Leaf size={16} /> Pengetahuan lokal, kehidupan yang saling
            terhubung.
          </span>
        </div>
        <a href="#/biodiversitas/burung" className="bio-photo">
          <Photo
            src={photos.bird}
            alt="Burung berwarna cerah di antara dedaunan"
            loading="lazy"
          />
          <div>
            <span>Fauna</span>
            <h3>Kenali penghuni hutan.</h3>
            <span className="round-arrow">
              <ArrowUpRight />
            </span>
          </div>
        </a>
      </section>
      <section className="section discover-section">
        <SectionTitle
          title="Ada banyak cara untuk terhubung."
          text="Datang, belajar, atau kenali hasil karya masyarakat."
        />
        <div className="discover-grid">
          <a href="#/wisata">
            <Photo
              src={photos.sea}
              alt="Laut sebagai ilustrasi wisata bahari"
              loading="lazy"
            />
            <div>
              <span>Jelajah wisata</span>
              <h3>
                Pengalaman baru,
                <br />
                cerita yang tinggal.
              </h3>
              <span className="round-arrow">
                <ArrowUpRight />
              </span>
            </div>
          </a>
          <a href="#/produk">
            <Photo
              src={photos.coffee}
              alt="Biji kopi sebagai ilustrasi hasil kebun"
              loading="lazy"
            />
            <div>
              <span>Produk kampung</span>
              <h3>
                Dari tangan lokal,
                <br />
                untuk keseharian kita.
              </h3>
              <span className="round-arrow">
                <ArrowUpRight />
              </span>
            </div>
          </a>
        </div>
      </section>
      <section className="section news-section">
        <SectionTitle
          title="Kabar dari kampung."
          text="Catatan perjalanan, kegiatan, dan hal-hal baik yang terus tumbuh."
          to="/berita"
          label="Semua cerita"
        />
        <div className="news-grid">
          {collections.berita.items.map((item) => (
            <ItemCard key={item.id} item={item} category="berita" />
          ))}
        </div>
      </section>
      <section className="closing section">
        <span>
          <Compass size={32} />
          <h2>
            Perjalanan dimulai
            <br />
            dari mengenal.
          </h2>
        </span>
        <LinkButton to="/peta">Temukan kampung di peta</LinkButton>
      </section>
    </>
  );
}

function Listing({ category }) {
  const [filter, setFilter] = useState("Semua");
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("Semua wilayah");
  const isVillage = category === "kampung";
  const config = isVillage
    ? {
        title: "Setiap kampung, sebuah cerita.",
        description:
          "Mulai perjalanan dari tempat, lalu kenali masyarakat dan kehidupan di dalamnya.",
        label: "Wilayah & Kampung",
        filters: [
          "Semua",
          "Pesisir & laut",
          "Hutan & kehidupan",
          "Bentang alam & kebun",
        ],
        items: villages,
      }
    : collections[category];
  const items = config.items.filter((item) => {
    const v = isVillage ? item : villages.find((v) => v.id === item.village);
    return (
      (filter === "Semua" || (item.kind || item.category) === filter) &&
      (region === "Semua wilayah" || v.region === region) &&
      `${item.name || item.title} ${item.description} ${v.name}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  });
  return (
    <>
      <div className="page-intro section">
        <a href="#/" className="breadcrumb">
          Beranda <ChevronRight size={14} /> {config.label}
        </a>
        <h1>{config.title}</h1>
        <p>{config.description}</p>
      </div>
      <section className="section listing">
        <div className="filter-top">
          <label className="search-input">
            <Search size={19} />
            <input
              aria-label={`Cari ${config.label.toLowerCase()}`}
              placeholder={`Cari ${isVillage ? "kampung" : config.label.toLowerCase()}…`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select
            aria-label="Filter wilayah"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            {["Semua wilayah", ...regions].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
        </div>
        <div className="filter-chips">
          {config.filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={filter === f ? "active" : ""}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="result-count" aria-live="polite">
          {items.length} {isVillage ? "kampung" : "hasil"}
        </p>
        <div className="village-grid">
          {items.map((item) =>
            isVillage ? (
              <VillageCard village={item} key={item.id} />
            ) : (
              <ItemCard item={item} category={category} key={item.id} />
            ),
          )}
        </div>
        {!items.length && (
          <div className="empty-state">
            <Search size={36} />
            <h2>Belum ada hasil yang cocok.</h2>
            <p>Coba kata lain atau tampilkan seluruh hasil.</p>
            <button
              className="button"
              onClick={() => {
                setQuery("");
                setRegion("Semua wilayah");
                setFilter("Semua");
              }}
            >
              Hapus filter <ArrowRight size={18} />
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function Detail({ category, id, openDialog }) {
  const isVillage = category === "kampung";
  const item = isVillage
    ? villages.find((v) => v.id === id)
    : collections[category]?.items.find((item) => item.id === id);
  const [tab, setTab] = useState("Tentang");
  if (!item) return <NotFound />;
  const village = isVillage
    ? item
    : villages.find((v) => v.id === item.village);
  const related = Object.entries(collections).flatMap(([key, value]) =>
    value.items
      .filter(
        (x) => x.village === village.id && !(key === category && x.id === id),
      )
      .map((x) => ({ ...x, categoryKey: key })),
  );
  const label = isVillage ? "Kampung" : collections[category].label;
  return (
    <>
      <div className="detail-breadcrumb section">
        <a href={`#/${category}`}>
          <ChevronLeft size={16} /> Kembali ke {label.toLowerCase()}
        </a>
        <span className="demo-badge">Papua Barat Daya</span>
      </div>
      <section className="detail-hero">
        <Photo
          src={item.image}
          alt={`Foto ${item.name || item.title}`}
        />
        <div className="detail-hero-text">
          <span>
            {village.region} · {item.kind || item.category}
          </span>
          <h1>{item.name || item.title}</h1>
          <p>{item.intro || village.name}</p>
        </div>
        <button
          className="gallery-button"
          onClick={() => openDialog({ type: "gallery", item })}
        >
          <ZoomIn size={18} /> Lihat foto
        </button>
      </section>
      <div className="detail-body section">
        <article>
          <div className="detail-tabs" role="group" aria-label="Bagian profil">
            {["Tentang", "Galeri", "Informasi"].map((x) => (
              <button
                key={x}
                className={tab === x ? "active" : ""}
                aria-pressed={tab === x}
                onClick={() => setTab(x)}
              >
                {x}
              </button>
            ))}
          </div>
          {tab === "Tentang" && (
            <div className="prose">
              <h2>{isVillage ? "Mengenal lebih dekat." : item.title}</h2>
              <p>{item.description}</p>
              <p>
                Kenali lebih jauh kehidupan masyarakat, nikmati pengalaman bersama pemandu lokal, dan temukan produk serta kegiatan yang tumbuh dari kampung ini.
              </p>
              {isVillage && (
                <div className="tags">
                  {item.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              {category === "biodiversitas" && (
                <dl className="facts">
                  <div>
                    <dt>Kelompok</dt>
                    <dd>{item.category}</dd>
                  </div>
                  <div>
                    <dt>Habitat</dt>
                    <dd>{item.habitat}</dd>
                  </div>
                  <div>
                    <dt>Pengamatan</dt>
                    <dd>{item.observation}</dd>
                  </div>
                </dl>
              )}
            </div>
          )}
          {tab === "Galeri" && (
            <div className="prose">
              <h2>Jendela kehidupan kampung.</h2>
              <p>Bentang alam dan ruang kehidupan masyarakat kampung.</p>
              <div className="gallery-grid">
                {[item.image, village.image, photos.forest]
                  .filter((x, i, a) => a.indexOf(x) === i)
                  .map((src, i) => (
                    <button
                      key={src}
                      onClick={() =>
                        openDialog({
                          type: "gallery",
                          item: { ...item, image: src },
                        })
                      }
                      aria-label={`Perbesar foto ${i + 1}`}
                    >
                      <Photo src={src} alt={`Foto ${i + 1}`} />
                      <ZoomIn />
                    </button>
                  ))}
              </div>
            </div>
          )}
          {tab === "Informasi" && (
            <div className="prose">
              <h2>Informasi dasar.</h2>
              <dl className="facts">
                <div>
                  <dt>Wilayah</dt>
                  <dd>{village.region}</dd>
                </div>
                <div>
                  <dt>Data penduduk</dt>
                  <dd>{village.population.toLocaleString("id-ID")} jiwa</dd>
                </div>
                <div>
                  <dt>Lokasi & akses</dt>
                  <dd>{village.access}</dd>
                </div>
                <div>
                  <dt>Pengelola</dt>
                  <dd>{village.manager}</dd>
                </div>
              </dl>
              <p>
                Rencanakan kunjungan bersama pengelola untuk menyesuaikan jadwal, rute perjalanan, dan kebutuhan selama berada di kampung.
              </p>
            </div>
          )}
        </article>
        <aside className="contact-panel">
          <MapPin size={24} />
          <h3>
            {isVillage
              ? "Terhubung dengan kampung."
              : "Temukan asal ceritanya."}
          </h3>
          <p>
            {village.name}
            <br />
            {village.region}
          </p>
          {!isVillage && (
            <LinkButton to={`/kampung/${village.id}`} secondary>
              Lihat profil kampung
            </LinkButton>
          )}
          <button
            className="button dark"
            onClick={() => openDialog({ type: "contact", village })}
          >
            Kontak pengelola <ArrowUpRight size={17} />
          </button>
          <a href="#/peta" className="text-link">
            Lihat peta <ArrowRight size={16} />
          </a>
        </aside>
      </div>
      <section className="section related">
        <SectionTitle
          title="Cerita yang saling terhubung."
          text={`Jelajahi lebih banyak dari ${village.name}.`}
        />
        <div className="village-grid">
          {related.slice(0, 3).map((x) => (
            <ItemCard
              key={x.categoryKey + x.id}
              item={x}
              category={x.categoryKey}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function MapPage() {
  return (
    <section className="section map-page">
      <div className="page-intro">
        <span className="small-label">Peta kampung</span>
        <h1>Temukan titik awalmu.</h1>
        <p>
          Jelajahi Papua Barat Daya: Kabupaten Sorong, Raja Ampat, Tambrauw, dan Sorong Selatan. Pilih wilayah atau titik kampung untuk mengenal kehidupan di sekitarnya.
        </p>
      </div>
      <Suspense fallback={<div className="map-loading">Menyiapkan peta…</div>}>
        <MapExplorer />
      </Suspense>
    </section>
  );
}
function About({ openDialog }) {
  return (
    <section className="section about-page">
      <span className="small-label">Tentang Jelajah Kampung</span>
      <h1>
        Ruang bertemu.
        <br />
        Ruang mengenal.
      </h1>
      <p className="lead">
        Menghubungkan cerita masyarakat, kekayaan alam, dan potensi kampung
        dalam satu ruang bersama.
      </p>
      <Photo src={photos.forest} alt="Hutan sebagai foto program" />
      <div className="prose">
        <h2>Dimulai dari kehidupan kampung.</h2>
        <p>
          Jelajah Kampung merupakan pusat informasi
          kampung dan biodiversitas. Profil, kegiatan pemberdayaan, wisata, dan
          hasil kampung saling terhubung agar lebih mudah ditemukan.
        </p>
        <h2>Bertumbuh bersama masyarakat.</h2>
        <p>
          Dari Raja Ampat hingga Sorong Selatan, kami menghubungkan cerita masyarakat dengan pengunjung yang ingin mengenal Papua Barat Daya. Ruang ini mempertemukan pengetahuan lokal, pengalaman wisata, hasil kampung, dan kegiatan pemberdayaan.
        </p>
        <button
          className="button dark"
          onClick={() => openDialog({ type: "contact" })}
        >
          Informasi kontak <Mail size={18} />
        </button>
      </div>
    </section>
  );
}
function NotFound() {
  return (
    <section className="section empty-state">
      <Compass size={42} />
      <h1>Jalurnya belum ditemukan.</h1>
      <p>Halaman ini belum tersedia. Mulai lagi dari kampung atau beranda.</p>
      <LinkButton to="/">Kembali ke beranda</LinkButton>
    </section>
  );
}

function Dialog({ content, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    ref.current.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={content.type === "gallery" ? "gallery-dialog" : ""}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-labelledby="dialog-title"
    >
      <button
        className="dialog-close"
        onClick={close}
        aria-label="Tutup dialog"
      >
        <X />
      </button>
      {content.type === "gallery" ? (
        <>
          <Photo
            src={content.item.image}
            alt="Bentang alam dan kehidupan kampung"
          />
          <h2 id="dialog-title">{content.item.name || content.item.title}</h2>
          <p>Fotografi · Unsplash</p>
        </>
      ) : (
        <div className="contact-dialog-content">
          <Mail size={32} />
          <h2 id="dialog-title">Kontak pengelola</h2>
          <p>{content.village?.name || "Jelajah Kampung"}</p>
          <div className="contact-placeholder">
            <strong>{(content.village?.contact || generalContact).name}</strong>
            <p>{(content.village?.contact || generalContact).role}</p>
            <dl className="facts">
              <div><dt>Telepon</dt><dd>{(content.village?.contact || generalContact).phone}</dd></div>
              <div><dt>Email</dt><dd>{(content.village?.contact || generalContact).email}</dd></div>
              <div><dt>Jam layanan</dt><dd>{(content.village?.contact || generalContact).hours}</dd></div>
            </dl>
          </div>
          <p>Hubungi pengelola untuk informasi kunjungan, produk, dan kerja sama.</p>
          <button className="button dark" onClick={close}>
            Kembali menjelajah <ArrowRight size={18} />
          </button>
        </div>
      )}
    </dialog>
  );
}

function App() {
  const getPath = () => window.location.hash.slice(1).split("?")[0] || "/";
  const [path, setPath] = useState(getPath);
  const [menu, setMenu] = useState(false);
  const [dialog, setDialog] = useState(null);
  const mainRef = useRef(null);
  useEffect(() => {
    function change() {
      setPath(getPath());
      setMenu(false);
      setDialog(null);
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() =>
        mainRef.current?.focus({ preventScroll: true }),
      );
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title = `${path === "/" ? "Cerita hidup dari tanah kita" : (path.split("/")[1] || "Halaman").replace(/^./, (x) => x.toUpperCase())} — Jelajah Kampung`;
  }, [path]);
  const [, category, id] = path.split("/");
  let page;
  if (path === "/") page = <Home />;
  else if (category === "peta") page = <MapPage />;
  else if (category === "tentang") page = <About openDialog={setDialog} />;
  else if (category === "kampung" || collections[category])
    page = id ? (
      <Detail key={path} category={category} id={id} openDialog={setDialog} />
    ) : (
      <Listing key={path} category={category} />
    );
  else page = <NotFound />;
  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Lewati ke konten
      </a>
      <header>
        <Brand />
        <nav className={menu ? "open" : ""} aria-label="Navigasi utama">
          {nav.map(([name, route]) => (
            <a
              key={route}
              href={routeLink(route)}
              aria-current={category === route.slice(1) ? "page" : undefined}
            >
              {name}
            </a>
          ))}
          <a href="#/tentang">Tentang</a>
        </nav>
        <a className="header-map" href="#/peta">
          <MapPin size={16} /> Jelajahi peta <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          aria-label={menu ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {page}
      </main>
      <footer>
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              Masyarakat, alam, dan kehidupan kampung.
              <br />
              Cerita yang terhubung, potensi yang tumbuh.
            </p>
          </div>
          <div>
            <h3>Mulai menjelajah</h3>
            <a href="#/kampung">Wilayah & Kampung</a>
            <a href="#/biodiversitas">Biodiversitas</a>
            <a href="#/peta">Peta interaktif</a>
          </div>
          <div>
            <h3>Kenali lebih dekat</h3>
            <a href="#/wisata">Wisata</a>
            <a href="#/produk">Produk kampung</a>
            <a href="#/berita">Cerita & kegiatan</a>
          </div>
          <div>
            <h3>Mari terhubung</h3>
            <a href="#/tentang">Tentang program</a>
            <button onClick={() => setDialog({ type: "contact" })}>
              Kontak pengelola <ArrowUpRight size={15} />
            </button>
            <small>Papua Barat Daya, Indonesia.</small>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Jelajah Kampung
          </span>
          <span>Masyarakat. Alam. Kehidupan.</span>
        </div>
      </footer>
      {dialog && <Dialog content={dialog} close={() => setDialog(null)} />}
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")).render(<App />);
