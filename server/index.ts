import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getDb } from './db';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001;
app.use(cors());
app.use(express.json());

// Serve built frontend (always, if dist exists)
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

// --- Donors ---

app.get('/api/donors', (_req, res) => {
  const db = getDb();
  const donors = db.prepare('SELECT * FROM donors ORDER BY name ASC').all();
  res.json(donors.map(mapDonor));
});

app.post('/api/donors', (req, res) => {
  const { name, bloodType, wilayaCode, daira, commune, phone, contactHours, contactMethod, notes } = req.body;
  if (!name || !bloodType || !wilayaCode || !phone) {
    res.status(400).json({ error: 'Champs obligatoires : name, bloodType, wilayaCode, phone' });
    return;
  }

  const db = getDb();
  const id = `d_${Date.now()}`;
  db.prepare(`
    INSERT INTO donors (id, name, bloodType, wilayaCode, daira, commune, phone, contactHours, contactMethod, isAvailable, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
  `).run(id, name.trim(), bloodType, wilayaCode, daira || null, commune || null, phone, contactHours || null, contactMethod || null, notes?.trim() || null);

  const donor = db.prepare('SELECT * FROM donors WHERE id = ?').get(id);
  res.status(201).json(mapDonor(donor));
});

// --- Emergencies ---

app.get('/api/emergencies', (_req, res) => {
  const db = getDb();
  const emergencies = db.prepare('SELECT * FROM emergencies ORDER BY createdAt DESC').all();
  res.json(emergencies.map(mapEmergency));
});

app.post('/api/emergencies', (req, res) => {
  const { hospital, location, wilayaCode, bloodType, contactPhone, patientName, description, unitsNeeded } = req.body;
  if (!hospital || !contactPhone || !description || !unitsNeeded) {
    res.status(400).json({ error: 'Champs obligatoires : hospital, contactPhone, description, unitsNeeded' });
    return;
  }

  const db = getDb();
  const id = `e_${Date.now()}`;
  const createdAt = new Date().toISOString();
  db.prepare(`
    INSERT INTO emergencies (id, hospital, location, wilayaCode, bloodType, contactPhone, patientName, description, createdAt, unitsNeeded, unitsGathered)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `).run(id, hospital, location || '', wilayaCode || '16', bloodType || 'O-', contactPhone, patientName || null, description, createdAt, unitsNeeded);

  const emergency = db.prepare('SELECT * FROM emergencies WHERE id = ?').get(id);
  res.status(201).json(mapEmergency(emergency));
});

app.patch('/api/emergencies/:id/increment', (req, res) => {
  const db = getDb();
  const { id } = req.params;
  const emergency = db.prepare('SELECT * FROM emergencies WHERE id = ?').get(id) as any;
  if (!emergency) {
    res.status(404).json({ error: 'Appel d\'urgence non trouvé' });
    return;
  }

  const newGathered = Math.min(emergency.unitsNeeded, emergency.unitsGathered + 1);
  db.prepare('UPDATE emergencies SET unitsGathered = ? WHERE id = ?').run(newGathered, id);
  const updated = db.prepare('SELECT * FROM emergencies WHERE id = ?').get(id);
  res.json(mapEmergency(updated));
});

// --- Subdivisions ---

const subdivisionsPath = path.join(__dirname, 'subdivisions.json');
let subdivisionsCache: Record<string, any> | null = null;

function loadSubdivisions(): Record<string, any> {
  if (subdivisionsCache) return subdivisionsCache;
  if (!fs.existsSync(subdivisionsPath)) return {};
  const raw: any[] = JSON.parse(fs.readFileSync(subdivisionsPath, 'utf-8'));
  const map: Record<string, any> = {};
  for (const entry of raw) {
    const code = entry.wilaya_code;
    if (!map[code]) {
      map[code] = { name: entry.wilaya_name, dairas: {} };
    }
    if (!map[code].dairas[entry.daira_name]) {
      map[code].dairas[entry.daira_name] = [];
    }
    map[code].dairas[entry.daira_name].push(entry.commune_name);
  }
  subdivisionsCache = map;
  return map;
}

app.get('/api/subdivisions', (_req, res) => {
  res.json(loadSubdivisions());
});

app.get('/api/subdivisions/:wilayaCode', (req, res) => {
  const data = loadSubdivisions();
  const wilaya = data[req.params.wilayaCode];
  if (!wilaya) {
    res.status(404).json({ error: 'Wilaya non trouvée' });
    return;
  }
  res.json(wilaya);
});

// --- Helpers ---

function mapDonor(row: any) {
  if (!row) return null;
  return { ...row, isAvailable: Boolean(row.isAvailable) };
}

function mapEmergency(row: any) {
  return row;
}

// SPA fallback (always, if dist exists)
if (fs.existsSync(distPath)) {
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
