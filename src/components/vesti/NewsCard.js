import React from "react";
import styles from "./vesti.module.css";

export default function NewsCard({ item, onReadMore }) {
  const bg = item.image
    ? { backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.65) 100%), url(${item.image})` }
    : { background: "linear-gradient(135deg, #a7f3d0 0%, #60a5fa 100%)" };

  return (
    <article
      className={styles.newsCard}
      style={bg}
      role="article"
      aria-label={item.title}
    >
      <div className={styles.newsOverlay}>
        <p className={styles.newsRegion}>{item.region} • {new Date(item.date).toLocaleDateString("sr-RS")}</p>
        <h2 className={styles.newsTitle}>{item.title}</h2>
        <p className={styles.newsExcerpt}>{item.excerpt}</p>
        <button className={styles.readMoreBtn} onClick={() => onReadMore(item)}>
          Detaljnije
        </button>
      </div>
    </article>
  );
}
