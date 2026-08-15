async function chargerBlague() {
  try {
    const reponse = await fetch('https://official-joke-api.appspot.com/random_joke');

    if (!reponse.ok) {
      throw new Error('réponse réseau non valide');
    }

    const blague = await reponse.json();
    afficherBlague(blague);

  } catch (erreur) {
    afficherErreur();
  }
}

function afficherBlague(blague) {
  document.querySelector('#question').textContent = blague.setup;
  document.querySelector('#reponse').textContent = blague.punchline;

  document.querySelector('#zone-chargement').classList.add('cachee');
  document.querySelector('#zone-blague').classList.remove('cachee');
}

function afficherErreur() {
  document.querySelector('#zone-chargement').classList.add('cachee');
  document.querySelector('#zone-erreur').classList.remove('cachee');
}

chargerBlague();