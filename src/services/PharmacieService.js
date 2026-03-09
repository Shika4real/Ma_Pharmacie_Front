const API_URL = 'https://apipharmacie.pecatte.fr/api/1/medicaments';

export async function obtenirInventaire() {
  const reponse = await fetch(API_URL);
  if (!reponse.ok) throw new Error('Les archives demeurent inaccessibles.');
  return await reponse.json();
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
  const reponse = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicament),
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
