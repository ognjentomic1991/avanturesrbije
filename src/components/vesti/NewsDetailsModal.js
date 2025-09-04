import React from "react";
import styles from "./vesti.module.css";

export default function NewsDetailsModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className={styles.modalContent}>
        <h2 style={{ marginTop: 0 }}>{item.title}</h2>
        <p style={{ margin: "6px 0 14px", color: "#6b7280", fontSize: 14 }}>
          {item.region} • {new Date(item.date).toLocaleDateString("sr-RS")} • Izvor: {item.source}
        </p>
        <p style={{ lineHeight: 1.6 }}>{item.content}</p>
        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          <button className={styles.closeBtn} onClick={onClose} autoFocus>
            Zatvori
          </button>
        </div>
      </div>
    </div>
  );
}
