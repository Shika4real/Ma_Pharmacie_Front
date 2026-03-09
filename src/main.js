import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Assure-toi que ce fichier existe bien dans src/router/index.js

import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import '@mdi/font/css/materialdesignicons.css';

const vuetify = createVuetify({ components, directives });

const app = createApp(App);

app.use(router); // C'EST CETTE LIGNE QUI FAIT DISPARAÎTRE L'ERREUR
app.use(vuetify);
app.mount('#app');