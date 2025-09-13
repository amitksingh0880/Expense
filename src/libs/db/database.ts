import * as SQLite from 'expo-sqlite';

let db;

export async function initDB() {
  db = await SQLite.openDatabaseAsync('spendwise.db');

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      date INTEGER,
      amount REAL,
      currency TEXT,
      raw_text TEXT,
      category TEXT,
      merchant TEXT,
      flagged INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS budgets (
      id TEXT PRIMARY KEY,
      category TEXT,
      limitAmount REAL
    );
  `);

  console.log("✅ DB initialized");
}
