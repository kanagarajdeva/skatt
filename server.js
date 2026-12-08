const express = require('express');
const path = require('path');
const db = require('./database.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/income', (req, res) => {
  const { source, amount, date } = req.body;
  if (!source || !amount || !date) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  db.add({ source, amount, date });
  res.status(201).json({ message: 'Income added successfully!' });
});

app.get('/api/summary', (req, res) => {
  res.json(db.getSummary());
});

app.listen(PORT, () => console.log(`🚀 Skatt. running on http://localhost:${PORT}`));
