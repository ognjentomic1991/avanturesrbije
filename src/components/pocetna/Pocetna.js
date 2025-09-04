import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./pocetna.module.css";
import homeBackground from "./Home.png";
import FaFacebookF from "./FaFacebookF.png";
import FaInstagram from "./FaInstagram.png";
import FaTiktok from "./FaTiktok.png";
import FaYoutube from "./FaYoutube.png";

function Pocetna() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Dropdown ref (koristimo i za meni i za search rezultate)
  const dropdownRef = useRef(null);
  const [dropdownHeight, setDropdownHeight] = useState(0);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Loader ~3s
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowLoader(false), 3000);
    return () => clearTimeout(t);
  }, []);

  // ===== SEARCH STATE =====
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeRow, setActiveRow] = useState(-1);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
        setSearchOpen(false);
        setActiveRow(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Dinamičko merenje dropdown-a (bilo da je otvoren meni ili search)
  const someDropdownOpen = menuOpen || (searchOpen && !!dropdownRef.current);
  useEffect(() => {
    const measure = () => {
      if (someDropdownOpen && dropdownRef.current) {
        setDropdownHeight(dropdownRef.current.offsetHeight || 0);
      } else {
        setDropdownHeight(0);
      }
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [someDropdownOpen, menuOpen, searchOpen, searchQuery]);

  // --- Demo vesti (zameniti realnim podacima) ---
  const homeNews = [
    {
      id: 1,
      title: "NP Tara: Uređenje staza počinje u aprilu",
      region: "Tara",
      date: "2025-03-12",
      excerpt: "Obnova signalizacije i odmorišta na ključnim rutama.",
      image: "https://picsum.photos/seed/home-tara/800/600",
    },
    {
      id: 2,
      title: "Zlatibor: Nova vidikovac-platforma",
      region: "Zlatibor",
      date: "2025-02-27",
      excerpt: "Pogled na Tornik uz sigurnu ogradu i klupe.",
      image: "https://picsum.photos/seed/home-zl/800/600",
    },
    {
      id: 3,
      title: "Goč: Prolećna škola planinarenja",
      region: "Goč",
      date: "2025-02-18",
      excerpt: "Besplatne radionice orijentacije i sigurnosti.",
      image: "https://picsum.photos/seed/home-goc/800/600",
    },
    {
      id: 4,
      title: "Kopaonik: Novi MTB segment (test)",
      region: "Kopaonik",
      date: "2025-02-22",
      excerpt: "Kratak flow trail za početnike i rekreativce.",
      image: "https://picsum.photos/seed/home-kop/800/600",
    },
    {
      id: 5,
      title: "Zaovinsko jezero: ekološka akcija",
      region: "Tara",
      date: "2025-03-05",
      excerpt: "Čišćenje obale + edukativne radionice za decu.",
      image: "https://picsum.photos/seed/home-tara-2/800/600",
    },
    {
      id: 6,
      title: "Gostilje: Radovi na prilaznom putu",
      region: "Zlatibor",
      date: "2025-03-01",
      excerpt: "Privremena izmena režima saobraćaja 10 dana.",
      image: "https://picsum.photos/seed/home-zl-2/800/600",
    },
  ];

  // Tile-ovi (Avanture / Smeštaj)
  const avantureTiles = [
    { title: "Adrenalinske avanture", path: "/adrenalinske_ture", color: "#f59e0b" },
    { title: "Pešačke ture", path: "/pesacke_ture", color: "#10b981" },
    { title: "Festivali", path: "/festivali", color: "#8b5cf6" },
    { title: "Biciklističke ture", path: "/biciklisticke_ture", color: "#0ea5e9" },
    { title: "Izleti", path: "/izleti", color: "#ef4444" },
  ];

  const smestajTiles = [
    { title: "Apartmani u prirodi", path: "/apartmani", color: "#22c55e" },
    { title: "Seoska domaćinstva", path: "/domacinstva", color: "#16a34a" },
    { title: "Planinske kolibe", path: "/kolibe", color: "#6b7280" },
    { title: "Hosteli", path: "/hosteli", color: "#f97316" },
    { title: "Hoteli", path: "/hoteli", color: "#3b82f6" },
  ];

  /* ===================== GLOBALNI SEARCH INDEX ===================== */
  const normalize = (s) =>
    (s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // skini dijakritike (č, ć, š…)

  const searchIndex = useMemo(() => {
    const a = avantureTiles.map((t) => ({
      type: "Avanture",
      title: t.title,
      subtitle: "Avanture",
      path: t.path,
      icon: "🏔️",
      keywords: [t.title],
    }));
    const s = smestajTiles.map((t) => ({
      type: "Smeštaj",
      title: t.title,
      subtitle: "Smeštaj",
      path: t.path,
      icon: "🛏️",
      keywords: [t.title],
    }));
    const n = homeNews.map((n) => ({
      type: "Vesti",
      title: n.title,
      subtitle: `${n.region} • ${new Date(n.date).toLocaleDateString("sr-RS")}`,
      path: "/vesti", // ako budeš imao rutu po ID-ju, stavi npr. `/vesti/${n.id}`
      icon: "📰",
      keywords: [n.title, n.region, n.excerpt],
    }));
    const staticPages = [
      { type: "Stranica", title: "Uloguj se / Registruj se", subtitle: "Profil", path: "/login", icon: "👤", keywords: [] },
      { type: "Avanture", title: "Vinske ture", subtitle: "Avanture", path: "/vinske_ture", icon: "🍷", keywords: ["vino", "ture"] },
    ];
    return [...a, ...s, ...n, ...staticPages];
  }, [avantureTiles, smestajTiles, homeNews]);

  const searchResults = useMemo(() => {
    const q = normalize(searchQuery.trim());
    if (!q) return [];
    return searchIndex
      .map((item) => {
        const hay = normalize([item.title, item.subtitle, ...(item.keywords || [])].join(" "));
        let score = 0;
        if (hay.includes(q)) score += 1;
        if (normalize(item.title).startsWith(q)) score += 2;
        return { item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .slice(0, 8)
      .map((r) => r.item);
  }, [searchQuery, searchIndex]);

  const goTo = (item) => {
    navigate(item.path);
    setSearchOpen(false);
    setSearchQuery("");
    setActiveRow(-1);
  };

  /* ===================== RENDER ===================== */
  return (
    <>
      {/* FULLSCREEN LOADER */}
      {showLoader && (
        <div className={styles.loaderOverlay} aria-busy="true">
          <img
            src="/slikabezpozadine.svg"
            alt=""
            className={styles.loaderImg}
            draggable="false"
          />
        </div>
      )}

      {/* Home.png kao pozadina cele stranice */}
      <div
        className={styles.homePage}
        style={{ background: `url(${homeBackground}) center / cover no-repeat` }}
      >
        {/* Header + search */}
        <div className={styles.heroSection}>
          <header
            className={styles.header}
            ref={menuRef}
            style={{
              marginBottom: someDropdownOpen ? dropdownHeight + 12 : 8,
              transition: "margin-bottom 180ms ease",
            }}
          >
            <div className={styles.headerRow}>
              <button
                className={styles.hamburger}
                aria-expanded={menuOpen}
                aria-controls="main-dropdown"
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setSearchOpen(false);
                  setActiveRow(-1);
                }}
                title={menuOpen ? "Zatvori meni" : "Otvori meni"}
              >
                {menuOpen ? "✖" : "☰"}
              </button>

              <div className={styles.searchWrap}>
                <input
                  type="search"
                  className={styles.searchInput}
                  placeholder="Pretraga..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                    setMenuOpen(false);
                    setActiveRow(-1);
                  }}
                  onFocus={() => setSearchOpen(!!searchQuery)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchOpen(false);
                      setActiveRow(-1);
                      return;
                    }
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActiveRow((i) => Math.min(i + 1, searchResults.length - 1));
                    }
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActiveRow((i) => Math.max(i - 1, 0));
                    }
                    if (e.key === "Enter") {
                      if (activeRow >= 0 && searchResults[activeRow]) {
                        goTo(searchResults[activeRow]);
                      } else if (searchResults[0]) {
                        goTo(searchResults[0]);
                      }
                    }
                  }}
                />

                {/* MENI DROPDOWN */}
                {menuOpen && (
                  <div
                    id="main-dropdown"
                    ref={dropdownRef}
                    className={`${styles.dropdownMenu} ${styles.fadeIn}`}
                    role="menu"
                  >
                    <div onClick={() => { navigate("/login"); setMenuOpen(false); }} role="menuitem">Uloguj se / Registruj se</div>
                    <div onClick={() => { navigate("/pesacke_ture"); setMenuOpen(false); }} role="menuitem">Pešačke ture</div>
                    <div onClick={() => { navigate("/izleti"); setMenuOpen(false); }} role="menuitem">Izleti</div>
                    <div onClick={() => { navigate("/festivali"); setMenuOpen(false); }} role="menuitem">Festivali</div>
                    <div onClick={() => { navigate("/biciklisticke_ture"); setMenuOpen(false); }} role="menuitem">Biciklističke ture</div>
                    <div onClick={() => { navigate("/adrenalinske_ture"); setMenuOpen(false); }} role="menuitem">Adrenalinske ture</div>
                    <div onClick={() => { navigate("/vinske_ture"); setMenuOpen(false); }} role="menuitem">Vinske ture</div>
                    <div onClick={() => { navigate("/smestaj"); setMenuOpen(false); }} role="menuitem">Smeštaj</div>
                  </div>
                )}

                {/* SEARCH DROPDOWN */}
                {!menuOpen && searchOpen && searchResults.length > 0 && (
                  <div
                    id="search-dropdown"
                    ref={dropdownRef}
                    className={`${styles.dropdownMenu} ${styles.fadeIn}`}
                    role="listbox"
                  >
                    {searchResults.map((r, idx) => (
                      <div
                        key={`${r.type}-${r.title}-${idx}`}
                        className={`${styles.searchResultRow} ${idx === activeRow ? styles.activeRow : ""}`}
                        role="option"
                        aria-selected={idx === activeRow}
                        onMouseDown={(e) => e.preventDefault()} // da Enter/blur ne zatvore prerano
                        onMouseEnter={() => setActiveRow(idx)}
                        onClick={() => goTo(r)}
                      >
                        <div className={styles.searchIcon} aria-hidden>{r.icon || "🔎"}</div>
                        <div className={styles.searchTexts}>
                          <div className={styles.searchTitle}>{r.title}</div>
                          <div className={styles.searchMeta}>
                            {r.type}{r.subtitle ? ` • ${r.subtitle}` : ""}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </header>
        </div>

        {/* --- Avanture --- */}
        <div className={styles.racingScope}>
          <p className={styles.sectionTitle}>Avanture</p>
          <section className={styles.carousel}>
            <div className={styles.carouselTrack}>
              {avantureTiles.map((t) => (
                <article
                  key={t.title}
                  className={styles.homeTileCard}
                  onClick={() => navigate(t.path)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" ? navigate(t.path) : null)}
                  aria-label={t.title}
                >
                  <div className={styles.homeTileThumb} style={{ "--tile-color": t.color }} />
                  <div className={styles.homeTileBody}>
                    <h3 className={styles.homeTileTitle}>{t.title}</h3>
                    <span className={styles.homeTileMeta}>Avanture</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* --- Smeštaj --- */}
        <div className={styles.racingScope}>
          <p className={styles.sectionTitle}>Smestaj</p>
          <section className={styles.carouselSmestaj}>
            <div className={styles.carouselTrackSmestaj}>
              {smestajTiles.map((t) => (
                <article
                  key={t.title}
                  className={styles.homeTileCard}
                  onClick={() => navigate(t.path)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" ? navigate(t.path) : null)}
                  aria-label={t.title}
                >
                  <div className={styles.homeTileThumb} style={{ "--tile-color": t.color }} />
                  <div className={styles.homeTileBody}>
                    <h3 className={styles.homeTileTitle}>{t.title}</h3>
                    <span className={styles.homeTileMeta}>Smeštaj</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* --- Vesti --- */}
        <section className={styles.homeNewsSection}>
          <div className={`${styles.homeNewsHeader} ${styles.centered}`}>
            <p className={styles.sectionTitle}>Vesti</p>
          </div>

          <div className={styles.homeNewsGrid}>
            {homeNews.slice(0, 3).map((n) => (
              <article
                key={n.id}
                className={styles.homeNewsCard}
                onClick={() => navigate("/vesti")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" ? navigate("/vesti") : null)}
                aria-label={`${n.title} — ${n.region}`}
              >
                <div
                  className={styles.homeNewsThumb}
                  style={{ backgroundImage: `url(${n.image})` }}
                />
                <div className={styles.homeNewsBody}>
                  <span className={styles.homeNewsMeta}>
                    {n.region} • {new Date(n.date).toLocaleDateString("sr-RS")}
                  </span>
                  <h3 className={styles.homeNewsTitle}>{n.title}</h3>
                  <p className={styles.homeNewsExcerpt}>{n.excerpt}</p>
                </div>
              </article>
            ))}

            {/* Kartica “Prikaži više” */}
            <article
              className={`${styles.homeNewsCard} ${styles.homeNewsMoreCard}`}
              onClick={() => navigate("/vesti")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" ? navigate("/vesti") : null)}
              aria-label="Prikaži više vesti"
            >
              <div
                className={styles.homeNewsThumb}
                style={{ backgroundImage: "linear-gradient(135deg, #4f46e5 0%, #111827 120%)" }}
              />
              <div className={`${styles.homeNewsBody} ${styles.homeNewsMoreBody}`}>
                <span className={styles.homeNewsMeta}>Još objava</span>
                <h3 className={styles.homeNewsTitle}>Prikaži više</h3>
                <button className={styles.viewAllBtnSmall}>Otvori vesti →</button>
              </div>
            </article>
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerLeft}>
            Avanture Srbije, Kostolac
            <br />
            Telefon: 069 69 69 699
          </div>
          <div className={styles.footerCenter}>
            <div className={styles.footerIcon}>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                <img src={FaFacebookF} alt="Facebook" />
              </a>
            </div>
            <div className={styles.footerIcon}>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                <img src={FaInstagram} alt="Instagram" />
              </a>
            </div>
            <div className={styles.footerIcon}>
              <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">
                <img src={FaTiktok} alt="TikTok" />
              </a>
            </div>
            <div className={styles.footerIcon}>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                <img src={FaYoutube} alt="YouTube" />
              </a>
            </div>
          </div>
          <div className={styles.footerRight}>
            Autorsko pravo ©{" "}
            <a
              href="https://ognjentomic.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "white", textDecoration: "underline" }}
            >
              Ognjen Tomic
            </a>{" "}
            2025. Sva prava zadržana.
          </div>
        </footer>
      </div>
    </>
  );
}

export default Pocetna;
