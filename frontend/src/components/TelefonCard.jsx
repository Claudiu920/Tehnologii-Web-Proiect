import { Link } from "react-router-dom";
import { ETICHETE_STARE } from "../constants.js";
import { getTelefonImagine } from "../phoneImages.js";
import styles from "./TelefonCard.module.css";

export default function TelefonCard({ telefon, onToggle, onDelete }) {
  const isDone = !telefon.inStoc;
  const imageSrc = getTelefonImagine(telefon.titlu);

  return (
    <li
      className={isDone ? `${styles.card} ${styles.done}` : styles.card}
      data-testid="item"
      data-id={telefon.id}
    >
      <Link
        to={`/telefoane/${telefon.id}`}
        className={styles.imageLink}
        tabIndex={-1}
        aria-label={`Vezi detalii ${telefon.titlu}`}
      >
        <img
          src={imageSrc}
          alt={telefon.titlu}
          className={styles.image}
          loading="lazy"
        />
      </Link>

      <div className={styles.body}>
        <Link
          to={`/telefoane/${telefon.id}`}
          className={styles.title}
          data-testid="item-link"
        >
          {telefon.titlu}
        </Link>

        {telefon.pret !== undefined && (
          <p className={styles.price}>{telefon.pret} RON</p>
        )}

        <div className={styles.meta}>
          {telefon.stare && (
            <span className={`badge badge-${telefon.stare}`}>
              {ETICHETE_STARE[telefon.stare] ?? telefon.stare}
            </span>
          )}
          {telefon.categorie_nume && (
            <span className={styles.categorie}>{telefon.categorie_nume}</span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <label className={styles.toggleLabel}>
          <input
            type="checkbox"
            checked={isDone}
            onChange={() => onToggle(telefon.id)}
            aria-label={`Marchează ${telefon.titlu}`}
            data-testid="item-toggle"
          />
          <span>{isDone ? "Stoc epuizat" : "În stoc"}</span>
        </label>

        <button
          className="btn-danger"
          onClick={() => onDelete(telefon.id)}
          aria-label={`Șterge ${telefon.titlu}`}
          data-testid="item-delete"
        >
          Șterge
        </button>
      </div>
    </li>
  );
}
