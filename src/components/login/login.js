import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./login.module.css";
import Prijava from "./Prijava.svg"; // ⬅️ dodato

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = "Unesite email adresu.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email format nije ispravan.";
    if (!form.password) e.password = "Unesite lozinku.";
    else if (form.password.length < 6) e.password = "Lozinka mora imati najmanje 6 karaktera.";
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    console.log("Login data:", form);
    navigate("/"); // ili navigate("/pocetna")
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Umesto teksta, sada ide SVG */}
        <img
          src={Prijava}
          alt="Prijava za svoju avanturu"
          className={styles.titleImg}
        />

        <form onSubmit={onSubmit} className={styles.form} noValidate>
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
                autoComplete="current-password"
                placeholder="Unesite lozinku"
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

          <div className={styles.row}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={onChange}
              />
              <span>Zapamti me</span>
            </label>

            <Link to="#" className={styles.linkSmall} onClick={(e) => e.preventDefault()}>
              Zaboravljena lozinka?
            </Link>
          </div>

          <button type="submit" className={styles.primaryBtn}>Prijavi se</button>
        </form>

        <p className={styles.bottomText}>
          Nemate nalog? <Link to="/registar" className={styles.link}>Registrujte se</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
