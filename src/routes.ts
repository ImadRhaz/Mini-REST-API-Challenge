// src/routes.ts
import { Router } from 'express';
import { db } from './database';
import { patientSchema, noteSchema } from './schemas';

export const router = Router();

// Middleware simple pour la clé API
const apiKeyAuth = (req: any, res: any, next: any) => {
    const apiKey = req.headers['x-api-key'];
    if (apiKey && apiKey === 'super-secret-key') {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized: Missing or invalid API key' });
    }
};

router.use(apiKeyAuth); // Appliquer la sécurité à toutes les routes

// --- Routes pour les Patients ---
router.get('/patients', async (req, res) => {
  const patients = await db.getPatients();
  res.json(patients);
});

router.post('/patients', async (req, res) => {
  try {
    const validPatient = patientSchema.parse(req.body);
    const newPatient = await db.addPatient(validPatient);
    res.status(201).json(newPatient);
  } catch (error) {
    res.status(400).json({ error });
  }
});

// --- Routes pour les Notes/Summaries ---
router.get('/notes', async (req, res) => {
  const notes = await db.getNotes();
  res.json(notes);
});

router.post('/notes', async (req, res) => {
  try {
    const validNote = noteSchema.parse(req.body);
    // On pourrait vérifier si le patientId existe, mais gardons simple
    const newNote = await db.addNote(validNote);
    res.status(201).json(newNote);
  } catch (error) {
    res.status(400).json({ error });
  }
});