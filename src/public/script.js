// src/public/script.js
async function chargerCitation() {
  try {
    const res = await fetch('https://zenquotes.io/api/random');
    const data = await res.json();
    document.getElementById('citation').innerText = `${data[0].q} — ${data[0].a}`;
  } catch (err) {
    document.getElementById('citation').innerText = 'Erreur de chargement';
  }
}

document.getElementById('nouvelle').addEventListener('click', chargerCitation);
window.addEventListener('DOMContentLoaded', chargerCitation);

