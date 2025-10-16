// src/server.js
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

// (Optionnel) endpoint qui utilise getCitation
const getCitation = require('./api');
app.get('/api/citation', async (req, res) => {
  try {
    const c = await getCitation();
    res.json({ citation: c });
  } catch (err) {
    res.status(500).json({ error: 'Erreur' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));

