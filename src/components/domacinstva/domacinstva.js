import React, { useMemo, useState } from "react";
import styles from "./domacinstva.module.css"; // koristi postojeće ime fajla
import HouseholdImg from "./padobranac.svg"; // lokalna slikica (placeholder)

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

/* ====== SAMPLE PODACI (18 kartica) ====== */
const baseHouseholds = [
  // Tara
  {
    name: "Mitrovac – Domaćinstvo Breza",
    region: "Tara",
    shortDescription: "Seosko domaćinstvo u borovoj šumi.",
    description:
      "Domaća hrana, dvorište, mirno okruženje. Sobe 2–4 kreveta, Wi-Fi, parking.",
    contact: "069 123 456",
    address: "Mitrovac, NP Tara",
  },
  {
    name: "Zaovine – Domaćinstvo Jezero",
    region: "Tara",
    shortDescription: "Pogled na Zaovinsko jezero.",
    description:
      "Apartmani i sobe, roštilj u dvorištu, moguć čamac/tura po jezeru.",
    contact: "060 234 567",
    address: "Zaovine, NP Tara",
  },
  // Zlatibor
  {
    name: "Gostilje – Domaćinstvo Potočić",
    region: "Zlatibor",
    shortDescription: "Rustično domaćinstvo pored potoka.",
    description:
      "Domaća kuhinja, bašta, kućni ljubimci dobrodošli. Blizu vodopada.",
    contact: "062 111 222",
    address: "Gostilje, Zlatibor",
  },
  {
    name: "Tornik – Domaćinstvo Vista",
    region: "Zlatibor",
    shortDescription: "Vidikovac i tradicionalni doručak.",
    description: "Sobe i apartmani, kamin, terasa sa pogledom. Blizu staza.",
    contact: "061 333 444",
    address: "Tornik, Zlatibor",
  },
  // Goč
  {
    name: "Goč – Šumsko domaćinstvo",
    region: "Goč",
    shortDescription: "Tišina i hlad četinara.",
    description:
      "Sobe 2–3 kreveta, domaći specijaliteti, ognjište, staze 5 min.",
    contact: "060 555 666",
    address: "Goč",
  },
  {
    name: "Goč – Jezersko domaćinstvo",
    region: "Goč",
    shortDescription: "Kraj jezera, idealno za porodice.",
    description:
      "Dvorište, roštilj, bicikle na raspolaganju, besplatan parking.",
    contact: "069 777 888",
    address: "Goč",
  },
  // Kopaonik
  {
    name: "Kopaonik – Domaćinstvo Konaci",
    region: "Kopaonik",
    shortDescription: "Topla domaća atmosfera u centru zbivanja.",
    description: "Studio i sobe, domaći doručak, ski/bike room, brzi internet.",
    contact: "060 999 000",
    address: "Kopaonik",
  },
  {
    name: "Kopaonik – Domaćinstvo Greben",
    region: "Kopaonik",
    shortDescription: "Pogled na greben, dvorište i kamin.",
    description: "Porodične sobe, terasa, parking. Moguća organizacija tura.",
    contact: "061 222 333",
    address: "Kopaonik",
  },
];

// 18 stavki – replikacija sa sufiksom 2/3 da budu unikatne
const sampleHouseholds = Array.from({ length: 18 }, (_, i) => {
  const t = baseHouseholds[i % baseHouseholds.length];
  const batch = Math.floor(i / baseHouseholds.length) + 1; // 1, 2 ili 3
  return {
    id: i + 1,
    name: batch > 1 ? `${t.name} ${batch}` : t.name,
    region: t.region,
    shortDescription: t.shortDescription,
    description: t.description,
    contact: t.contact,
    address: t.address,
    image: HouseholdImg,
  };
});

/* ====== LOKALNE KOMPONENTE (kartica + modal) ====== */
function HouseholdCard({ item, onReadMore }) {
  return (
    <div className={styles.tourCard}>
      <div
        className={styles.cardImage}
        style={{ backgroundImage: `url(${item.image})` }}
        role="img"
        aria-label={item.name}
      />
      <div className={styles.tourOverlay}>
        <h2>{item.name}</h2>
        <p>{item.shortDescription}</p>
        <button onClick={() => onReadMore(item)}>Detaljnije</button>
      </div>
    </div>
  );
}

function HouseholdDetailsModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginTop: 0 }}>{item.name}</h2>
        <p>
          <strong>Lokacija:</strong> {item.address}
        </p>
        <p>
          <strong>Opis:</strong> {item.description}
        </p>
        <p>
          <strong>Kontakt:</strong> {item.contact}
        </p>
        <div style={{ marginTop: "1rem" }}>
          <button className={styles.reserveBtn}>Pošalji upit</button>
          <button className={styles.closeBtn} onClick={onClose}>
            Zatvori
          </button>
        </div>
      </div>
    </div>
  );
}

/* ====== STRANICA ====== */
export default function Seoska_Domacinstva() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      activeRegion
        ? sampleHouseholds.filter((h) => h.region === activeRegion)
        : sampleHouseholds,
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar sa filterima */}
      <aside className={styles.filtersSidebar}>
        <div className={styles.adminSidebarTitle}>
          <h2>Filteri</h2>
          <p>Prikaži domaćinstva po lokaciji</p>
        </div>

        <div className={styles.adminSidebarMenu}>
          <button
            className={`${styles.adminSidebarBtn} ${
              !activeRegion ? styles.activeFilter : ""
            }`}
            onClick={() => setActiveRegion(null)}
          >
            Sve lokacije
          </button>

          {regions.map((r) => (
            <button
              key={r}
              className={`${styles.adminSidebarBtn} ${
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
        <h1 className={styles.adminWelcome}>
          Seoska domaćinstva{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.tourGrid}>
          {filtered.map((item) => (
            <HouseholdCard key={item.id} item={item} onReadMore={setSelected} />
          ))}
        </div>

        <HouseholdDetailsModal
          item={selected}
          onClose={() => setSelected(null)}
        />
      </main>
    </div>
  );
}
