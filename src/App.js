// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Pocetna
import Pocetna from "./components/pocetna/Pocetna";

// Ture
import VinskeTure from "./components/vinske_ture/VinskeTure";
import PesackeTure from "./components/pesacke_ture/PesackeTure";
import Izleti from "./components/izleti/Izleti";
import Festivali from "./components/festivali/Festivali";
import BiciklistickeTure from "./components/biciklisticke_ture/BiciklistickeTure";
import AdrenalinskeTure from "./components/adrenalinske_ture/AdrenalinskeTure";
import Blog from "./components/blog/blog";

// Auth
import Login from "./components/login/login";
import Registar from "./components/registar/registar";

// Smeštaj (folderi su na istom nivou kao i gore, bez /smestaj/)
import Apartmani from "./components/apartmani/apartmani";
import Domacinstva from "./components/domacinstva/domacinstva";
import Kolibe from "./components/kolibe/kolibe";
import Hosteli from "./components/hosteli/hosteli";
import Hoteli from "./components/hoteli/hoteli";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Pocetna />} />
        <Route path="/pocetna" element={<Pocetna />} />

        {/* Ture */}
        <Route path="/vinske_ture" element={<VinskeTure />} />
        <Route path="/pesacke_ture" element={<PesackeTure />} />
        <Route path="/izleti" element={<Izleti />} />
        <Route path="/festivali" element={<Festivali />} />
        <Route path="/biciklisticke_ture" element={<BiciklistickeTure />} />
        <Route path="/adrenalinske_ture" element={<AdrenalinskeTure />} />
        <Route path="/blog" element={<Blog />} />

        {/* Smeštaj */}
        <Route path="/apartmani" element={<Apartmani />} />
        <Route path="/domacinstva" element={<Domacinstva />} />
        <Route path="/kolibe" element={<Kolibe />} />
        <Route path="/hosteli" element={<Hosteli />} />
        <Route path="/hoteli" element={<Hoteli />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/registar" element={<Registar />} />
      </Routes>
    </Router>
  );
}