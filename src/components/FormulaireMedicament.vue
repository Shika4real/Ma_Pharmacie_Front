<template>
  <v-dialog :model-value="dialogueActif" @update:model-value="$emit('fermer')" max-width="500px">
    <v-card>
      <v-card-title class="bg-teal-darken-3 text-white">
        <span class="text-h5">{{ modeEdition ? 'Modifier la Formule' : 'Nouvelle Formule' }}</span>
      </v-card-title>
      <v-card-text>
        <v-container>
          <v-form @submit.prevent="$emit('sauvegarder')">
            <v-row>
              <v-col cols="12">
                <v-text-field v-model="medicament.denomination" label="Denomination" required color="teal"></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field v-model="medicament.formepharmaceutique" label="Forme Pharmaceutique" required color="teal"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model.number="medicament.qte" label="Quantite" type="number" min="0" required color="teal"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-file-input 
                  @change="handleFileUpload"
                  label="Choisir une image"
                  accept="image/*"
                  color="teal"
                ></v-file-input>
              </v-col>
            </v-row>
          </v-form>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey-darken-1" variant="text" @click="$emit('fermer')">Annuler</v-btn>
        <v-btn color="teal-darken-3" variant="elevated" @click="$emit('sauvegarder')">Sauvegarder</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  </template>
  
  <script setup>
  defineProps({
    dialogueActif: Boolean,
    modeEdition: Boolean,
    medicament: Object
  });
  defineEmits(['fermer', 'sauvegarder']);
  
  // converti l'image en base64
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      medicament.photo = reader.result;
    };
    reader.readAsDataURL(file);
  };
  </script>