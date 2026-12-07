import { useEffect, useState } from "react";
import TelefonList from "../components/TelefonList.jsx";
import TelefonForm from "../components/TelefonForm.jsx";
import {
  createTelefon,
  deleteTelefon,
  fetchCategorii,
  fetchTelefoane,
  updateTelefon,
} from "../api.js";
import styles from "./TelefoanePage.module.css";

export default function TelefoanePage() {
  const [telefoane, setTelefoane] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        // cele două cereri pleacă în paralel
        const [dateTelefoane, dateCategorii] = await Promise.all([
          fetchTelefoane(),
          fetchCategorii(),
        ]);
        if (!ignore) {
          setTelefoane(dateTelefoane);
          setCategorii(dateCategorii);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  const inStocCount = telefoane.filter((t) => t.inStoc).length;

  async function handleAdd(telefonNou) {
    const creat = await createTelefon(telefonNou);
    setTelefoane((prev) => [creat, ...prev]); // cele mai noi primele, ca la server
  }

  async function handleToggle(id) {
    const telefon = telefoane.find((t) => t.id === id);
    if (!telefon) return;
    try {
      const actualizat = await updateTelefon(id, { inStoc: !telefon.inStoc });
      setTelefoane((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTelefon(id);
      setTelefoane((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adaugă telefon</h2>
        <TelefonForm categorii={categorii} onSubmit={handleAdd} />
      </section>

      <section className="panel">
        <h2>Inventarul meu</h2>
        <p className={styles.summary}>
          {telefoane.length} telefoane, dintre care {inStocCount} în stoc
        </p>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}

        {!loading && (
          <TelefonList
            telefoane={telefoane}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}
