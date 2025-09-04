import React, { useMemo, useState } from "react";
import styles from "./hoteli.module.css";

// koristimo postojeće kartice/modale da ne dupliramo
import TourCard from "../adrenalinske_ture/TourCard";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";
// privremena slika – zameni svojom npr. ./hotel.svg kad je dodaš
import PlaceholderImg from "../adrenalinske_ture/padobranac.svg";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

const baseHotels = [
  // Tara
  {
    name: "Hotel Drina View",
    region: "Tara",
    shortDescription: "Sobe sa pogledom na jezero, spa zona.",
    description: "Restoran, spa & wellness, izleti do Banjske stene.",
    departure: "Prijava od 14:00h",
    destination: "NP Tara",
  },
  {
    name: "Mitrovac Mountain Hotel",
    region: "Tara",
    shortDescription: "Planinski hotel u srcu Mitrovca.",
    description: "Porodične sobe, doručak uključen, parking.",
    departure: "Prijava od 13:00h",
    destination: "Mitrovac",
  },
  // Zlatibor
  {
    name: "Zlatibor Sky Hotel",
    region: "Zlatibor",
    shortDescription: "Blizu centra, pogled na Tornik.",
    description: "Bazen, spa, fitnes, pešačke ture u okolini.",
    departure: "Prijava od 14:00h",
    destination: "Zlatibor",
  },
  {
    name: "Tornik Peak Resort",
    region: "Zlatibor",
    shortDescription: "Moderan resort blizu staza.",
    description: "Wellness, restoran, organizovani izleti.",
    departure: "Prijava od 15:00h",
    destination: "Tornik",
  },
  // Goč
  {
    name: "Goč Lake Hotel",
    region: "Goč",
    shortDescription: "Mirno, pored jezera i šume.",
    description: "Prostrane sobe, restoran, parking.",
    departure: "Prijava od 14:00h",
    destination: "Goč",
  },
  {
    name: "Vrnja Banja Hills",
    region: "Goč",
    shortDescription: "Komfor blizu banje i planine.",
    description: "Spa centar, doručak, izleti ka vrhovima Goča.",
    departure: "Prijava od 13:00h",
    destination: "Vrnjačka Banja",
  },
  // Kopaonik
  {
    name: "Kopaonik Summit Hotel",
    region: "Kopaonik",
    shortDescription: "Uz žičare, ski & bike friendly.",
    description: "Spa, ostava za opremu, transfer do staza.",
    departure: "Prijava od 15:00h",
    destination: "Kopaonik",
  },
  {
    name: "Brzeće Alpine Hotel",
    region: "Kopaonik",
    shortDescription: "Komforan smeštaj u Brzeću.",
    description: "Restoran, lounge, organizovani izleti.",
    departure: "Prijava od 14:00h",
    destination: "Brzeće",
  },
];

// 18 kartica – ponovimo bazne sa sufiksom 2/3 radi razlikovanja naziva
const sampleHotels = Array.from({ length: 18 }, (_, i) => {
  const h = baseHotels[i % baseHotels.length];
  const batch = Math.floor(i / baseHotels.length) + 1; // 1, 2 ili 3
  return {
    id: i + 1,
    name: batch > 1 ? `${h.name} ${batch}` : h.name,
    region: h.region,
    shortDescription: h.shortDescription,
    description: h.description,
    departure: h.departure,
    destination: h.destination,
    image: PlaceholderImg,
  };
});

export default function Hoteli() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleHotels.filter(x => x.region === activeRegion) : sampleHotels),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži hotele po lokaciji</p>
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
        <h1 className={styles["admin-welcome"]}>
          Hoteli{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.tourGrid}>
          {filtered.map(item => (
            <TourCard key={item.id} tour={item} onReadMore={setSelected} />
          ))}
        </div>

        <TourDetailsModal tour={selected} onClose={() => setSelected(null)} />
      </main>
    </div>
  );
}
