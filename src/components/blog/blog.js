import React, { useMemo, useState } from "react";
import styles from "./blog.module.css";
import BlogCard from "./BlogCard";
import BlogDetailsModal from "./BlogDetailsModal";

const regions = ["Tara", "Zlatibor", "Goč", "Kopaonik"];

// Bazne objave (po 2 za svaku oblast), dupliramo do 12+
const basePosts = [
  // Tara
  {
    title: "Tara: 5 mesta koja ne smeš propustiti",
    region: "Tara",
    excerpt: "Vidikovci, jezera i tajne staze — mini vodič za vikend beg.",
    content:
      "Ako tražiš kratak eskapizam, Tara nudi savršen miks borove tišine i kristalnih pogleda. Kreni od Zaovinskog jezera, pređi do Banjske stene, a dan završi zvukom vetra kroz četinare...",
    author: "Avanture Srbije",
    date: "2025-03-02",
    image: "https://picsum.photos/seed/tara1/800/600",
  },
  {
    title: "Zaovinsko jezero biciklom",
    region: "Tara",
    excerpt: "Lagana kružna tura, idealna i za početnike, sa dosta spotova za fotke.",
    content:
      "Staza oko jezera pruža mek, ritmičan teren. U proleće te prate boje smaragda i smole. Ponesi vodu, kremu za sunce i naravno — osmijeh...",
    author: "Milan",
    date: "2025-03-08",
    image: "https://picsum.photos/seed/tara2/800/600",
  },
  // Zlatibor
  {
    title: "Zlatibor: Tornik van sezone",
    region: "Zlatibor",
    excerpt: "Zašto je mart najbolji mesec za mirne ture i prave kadrove.",
    content:
      "Kada se gužve povuku, Tornik otkrije svoju nežniju stranu. Jutra su hladna, vazduh oštar, a staze prazne — idealno za šetače i fotografe...",
    author: "Ana",
    date: "2025-02-20",
    image: "https://picsum.photos/seed/zl1/800/600",
  },
  {
    title: "Gostilje: vodopad i sela oko njega",
    region: "Zlatibor",
    excerpt: "Kratka kružna šetnja: etno-kuće, izvori i šum vode.",
    content:
      "Gostilje krije više od poznatog vodopada. Izaberi kružnu rutu kroz sela, zastani uz domaće sirupe i beleži zvuke sela i reke...",
    author: "Avanture Srbije",
    date: "2025-03-10",
    image: "https://picsum.photos/seed/zl2/800/600",
  },
  // Goč
  {
    title: "Goč za početnike: gde krenuti?",
    region: "Goč",
    excerpt: "Tri staze koje su pitome, obeležene i blizu kafea.",
    content:
      "Ako tek ulaziš u svet pešačenja, Goč je pun dobro markiranih staza. Počni blizu Vrnjačke Banje, a posle ture — mineralna voda i palačinke...",
    author: "Jelena",
    date: "2025-01-29",
    image: "https://picsum.photos/seed/goc1/800/600",
  },
  {
    title: "Goč: zimska tišina",
    region: "Goč",
    excerpt: "Šuma pod snegom i kratke kružne rute uz toplu čajanku.",
    content:
      "Zimi su koraci mekani, a zvuk prigušen. Ponesi dereze ako je poledica, i termos sa čajem — male stvari prave veliku razliku...",
    author: "Avanture Srbije",
    date: "2025-02-08",
    image: "https://picsum.photos/seed/goc2/800/600",
  },
  // Kopaonik
  {
    title: "Kopaonik: Semeteško jezero van klišea",
    region: "Kopaonik",
    excerpt: "Krug oko jezera, kad je najbolje svetlo i gde stati za fotografije.",
    content:
      "Semeteško ume da iznenadi bojama i tišinom. Dođi rano, uhvati reflekse na vodi i odvoji vreme da čuješ šumu — bez žurbe...",
    author: "Marko",
    date: "2025-02-15",
    image: "https://picsum.photos/seed/kop1/800/600",
  },
  {
    title: "Proleće na Kopaoniku bez skija",
    region: "Kopaonik",
    excerpt: "Planinarske rute, gastro-paue i ideje za dvodnevni boravak.",
    content:
      "Kada se staze isprazne od skijaša, ostaje planina puna puteva i mirisa. Spoji lagane uspone sa lokalnom kuhinjom — savršen reset...",
    author: "Avanture Srbije",
    date: "2025-03-05",
    image: "https://picsum.photos/seed/kop2/800/600",
  },
];

// do ~16 objava
const samplePosts = Array.from({ length: 16 }, (_, i) => {
  const p = basePosts[i % basePosts.length];
  const batch = Math.floor(i / basePosts.length) + 1;
  return {
    id: i + 1,
    title: batch > 1 ? `${p.title} (${batch})` : p.title,
    region: p.region,
    excerpt: p.excerpt,
    content: p.content,
    author: p.author,
    date: p.date,
    image: p.image,
  };
});

export default function Blog() {
  const [activeRegion, setActiveRegion] = useState(null); // null = sve
  const [selectedPost, setSelectedPost] = useState(null);

  const filtered = useMemo(
    () => (activeRegion ? samplePosts.filter(p => p.region === activeRegion) : samplePosts),
    [activeRegion]
  );

  return (
    <div className={styles.container}>
      {/* Sidebar sa filterima */}
      <aside className={styles.filtersSidebar}>
        <div className={styles["admin-sidebar-title"]}>
          <h2>Filteri</h2>
          <p>Prikaži objave po lokaciji</p>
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
          Blog{activeRegion ? ` — ${activeRegion}` : ""}
        </h1>

        <div className={styles.postGrid}>
          {filtered.map(post => (
            <BlogCard key={post.id} post={post} onReadMore={setSelectedPost} />
          ))}
        </div>

        <BlogDetailsModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      </main>
    </div>
  );
}
