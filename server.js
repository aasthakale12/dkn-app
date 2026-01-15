const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// simple in‑memory “knowledge items”
const knowledgeItems = [
  { id: 1, title: 'Press Release Template', category: 'Template', owner: 'PR Team' },
  { id: 2, title: 'Client Onboarding Guide', category: 'Onboarding', owner: 'Account Team' },
  { id: 3, title: 'Crisis Management Checklist', category: 'Guideline', owner: 'Global Team' },
];

// GET /api/knowledge  → list all items
app.get('/api/knowledge', (req, res) => {
  res.json(knowledgeItems);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
