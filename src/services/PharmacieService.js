import { ref, computed } from 'vue'; 

const API_URL = 'https://apipharmacie.pecatte.fr/api/3/medicaments';

export async function obtenirInventaire() {
  try {
    console.log('Appel API à :', API_URL);
    const reponse = await fetch(API_URL);
    console.log('Réponse status :', reponse.status);
    const donnees = await reponse.json();
    console.log('Données reçues :', donnees);
    
    if (!reponse.ok) throw new Error('Les archives demeurent inaccessibles.');
    return Array.isArray(donnees) ? donnees : [];
  } catch (erreur) {
    console.error('Erreur dans obtenirInventaire :', erreur);
    throw erreur;
  }
}

export async function ajouterFormule(medicament) {
  const reponse = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicament),
  });
  if (!reponse.ok) throw new Error("L'inscription de la formule a échoué.");
  return await reponse.json();
}

export async function modifierFormule(id, medicament) {
  const medicamentAvecId = { ...medicament, id };
  const reponse = await fetch(API_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicamentAvecId),
  });
  if (!reponse.ok) throw new Error("L'altération de la formule a échoué.");
  return await reponse.json();
}

export async function supprimerFormule(id) {
  const reponse = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!reponse.ok)
    throw new Error("L'éradication du remède s'est heurtée à un obstacle.");
}