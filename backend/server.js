import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import newsRoutes from './routes/news.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/news', newsRoutes);

// Catch-all handler: send back index.html for any non-API routes (for SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));