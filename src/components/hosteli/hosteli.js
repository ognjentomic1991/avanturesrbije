import React, { useMemo, useState } from "react";
import styles from "./hosteli.module.css";

// koristimo postojeće kartice i modal da ne dupliramo kod
import TourCard from "../adrenalinske_ture/TourCard";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";
// privremena slika – zameni svojom npr. ./hostel.svg kad je dodaš
import PlaceholderImg from "../adrenalinske_ture/padobranac.svg";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

const baseHostels = [
  // Tara
  {
    name: "Hostel Tara View",
    region: "Tara",
    shortDescription: "Sobe i dormitori, pogled na jezero.",
    description: "Wi-Fi, zajednička kuhinja, opcione ture do vidikovaca.",
    departure: "Prijava 14:00h",
    destination: "NP Tara",
  },
  {
    name: "Mitrovac Base Hostel",
    region: "Tara",
    shortDescription: "U srcu Mitrovca, za planinare.",
    description: "Dormitori 6–8 kreveta, planinarske mape i savetovanje.",
    departure: "Prijava 13:00h",
    destination: "Mitrovac",
  },
  // Zlatibor
  {
    name: "Zlatibor Basecamp",
    region: "Zlatibor",
    shortDescription: "Blizu centra, planinski vibe.",
    description: "Privatne sobe i dorm, oprema za sušenje garderobe.",
    departure: "Prijava 14:00h",
    destination: "Zlatibor",
  },
  {
    name: "Tornik Lodge Hostel",
    region: "Zlatibor",
    shortDescription: "Mirno, blizu staza.",
    description: "Zajednička dnevna soba, kamin, organizovane šetnje.",
    departure: "Prijava 15:00h",
    destination: "Tornik",
  },
  // Goč
  {
    name: "Goč Forest Hostel",
    region: "Goč",
    shortDescription: "U hladu četinara, porodično.",
    description: "Dvorište za roštilj, kuhinja, parking.",
    departure: "Prijava 14:00h",
    destination: "Goč",
  },
  {
    name: "Vrnja Banja Trail Hostel",
    region: "Goč",
    shortDescription: "Dobra baza za staze na Goču.",
    description: "Dorm + privatne sobe, radionice vikendom.",
    departure: "Prijava 13:00h",
    destination: "Vrnjačka Banja",
  },
  // Kopaonik
  {
    name: "Kopaonik Summit Hostel",
    region: "Kopaonik",
    shortDescription: "Blizu žičara, sportska ekipa.",
    description: "Ostava za opremu, doručak, transfer do staza.",
    departure: "Prijava 15:00h",
    destination: "Kopaonik",
  },
  {
    name: "Brzeće Riders Hostel",
    region: "Kopaonik",
    shortDescription: "Povoljan smeštaj u Brzeću.",
    description: "Kuhinja, lounge, organizovani izleti do vrhova.",
    departure: "Prijava 14:00h",
    destination: "Brzeće",
  },
];

// 18 kartica – ponovimo bazne sa sufiksom 2/3 radi razlikovanja
const sampleHostels = Array.from({ length: 18 }, (_, i) => {
  const h = baseHostels[i % baseHostels.length];
  const batch = Math.floor(i / baseHostels.length) + 1; // 1, 2 ili 3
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

export default function Hosteli() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleHostels.filter(x => x.region === activeRegion) : sampleHostels),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži hostele po lokaciji</p>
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
          Hosteli{activeRegion ? ` — ${activeRegion}` : ""}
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
