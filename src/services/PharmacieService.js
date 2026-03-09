const API_URL = 'https://apipharmacie.pecatte.fr/api/2/medicaments';

export async function obtenirInventaire() {
  try {
    const reponse = await fetch(API_URL);
    const donnees = await reponse.json();
    
    if (!reponse.ok) throw new Error('API pas accessible');
    return Array.isArray(donnees) ? donnees : [];
  } catch (erreur) {
    console.error('Erreur API :', erreur);
    throw erreur;
  }
}

export async function ajouterFormule(medicament) {
  const reponse = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicament),
  });
  if (!reponse.ok) throw new Error("Ajout echoue");
  return await reponse.json();
}

export async function modifierFormule(id, medicament) {
  const medicamentAvecId = { ...medicament, id };
  const reponse = await fetch(API_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicamentAvecId),
  });
  if (!reponse.ok) throw new Error("Modification echouee");
  return await reponse.json();
}

export async function supprimerFormule(id) {
  const reponse = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!reponse.ok) throw new Error("Suppression echouee");
}