import { ref, computed } from 'vue';
import { obtenirInventaire, ajouterFormule, modifierFormule, supprimerFormule } from '../services/PharmacieService.js';

export function usePharmacie() {
  const medicaments = ref([]);
  const critereRecherche = ref('');
  const dialogueActif = ref(false);
  const modeEdition = ref(false);
  const medicamentCourant = ref({ id: null, denomination: '', formePharmaceutique: '', quantite: 0, photo: '' });

  // filtre les medicaments 
  const medicamentsFiltres = computed(() => {
    if (!critereRecherche.value) return medicaments.value;
    const recherche = critereRecherche.value.toLowerCase();
    return medicaments.value.filter(m => m.denomination.toLowerCase().includes(recherche));
  });

  async function rafraichirInventaire() {
    try {
      medicaments.value = await obtenirInventaire();
    } catch (erreur) {
      console.error("Erreur lors du rafraîchissement :", erreur.message);
    }
  }

  async function validerFormulaire() {
    try {
      if (modeEdition.value) {
        await modifierFormule(medicamentCourant.value.id, medicamentCourant.value);
      } else {
        await ajouterFormule(medicamentCourant.value);
      }
      await rafraichirInventaire();
      fermerDialogue();
    } catch (erreur) {
      console.error("Erreur lors de la validation :", erreur.message);
    }
  }

  async function retirerMedicament(id) {
    try {
      await supprimerFormule(id);
      await rafraichirInventaire();
    } catch (erreur) {
      console.error("Erreur lors de la suppression :", erreur.message);
    }
  }

  // ajoute ou enleve quantite selon changement
  async function ajusterQuantite(medicament, changement) {
    const nouvelleQuantite = (medicament.quantite || medicament.qte || 0) + changement;
    if (nouvelleQuantite < 0) return;

    const medicamentAjourne = { ...medicament, quantite: nouvelleQuantite, qte: nouvelleQuantite };
    try {
      await modifierFormule(medicament.id, medicamentAjourne);
      await rafraichirInventaire();
    } catch (erreur) {
      console.error("Erreur d'ajustement :", erreur.message);
    }
  }

  function ouvrirFormulaireAjout() {
    modeEdition.value = false;
    medicamentCourant.value = { id: null, denomination: '', formePharmaceutique: '', quantite: 0, photo: '' };
    dialogueActif.value = true;
  }

  function ouvrirFormulaireModification(medicament) {
    modeEdition.value = true;
    medicamentCourant.value = { ...medicament };
    dialogueActif.value = true;
  }

  function fermerDialogue() {
    dialogueActif.value = false;
  }

  return {
    medicaments, critereRecherche, dialogueActif, modeEdition, medicamentCourant, medicamentsFiltres,
    rafraichirInventaire, validerFormulaire, retirerMedicament, ajusterQuantite,
    ouvrirFormulaireAjout, ouvrirFormulaireModification, fermerDialogue
  };
}