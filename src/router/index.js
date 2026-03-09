import { createRouter, createWebHashHistory } from 'vue-router';
import PharmacieView from '../pages/PharmacieView.vue';

const routes = [
  { path: '/', component: PharmacieView }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;