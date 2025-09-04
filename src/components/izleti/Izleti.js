import React, { useMemo, useState } from "react";
import styles from "./izleti.module.css";

// koristimo već postojeće kartice/modal iz adrenalinskih tura
import TourCard from "../adrenalinske_ture/TourCard";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";
import PlaceholderImg from "../adrenalinske_ture/padobranac.svg"; // zameni svojim npr. ./izlet.svg

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

const baseTours = [
  // Tara
  {
    name: "Izlet – Banjska stena & Perućac",
    region: "Tara",
    shortDescription: "Vidikovci, jezero i lagana šetnja.",
    description: "Panoramska tura: Banjska stena, Perućac, slobodno vreme.",
    departure: "08:00h, Beograd",
    destination: "NP Tara",
  },
  {
    name: "Izlet – Zaovine & Mitrovac",
    region: "Tara",
    shortDescription: "Jezero, šuma i planinski vazduh.",
    description: "Obilazak Zaovinskog jezera i centra Mitrovac.",
    departure: "09:00h, Bajina Bašta",
    destination: "NP Tara",
  },
  // Zlatibor
  {
    name: "Izlet – Stopića pećina & Gostilje",
    region: "Zlatibor",
    shortDescription: "Vodopad Gostilje i pećina u jednom danu.",
    description: "Lagano dnevno putovanje sa vodičem i pauzama.",
    departure: "09:30h, Čajetina",
    destination: "Zlatibor",
  },
  {
    name: "Izlet – Sirogojno i Tornik",
    region: "Zlatibor",
    shortDescription: "Muzej na otvorenom i panorame.",
    description: "Poseta Sirogojnu i vožnja do Tornika.",
    departure: "10:00h, Zlatibor",
    destination: "Zlatibor",
  },
  // Goč
  {
    name: "Izlet – Goč jezera & vidikovci",
    region: "Goč",
    shortDescription: "Mirna priroda i šumske staze.",
    description: "Porodični izlet sa laganim šetnjama i piknikom.",
    departure: "08:30h, Vrnjačka Banja",
    destination: "Goč",
  },
  {
    name: "Izlet – Goč manastiri",
    region: "Goč",
    shortDescription: "Kultura, istorija i priroda.",
    description: "Obilazak obližnjih manastira i vidikovaca.",
    departure: "09:00h, Kraljevo",
    destination: "Goč",
  },
  // Kopaonik
  {
    name: "Izlet – Pančićev vrh & Kozje stene",
    region: "Kopaonik",
    shortDescription: "Najviši vrh i čuveni vidikovci.",
    description: "Žičara (po želji), lagane šetnje, slobodno vreme.",
    departure: "08:00h, Brzeće",
    destination: "Kopaonik",
  },
  {
    name: "Izlet – Semeteško jezero",
    region: "Kopaonik",
    shortDescription: "Šetnja i odmor kraj jezera.",
    description: "Prijatna dnevna tura sa piknikom.",
    departure: "10:00h, Raška",
    destination: "Kopaonik",
  },
];

// ukupno 18 kartica – ponovi bazne sa sufiksom 2/3 radi različitih naziva
const sampleTours = Array.from({ length: 18 }, (_, i) => {
  const t = baseTours[i % baseTours.length];
  const batch = Math.floor(i / baseTours.length) + 1; // 1, 2 ili 3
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

export default function Izleti() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selectedTour, setSelectedTour] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleTours.filter(t => t.region === activeRegion) : sampleTours),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži izlete po lokaciji</p>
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
          Izleti{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.tourGrid}>
          {filtered.map(tour => (
            <TourCard key={tour.id} tour={tour} onReadMore={setSelectedTour} />
          ))}
        </div>

        <TourDetailsModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      </main>
    </div>
  );
}
