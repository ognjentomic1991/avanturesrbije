import React from "react";
import styles from "./blog.module.css";

export default function BlogDetailsModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div className={styles.modalOverlay} role="dialog" aria-modal="true" aria-label={post.title}>
      <div className={styles.modalContent}>
        <h2 style={{ marginTop: 0 }}>{post.title}</h2>
        <p style={{ margin: "6px 0 14px", color: "#6b7280", fontSize: 14 }}>
          {post.region} • {new Date(post.date).toLocaleDateString("sr-RS")} • Autor: {post.author}
        </p>
        <p style={{ lineHeight: 1.6 }}>{post.content}</p>

        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
          <button className={styles.closeBtn} onClick={onClose} autoFocus>
            Zatvori
          </button>
        </div>
      </div>
    </div>
  );
}
