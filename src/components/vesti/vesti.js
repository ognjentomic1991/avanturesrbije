import React, { useMemo, useState } from "react";
import styles from "./vesti.module.css";
import NewsCard from "./NewsCard";
import NewsDetailsModal from "./NewsDetailsModal";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

// Bazne vesti (po 2 za svaku oblast), dupliramo do 12+
const baseNews = [
  // Tara
  {
    title: "NP Tara: Uređenje staza počinje u aprilu",
    region: "Tara",
    excerpt: "Planirana obnova signalizacije i odmorišta na ključnim rutama.",
    content:
      "U saradnji sa lokalnim planinarskim društvima počinje obnova markacija i postavljanje novih info-tabli. Radovi će trajati dve nedelje, a staze ostaju otvorene uz kraća zadržavanja.",
    source: "Avanture Srbije",
    date: "2025-03-12",
    image: "https://picsum.photos/seed/vest-tara1/800/600",
  },
  {
    title: "Zaovinsko jezero: ekološka akcija",
    region: "Tara",
    excerpt: "Vikend čišćenja obale i edukativne radionice za decu.",
    content:
      "Volonteri će čistiti obalu i prilazne staze. Za najmlađe su planirane radionice o očuvanju prirode, kao i mini foto-konkurs.",
    source: "Opština Bajina Bašta",
    date: "2025-03-05",
    image: "https://picsum.photos/seed/vest-tara2/800/600",
  },

  // Zlatibor
  {
    title: "Zlatibor: Nova vidikovac-platforma",
    region: "Zlatibor",
    excerpt: "Pogled na Tornik i okolna sela uz sigurnu ogradu i klupe.",
    content:
      "Platforma je dostupna pešacima i biciklistima. Postavljena je LED rasveta niskog intenziteta kako bi se očuvala noćna fauna.",
    source: "TO Zlatibor",
    date: "2025-02-27",
    image: "https://picsum.photos/seed/vest-zl1/800/600",
  },
  {
    title: "Gostilje: Radovi na prilaznom putu",
    region: "Zlatibor",
    excerpt: "Privremena izmena režima saobraćaja narednih 10 dana.",
    content:
      "Zbog bezbednosti posetilaca, molimo da pratite privremenu signalizaciju. Pristup pešacima do vodopada je omogućen u punom kapacitetu.",
    source: "JKP Čajetina",
    date: "2025-03-01",
    image: "https://picsum.photos/seed/vest-zl2/800/600",
  },

  // Goč
  {
    title: "Goč: Prolećna škola planinarenja",
    region: "Goč",
    excerpt: "Besplatne radionice orijentacije i sigurnosti na stazi.",
    content:
      "Polaznici uče rad sa mapom/kompasom i osnovnu prvu pomoć. Potrebna prijava unapred zbog ograničenog broja mesta.",
    source: "Planinarski klub Goč",
    date: "2025-02-18",
    image: "https://picsum.photos/seed/vest-goc1/800/600",
  },
  {
    title: "Vrnjačka Banja: Otvaranje sezone na Goču",
    region: "Goč",
    excerpt: "Promotivne ture i gastro-kutak lokalnih proizvođača.",
    content:
      "Biće organizovane tri rute različite dužine, a posetioci mogu probati lokalne sirupe, med i zanatski hleb.",
    source: "TO Vrnjačka Banja",
    date: "2025-03-09",
    image: "https://picsum.photos/seed/vest-goc2/800/600",
  },

  // Kopaonik
  {
    title: "Kopaonik: Novi MTB segment test faza",
    region: "Kopaonik",
    excerpt: "Kratak flow trail namenjen rekreativcima i početnicima.",
    content:
      "Segment je otvoren radnim danima uz prisustvo patrole. Oprema (kaciga, rukavice) obavezna. Prikupljaju se sugestije korisnika.",
    source: "Skijališta Srbije",
    date: "2025-02-22",
    image: "https://picsum.photos/seed/vest-kop1/800/600",
  },
  {
    title: "Semeteško jezero: Kontrola parkiranja",
    region: "Kopaonik",
    excerpt: "Najavljena stroža kontrola parkiranja uz označene zone.",
    content:
      "Zbog zaštite osetljivog područja, svaki parking van obeleženih zona biće sankcionisan. Prednost pešacima i biciklistima.",
    source: "Opština Raška",
    date: "2025-03-06",
    image: "https://picsum.photos/seed/vest-kop2/800/600",
  },
];

// Do ~12 vesti
const sampleNews = Array.from({ length: 12 }, (_, i) => {
  const n = baseNews[i % baseNews.length];
  const batch = Math.floor(i / baseNews.length) + 1;
  return {
    id: i + 1,
    title: batch > 1 ? `${n.title} (${batch})` : n.title,
    region: n.region,
    excerpt: n.excerpt,
    content: n.content,
    source: n.source,
    date: n.date,
    image: n.image,
  };
});

export default function Vesti() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selectedNews, setSelectedNews] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleNews.filter(n => n.region === activeRegion) : sampleNews),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar sa filterima */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži vesti po lokaciji</p>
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

      {/* Glavni sadržaj */}
      <main className={styles.mainContent}>
        <h1 className={styles.adminWelcome}>
          Vesti{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.newsGrid}>
          {filtered.map(item => (
            <NewsCard key={item.id} item={item} onReadMore={setSelectedNews} />
          ))}
        </div>

        <NewsDetailsModal item={selectedNews} onClose={() => setSelectedNews(null)} />
      </main>
    </div>
  );
}
