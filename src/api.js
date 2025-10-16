const fetch = require('node-fetch');

async function getCitation() {
  try {
    const response = await fetch('https://zenquotes.io/api/random');
    const data = await response.json();
    return `${data[0].q} — ${data[0].a}`;
  } catch (error) {
    console.error('Erreur lors de la récupération de la citation :', error);
    throw error;
  }
}

module.exports = getCitation;

