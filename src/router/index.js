import { createRouter, createWebHistory } from 'vue-router';
import Home from '/src/pages/Home.vue';
import AddJournal from '/src/pages/AddJournal.vue';
import EditJournal from '/src/pages/EditJournal.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/add', component: AddJournal },
  { path: '/edit/:id', component: EditJournal, props: true },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});

