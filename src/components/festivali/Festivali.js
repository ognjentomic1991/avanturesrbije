import React, { useMemo, useState } from "react";
import styles from "./festivali.module.css";

// koristimo postojeće kartice/modale iz adrenalinskih tura (da ne dupliramo)
import TourCard from "../adrenalinske_ture/TourCard";
import TourDetailsModal from "../adrenalinske_ture/TourDetailsModal";
// privremena slika – zameni svojom npr. ./festival.svg kad je dodaš
import PlaceholderImg from "../adrenalinske_ture/padobranac.svg";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

// bazne stavke (po 2 za svaku oblast)
const baseTours = [
  // Tara
  {
    name: "Tara – Planinski filmski festival",
    region: "Tara",
    shortDescription: "Projekcije na otvorenom i radionice.",
    description: "Dnevni program + večernje projekcije pod zvezdama.",
    departure: "09:00h, Bajina Bašta",
    destination: "NP Tara",
  },
  {
    name: "Tara – Jazz pod zvezdama",
    region: "Tara",
    shortDescription: "Open-air koncerti na vidikovcima.",
    description: "Lokacije: Mitrovac, Banjska stena. Lokalni i gosti izvođači.",
    departure: "16:00h, Perućac",
    destination: "NP Tara",
  },
  // Zlatibor
  {
    name: "Zlatibor – Etno fest",
    region: "Zlatibor",
    shortDescription: "Folklor, zanati, domaća hrana.",
    description: "Celodnevni program na više punktova oko Tornika.",
    departure: "10:00h, Čajetina",
    destination: "Zlatibor",
  },
  {
    name: "Zlatibor – Letnji muzički festival",
    region: "Zlatibor",
    shortDescription: "Pop/rock večeri na otvorenoj sceni.",
    description: "Line-up raspoređen po danima, prateće radionice.",
    departure: "17:00h, Zlatibor",
    destination: "Zlatibor",
  },
  // Goč
  {
    name: "Goč – Dani planine",
    region: "Goč",
    shortDescription: "Porodični program, priroda i muzika.",
    description: "Mini bina, lokalni bendovi, gastro kutak.",
    departure: "11:00h, Vrnjačka Banja",
    destination: "Goč",
  },
  {
    name: "Goč – Forest Vibes",
    region: "Goč",
    shortDescription: "Elektronska muzika u šumi.",
    description: "Dnevni i noćni setovi, kamp zona.",
    departure: "15:00h, Kraljevo",
    destination: "Goč",
  },
  // Kopaonik
  {
    name: "Kopaonik – Snow&Sound (letnja ed.)",
    region: "Kopaonik",
    shortDescription: "Open-air DJ stage na planini.",
    description: "Dnevni program uz aktivnosti na stazama.",
    departure: "13:00h, Brzeće",
    destination: "Kopaonik",
  },
  {
    name: "Kopaonik – Mountain Art Days",
    region: "Kopaonik",
    shortDescription: "Street art, radionice, koncerti.",
    description: "Više lokacija po planini, večernji nastupi.",
    departure: "12:00h, Raška",
    destination: "Kopaonik",
  },
];

// 18 kartica (ponovimo bazne sa sufiksom 2/3 radi razlikovanja)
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

export default function Festivali() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selectedTour, setSelectedTour] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleTours.filter((t) => t.region === activeRegion) : sampleTours),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži festivale po lokaciji</p>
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
          Festivali{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.tourGrid}>
          {filtered.map((tour) => (
            <TourCard key={tour.id} tour={tour} onReadMore={setSelectedTour} />
          ))}
        </div>

        <TourDetailsModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      </main>
    </div>
  );
}
