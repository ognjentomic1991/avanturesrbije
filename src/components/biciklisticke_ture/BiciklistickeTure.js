import React, { useMemo, useState } from "react";
import styles from "./biciklisticke_ture.module.css";
import TourCardBike from "./TourCardBike";
import TourDetailsBikeModal from "./TourDetailsBikeModal";
import bikeImage from "./biciklista.svg";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

const baseBikeTours = [
  { name: "Tara – Jegricka singletrack", region: "Tara", shortDescription: "Šumski singletrack sa laganim usponima.", description: "Staza 22 km, srednja zahtevnost, pauze za fotografisanje.", departure: "08:30h, Bajina Bašta", destination: "NP Tara" },
  { name: "Tara – Zaovinsko jezero krug", region: "Tara", shortDescription: "Lagani krug oko jezera, idealno za rekreativce.", description: "Dužina 18 km, makadam i šumski putevi.", departure: "10:00h, Zaovine", destination: "NP Tara" },
  { name: "Zlatibor – Tornik XC", region: "Zlatibor", shortDescription: "XC krug sa predivnim vidikovcima.", description: "25 km, srednje teško, kombinacija šumskih staza.", departure: "09:00h, Čajetina", destination: "Zlatibor" },
  { name: "Zlatibor – Gostilje trail", region: "Zlatibor", shortDescription: "Do vodopada i nazad kroz borove šume.", description: "20 km, blagi usponi, vodič uključen.", departure: "09:30h, Sirogojno", destination: "Gostilje" },
  { name: "Goč – Jezera loop", region: "Goč", shortDescription: "Kružna vožnja oko jezera i vidikovaca.", description: "16 km, lagano-srednje, šumski kolovozi.", departure: "08:00h, Vrnjačka Banja", destination: "Goč" },
  { name: "Goč – Grebenska staza MTB", region: "Goč", shortDescription: "Panoramski greben, kratki tehnički segmenti.", description: "24 km, srednja zahtevnost, zaštitna oprema preporučena.", departure: "08:30h, Kraljevo", destination: "Goč" },
  { name: "Kopaonik – Enduro žičara", region: "Kopaonik", shortDescription: "Downhill/enduro spustovi uz transfer žičarom.", description: "Više linija, vodič i zaštitna oprema obezbeđeni.", departure: "09:00h, Brzeće", destination: "Kopaonik" },
  { name: "Kopaonik – Semeteško jezero", region: "Kopaonik", shortDescription: "Lagani trail do jezera, idealno za sve.", description: "18 km, blaga visinska razlika, pauza za piknik.", departure: "10:00h, Raška", destination: "Kopaonik" },
];

const sampleBikeTours = Array.from({ length: 18 }, (_, i) => {
  const t = baseBikeTours[i % baseBikeTours.length];
  const batch = Math.floor(i / baseBikeTours.length) + 1;
  return { id: i + 1, name: batch > 1 ? `${t.name} ${batch}` : t.name, region: t.region, shortDescription: t.shortDescription, description: t.description, departure: t.departure, destination: t.destination, image: bikeImage };
});

export default function BiciklistickeTure() {
  const [activeRegion, setActiveRegion] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? sampleBikeTours.filter(t => t.region === activeRegion) : sampleBikeTours),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži ture po lokaciji</p>
        </div>
        <div className={styles["admin-sidebar-menu"]}>
          <button className={`${styles["admin-sidebar-btn"]} ${!activeRegion ? styles.activeFilter : ""}`} onClick={() => setActiveRegion(null)}>Sve lokacije</button>
          {regions.map(r => (
            <button key={r} className={`${styles["admin-sidebar-btn"]} ${activeRegion === r ? styles.activeFilter : ""}`} onClick={() => setActiveRegion(r)}>
              {r}
            </button>
          ))}
        </div>
      </aside>

      <main className={styles.mainContent}>
        <h1 className={styles.adminWelcome}>Biciklističke ture{activeRegion ? ` — ${activeRegion}` : ""}</h1>
        <div className={styles.tourGrid}>
          {filtered.map(tour => (
            <TourCardBike key={tour.id} tour={tour} onReadMore={setSelectedTour} />
          ))}
        </div>
        <TourDetailsBikeModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      </main>
    </div>
  );
}
