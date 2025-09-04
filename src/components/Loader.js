// src/Loader.js
import React from "react";
import pocetnaImage from "./pocetna.png";
import "./Loader.css";

export default function Loader({ fadeOut = false }) {
  return (
    <div className={`loader-container ${fadeOut ? "fade-out" : ""}`}>
      <img src={pocetnaImage} alt="Loading" className="loader-image" />
      <p className="loader-text">Pokreni svoju avanturu</p>
    </div>
  );
}
