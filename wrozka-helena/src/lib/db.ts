import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

/**
 * SQLite database for orders. File lives in DATA_DIR (default ./data) — mount
 * that directory as a volume in production and back it up.
 */
let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (db) return db;
  const dir = process.env.DATA_DIR || path.join(process.cwd(), 'data');
  fs.mkdirSync(dir, { recursive: true });
  db = new Database(path.join(dir, 'orders.db'));
  db.pragma('journal_mode = WAL');
  db.pragma('busy_timeout = 5000');
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id                 TEXT PRIMARY KEY,
      status             TEXT NOT NULL,           -- pending | paid | generating | ready | failed | expired
      package_type       TEXT NOT NULL,
      spread_id          TEXT,
      name               TEXT NOT NULL,
      email              TEXT NOT NULL,
      birth_date         TEXT,
      questions          TEXT NOT NULL,           -- JSON string[]
      cards              TEXT NOT NULL,           -- JSON {id, reversed}[]
      amount             INTEGER NOT NULL,        -- grosze
      currency           TEXT NOT NULL,
      stripe_session_id  TEXT UNIQUE,
      reading            TEXT,
      error              TEXT,
      attempts           INTEGER NOT NULL DEFAULT 0,
      created_at         TEXT NOT NULL,
      updated_at         TEXT NOT NULL,
      paid_at            TEXT,
      ready_at           TEXT,
      emailed_at         TEXT
    );
    CREATE INDEX IF NOT EXISTS orders_status ON orders(status);
  `);
  return db;
}
