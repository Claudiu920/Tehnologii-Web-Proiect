import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaTelefon } from "../validation.js";

const router = Router();

// Etapa 10: utilizator demo fix. În Etapa 11 este înlocuit cu id-ul din token.
const DEMO_USER_ID = 1;

// JOIN cu categorii, ca răspunsul să conțină și numele categoriei
const SELECT_TELEFON = `
  SELECT t.id, t.titlu, t.pret, t.inStoc, t.stare, t.categorie_id,
         c.nume AS categorie_nume, t.created_at
  FROM telefoane t
  LEFT JOIN categorii c ON c.id = t.categorie_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1, iar DECIMAL ca text
function mapTelefon(row) {
  return {
    ...row,
    inStoc: Boolean(row.inStoc),
    pret: Number(row.pret),
  };
}

async function getTelefon(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_TELEFON} WHERE t.id = ? AND t.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapTelefon(rows[0]) : null;
}

// Validează :id și încarcă elementul, sau răspunde cu 400 / 404
async function loadTelefon(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const telefon = await getTelefon(id, DEMO_USER_ID);
  if (!telefon) {
    res.status(404).json({ error: "Telefonul nu există" });
    return null;
  }
  return telefon;
}

// GET /telefoane
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_TELEFON} WHERE t.user_id = ? ORDER BY t.inStoc DESC, t.created_at DESC, t.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapTelefon));
});

// GET /telefoane/:id
router.get("/:id", async (req, res) => {
  const telefon = await loadTelefon(req, res);
  if (telefon) res.json(telefon);
});

// POST /telefoane
router.post("/", async (req, res) => {
  const { erori, date } = valideazaTelefon(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO telefoane (user_id, categorie_id, titlu, pret, inStoc, stare)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      date.categorie_id,
      date.titlu,
      date.pret,
      date.inStoc,
      date.stare,
    ]
  );
  res.status(201).json(await getTelefon(result.insertId, DEMO_USER_ID));
});

// PATCH /telefoane/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const telefon = await loadTelefon(req, res);
  if (!telefon) return;

  const { erori, date } = valideazaTelefon(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date); // doar câmpurile acceptate de valideazaTelefon
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE telefoane SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), telefon.id, DEMO_USER_ID]
  );
  res.json(await getTelefon(telefon.id, DEMO_USER_ID));
});

// DELETE /telefoane/:id
router.delete("/:id", async (req, res) => {
  const telefon = await loadTelefon(req, res);
  if (!telefon) return;
  await pool.query("DELETE FROM telefoane WHERE id = ? AND user_id = ?", [
    telefon.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;
