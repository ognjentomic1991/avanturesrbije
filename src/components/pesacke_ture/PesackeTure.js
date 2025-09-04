import React, { useMemo, useState } from "react";
import styles from "./pesacke_ture.module.css";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";
import Planinar from "../adrenalinske_ture/padobranac.svg";

/**
 * Sektorski prikaz: Tara, Zlatibor, Goč, Kopaonik (kao na početnoj),
 * + dinamička info kartica o regionu kada je filter aktivan.
 */

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

// Dekorativne boje po regionu (za gradijent thumb-a)
const regionColors = {
  Tara: "#22c55e",
  Zlatibor: "#f59e0b",
  Goč: "#10b981",
  Kopaonik: "#0ea5e9",
};

// Tekstovi za info karticu kada je region aktivan
const regionDescriptions = {
  Tara: {
    location:
      "Nacionalni park u zapadnoj Srbiji iznad kanjona Drine; najbliži ulazi su iz pravca Bajine Bašte, Perućca i Mitrovca.",
    topSpots: [
      "Banjska stena (najpoznatiji vidikovac na Drinu i Perućac)",
      "Zaovinsko jezero (uvale, brane Spajići/Lazići)",
      "Bilješka stena i Osluša (mirni vidikovci bez gužve)",
      "Mitrovac na Tari — šetališta i porodične staze",
      "Rečica Vrelo i Perućac (šetnja uz „Reku godinu”)"
    ],
    mustDo: [
      "Kružna staza do Banj­ske stene za zalazak sunca",
      "Šetnja obalom Zaovinskog jezera i kratki uspon do vidikovca",
      "Poseta manastiru Rača i lagana staza uz reku Raču"
    ],
    food: [
      "Restorani uz Drinu i reku Vrelo na Perućcu (npr. Vrelo)",
      "Planinski hoteli/domska kuhinja Mitrovac/Omorika (domaća jela)",
      "Lokalne kafane u Bajinoj Bašti (pastrmka, gibanica, kajmak)"
    ],
  },
  Zlatibor: {
    location:
      "Planina u zapadnoj Srbiji (opština Čajetina) sa bazom u centru Zlatibora i skijaškim centrom Tornik.",
    topSpots: [
      "Gold gondola do Ribničkog jezera i Tornika",
      "Stopića pećina i Vodopad Gostilje",
      "Muzej na otvorenom „Staro selo” Sirogojno",
      "Staze kroz borove šume oko centra"
    ],
    mustDo: [
      "Vožnja gondolom i kratak uspon do vidikovca na Torniku",
      "Kombinacija pećina + vodopad (Stopića + Gostilje) u jednom danu",
      "Obilazak Sirogojna i degustacija mlečnih specijaliteta"
    ],
    food: [
      "Kafane u centru (komplet lepinja, jela ispod sača)",
      "Planinske kolibe oko Tornika",
      "Etno-domaćinstva u okolini Čajetine/Sirogojna"
    ],
  },
  "Goč": {
    location:
      "Planina iznad Vrnjačke Banje (između Kraljeva i Trstenika), poznata po mirnim šumskim stazama.",
    topSpots: [
      "Šumske staze sa laganim usponima i vidikovcima",
      "Planinarski domovi i mirne čistine za piknik",
      "Izleti iz Vrnjačke Banje (spoj banjskog i planinskog odmora)"
    ],
    mustDo: [
      "Porodična šetnja šumskim kružnim stazama",
      "Grebenska staza za malo više panorame",
      "Banjski dan u Vrnjačkoj Banji + večernja šetnja promenadom"
    ],
    food: [
      "Restorani u Vrnjačkoj Banji (domaća kuhinja, slatke specijalitete)",
      "Planinski domovi i usputne kolibe sa toplim jelima"
    ],
  },
  Kopaonik: {
    location:
      "Najveći skijaški centar Srbije i nacionalni park (blizu Raške/Brzeća); leti popularan za pešačenje i MTB.",
    topSpots: [
      "Pančićev vrh i Suvo Rudište (vidikovci)",
      "Nebeske stolice (arheološki lokalitet)",
      "Semeteško jezero (u okolini, mir za piknik)"
    ],
    mustDo: [
      "Lagane staze oko Konaka + uspon do Pančićevog vrha",
      "MTB/šetnje po travnatim platoima i proplancima",
      "Izlet do Semeteškog jezera (hladovina i odmor)"
    ],
    food: [
      "Restorani i barovi u kompleksu Konaka",
      "Etno-kuće u Brzećima i okolini (kačamak, proje, pite)",
      "Jošanička Banja — domaća kuhinja posle planinarenja"
    ],
  },
};

const baseTours = [
  { name: "Banjska stena – kružna staza", region: "Tara",
    shortDescription: "Lagani uspon do najpoznatijeg vidikovca.",
    description: "Kružna staza ~8 km, pogled na Drinu i Perućac.",
    departure: "09:00h, Perućac", destination: "NP Tara" },
  { name: "Zaovine – jezero i vidikovci", region: "Tara",
    shortDescription: "Šetnja pored vode i panorame na jezero.",
    description: "Porodična tura, blagi usponi, vodič uključen.",
    departure: "10:00h, Zaovine", destination: "NP Tara" },
  { name: "Tornik pešačka ruta", region: "Zlatibor",
    shortDescription: "Staze kroz četinarske šume do Tornika.",
    description: "Srednja zahtevnost, pauze na vidikovcima.",
    departure: "09:30h, Čajetina", destination: "Zlatibor" },
  { name: "Stopića pećina – Gostilje", region: "Zlatibor",
    shortDescription: "Pešačka veza dve turističke atrakcije.",
    description: "Umerena tura, obilazak pećine i vodopada.",
    departure: "10:00h, Sirogojno", destination: "Zlatibor" },
  { name: "Goč – jezera i vidikovci", region: "Goč",
    shortDescription: "Šumske staze, jezera i mirna priroda.",
    description: "Lagano do srednje, idealno za celodnevni izlet.",
    departure: "08:30h, Vrnjačka Banja", destination: "Goč" },
  { name: "Goč – grebenska staza", region: "Goč",
    shortDescription: "Panoramski greben sa pogledima na doline.",
    description: "Srednja zahtevnost, tehnički laki delovi.",
    departure: "09:00h, Kraljevo", destination: "Goč" },
  { name: "Kozje stene trail", region: "Kopaonik",
    shortDescription: "Poznata planinarska ruta sa panoramama.",
    description: "Srednja do veća zahtevnost, vodič i pauze uključene.",
    departure: "08:00h, Brzeće", destination: "Kopaonik" },
  { name: "Semeteško jezero – pešačka tura", region: "Kopaonik",
    shortDescription: "Lagani hod do jezera kroz šume.",
    description: "Porodična tura, mogućnost piknika pored jezera.",
    departure: "10:00h, Raška", destination: "Kopaonik" },
];

// 1) Veća kolekcija radi karusela
const sampleToursAll = Array.from({ length: 18 }, (_, i) => {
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
    image: Planinar,
  };
});

// 2) Ukloni DVE objave iz regiona "Tara"
let taraDrop = 2;
const sampleTours = sampleToursAll.filter(t => {
  if (t.region !== "Tara") return true;
  if (taraDrop > 0) { taraDrop -= 1; return false; }
  return true;
});

// Inline stilovi za sektore i info karticu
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
  thumb: { height: "clamp(96px, 16vw, 120px)", backgroundSize: "cover", backgroundPosition: "center" },
  body: { padding: "10px 12px 12px", display: "flex", flexDirection: "column", gap: "4px" },
  title: { fontSize: 15, lineHeight: 1.25, margin: 0, color: "#111827" },
  meta: { fontSize: 11, color: "#6b7280" },
  excerpt: { fontSize: 13, color: "#374151", margin: 0 },

  // Info kartica za region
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
};

export default function PesackeTure() {
  const [activeRegion, setActiveRegion] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);

  // Filtriraj po aktivnom regionu (ako je izabran)
  const visibleTours = useMemo(
    () => (activeRegion ? sampleTours.filter(t => t.region === activeRegion) : sampleTours),
    [activeRegion]
  );

  // Grupisanje po regionima radi rendera sektora
  const grouped = useMemo(() => {
    const g = {};
    regions.forEach(r => { g[r] = visibleTours.filter(t => t.region === r); });
    return g;
  }, [visibleTours]);

  const info = activeRegion ? regionDescriptions[activeRegion] : null;

  return (
    <div className={styles.container}>
      {/* Sidebar — filteri (na hover se otkrivaju u tvom CSS-u) */}
      <aside className={styles.filtersSidebar} title="Pređi mišem da vidiš filtere">
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži ture po lokaciji</p>
        </div>
        <div className={styles["admin-sidebar-menu"]}>
          <button
            className={`${styles["admin-sidebar-btn"]} ${!activeRegion ? styles.activeFilter : ""}`}
            onClick={() => setActiveRegion(null)}
          >
            Sve lokacije
          </button>
          {regions.map(r => (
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

      <main className={styles.mainContent}>
        <h1 className={styles.adminWelcome}>
          Pešačke ture{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        {/* Dinamička info kartica o regionu */}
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
                  <span style={ui.infoLabel}>Najlepši delovi</span>
                  <ul style={ui.infoUl}>
                    {info.topSpots.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>
                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Obavezno posetite</span>
                  <ul style={ui.infoUl}>
                    {info.mustDo.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>
                <div style={ui.infoCol}>
                  <span style={ui.infoLabel}>Hrana i restorani</span>
                  <ul style={ui.infoUl}>
                    {info.food.map((it, idx) => (
                      <li key={idx} style={ui.infoLi}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Hint kada nije izabran konkretan region */}
        {!activeRegion && (
          <p className={styles.pageIntro}>
            Izaberi region sa leve strane da vidiš kratak vodič: gde je, šta je
            najlepše, šta obavezno obići i gde jesti. Ispod su sektori sa turama
            po regionima — kao na početnoj stranici.
          </p>
        )}

        {/* SEKTORI: Tara, Zlatibor, Goč, Kopaonik */}
        {regions.map(region => {
          const list = grouped[region] || [];
          if (!list.length) return null;

          const color = regionColors[region] || "#4f46e5";
          return (
            <div key={region} style={ui.scope}>
              <p style={ui.sectionTitle}>{region}</p>
              <section style={ui.carousel}>
                <div style={ui.track}>
                  {list.map(tour => {
                    const bg = `linear-gradient(135deg, ${color} 0%, #111827 120%), url(${tour.image})`;
                    return (
                      <article
                        key={tour.id}
                        style={ui.card}
                        onClick={() => setSelectedTour(tour)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={e => e.key === "Enter" && setSelectedTour(tour)}
                        aria-label={`${tour.name} — ${tour.region}`}
                        onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                        onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                      >
                        <div style={{ ...ui.thumb, backgroundImage: bg }} />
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
