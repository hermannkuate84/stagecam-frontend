

const API_URL = "https://stagecam-api.onrender.com";


function renderCard(offre) {
  return `
    <a href="detail.html?id=${offre._id}" class="offre-card">
      <div class="card-top">
        <div class="card-company-logo">${offre.entreprise ? offre.entreprise.charAt(0) : '?'}</div>
        <div class="card-badges">
          ${offre.nouveau ? '<span class="cf-badge new">Nouveau</span>' : ''}
          ${offre.urgent ? '<span class="cf-badge hot">Urgent</span>' : ''}
          ${offre.remuneration ? '<span class="cf-badge">Gratifié</span>' : ''}
        </div>
      </div>
      <div class="card-title">${offre.titre}</div>
      <div class="card-company">${offre.entreprise}</div>
      <div class="card-meta">
        <span>${offre.ville || ''}</span>
        <span>${offre.duree || ''}</span>
        <span>${offre.domaine || ''}</span>
      </div>
      <div class="card-footer">
        <span class="card-date">Limite : ${offre.dateLimite ? new Date(offre.dateLimite).toLocaleDateString('fr-FR') : 'Non définie'}</span>
        <button class="btn-voir">Voir l'offre →</button>
      </div>
    </a>
  `;
}

function renderCardMini(offre) {
  return renderCard(offre);
}

async function chargerOffres() {
  try {
    const res = await fetch(`${API_URL}/offres`);
    return await res.json();
  } catch (err) {
    console.error('Erreur chargement offres:', err);
    return [];
  }
}

async function chargerEtudiants() {
  try {
    const res = await fetch(`${API_URL}/etudiants`);
    return await res.json();
  } catch (err) {
    console.error('Erreur chargement etudiants:', err);
    return [];
  }
}

async function ajouterOffre(data) {
  try {
    const res = await fetch(`${API_URL}/offres`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    console.error('Erreur ajout offre:', err);
  }
}

async function ajouterEtudiant(data) {
  try {
    const res = await fetch(`${API_URL}/etudiants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    console.error('Erreur ajout etudiant:', err);
  }
}

async function chargerOffreParId(id) {
  try {
    const res = await fetch(`${API_URL}/offres/${id}`);
    return await res.json();
  } catch (err) {
    console.error('Erreur chargement offre:', err);
    return null;
  }
}