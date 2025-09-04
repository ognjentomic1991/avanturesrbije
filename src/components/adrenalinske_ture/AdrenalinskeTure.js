import React, { useMemo, useState, useEffect, useRef } from "react";
import styles from "./adrenalinske_ture.module.css";
import TourDetailsModal from "./TourDetailsModal";
import Padobranac from "./padobranac.svg";

/**
 * Sektori po regionu (Tara, Zlatibor, Goč, Kopaonik)
 * + info: lokacija, top-spots, must-do, hrana, najbolje vreme, bezbednosne napomene
 * + badge težina (easy/medium/hard)
 * + sidebar: "peek" (hover desktop) + tap toggle (mobile)
 */

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

// Boje za gradijent thumb-a
const regionColors = {
  Tara: "#22c55e",
  Zlatibor: "#f59e0b",
  Goč: "#10b981",
  Kopaonik: "#0ea5e9",
};

// Tekstovi po regionu (adrenalinski fokus)
const regionDescriptions = {
  Tara: {
    location:
      "Zapadna Srbija, Nacionalni park Tara iznad kanjona Drine; baze: Perućac, Mitrovac, Bajina Bašta.",
    topSpots: [
      "Rafting Tarom/Drinom (proleće = veći vodostaj)",
      "Vidikovci Banjska stena / Osluša",
      "Outdoor kampovi (Grab) kao polazne baze",
    ],
    mustDo: [
      "Rafting sa iskusnim skiperima (oprema obezbeđena)",
      "Zipline / kratke via ferrata sekcije",
      "Jutarnji rafting + popodne Banjska stena",
    ],
    food: [
      "Perućac – restorani uz reku Vrelo (pastrmka)",
      "Bajina Bašta – jela ispod sača, kajmak",
      "Planinski domovi Mitrovac/Omorika",
    ],
    bestTime:
      "Maj–jul za rafting (viši vodostaj), avgust–oktobar za stabilnije vreme i vidike.",
    safety: [
      "Za rafting: obavezno prsluk/kaciga, slušaj skipera.",
      "Proveri vremensku prognozu i vodostaj pre polaska.",
      "Na vidikovcima poštuj ograde i markacije.",
    ],
  },
  Zlatibor: {
    location:
      "Planina u zapadnoj Srbiji (opština Čajetina); baza: centar Zlatibora i Tornik.",
    topSpots: [
      "Paraglajding sa Tornika (tandem)",
      "Zipline i avantura-parkovi",
      "Gold gondola – start tačke za MTB/hike",
    ],
    mustDo: [
      "Tandem paraglajding (uz vremenske uslove)",
      "Serije zipline preleta + avantura-park",
      "Kratak MTB krug oko Ribničkog jezera",
    ],
    food: [
      "Centar – komplet lepinja, jela ispod sača",
      "Kolibe ka Torniku – čorbe, gulaš, pite",
      "Etno domaćinstva (Sirogojno/okolina)",
    ],
    bestTime:
      "Maj–oktobar (termo za letenje, suvi trailovi); zimi skijanje i zimske aktivnosti.",
    safety: [
      "Paraglajding: poštuj instrukcije pilota, odelo prema temperaturi.",
      "Zipline: pravilno vezivanje i rukavice po potrebi.",
      "MTB: kaciga, kočnice ispravne, ne precenjuj brzinu.",
    ],
  },
  Goč: {
    location:
      "Iznad Vrnjačke Banje; mirne šume, ferata sektori i šumske MTB rute.",
    topSpots: [
      "Intro via ferata (za početnike i rekreativce)",
      "MTB šumske staze (light enduro)",
      "Vidikovci i čistine za tehniku",
    ],
    mustDo: [
      "Ferata sa vodičem i kompletnom opremom",
      "MTB krug sa laganim usponima",
      "Spa/banja oporavak u Vrnjačkoj Banji",
    ],
    food: [
      "Vrnjačka Banja – domaća kuhinja i poslastice",
      "Planinski domovi – topla čorba posle ture",
    ],
    bestTime:
      "April–jun i septembar–oktobar: umerene temperature, suvi tereni.",
    safety: [
      "Ferata: obavezno samosiguranje, proveri set i karabinere.",
      "MTB: kaciga, rukavice; pazi na mokro lišće/korene.",
      "Snalaženje: prati markacije/GPX, signal slab na mestima.",
    ],
  },
  Kopaonik: {
    location:
      "Nacionalni park i najveći ski-centar; leti MTB/ferrata, zimi skijanje.",
    topSpots: [
      "MTB/downhill (žičara + uređene rute)",
      "Via ferrata sa pogledima",
      "Suvo Rudište / Pančićev vrh – sunset foto pauze",
    ],
    mustDo: [
      "Downhill/flow sa instruktorom (ako si početnik)",
      "Ferata pre zalaska (uz prognozu vetra)",
      "Lagan sunset hike do Pančićevog vrha",
    ],
    food: [
      "Konaci – raznolika ponuda",
      "Brzeće/okolna sela – kačamak, pite",
      "Jošanička Banja – domaća kuhinja",
    ],
    bestTime:
      "Jun–septembar: suvi trailovi i dugi dani; zimi (dec–mart) ski sezona.",
    safety: [
      "MTB: pun-face kaciga za DH, štitnici, kočnice ispravne.",
      "Ferrata: obavezna oprema/obuka, poštuj vodiča.",
      "Vreme: planina se brzo menja – slojevita garderoba.",
    ],
  },
};

// 8 osnovnih tura (sad imaju i "difficulty")
const baseTours = [
  // Tara
  {
    name: "Skok padobranom Tara",
    region: "Tara",
    shortDescription: "Skok iz 3500 m uz instruktora.",
    description: "Tandem skok, kompletna oprema i obuka pre poletanja.",
    departure: "08:00h, Beograd",
    destination: "Tara, Srbija",
    difficulty: "hard",
  },
  {
    name: "Rafting Tara",
    region: "Tara",
    shortDescription: "Adrenalinski spust kroz bukove Tare.",
    description: "Rafting u pratnji vodiča, sva oprema obezbeđena.",
    departure: "06:00h, Užice",
    destination: "Kamp Grab",
    difficulty: "medium",
  },
  // Zlatibor
  {
    name: "Paraglajding Zlatibor",
    region: "Zlatibor",
    shortDescription: "Tandem let iznad Zlatibora.",
    description: "Poletanje sa Tornika, 15–25 min u vazduhu.",
    departure: "09:00h, Čajetina",
    destination: "Zlatibor",
    difficulty: "medium",
  },
  {
    name: "Zipline Zlatibor",
    region: "Zlatibor",
    shortDescription: "Let preko doline – čista doza brzine.",
    description: "Više dužina zipline-a, instruktori i oprema uključeni.",
    departure: "11:00h, Zlatibor",
    destination: "Zlatibor",
    difficulty: "easy",
  },
  // Goč
  {
    name: "Via Ferrata Goč",
    region: "Goč",
    shortDescription: "Osigurane staze po stenama Goča.",
    description: "Kaciga, pojas i set za feratu uključeni.",
    departure: "08:00h, Vrnjačka Banja",
    destination: "Goč",
    difficulty: "medium",
  },
  {
    name: "MTB Goč",
    region: "Goč",
    shortDescription: "Planinski biciklizam kroz šume Goča.",
    description: "Enduro rute, vodič i zaštitna oprema.",
    departure: "07:30h, Kraljevo",
    destination: "Goč",
    difficulty: "medium",
  },
  // Kopaonik
  {
    name: "MTB Kopaonik",
    region: "Kopaonik",
    shortDescription: "Uređene enduro/downhill staze.",
    description: "Transfer žičarom, vodič i zaštitna oprema.",
    departure: "07:00h, Kruševac",
    destination: "Kopaonik",
    difficulty: "hard",
  },
  {
    name: "Via Ferrata Kopaonik",
    region: "Kopaonik",
    shortDescription: "Ferata rute sa panoramom Kopaonika.",
    description: "Obavezna uvodna obuka i oprema na licu mesta.",
    departure: "09:00h, Raška",
    destination: "Kopaonik",
    difficulty: "medium",
  },
];

// Produkuj 18 (ponavljanje sa sufiksom 2/3)
const sampleTours = Array.from({ length: 18 }, (_, i) => {
  const t = baseTours[i % baseTours.length];
  const batch = Math.floor(i / baseTours.length) + 1;
  return {
    id: i + 1,
    name: batch > 1 ? `${t.name} ${batch}` : t.name,
    region: t.region,
    shortDescription: t.shortDescription,
    description: t.description,
    departure: t.departure,
    destination: t.destination,
    difficulty: t.difficulty,
    image: Padobranac,
  };
});

// UI inline stilovi (sektori, info-kartica, kartice)
const ui = {
  scope: { width: "100%", padding: "0 24px", margin: "12px auto 28px" },
  sectionTitle: {
    width: "100%", textAlign: "center", margin: "0 auto 10px",
    fontWeight: 800, fontSize: "clamp(18px, 2.4vw, 24px)", letterSpacing: ".3px",
    color: "#111827",
  },
  carousel: { width: "100%", overflowX: "auto", padding: "0.6rem 0", display: "flex" },
  track: {
    display: "flex", gap: "14px", padding: "0 12px",
    maxWidth: "1200px", margin: "0 auto",
  },
  card: {
    background: "#fff", borderRadius: "12px",
    boxShadow: "0 5px 14px rgba(0,0,0,.10)",
    overflow: "hidden", cursor: "pointer",
    display: "flex", flexDirection: "column",
    transition: "transform .15s ease, boxShadow .15s ease",
    flex: "0 0 clamp(170px, 26vw, 220px)",
  },
  thumbWrap: { position: "relative" },
  thumb: { height: "clamp(96px, 16vw, 120px)", backgroundSize: "cover", backgroundPosition: "center" },
  badge: (level) => ({
    position: "absolute", top: 8, right: 8, padding: "3px 8px",
    fontSize: 11, fontWeight: 700, borderRadius: 999,
    background:
      level === "easy" ? "rgba(16,185,129,.95)" :
      level === "medium" ? "rgba(245,158,11,.95)" :
      "rgba(239,68,68,.95)",
    color: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,.18)",
    letterSpacing: ".2px",
    textTransform: "uppercase",
  }),
  body: { padding: "10px 12px 12px", display: "flex", flexDirection: "column", gap: "4px" },
  title: { fontSize: 15, lineHeight: 1.25, margin: 0, color: "#111827" },
  meta: { fontSize: 11, color: "#6b7280" },
  excerpt: { fontSize: 13, color: "#374151", margin: 0 },

  // Info kartica
  infoWrap: { width: "100%", padding: "0 24px", margin: "6px auto 18px" },
  infoCard: {
    maxWidth: 1000, margin: "0 auto", background: "#ffffff",
    borderRadius: 14, boxShadow: "0 6px 18px rgba(0,0,0,.12)",
    padding: "16px 18px", color: "#111827"
  },
  infoTitle: { margin: "0 0 6px", fontSize: 20, fontWeight: 800 },
  infoRow: {
    display: "grid", gap: 12,
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    alignItems: "start", marginTop: 8
  },
  infoCol: { display: "flex", flexDirection: "column", gap: 6 },
  infoLabel: { fontSize: 12, color: "#6b7280", textTransform: "uppercase", letterSpacing: ".5px" },
  infoP: { margin: 0, fontSize: 14, lineHeight: 1.45, color: "#1f2937" },
  infoUl: { margin: 0, paddingLeft: 16 },
  infoLi: { fontSize: 14, lineHeight: 1.45, color: "#1f2937", marginBottom: 4 },

  // Sidebar peek
  sidebarBase: (open) => ({
    width: open ? 300 : 56,              // sužen kad je zatvoren
    transition: "width 180ms ease",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    position: "relative",
  }),
  sidebarMenu: (open) => ({
    width: "100%",
    display: open ? "flex" : "none",
    flexDirection: "column",
    gap: ".5rem",
  }),
  sidebarTitle: { marginTop: 8, textAlign: "center", cursor: "default" },

  // Peek dugme (mobilno + i desktop klik)
  peekBtn: {
    position: "absolute",
    top: 8,
    left: 8,
    width: 40,
    height: 40,
    borderRadius: 12,
    background: "#e5e7eb",
    border: "1px solid #d1d5db",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,.08)",
    userSelect: "none",
  },
};

function AdrenalinskeTure() {
  const [activeRegion, setActiveRegion] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);

  // Responsivnost: mobilno određuje tap toggle
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Peek sidebar: hover (desktop) + tap toggle (mobile/desktop)
  const [hover, setHover] = useState(false);
  const [forceOpen, setForceOpen] = useState(false);
  const sidebarOpen = (isMobile ? forceOpen : hover || forceOpen);

  // Zatvori tap-om van sidebara na mobilnom
  const asideRef = useRef(null);
  useEffect(() => {
    if (!isMobile || !sidebarOpen) return;
    const onDocClick = (e) => {
      if (asideRef.current && !asideRef.current.contains(e.target)) {
        setForceOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [isMobile, sidebarOpen]);

  // Filtrirano po aktivnom regionu
  const visibleTours = useMemo(
    () => (activeRegion ? sampleTours.filter(t => t.region === activeRegion) : sampleTours),
    [activeRegion]
  );

  // Grupisanje po regionima (sektori)
  const groupedRaw = useMemo(() => {
    const g = {};
    regions.forEach(r => { g[r] = visibleTours.filter(t => t.region === r); });
    return g;
  }, [visibleTours]);

  // Ukloni DVE ture iz Tare (sa kraja)
  const grouped = useMemo(() => {
    const copy = { ...groupedRaw };
    if (copy.Tara && copy.Tara.length > 0) {
      const cut = Math.max(0, copy.Tara.length - 2);
      copy.Tara = copy.Tara.slice(0, cut);
    }
    return copy;
  }, [groupedRaw]);

  const info = activeRegion ? regionDescriptions[activeRegion] : null;

  return (
    <div className={styles.container}>
      {/* Sidebar (peek) */}
      <aside
        ref={asideRef}
        className={styles.filtersSidebar}
        style={ui.sidebarBase(sidebarOpen)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        aria-expanded={sidebarOpen}
      >
        {/* Peek dugme – uvek prisutno; na mobilnom glavni način otvaranja */}
        <button
          type="button"
          aria-label={sidebarOpen ? "Sakrij filtere" : "Prikaži filtere"}
          style={ui.peekBtn}
          onClick={() => setForceOpen(v => !v)}
        >
          ☰
        </button>

        <div
          className={styles["admin-sidebar-title"]}
          style={ui.sidebarTitle}
          onClick={() => setForceOpen(v => !v)}  /* i klik na naslov otvara/zatvara */
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setForceOpen(v => !v)}
        >
          <h2>Filteri</h2>
          <p>Prikaži avanture po lokaciji</p>
        </div>

        <div className={styles["admin-sidebar-menu"]} style={ui.sidebarMenu(sidebarOpen)}>
          <button
            className={`${styles["admin-sidebar-btn"]} ${!activeRegion ? styles.activeFilter : ""}`}
            onClick={() => setActiveRegion(null)}
          >
            Sve lokacije
          </button>

          {regions.map((r) => (
            <button
              key={r}
              className={`${styles["admin-sidebar-btn"]} ${activeRegion === r ? styles.activeFilter : ""}`}
              onClick={() => setActiveRegion(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </aside>

      {/* Glavni sadržaj */}
      <main className={styles.mainContent}>
        <h1 className={styles.adminWelcome}>
          Adrenalinske ture{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        {/* Info o regionu + najbolje vreme + bezbednost */}
        {info && (
          <div style={ui.infoWrap}>
            <div style={ui.infoCard}>
              <h2 style={ui.infoTitle}>O regionu: {activeRegion}</h2>
              <div style={ui.infoRow}>
                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Gde se nalazi</span>
                  <p style={ui.infoP}>{info.location}</p>
                </div>

                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Adrenalinski vrhunci</span>
                  <ul style={ui.infoUl}>
                    {info.topSpots.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>

                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Obavezno probaj</span>
                  <ul style={ui.infoUl}>
                    {info.mustDo.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>

                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Gde jesti</span>
                  <ul style={ui.infoUl}>
                    {info.food.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>

                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Najbolje vreme u godini</span>
                  <p style={ui.infoP}>{info.bestTime}</p>
                </div>

                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Bezbednosne napomene</span>
                  <ul style={ui.infoUl}>
                    {info.safety.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SEKTORI: Tara, Zlatibor, Goč, Kopaonik */}
        {regions.map(region => {
          const baseList = grouped[region] || [];
          if (!baseList.length) return null;

          const color = regionColors[region] || "#4f46e5";
          return (
            <div key={region} style={ui.scope}>
              <p style={ui.sectionTitle}>{region}</p>
              <section style={ui.carousel}>
                <div style={ui.track}>
                  {baseList.map(tour => {
                    const bg = `linear-gradient(135deg, ${color} 0%, #111827 120%), url(${tour.image})`;
                    return (
                      <article
                        key={tour.id}
                        style={ui.card}
                        onClick={() => setSelectedTour(tour)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={e => e.key === "Enter" && setSelectedTour(tour)}
                        aria-label={`${tour.name} — ${tour.region} (${tour.difficulty})`}
                        onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                        onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                      >
                        <div style={ui.thumbWrap}>
                          <div style={{ ...ui.thumb, backgroundImage: bg }} />
                          <span style={ui.badge(tour.difficulty)}>
                            {tour.difficulty}
                          </span>
                        </div>

                        <div style={ui.body}>
                          <span style={ui.meta}>{tour.region}</span>
                          <h3 style={ui.title}>{tour.name}</h3>
                          <p style={ui.excerpt}>{tour.shortDescription}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>
          );
        })}

        <TourDetailsModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      </main>
    </div>
  );
}

export default AdrenalinskeTure;
