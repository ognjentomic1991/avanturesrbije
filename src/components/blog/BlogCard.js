import React from "react";
import styles from "./blog.module.css";

export default function BlogCard({ post, onReadMore }) {
  const bg = post.image
    ? { backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.65) 100%), url(${post.image})` }
    : { background: "linear-gradient(135deg, #c7d2fe 0%, #93c5fd 100%)" };

  return (
    <article
      className={styles.postCard}
      style={bg}
      role="article"
      aria-label={post.title}
    >
      <div className={styles.postOverlay}>
        <p className={styles.postRegion}>{post.region}</p>
        <h2 className={styles.postTitle}>{post.title}</h2>
        <p className={styles.postExcerpt}>{post.excerpt}</p>
        <button className={styles.readMoreBtn} onClick={() => onReadMore(post)}>
          Pročitaj više
        </button>
      </div>
    </article>
  );
}
