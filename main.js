console.log("main.js chargé OK - version debug 1");

function envoyer() {
  console.log("Début envoyer() - clic détecté");

  let nom = document.getElementById('nom').value;
  let prenom = document.getElementById('prenom').value;
  let ageStr = document.getElementById('age').value;
  let age = ageStr ? parseInt(ageStr) : null;

  console.log("Valeurs saisies → Nom:", nom, "Prénom:", prenom, "Âge:", age);

  let reponses = [];
  let toutesRepondues = true;
  for (let i = 1; i <= 5; i++) {
    let radio = document.querySelector(`input[name="q${i}"]:checked`);
    if (radio) {
      reponses.push(radio.value);
    } else {
      toutesRepondues = false;
    }
  }

  if (!toutesRepondues) {
    console.log("Questions incomplètes");
    alert("Répondez à toutes les questions !");
    return;
  }

  console.log("Envoi des réponses :", reponses);

  // si le serveur FastAPI écoute sur le port 8153 (par défaut dans main.py)
  // on précise l'URL complète pour éviter les problèmes de serveur inconnu
  fetch('http://127.0.0.1:8153/calculer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom, prenom, age, reponses })
  })
  .then(response => {
    console.log("Fetch répondu - status:", response.status);
    if (!response.ok) throw new Error("Erreur " + response.status);
    return response.json();
  })
  .then(data => {
    console.log("Données reçues :", data);
    document.getElementById('resultat').innerHTML = `
      <p>${data.message}</p>
      <p>${data.age}</p>
      <p>${data.montant}</p>
    `;
  })
  .catch(err => {
    console.error("Erreur fetch :", err);
    alert("Erreur connexion au serveur");
  });
}