import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import LoginPage from '../views/loginPage.vue';
import RegisterPage from '../views/registerPage.vue';
import LogoutPage from '../views/logoutPage.vue';
import DashBoardPage from '../views/DashBoardPage.vue';
import { useAuthStore } from "../stores/authStore";

// Définir les routes
// La route /home nécessite une authentification : c'est indiqué par meta: { requiresAuth: true }, c'est la page DashBoardPage.vue
// La route / est publique, c'est la page HomePage.vue, c'est la page d'accueil du site et ne nécessite pas d'authentification
// Les routes /login, /register et /logout sont également publiques car elles permettent de se connecter, de s'inscrire et de se déconnecter

const routes = [
     { path:'/login',name:'login', component: LoginPage},
     { path:'/register',name:'register', component: RegisterPage},
    { path: '/logout', name: 'logout', component: LogoutPage },
     { path: '/', component: HomePage },
     { path: '/home', component: DashBoardPage, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated()) {
    next("/login"); // redirige si non connecté
  } else {
    next(); // continue
  }
});
export default router;