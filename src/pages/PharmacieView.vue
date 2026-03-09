<template>
  <v-container>
    <v-row class="mb-5" align="center">
      <v-col cols="12" md="8">
        <v-text-field 
          v-model="critereRecherche" 
          label="Rechercher une fiole, un onguent..." 
          variant="outlined" 
          density="comfortable"
          prepend-inner-icon="mdi-magnify"
          hide-details
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="4" class="text-right">
        <v-btn color="teal-darken-3" prepend-icon="mdi-plus" @click="ouvrirFormulaireAjout">
          Ajouter un remède
        </v-btn>
      </v-col>
    </v-row>
  
    <v-row density="comfortable">
      <v-col v-for="med in medicamentsFiltres" :key="med.id" cols="12" sm="6" md="4" lg="3">
        <v-card color="grey-lighten-4" elevation="3" class="d-flex flex-column h-100">
          
          <v-img 
            :src="med.photo ? (med.photo.startsWith('data:image') ? med.photo : `https://apipharmacie.pecatte.fr/images/${med.photo}`) : 'https://via.placeholder.com/300'" 
            height="180px" 
            cover
          ></v-img>
          
          <v-card-title class="text-teal-darken-4">{{ med.denomination }}</v-card-title>
          
          <v-card-subtitle>{{ med.formepharmaceutique }}</v-card-subtitle>
          
          <v-card-text class="flex-grow-1">
            <div class="text-h5 mt-2">Stock : <strong>{{ med.qte || med.quantite || 0 }}</strong></div>
          </v-card-text>
          
          <v-divider></v-divider>
          
          <v-card-actions class="justify-space-between bg-grey-lighten-3">
             <div>
              <v-btn icon color="error" variant="text" @click="retirerMedicament(med.id)"><v-icon>mdi-delete</v-icon></v-btn>
              <v-btn icon color="primary" variant="text" @click="ouvrirFormulaireModification(med)"><v-icon>mdi-pencil</v-icon></v-btn>
             </div>
             <div>
              <v-btn icon color="red-darken-2" @click="ajusterQuantite(med, -1)"><v-icon>mdi-minus</v-icon></v-btn>
              <v-btn icon color="green-darken-2" @click="ajusterQuantite(med, 1)"><v-icon>mdi-plus</v-icon></v-btn>
             </div>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  
    <FormulaireMedicament 
      :dialogueActif="dialogueActif"
      :modeEdition="modeEdition"
      :medicament="medicamentCourant"
      @fermer="fermerDialogue"
      @sauvegarder="validerFormulaire"
    />
  </v-container>
  </template>
  
  <script setup>
  import { onMounted } from 'vue';
  import FormulaireMedicament from '../components/FormulaireMedicament.vue';
  import { usePharmacie } from '../composables/usePharmacie.js';
  
  const {
  critereRecherche, dialogueActif, modeEdition, medicamentCourant, medicamentsFiltres,
  rafraichirInventaire, validerFormulaire, retirerMedicament, ajusterQuantite,
  ouvrirFormulaireAjout, ouvrirFormulaireModification, fermerDialogue
  } = usePharmacie();
  
  onMounted(async () => {
  await rafraichirInventaire();
  });
  </script>