import React, { useMemo, useState } from "react";
import styles from "./apartmani.module.css";

// koristimo već postojeće kartice i modal
import TourCard from "../adrenalinske_ture/TourCard";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";

// privremena slika – zameni svojom npr. `./apartment.svg`
import PlaceholderImg from "../adrenalinske_ture/padobranac.svg";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

// bazne stavke (po 2 za svaku oblast)
const baseStays = [
  // Tara
  {
    name: "Zaovine – Planinska koliba",
    region: "Tara",
    shortDescription: "Drvena koliba pored jezera, mir i tišina.",
    description: "2–4 osobe, terasa sa pogledom, parking, Wi-Fi.",
    departure: "Check-in 14:00",
    destination: "Zaovine, NP Tara",
  },
  {
    name: "Mitrovac – Apartman Bor",
    region: "Tara",
    shortDescription: "Apartman uz borovu šumu, blizu staza.",
    description: "1 spavaća + dnevna, kuhinja, grejanje.",
    departure: "Check-in 14:00",
    destination: "Mitrovac, NP Tara",
  },
  // Zlatibor
  {
    name: "Tornik – Apartman Panorama",
    region: "Zlatibor",
    shortDescription: "Pogled na Tornik, blizu žičare.",
    description: "Do 4 osobe, terasa, parking, Wi-Fi.",
    departure: "Check-in 15:00",
    destination: "Zlatibor",
  },
  {
    name: "Gostilje – Brvnara Potočić",
    region: "Zlatibor",
    shortDescription: "Rustična brvnara blizu vodopada.",
    description: "2–3 osobe, kamin, dvorište, roštilj.",
    departure: "Check-in 14:00",
    destination: "Gostilje",
  },
  // Goč
  {
    name: "Goč – Apartman Jezero",
    region: "Goč",
    shortDescription: "Mirna lokacija kraj jezera i šume.",
    description: "1 spavaća, dnevna, kuhinja, pet-friendly.",
    departure: "Check-in 13:00",
    destination: "Goč",
  },
  {
    name: "Goč – Planinska kuća Greben",
    region: "Goč",
    shortDescription: "Kuća na grebenu sa panoramom.",
    description: "Do 6 osoba, terasa, kamin, parking.",
    departure: "Check-in 14:00",
    destination: "Goč",
  },
  // Kopaonik
  {
    name: "Kopaonik – Konaci studio",
    region: "Kopaonik",
    shortDescription: "Studio u centru, blizu staza.",
    description: "2–3 osobe, kuhinja, Wi-Fi, skijašnica.",
    departure: "Check-in 15:00",
    destination: "Kopaonik",
  },
  {
    name: "Kopaonik – Chalet Sunčani vrhovi",
    region: "Kopaonik",
    shortDescription: "Komforan chalet sa dvorištem.",
    description: "Do 6 osoba, sauna, parking.",
    departure: "Check-in 15:00",
    destination: "Kopaonik",
  },
];

// ukupno 18 kartica – ponovimo bazne sa sufiksom 2/3 radi razlikovanja
const sampleStays = Array.from({ length: 18 }, (_, i) => {
  const t = baseStays[i % baseStays.length];
  const batch = Math.floor(i / baseStays.length) + 1; // 1, 2 ili 3
  return {
    id: i + 1,
    name: batch > 1 ? `${t.name} ${batch}` : t.name,
    region: t.region,
    shortDescription: t.shortDescription,
    description: t.description,
    departure: t.departure,
    destination: t.destination,
    image: PlaceholderImg,
  };
});

export default function Apartmani_U_Prirodi() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selectedTour, setSelectedTour] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleStays.filter((s) => s.region === activeRegion) : sampleStays),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži apartmane po lokaciji</p>
        </div>
        <div className={styles["admin-sidebar-menu"]}>
          <button
            className={`${styles["admin-sidebar-btn"]} ${!activeRegion ? styles.activeFilter : ""}`}
            onClick={() => setActiveRegion(null)}
          >
            Sve lokacije
          </button>
          {regions.map((r) => (
            <button
              key={r}
              className={`${styles["admin-sidebar-btn"]} ${
                activeRegion === r ? styles.activeFilter : ""
              }`}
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
          Apartmani u prirodi{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.tourGrid}>
          {filtered.map((stay) => (
            <TourCard key={stay.id} tour={stay} onReadMore={setSelectedTour} />
          ))}
        </div>

        <TourDetailsModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      </main>
    </div>
  );
}
