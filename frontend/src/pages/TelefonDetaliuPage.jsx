import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TelefonForm from "../components/TelefonForm.jsx";
import {
  deleteTelefon,
  fetchCategorii,
  fetchTelefon,
  updateTelefon,
} from "../api.js";
import { ETICHETE_STARE } from "../constants.js";
import { getTelefonImagine } from "../phoneImages.js";
import styles from "./TelefonDetaliuPage.module.css";

export default function TelefonDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [telefon, setTelefon] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchTelefon(id), fetchCategorii()])
      .then(([dateTelefon, dateCategorii]) => {
        if (!ignore) {
          setTelefon(dateTelefon);
          setCategorii(dateCategorii);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateTelefon(telefon.id, modificari);
    setTelefon(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi „${telefon.titlu}”?`)) return;
    try {
      await deleteTelefon(telefon.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !telefon) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Telefonul nu a putut fi încărcat: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  if (!telefon) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Telefonul nu a putut fi încărcat: Element inexistent
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  const isDone = !telefon.inStoc;
  const imageSrc = getTelefonImagine(telefon.titlu);

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Înapoi la listă
      </Link>

      {editare ? (
        <>
          <h2>Editează telefon</h2>
          <TelefonForm
            categorii={categorii}
            initial={telefon}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunță
          </button>
        </>
      ) : (
        <div className={styles.content}>
          <div className={styles.imageBox}>
            <img
              src={imageSrc}
              alt={telefon.titlu}
              className={isDone ? `${styles.image} ${styles.imageDone}` : styles.image}
            />
          </div>

          <div>
            <h2 className={isDone ? styles.done : undefined} data-testid="detail-title">
              {telefon.titlu}
            </h2>

            <dl className={styles.fields}>
              {telefon.pret !== undefined && (
                <>
                  <dt>Preț</dt>
                  <dd>{telefon.pret} RON</dd>
                </>
              )}
              <dt>Stare</dt>
              <dd>
                <span className={`badge badge-${telefon.stare}`}>
                  {ETICHETE_STARE[telefon.stare] ?? telefon.stare}
                </span>
              </dd>
              <dt>Categorie</dt>
              <dd>{telefon.categorie_nume ?? "Fără categorie"}</dd>
              <dt>Disponibilitate</dt>
              <dd>{telefon.inStoc ? "În stoc" : "Stoc epuizat"}</dd>
              {telefon.created_at && (
                <>
                  <dt>Creat la</dt>
                  <dd>{new Date(telefon.created_at).toLocaleString("ro-RO")}</dd>
                </>
              )}
              <dt>ID</dt>
              <dd>{telefon.id}</dd>
            </dl>

            {error && (
              <p className="error" data-testid="error">
                {error}
              </p>
            )}

            <div className={styles.actions}>
              <button
                type="button"
                className="btn"
                onClick={() => setEditare(true)}
                data-testid="detail-edit"
              >
                Editează
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
                data-testid="detail-delete"
              >
                Șterge
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
