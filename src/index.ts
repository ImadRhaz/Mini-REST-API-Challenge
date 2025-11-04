// src/index.ts
import express from 'express';
import { router } from './routes';

const app = express();
const PORT = 3000;

app.use(express.json()); // Pour que notre API comprenne le JSON
app.use('/api', router); // Utiliser nos routes sous le préfixe /api

app.get('/', (req, res) => {
  res.send('API Notes & Summaries is running!');
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});

export default app; // Exporter pour les tests