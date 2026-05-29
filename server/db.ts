import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, '..', 'data', 'dzdonneur.db');

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initSchema();
    seedIfEmpty();
  }
  return db;
}

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS donors (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      bloodType TEXT NOT NULL,
      wilayaCode TEXT NOT NULL,
      daira TEXT,
      commune TEXT,
      phone TEXT NOT NULL,
      contactHours TEXT,
      contactMethod TEXT,
      lastDonationDate TEXT,
      isAvailable INTEGER NOT NULL DEFAULT 1,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS emergencies (
      id TEXT PRIMARY KEY,
      hospital TEXT NOT NULL,
      location TEXT,
      wilayaCode TEXT NOT NULL,
      bloodType TEXT NOT NULL,
      contactPhone TEXT NOT NULL,
      patientName TEXT,
      description TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      unitsNeeded INTEGER NOT NULL,
      unitsGathered INTEGER NOT NULL DEFAULT 0
    );
  `);
}

function seedIfEmpty() {
  // Base vide volontairement
}
