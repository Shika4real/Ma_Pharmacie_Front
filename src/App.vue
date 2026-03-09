<template>
  <v-app>
    <v-app-bar color="teal-darken-3" density="compact" elevation="2">
      <v-app-bar-title class="font-weight-bold text-h5">
        <v-icon start>mdi-medical-bag</v-icon>
        {{ title }}
      </v-app-bar-title>
    </v-app-bar>
  
    <v-main class="bg-grey-lighten-4">
      <v-container class="page">
        <!-- Affiche ton composant ici -->
        <PharmacieView />
      </v-container>
    </v-main>
  
    <v-footer color="teal-darken-3" class="text-center d-flex flex-column text-white">
      <div class="pt-2">
        © {{ new Date().getFullYear() }} - {{ title }}
      </div>
    </v-footer>
  </v-app>
  </template>
  
  <script setup>
  import PharmacieView from './pages/PharmacieView.vue';
  
  const title = "Ma Pharmacie";
  </script>
  
  <style scoped>
  .page {
  min-height: 100vh;
  }
  </style>