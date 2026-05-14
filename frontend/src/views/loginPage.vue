
<template>
  <div class="homepage">
           <h1>Connexion</h1>
    <form @submit.prevent="handleLogin">
      <div>
        <label>Email :</label>
        <input type="email" v-model="email" required />
      </div>
      <div>
        <label>Mot de passe :</label>
        <input type="password" v-model="password" required />
      </div>
      <button type="submit">Se connecter</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  <button @click="goToRegister">Créer un compte </button>
        </div>
        <button @click="goToHomePage">Retour à l'accueil </button>
</template>


<script lang="ts">
import { defineComponent, ref } from "vue";
import { useAuthStore } from "../stores/authStore";
import { useRouter } from "vue-router";
import api from "../services/Api";
import { LoginResponse } from "@/services/LoginResponse";

export default defineComponent({
  name: "LoginView",
  setup() {
    const email = ref<string>("");
    const password = ref<string>("");
    const error = ref<string>("");
    const authStore = useAuthStore();
    
    const router = useRouter();
    const goToRegister = () => {
      router.push('/register')
    }
    const goToHomePage = () => {
      router.push('/')
    }

    const handleLogin = async () => {
      try {
        const response= await api.post<LoginResponse>('api/users/login', {
          email: email.value,
          password: password.value,
        });
        // Récupération du token
        const token = response.data.token;
        authStore.setToken(token); // Stocke le token dans Pinia + localStorage
        // Redirection après connexion
        window.location.href = "/home";
      } catch (err: any) {
        error.value = err.response?.data?.message || "Erreur de connexion";
      }
    };
    return { email, password, error, handleLogin,goToRegister,goToHomePage };
  }
});
</script>

<style scoped>
</style>