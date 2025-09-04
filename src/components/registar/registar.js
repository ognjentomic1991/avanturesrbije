import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./registar.module.css";
import Registracija from "./Registracija.svg"; // ⬅️ dodato

function Registar() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [errors, setErrors] = useState({});

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Unesite ime i prezime.";
    if (!form.email.trim()) e.email = "Unesite email adresu.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email format nije ispravan.";
    if (!form.password) e.password = "Unesite lozinku.";
    else if (form.password.length < 6) e.password = "Lozinka mora imati najmanje 6 karaktera.";
    if (!form.confirm) e.confirm = "Potvrdite lozinku.";
    else if (form.password !== form.confirm) e.confirm = "Lozinke se ne poklapaju.";
    if (!form.terms) e.terms = "Morate prihvatiti uslove korišćenja.";
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    console.log("Register data:", form);
    navigate("/login");
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Umesto <h1>Registracija</h1> ide SVG */}
        <img
          src={Registracija}
          alt="Registracija"
          className={styles.titleImg}
        />

        <form onSubmit={onSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label htmlFor="fullName">Ime i prezime</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="npr. Milica Petrovic"
              value={form.fullName}
              onChange={onChange}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && <div id="fullName-error" className={styles.error}>{errors.fullName}</div>}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="npr. korisnik@email.com"
              value={form.email}
              onChange={onChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <div id="email-error" className={styles.error}>{errors.email}</div>}
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Lozinka</label>
            <div className={styles.pwWrap}>
              <input
                id="password"
                name="password"
                type={showPw ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Kreirajte lozinku"
                value={form.password}
                onChange={onChange}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
              />
              <button
                type="button"
                className={styles.pwToggle}
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Sakrij lozinku" : "Prikaži lozinku"}
              >
                {showPw ? "Sakrij" : "Prikaži"}
              </button>
            </div>
            {errors.password && <div id="password-error" className={styles.error}>{errors.password}</div>}
          </div>

          <div className={styles.field}>
            <label htmlFor="confirm">Potvrdite lozinku</label>
            <div className={styles.pwWrap}>
              <input
                id="confirm"
                name="confirm"
                type={showPw2 ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Ponovite lozinku"
                value={form.confirm}
                onChange={onChange}
                aria-invalid={!!errors.confirm}
                aria-describedby={errors.confirm ? "confirm-error" : undefined}
              />
              <button
                type="button"
                className={styles.pwToggle}
                onClick={() => setShowPw2((v) => !v)}
                aria-label={showPw2 ? "Sakrij lozinku" : "Prikaži lozinku"}
              >
                {showPw2 ? "Sakrij" : "Prikaži"}
              </button>
            </div>
            {errors.confirm && <div id="confirm-error" className={styles.error}>{errors.confirm}</div>}
          </div>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={onChange}
            />
            <span>Prihvatam uslove korišćenja</span>
          </label>
          {errors.terms && <div className={styles.error} style={{ marginTop: "-4px" }}>{errors.terms}</div>}

          <button type="submit" className={styles.primaryBtn}>Kreiraj nalog</button>
        </form>

        <p className={styles.bottomText}>
          Već imate nalog? <Link to="/login" className={styles.link}>Prijavite se</Link>
        </p>
      </div>
    </div>
  );
}

export default Registar;
