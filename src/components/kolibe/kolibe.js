import React, { useMemo, useState } from "react";
import styles from "./kolibe.module.css";

// Reuse već gotovih kartica/modala
import TourCard from "../adrenalinske_ture/TourCard";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";

// Privremena slika (zameni kad dodaš npr. ./koliba.svg u ovaj folder)
import PlaceholderImg from "../adrenalinske_ture/padobranac.svg";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

const baseCabins = [
  // Tara
  {
    name: "Koliba Jezero",
    region: "Tara",
    shortDescription: "Drvena koliba uz samu obalu jezera.",
    description: "Terasa sa pogledom, kamin, roštilj; idealno za dvoje.",
    departure: "Check-in od 14:00",
    destination: "NP Tara",
  },
  {
    name: "Mitrovac Cabin",
    region: "Tara",
    shortDescription: "Planinska koliba u borovoj šumi.",
    description: "2 spavaće, kuhinja, dvorište, parking.",
    departure: "Check-in od 13:00",
    destination: "Mitrovac",
  },
  // Zlatibor
  {
    name: "Zlatiborska Brvnara",
    region: "Zlatibor",
    shortDescription: "Autentična brvnara blizu centra.",
    description: "Spa popusti, veranda, Wi-Fi, smart TV.",
    departure: "Check-in od 14:00",
    destination: "Zlatibor",
  },
  {
    name: "Tornik View Cabin",
    region: "Zlatibor",
    shortDescription: "Pogled na Tornik, mirno okruženje.",
    description: "Kuhinja, grejanje, privatni parking.",
    departure: "Check-in od 15:00",
    destination: "Tornik",
  },
  // Goč
  {
    name: "Goč Forest House",
    region: "Goč",
    shortDescription: "Porodična koliba na proplanku.",
    description: "Dvorište, roštilj, blizu staza.",
    departure: "Check-in od 14:00",
    destination: "Goč",
  },
  {
    name: "Banja Hills Cabin",
    region: "Goč",
    shortDescription: "Koliba nadomak Vrnjačke Banje.",
    description: "Terasa, parking, popusti za spa centre.",
    departure: "Check-in od 13:00",
    destination: "Vrnjačka Banja",
  },
  // Kopaonik
  {
    name: "Kopaonik Alpine Cabin",
    region: "Kopaonik",
    shortDescription: "Ski/bike friendly, blizu staza.",
    description: "Ostava za opremu, kamin, kuhinja.",
    departure: "Check-in od 15:00",
    destination: "Kopaonik",
  },
  {
    name: "Brzeće Chalet",
    region: "Kopaonik",
    shortDescription: "Komforna koliba u Brzeću.",
    description: "2 spavaće, dnevna, transfer do žičara.",
    departure: "Check-in od 14:00",
    destination: "Brzeće",
  },
];

// Napravi tačno 18 koliba ponavljanjem baze
const sampleCabins = Array.from({ length: 18 }, (_, i) => {
  const base = baseCabins[i % baseCabins.length];
  const batch = Math.floor(i / baseCabins.length) + 1; // 1–3
  return {
    id: i + 1,
    name: batch > 1 ? `${base.name} ${batch}` : base.name,
    region: base.region,
    shortDescription: base.shortDescription,
    description: base.description,
    departure: base.departure,
    destination: base.destination,
    image: PlaceholderImg,
  };
});

export default function Kolibe() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleCabins.filter(c => c.region === activeRegion) : sampleCabins),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar filteri */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži kolibe po lokaciji</p>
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
          Planinske kolibe{activeRegion ? ` — ${activeRegion}` : ""}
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
