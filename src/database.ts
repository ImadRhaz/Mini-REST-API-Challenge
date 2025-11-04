// src/database.ts
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const dbPath = path.join(__dirname, '../db.json');

// Interface pour typer notre BDD
interface Database {
  patients: { id: string; name: string; email: string }[];
  notes: { id: string; patientId: string; summary: string; createdAt: string }[];
}

// Assurer que le fichier existe
async function ensureDb(): Promise<Database> {
  try {
    await fs.access(dbPath);
  } catch {
    await fs.writeFile(dbPath, JSON.stringify({ patients: [], notes: [] }, null, 2));
  }
  const data = await fs.readFile(dbPath, 'utf-8');
  return JSON.parse(data);
}

// Fonctions pour interagir avec la BDD
export const db = {
  getPatients: async () => (await ensureDb()).patients,
  getNotes: async () => (await ensureDb()).notes,

  addPatient: async (patient: { name: string; email: string }) => {
    const database = await ensureDb();
    const newPatient = { id: crypto.randomUUID(), ...patient };
    database.patients.push(newPatient);
    await fs.writeFile(dbPath, JSON.stringify(database, null, 2));
    return newPatient;
  },

  addNote: async (note: { patientId: string; summary: string }) => {
    const database = await ensureDb();
    const newNote = { id: crypto.randomUUID(), ...note, createdAt: new Date().toISOString() };
    database.notes.push(newNote);
    await fs.writeFile(dbPath, JSON.stringify(database, null, 2));
    return newNote;
  }
};