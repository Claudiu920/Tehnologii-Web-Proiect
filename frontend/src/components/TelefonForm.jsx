import { useState } from "react";
import { STARI } from "../constants.js";
import styles from "./TelefonForm.module.css";

const TITLU_MAX = 100;
const GOL = {
  titlu: "",
  pret: 2500,
  stare: "nou",
  categorie_id: null,
  inStoc: true,
};

// Folosit și la adăugare (pagina cu lista), și la editare (pagina de detaliu).
export default function TelefonForm({
  categorii = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [pret, setPret] = useState(String(initial.pret ?? GOL.pret));
  const [stare, setStare] = useState(initial.stare ?? GOL.stare);
  const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
  const [inStoc, setInStoc] = useState(initial.inStoc ?? GOL.inStoc);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    const p = Number(pret);

    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > TITLU_MAX) {
      return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    }
    if (!Number.isFinite(p) || p <= 0) {
      return "Prețul trebuie să fie un număr mai mare decât 0.";
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        titlu: titlu.trim(),
        pret: Number(pret),
        stare,
        categorie_id: categorieId,
        inStoc,
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setPret(String(GOL.pret));
        setStare(GOL.stare);
        setCategorieId(GOL.categorie_id);
        setInStoc(GOL.inStoc);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Titlu
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: iPhone 15 Pro"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Preț (RON)
        <input
          type="number"
          value={pret}
          onChange={(e) => setPret(e.target.value)}
          min="1"
          data-testid="form-pret"
        />
      </label>

      <label>
        Stare
        <select
          value={stare}
          onChange={(e) => setStare(e.target.value)}
          data-testid="form-stare"
        >
          {STARI.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
        <select
          value={categorieId ?? ""}
          onChange={(e) =>
            setCategorieId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={inStoc}
            onChange={(e) => setInStoc(e.target.checked)}
            data-testid="form-inStoc"
          />
          În stoc
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}
