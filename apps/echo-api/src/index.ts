import cors from 'cors';
import express from 'express';

const app = express();
const PORT = 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/ask', (req, res) => {
  const question: string = (req.body as { question?: string }).question ?? '';
  res.json({ answer: `Echo recibió: "${question}" — respuesta dummy.` });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`echo-api corriendo en http://localhost:${PORT}`);
});
